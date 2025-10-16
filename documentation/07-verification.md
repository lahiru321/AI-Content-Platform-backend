# 07 - Verification

Endpoints tested:
- `GET /api/hello` — returned `{ message, host, info }` where `info` was from `models/exampleModel.js`.
- `POST /api/hello/echo` — echoes the request JSON body under `{ received }`.
- `GET /health` — returned HTTP 200.

Command used (PowerShell):
- `Invoke-WebRequest -UseBasicParsing http://localhost:3000/api/hello | Select-Object -ExpandProperty Content`

Observed response example:
- {"message":"Hello from AI Content Platform Backend","host":"DESKTOP-RK9JST4","info":{"version":"0.1.0","description":"Example in-memory model"}}
