import {Request, Response, Router} from "express";
import {AuthService} from "./service";
import {validateNewPassword} from "./middleware";

// The page a password reset email links to. Plain HTML, as it opens in a browser.

const page = (body: string) => `<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="utf-8"/>
   <meta name="viewport" content="width=device-width, initial-scale=1"/>
   <title>Reset password</title>
   <style>
      body { font-family: system-ui, sans-serif; max-width: 24rem; margin: 4rem auto; padding: 0 1rem; }
      input, button { display: block; width: 100%; box-sizing: border-box; padding: .6rem; margin: .5rem 0 1rem; font: inherit; }
   </style>
</head>
<body>
<h1>Reset password</h1>
${body}
</body>
</html>`;

// Tokens are 32 random bytes in hex. Anything else is rejected, so it is safe to put in the page.
const isToken = (value: unknown): value is string => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);

const form = (token: string, message = "") => page(`${message && `<p role="alert">${message}</p>`}
<form method="post" action="/reset-password">
   <input type="hidden" name="token" value="${token}"/>
   <label>New password (at least 8 characters)
      <input type="password" name="newPassword" minlength="8" autocomplete="new-password" required/>
   </label>
   <button type="submit">Change password</button>
</form>`);

const invalid = page("<p>This link is invalid or has expired. Please request a new one.</p>");

const router = Router();

router.get("/", (req: Request, res: Response) => {
   const {token} = req.query;
   if (isToken(token)) {
      res.send(form(token));
   } else {
      res.status(400).send(invalid);
   }
});

router.post("/", async (req: Request, res: Response) => {
   const {token, newPassword} = req.body ?? {};
   if (!isToken(token)) {
      res.status(400).send(invalid);
      return;
   }

   const error = validateNewPassword(newPassword);
   if (error) {
      res.status(400).send(form(token, error));
      return;
   }

   const changed = await new AuthService().resetPassword(token, newPassword);
   if (changed) {
      res.send(page("<p>Your password has been changed. You can now sign in to Pharmaware.</p>"));
   } else {
      res.status(400).send(invalid);
   }
});

export const passwordResetPage = router;
