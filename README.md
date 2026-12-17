# Pharmaware Dispense

A desktop application for running a pharmacy: looking up medicines, registering patients, preparing quotations, dispensing and selling over the counter.

It is a full-stack TypeScript project. An Electron and React desktop client talks to an Express REST API, backed by PostgreSQL through Prisma.

> **Status: work in progress.** Sign-in, medicine browsing and patient registration are connected to the database. Some other screens are still interface prototypes running on sample data. [Feature status](#feature-status) says exactly which.

![Dashboard](docs/screenshots/dashboard.png)

## Contents

- [Why it exists](#why-it-exists)
- [Feature status](#feature-status)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Design decisions](#design-decisions)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Tests](#tests)
- [Project structure](#project-structure)
- [API reference](#api-reference)
- [Known limitations](#known-limitations)
- [Roadmap](#roadmap)
- [Troubleshooting](#troubleshooting)

## Why it exists

A pharmacy counter needs several things at once: an accurate medicine register, patient records, prescriptions, stock and a till. Pharmaware aims to put them in one desktop application with a shared database, so that a medicine is recorded once and used everywhere.

The sample data contains 879 registered medicines with their registration numbers, strengths, forms and manufacturers, so search and browsing can be tried at a realistic size.

## Feature status

| Area | Status | What it does today |
|---|---|---|
| Sign-in | Working | Sign in by username or email, roles, session renewal, sign-out after an hour of inactivity |
| Medicine database | Working | Browse, fuzzy search, view, add and edit medicines |
| Patients | Working | List, search and register patients with addresses, next of kin and a medical record |
| Dashboard search | Working | Searches medicines and patients together, with recent searches |
| Patient profile | Partial | Loads the real patient and calculates BMI; lab tests, medications and history are sample data |
| Quotation | Partial | Builds a quotation from real medicines in memory; it is not saved |
| Point of sale | Prototype | Cart, discounts, tax and keypad on sample products; nothing is saved |
| Dispensing a prescription | Prototype | Full screen layout on sample prescriptions |
| Dashboard and status bar figures | Prototype | Pending prescriptions, low stock and refills are sample values |
| Stock, suppliers, sales, accounts | Schema only | Database tables exist; there is no API or screen yet |

Many menu entries lead to screens that have not been built.

## Screenshots

| Sign in | Medicine search |
|---|---|
| ![Sign in](docs/screenshots/login.png) | ![Medicine search](docs/screenshots/drugs.png) |

| Medicine details | Point of sale (prototype) |
|---|---|
| ![Medicine details](docs/screenshots/drug-details.png) | ![Point of sale](docs/screenshots/point-of-sale.png) |

## Tech stack

| Layer | Technology |
|---|---|
| Desktop shell | Electron 35, Electron Forge, Vite 5 |
| Interface | React 19, MUI 7, MUI X Data Grid, React Router 7 |
| Client state | Redux Toolkit |
| Search | Fuse.js |
| API | Node.js, Express 5 |
| Validation | Zod |
| Database | PostgreSQL, Prisma 6 |
| Authentication | JSON Web Tokens, bcrypt |
| Email | Nodemailer, Handlebars |
| Language | TypeScript 5.8 throughout |

## Architecture

```mermaid
flowchart LR
    subgraph Desktop["Electron desktop app"]
        UI["Renderer<br/>React + Redux"]
        Bridge["Preload<br/>window.electron"]
        Main["Main process<br/>token storage, HTTP"]
        UI <--> Bridge
        Bridge <-->|IPC| Main
    end
    subgraph API["Express API, port 3000"]
        Routes["Routes"] --> MW["Auth + Zod validation"] --> Ctrl["Controllers"] --> Svc["Services"]
    end
    Main <-->|"REST + Bearer token"| Routes
    Svc <--> Prisma["Prisma"] <--> DB[("PostgreSQL")]
```

### How a request travels

1. A React component dispatches a Redux thunk such as `fetchDrugs`.
2. The thunk calls the API client, which uses `window.electron.fetch`, exposed by the preload script.
3. The main process attaches the access token and sends the HTTP request.
4. Express runs the route's middleware, then a thin controller calls a service.
5. The service queries PostgreSQL through Prisma, and the result returns by the same path.

### Signing in

```mermaid
sequenceDiagram
    actor User
    participant R as Renderer
    participant M as Main process
    participant A as API
    participant D as PostgreSQL
    User->>R: Username or email, password
    R->>M: IPC "auth" / sign-in
    M->>A: POST /api/auth/sign-in
    A->>D: Find the user
    A->>A: Compare the bcrypt hash
    A->>D: Store the refresh token
    A-->>M: User, access token, refresh token
    M->>M: Access token to an HTTP-only cookie,<br/>refresh token encrypted with safeStorage
    M-->>R: User only, never the tokens
```

Access tokens last 30 minutes. When one expires, the main process renews it and repeats the request, so the user notices nothing. Each refresh token works once, so requests that expire together share a single renewal. Signing out, or changing a password, ends the session on the server. After an hour without activity the app signs out by itself.

### Who can do what

Everyone who is signed in can read. Changes depend on the role:

| Action | Pharmacist | Technician | Clerk | Manager | Admin |
|---|---|---|---|---|---|
| Add, edit or delete medicines and dosages | Yes | No | No | Yes | Yes |
| Register or edit patients | Yes | Yes | No | Yes | Yes |
| Delete patients | Yes | No | No | Yes | Yes |
| Add countries and cities | No | No | No | Yes | Yes |
| Add or edit users | No | No | No | No | Yes |

### Data model

The Prisma schema has 37 models. These are the central ones:

```mermaid
erDiagram
    Role ||--o{ User : has
    User ||--o{ Patient : registers
    Patient ||--o| MedicalRecord : has
    Patient ||--o{ Prescription : receives
    Physician ||--o{ Prescription : writes
    Prescription ||--o{ PrescriptionItem : contains
    Product ||--o{ PrescriptionItem : "is dispensed as"
    Drug ||--o{ Product : "is sold as"
    Drug ||--o{ DrugStrength : "comes in"
    Drug }o--o{ Manufacturer : "made by"
    DrugCategory ||--o{ Drug : groups
    Product ||--o{ ProductInventory : "stocked as batches"
    Sale ||--o{ SaleItem : contains
    Product ||--o{ SaleItem : "is sold in"
```

## Design decisions

**Tokens stay out of the renderer.** The renderer is the part most exposed to injected scripts. The main process therefore holds the tokens and makes the HTTP calls, and the renderer sees only a small `window.electron` bridge. The cost is an extra IPC step, and responses must be serialisable.

**A separate API instead of database access from Electron.** Several tills can share one database, and database credentials never ship with the desktop app. The cost is a second process to run.

**The server decides what is allowed.** The desktop app can be modified by whoever runs it, so roles are checked in the API and not only in the interface. Routes need a token by default: a new feature added below the check in `src/server/routes/index.ts` is protected without further work.

**Code grouped by feature on the server.** Each folder in `src/server/features` holds its own routes, controllers, validation and services, so a change to patients stays in the patients folder.

**Zod schemas as the source of types.** Types such as `IPatient` and `IUser` are inferred from Zod schemas, which keeps validation and TypeScript types in step.

**Products separate from medicines.** A `Drug` is a regulatory record. A `Product` is something on a shelf with a barcode, batches and prices. Keeping them apart lets plasters and prescription medicines share the same stock and sales tables.

**Search on the client.** The register has under a thousand medicines, so loading it once and searching with Fuse.js gives instant, typo-tolerant results. A much larger register would need paging and server-side search.

## Getting started

### Requirements

- Node.js (developed with version 24)
- pnpm 11
- PostgreSQL (developed with version 18), installed locally or in Docker

### 1. Install

```bash
git clone git@github.com:InnoFund-Technologies/pharmaware.git
cd pharmaware
pnpm install
```

### 2. Start PostgreSQL

Skip this if you already have a server running. With Docker:

```bash
docker run -d --name pharmaware-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=pharmaware_electron -p 127.0.0.1:5432:5432 postgres:18
```

### 3. Configure

Copy `.env.example` to `.env`, then generate a signing secret and paste it in as `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

| Variable | Needed | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Signs access and refresh tokens |
| `APP_NAME`, `APP_URL`, `SUPPORT_EMAIL` | For email | Text and links in emails |
| `SMTP_*`, `EMAIL_FROM` | For email | Outgoing mail server for password resets |

### 4. Create the tables and load data

```bash
pnpm prisma migrate deploy
pnpm seed
```

> **Warning:** `pnpm seed` empties the tables it fills before loading them. Use it only on a development database.

To add just the demo login and leave everything else alone, run `pnpm seed:user`.

### 5. Run

Start the API, and wait for `Server started successfully`:

```bash
pnpm server:dev
```

Then start the desktop app in a second terminal:

```bash
pnpm start
```

### Demo login

| Username | Password | Role |
|---|---|---|
| `pharmacist` | `pharmacy` | Pharmacist |

The sample data also has one Admin, `emily.davis@example.com`, who can add users. The sample passwords are in `src/database/seeds/users.json`.

The demo login is for local development only. The script refuses to create it when `NODE_ENV` is `production`.

## Scripts

| Command | What it does |
|---|---|
| `pnpm start` | Run the desktop app in development |
| `pnpm server:dev` | Run the API and restart it on changes |
| `pnpm seed` | Empty and reload the sample data |
| `pnpm seed:user` | Create or reset the demo login only |
| `pnpm test` | Run the API tests |
| `pnpm lint` | Run ESLint |
| `pnpm package` | Package the app without an installer |
| `pnpm make` | Build installers for the current platform |
| `pnpm docs:dev` | Run the VitePress documentation site (install its packages in `docs/` first) |

## Tests

```bash
pnpm test
```

The tests start the real API and call it over HTTP, using the database in `DATABASE_URL`. They need the sample data. They remove the records they create and change nothing else, and they refuse to run when `NODE_ENV` is `production`.

They cover access without a token, role limits, password changes and resets, token renewal, sign-out, the sign-in limit, medicines, patients, and keeping secrets out of the logs.

## Project structure

```text
pharmaware/
├── prisma/
│   ├── schema.prisma        Database models
│   └── migrations/          Migration history
├── src/
│   ├── main.ts              Electron entry point and IPC handlers
│   ├── main/                Sign-in, token storage and HTTP for the main process
│   ├── preload.ts           The window.electron bridge
│   ├── renderer/            React application
│   │   ├── pages/           One folder per screen
│   │   ├── components/      Shared and feature components
│   │   ├── redux/           Store, slices and thunks
│   │   └── routes/          Client routes
│   ├── server/
│   │   ├── features/        auth, drugs, patients, users, worldcities, email
│   │   ├── middleware/      Authentication, logging and errors
│   │   └── tests/           API tests
│   ├── database/            Seeder and sample data
│   └── types/               Types shared by client and server
└── docs/                    VitePress site and screenshots
```

## API reference

All routes are under `http://localhost:3000/api`. Except where the access column says **Open**, they need an `Authorization: Bearer <token>` header. A missing or expired token gives 401, and a role that is not allowed gives 403.

| Method | Route | Purpose | Access |
|---|---|---|---|
| GET | `/health` | Health check | Open |
| GET | `/auth/sign-in-options` | Names for the sign-in list | Open |
| POST | `/auth/sign-in` | Sign in | Open, five failures per 15 minutes |
| POST | `/auth/refresh`, `/auth/sign-out` | Renew or end a session | Open, needs a refresh token |
| POST | `/auth/forgot-password` | Email a reset link | Open |
| POST | `/auth/reset-password/:token` | Set a new password | Open, needs a reset token |
| GET | `/auth/me`, `/auth/verify` | Current user | Signed in |
| PUT | `/auth/change-password` | Change password | Signed in |
| POST | `/auth/register` | Create an account | Admin |
| GET | `/drugs`, `/drugs/:id` | Read medicines | Signed in |
| GET | `/drugs/categories`, `/drugs/forms`, `/drugs/units`, `/drugs/manufacturers`, `/drugs/dosages` | Reference lists | Signed in |
| POST, PATCH, DELETE | `/drugs`, `/drugs/:id` | Change medicines | Pharmacist, Manager, Admin |
| POST, PATCH, DELETE | `/drugs/dosages`, `/drugs/dosages/:id` | Change dosage instructions | Pharmacist, Manager, Admin |
| GET | `/patients`, `/patients/:id`, `/patients/physicians` | Read patients and physicians | Signed in |
| POST, PATCH | `/patients`, `/patients/:id` | Register or update a patient | All except Clerk |
| DELETE | `/patients/:id` | Delete a patient | Pharmacist, Manager, Admin |
| GET | `/users`, `/users/:id` | Read users | Signed in |
| POST, PATCH | `/users`, `/users/:id` | Add or update a user | Admin |
| GET | `/world-cities/countries`, `/world-cities/cities` | Countries and cities | Signed in |
| POST | `/world-cities/country`, `/world-cities/city` | Add a country or city | Manager, Admin |

The page that password reset emails link to is at `/reset-password`, outside `/api`.

Example:

```bash
curl -X POST http://localhost:3000/api/auth/sign-in -H "Content-Type: application/json" -d '{"email":"pharmacist","password":"pharmacy"}'
```

The field is called `email`, but it accepts a username too.

## Known limitations

The project is not ready for real patient data. The main gaps are:

- The sign-in screen lists every user's name and email before anyone signs in. That suits a shared till, but not an API open to the internet.
- An access token stays valid for up to 30 minutes after signing out, because only the refresh token is revoked.
- There is no record of who viewed or changed a patient.
- The interface shows every action to every role. The server refuses the ones that are not allowed.
- Changing the strengths or prices of an existing medicine is not saved.
- There is no screen for changing or requesting a new password. The API and the emailed reset page exist.
- The tests cover the API but not the interface.
- `tsc --noEmit` reports 69 errors, all in interface code and most in the dispensing prototype.
- The API address is fixed at `http://localhost:3000` in the desktop app.

## Roadmap

1. Save prescriptions and sales, reducing stock in the same database transaction.
2. Keep an audit trail of patient records, and hide actions a role cannot use.
3. Clear the remaining type errors, then run type checks and tests on every push.
4. Replace the sample dashboard figures with real queries.
5. Make the API address configurable and publish an installer.

## Troubleshooting

**Sign-in fails with a network error.** Check that the API is running on port 3000. If that port is busy, the API moves to the next free one, but the desktop app still looks on 3000.

**"Too many login attempts".** Wait 15 minutes, or restart the API in development.

**`The column User.username does not exist`.** Run `pnpm prisma migrate deploy`.

**`Can't reach database server` while seeding.** The connection dropped. Check that PostgreSQL is running, then run `pnpm seed` again; it starts from the beginning.

## License

MIT

## Author

Brendon Chirume
