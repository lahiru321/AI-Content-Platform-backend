# Documentation — AI Content Platform Backend

This file describes the minimal Express backend structure and developer conventions. AI agents and contributors should read this before making changes.

Project layout (important files/folders)

- `src/`
  - `index.js` — application entrypoint; mounts middleware, routes, health, and error handler
  - `routes/` — route definitions (thin, only route -> controller mapping). Example: `routes/hello.js` mounted at `/api/hello`
  - `controllers/` — request handlers that contain business logic coordination. Example: `controllers/helloController.js`
  - `models/` — data access and domain representations. Currently in-memory example `models/exampleModel.js`.
  - `middleware/` — express middleware (logging, auth, validation). Example: `middleware/logger.js`

Key endpoints (examples)
- GET /api/hello
  - Returns JSON: { message, host, info }
- POST /api/hello/echo
  - Echoes JSON body back in { received }
- GET /health
  - Returns 200 for health checks

Run & verify (PowerShell)
```powershell
cd "d:\Projects\AI Content Platform Backend"
npm install
npm start        # starts server on PORT (default 3000)
Invoke-WebRequest -UseBasicParsing http://localhost:3000/api/hello | Select-Object -ExpandProperty Content
```

Agent & contributor conventions (follow these exactly)
- Read documentation/*.md before making changes.
- Break tasks into small steps and ask for confirmation before executing each step.
- Keep controllers free of transport logic (respond/req parsing) — keep business logic in services/models.
- Add new routes under `src/routes` and corresponding controllers under `src/controllers`.
- Add lightweight middleware under `src/middleware` and register in `index.js`.

Testing & CI
- There are no tests yet. When adding tests use `jest` + `supertest` and run them in CI.
- Keep tests small and focused on behavior; integration tests may run against a test database or mocked services.

Style notes
- Use CommonJS modules (require/module.exports) for compatibility with the existing files.
- Keep changes minimal per PR; include a brief "assumptions" section in PR descriptions when the codebase is underspecified.

If anything here is stale or you want a different layout (TypeScript, services split, DB integration), reply with that preference and I will present a step and wait for your confirmation before changing.
