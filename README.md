# AI Content Platform Backend (minimal Express API)

This is a tiny starter Node.js + Express REST API to be used as the backend for the AI Content Platform.

Quick start

1. Install dependencies:

```powershell
cd "d:\Projects\AI Content Platform Backend"; npm ci
```

2. Run in development mode (auto-restart):

```powershell
npm run dev
```

3. Endpoints

- GET /api/hello -> { message, host }
- POST /api/echo -> echoes JSON body
- GET /health -> 200
