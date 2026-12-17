// Runs the real API against the database in DATABASE_URL.
// Every record it creates is tagged and removed again; nothing else is changed.
import {after, before, test} from "node:test";
import * as assert from "node:assert/strict";
import {createHash, randomBytes} from "crypto";
import prisma from "@server/lib/prisma";
import {ExpressServer} from "@server/index";
import {UserService} from "@features/users/services/userService";

const tag = `test-${randomBytes(4).toString("hex")}`;
const PASSWORD = "correct-horse";
const server = new ExpressServer(3900);
const roles: Record<string, number> = {};
const tokens: Record<string, string> = {};

const emailFor = (name: string) => `${tag}-${name.toLowerCase()}@example.com`;

const call = async (method: string, path: string, {token, body}: { token?: string; body?: unknown } = {}) => {
   const response = await fetch(`http://localhost:${server.port}/api${path}`, {
      method,
      headers: {
         ...(body ? {"Content-Type": "application/json"} : {}),
         ...(token ? {Authorization: `Bearer ${token}`} : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
   });
   const text = await response.text();
   return {status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null};
};

const signIn = (email: string, password = PASSWORD) => call("POST", "/auth/sign-in", {body: {email, password}});

const createUser = (name: string, role: string) => new UserService().createUser({
   email: emailFor(name),
   firstName: name,
   lastName: "Test",
   password: PASSWORD,
   roleId: roles[role],
});

before(async () => {
   assert.notEqual(process.env.NODE_ENV, "production", "Never run these tests against production");

   for (const {id, name} of await prisma.role.findMany()) roles[name] = id;
   await server.initialize();
   await server.start();

   for (const role of ["Pharmacist", "Technician", "Clerk", "Admin"]) {
      await createUser(role, role);
      tokens[role] = (await signIn(emailFor(role))).body.token;
   }
});

after(async () => {
   await prisma.patient.deleteMany({where: {name: {startsWith: tag}}});
   await prisma.drug.deleteMany({where: {registrationNo: {startsWith: tag}}});
   await prisma.user.deleteMany({where: {email: {startsWith: tag}}});
   await server.stop();
   await prisma.$disconnect();
});

test("private routes need a token", async () => {
   for (const path of ["/patients", "/patients/1", "/drugs", "/drugs/forms", "/users", "/world-cities/countries", "/auth/me"]) {
      assert.equal((await call("GET", path)).status, 401, path);
   }
   assert.equal((await call("DELETE", "/patients/1")).status, 401);
   assert.equal((await call("GET", "/drugs", {token: "not-a-token"})).status, 401);
   assert.equal((await call("GET", "/health")).status, 200);
});

test("the sign-in list exposes no password data", async () => {
   const {status, body} = await call("GET", "/auth/sign-in-options");
   assert.equal(status, 200);
   assert.deepEqual(Object.keys(body[0]).sort(), ["email", "firstName", "id", "lastName", "username"]);
});

test("roles limit what a user can change", async () => {
   const clerk = tokens.Clerk;
   assert.equal((await call("GET", "/drugs/forms", {token: clerk})).status, 200);
   assert.equal((await call("POST", "/drugs", {token: clerk, body: {}})).status, 403);
   assert.equal((await call("POST", "/patients", {token: clerk, body: {}})).status, 403);
   assert.equal((await call("DELETE", "/patients/1", {token: tokens.Technician})).status, 403);
   assert.equal((await call("POST", "/users", {token: tokens.Pharmacist, body: {}})).status, 403);
   assert.equal((await call("POST", "/auth/register", {body: {}})).status, 401);
});

test("an admin creates a user with the chosen role and can update them", async () => {
   const token = tokens.Admin;
   const body = {email: emailFor("new"), username: `${tag}-new`, firstName: "New", lastName: "User", password: PASSWORD, roleId: roles.Clerk};

   const created = await call("POST", "/users", {token, body});
   assert.equal(created.status, 201);
   assert.equal(created.body.user.roleId, roles.Clerk);
   assert.equal((await call("POST", "/users", {token, body})).status, 409);

   const id = created.body.user.id;
   const updated = await call("PATCH", `/users/${id}`, {token, body: {firstName: "Renamed", password: "ignored-here"}});
   assert.equal(updated.status, 200);
   assert.equal(updated.body.firstName, "Renamed");
   assert.equal(updated.body.password, undefined);
   assert.equal((await call("GET", `/users/${id}`, {token})).body.firstName, "Renamed");
   assert.equal((await signIn(`${tag}-new`)).status, 200, "the password must not change through this route");
});

test("changing a password needs the current one and ends other sessions", async () => {
   await createUser("changer", "Clerk");
   const {body: session} = await signIn(emailFor("changer"));
   const change = (currentPassword: string, newPassword: string) =>
      call("PUT", "/auth/change-password", {token: session.token, body: {currentPassword, newPassword}});

   assert.equal((await change("wrong", "new-password-1")).status, 400);
   assert.equal((await signIn(emailFor("changer"))).status, 200, "the old password must still work");
   assert.equal((await change(PASSWORD, "short")).status, 400);
   assert.equal((await change(PASSWORD, "new-password-1")).status, 200);
   assert.equal((await signIn(emailFor("changer"), "new-password-1")).status, 200);
   assert.equal((await call("POST", "/auth/refresh", {body: {refreshToken: session.refreshToken}})).status, 403);
});

test("refreshing gives a 30-minute token and replaces the refresh token", async () => {
   const {body: session} = await signIn(emailFor("Clerk"));
   const refreshed = await call("POST", "/auth/refresh", {body: {refreshToken: session.refreshToken}});
   assert.equal(refreshed.status, 200);
   assert.equal(refreshed.body.user.role, "Clerk");

   const {iat, exp} = JSON.parse(Buffer.from(refreshed.body.token.split(".")[1], "base64url").toString());
   assert.equal(exp - iat, 30 * 60);
   assert.equal((await call("POST", "/auth/refresh", {body: {refreshToken: session.refreshToken}})).status, 403);
   assert.equal((await call("GET", "/auth/me", {token: refreshed.body.refreshToken})).status, 401, "a refresh token is not an access token");
});

test("signing out ends the session", async () => {
   const {body: {refreshToken}} = await signIn(emailFor("Clerk"));
   assert.equal((await call("POST", "/auth/sign-out", {body: {refreshToken}})).status, 200);
   assert.equal((await call("POST", "/auth/refresh", {body: {refreshToken}})).status, 403);
});

test("repeated failures lock one account, not the others", async () => {
   const email = emailFor("guessed");
   for (let i = 0; i < 5; i++) assert.equal((await signIn(email, "wrong")).status, 401);

   const blocked = await signIn(email, "wrong");
   assert.equal(blocked.status, 429);
   assert.match(blocked.body.error, /Too many/);
   assert.equal((await signIn(emailFor("Clerk"))).status, 200);
});

test("the emailed reset link opens a working page, once", async () => {
   const {id: userId} = await createUser("forgetful", "Clerk");
   const token = randomBytes(32).toString("hex");
   await prisma.passwordReset.create({
      data: {userId, token: createHash("sha256").update(token).digest("hex"), expiresAt: new Date(Date.now() + 60_000)},
   });
   const url = `http://localhost:${server.port}/reset-password`;
   const submit = (newPassword: string) => fetch(url, {method: "POST", body: new URLSearchParams({token, newPassword})});

   const form = await fetch(`${url}?token=${token}`);
   assert.equal(form.status, 200);
   assert.match(await form.text(), new RegExp(`value="${token}"`));
   assert.equal((await fetch(`${url}?token="><script>`)).status, 400);
   assert.equal((await submit("short")).status, 400);
   assert.equal((await submit("reset-password-1")).status, 200);
   assert.equal((await signIn(emailFor("forgetful"), "reset-password-1")).status, 200);
   assert.equal((await submit("reset-password-2")).status, 400);
});

test("a medicine can be added, edited and deleted", async () => {
   const token = tokens.Pharmacist;
   const [category, form, manufacturer, unit] = await Promise.all([
      prisma.drugCategory.findFirstOrThrow(), prisma.drugForm.findFirstOrThrow(),
      prisma.manufacturer.findFirstOrThrow(), prisma.unit.findFirstOrThrow(),
   ]);
   const body = {
      tradeName: "Testamol", genericName: "Test", registrationNo: `${tag}-1`,
      dateRegistered: "2020-01-01T00:00:00.000Z", expiryDate: "2030-01-01T00:00:00.000Z",
      categoryId: category.id, forms: [form.id], manufacturers: [manufacturer.id],
      strengths: [{value: 0.5, unitId: unit.id, isPrimary: true}],
      applicantName: "Applicant", principalName: "Principal",
   };

   const created = await call("POST", "/drugs", {token, body});
   assert.equal(created.status, 201);
   assert.equal(created.body.categoryId, category.id);
   assert.equal(created.body.strength[0].value, 0.5);
   assert.equal((await call("POST", "/drugs", {token, body})).status, 409);
   assert.equal((await call("POST", "/drugs", {token, body: {...body, strengths: []}})).status, 400);

   const path = `/drugs/${created.body.id}`;
   assert.equal((await call("PATCH", path, {token, body: {genericName: "Edited"}})).body.genericName, "Edited");
   assert.equal((await call("DELETE", path, {token})).status, 204);
   assert.equal((await call("GET", path, {token})).status, 404);
});

test("a patient can be registered, updated and deleted", async () => {
   const token = tokens.Pharmacist;
   const physician = await prisma.physician.findFirstOrThrow();
   const me = (await call("GET", "/auth/me", {token})).body.user.id;
   const created = await call("POST", "/patients", {
      token, body: {
         name: `${tag} Patient`, dateOfBirth: "1990-01-01", gender: "FEMALE", maritalStatus: "SINGLE",
         addedBy: 999999, addresses: [], nextOfKin: {name: "Kin", relationship: "FRIEND", telephone: "123"},
      },
   });
   assert.equal(created.status, 201);
   assert.equal(created.body.patient.addedBy, me, "the author comes from the token");

   const path = `/patients/${created.body.patient.id}`;
   const updated = await call("PATCH", path, {
      token, body: {
         mobile: "+263771234567", nextOfKin: {name: "New Kin", relationship: "PARENT", telephone: "456"},
         medicalRecord: {weight: 60, height: 165, bloodPressure: "120/80", lastVisit: "2026-01-01", physicianId: physician.id},
      },
   });
   assert.equal(updated.status, 200);
   assert.equal(updated.body.mobile, "+263771234567");
   assert.equal(updated.body.nextOfKin.name, "New Kin");
   assert.equal(updated.body.medicalRecord.weight, 60);
   assert.equal(updated.body.maritalStatus, "SINGLE", "fields that were not sent stay the same");

   assert.equal((await call("DELETE", path, {token})).status, 204);
   assert.equal((await call("DELETE", path, {token})).status, 404);
});

test("secrets stay out of the request log", async () => {
   const lines: string[] = [];
   const original = console.log;
   console.log = (...args: unknown[]) => void lines.push(args.join(" "));
   try {
      await call("POST", "/auth/refresh", {body: {refreshToken: "SECRET-A"}});
      await call("PUT", "/auth/change-password", {token: tokens.Clerk, body: {currentPassword: "SECRET-B", newPassword: "SECRET-C"}});
      await call("POST", "/auth/reset-password/SECRET-D", {body: {newPassword: "SECRET-E"}});
   } finally {
      console.log = original;
   }
   assert.ok(lines.length >= 3);
   assert.doesNotMatch(lines.join("\n"), /SECRET/);
});

test("responses carry security headers", async () => {
   const {headers} = await call("GET", "/health");
   assert.ok(headers.get("content-security-policy"));
   assert.equal(headers.get("x-powered-by"), null);
});
