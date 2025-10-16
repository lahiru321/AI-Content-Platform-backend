# 05 - Start server

What I did:
- Installed dependencies and started the server in a background PowerShell job for testing.

Commands executed (PowerShell):
- `npm install` — installs dependencies and creates `package-lock.json`.
- `Start-Job -ScriptBlock { Set-Location 'd:\Projects\AI Content Platform Backend'; npm start }` — starts the server in a background job.

Verification:
- Called GET `/api/hello` and received a JSON response containing message, host, and example model info.

Notes:
- If you prefer interactive foreground logs, run `npm start` directly in the terminal instead of using a background job.
