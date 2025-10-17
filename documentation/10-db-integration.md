# Database integration (MongoDB Atlas) — changes summary

Date: 2025-10-17

This document summarizes the work done to integrate MongoDB Atlas into the project using Mongoose, the files added/modified, how to run and verify the integration locally, and recommended next steps and security notes.

## Actions taken

- Added Mongoose-based connection helpers and wired the app to connect before starting.
- Created Mongoose schemas/models for the collections described in the project spec (users, projects, ai_generations, images, seo_analyses, user_settings, audit_logs).
- Added a small test script to verify connectivity and a `.env.example` showing the required environment variables.
- Updated `package.json` with a `test:db` script and dependencies to support the integration.

## Files added or modified

- `src/db/mongoose.js` — connection helpers (exports `connect`, `disconnect`, and the `mongoose` instance). Reads `MONGODB_URI` via `dotenv`.
- `src/models/user.js` — `User` model
  - Uses string UUIDs for `_id` (via `uuid.v4()`)
  - Fields: `email` (unique), `password_hash` (bcrypt, hidden from JSON), `full_name`, `first_name`, `last_name`, `is_deleted`
  - Timestamps mapped to `created_at` / `updated_at`
  - Instance helpers: `setPassword`, `verifyPassword` and static `createWithPassword`.
- `src/models/project.js` — `Project` model (index on `user_id`)
- `src/models/aiGeneration.js` — `AIGeneration` model (tracks prompt, output, model, tokens/cost)
- `src/models/generatedImage.js` — `GeneratedImage` model
- `src/models/seoAnalysis.js` — `SEOAnalysis` model
- `src/models/userSettings.js` — `UserSettings` (uses `_id = user_id` for 1:1 mapping per request)
- `src/models/auditLog.js` — `AuditLog` model
- `src/models/index.js` — central export for models
- `scripts/test-db-connection.js` — small script that connects and lists collections (used by `npm run test:db`)
- `.env.example` — example environment variables (MONGODB_URI, SALT_ROUNDS, ENCRYPTION_KEY)
- `src/index.js` — modified to connect to DB before listening and gracefully shut down on SIGINT/SIGTERM
- `package.json` — added `test:db` script and the DB-related dependencies (mongoose, uuid, dotenv, bcrypt)

## Environment variables

The integration expects the following env vars (see `.env.example`):

- `MONGODB_URI` — MongoDB Atlas connection string (required). Example format:
  `mongodb+srv://<user>:<password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority`
- `SALT_ROUNDS` — optional integer for bcrypt password hashing (default 10 if unset)
- `ENCRYPTION_KEY` — optional key used to encrypt provider API keys at rest

Important: Do not commit secrets into git. Use a local `.env` for development or a secrets manager in production.

## How to run & verify locally

1. Create a `.env` in the project root (do not commit):

```powershell
@'
MONGODB_URI="mongodb+srv://<user>:<password>@.../<dbname>?retryWrites=true&w=majority"
SALT_ROUNDS=10
ENCRYPTION_KEY=
'@ | Out-File -Encoding UTF8 .env
```

2. Install dependencies (if not already installed):

```powershell
npm install
```

3. Run the DB connectivity test (prints collection names):

```powershell
npm run test:db
```

Expected output: a line like `Collections: []` or an array of existing collection names. An empty array is normal for a fresh DB.

4. Start the server (the app will connect to MongoDB before listening):

```powershell
npm run dev
```

If the connection is successful you should see `Connected to MongoDB` and `Server listening on port <port>` in the logs.

## Verification done during this session

- `npm install` was run and packages were installed.
- `npm run test:db` connected to MongoDB Atlas successfully and returned `Collections: []` (no collections exist yet).

## Security notes & recommended follow-ups

- The sample `.env.example` in the repo previously included a connection string example; ensure sensitive credentials are removed before committing and rotate any credentials that were exposed publicly.
- Passwords are hashed with `bcrypt`. The `User` model uses `SALT_ROUNDS` (default 10). Consider increasing to 12+ for production (balance performance/cost).
- `provider_api_key_encrypted` is available on `UserSettings` to store encrypted provider keys. Implement encryption/decryption using a secure KMS in production (do not store raw keys in git or plaintext in DB).
- Indexes created: unique index on `users.email`; `user_id` indexes on per-user collections for fast lookups. Add compound indexes as needed for query patterns.
- Soft-delete: `users` includes `is_deleted` to support account deletion without hard removal.

## Next recommended tasks

1. Add auth endpoints (register/login) using the `User` model helpers and returning a JWT or session cookie.
2. Add integration/unit tests for models (happy path + duplicate email + password verification).
3. Add a migration script or seed script to create initial indexes that can't be defined purely via Mongoose if necessary.
4. Update `README.md` with DB setup instructions and a note about rotating credentials if `.env` was ever committed.

## Contact

If you want, I can implement the auth endpoints now and create a small API route that demonstrates creating a user and saving a project. Also happy to move the DB dependencies from `optionalDependencies` to `dependencies` if you prefer.
