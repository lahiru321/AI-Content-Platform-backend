# 09 - Morgan logging (morgan + rotating-file-stream)

Summary
- Implemented request logging using `morgan` with a rotating file stream. Logs are written to `./logs/access.log` (rotated daily) and also printed to console in non-production environments.

Files added/changed
- `src/middleware/morgan.js` (new) — registers morgan with a rotating-file-stream writestream and console logging in dev
- `src/index.js` (modified) — registers the morgan middleware before the application logger and routes
- `.gitignore` (modified) — added `logs/` to avoid committing generated log files
- `package.json` (modified by npm) — added dependencies `morgan` and `rotating-file-stream`

Commands executed
```powershell
cd "d:\Projects\AI Content Platform Backend"
npm install morgan rotating-file-stream --save
# Start server (foreground):
npm start
# Start server (background job example):
# Start-Job -ScriptBlock { Set-Location 'd:\Projects\AI Content Platform Backend'; npm start }

# Generate and inspect logs:
Invoke-WebRequest -UseBasicParsing http://localhost:3000/api/hello
Get-Content .\\logs\\access.log -Tail 200
```

Verification
- After starting the server and calling `GET /api/hello` the following (or similar) entry was appended to `logs/access.log` and also logged to the console:

```
GET /api/hello 200 33.203 ms - 144
```

Behavior details
- Log rotation: `rotating-file-stream` is configured to rotate the log daily (`interval: '1d'`). The base filename is `access.log` and rotated files will be created under `logs/`.
- Format: In production, the middleware uses the `combined` format by default (controlled with `MORGAN_FORMAT`/`NODE_ENV`). In development it also logs to console using the `dev` format for readability.

Environment variables
- `NODE_ENV` — if `production` the default log format is `combined` (file). Otherwise, console `dev` logs are also enabled.
- `MORGAN_FORMAT` — override the default morgan format string (e.g., `combined`, `common`, `short`, `tiny`, or a custom format).

Notes & recommendations
- For production deployment, prefer logging structured JSON to stdout and use a log forwarder/collector (e.g., filebeat, Promtail, cloud logging). Files in `logs/` are fine for local development.
- Consider adding a small retention policy or cleaning task for rotated logs if the server runs long-term on limited disk.
- Keep application-level logs (errors, business events) in `src/middleware/logger.js` or a separate service; morgan is only for HTTP access logs.

If you want, I can:
- Change the morgan format to JSON and log to stdout (good for containerized deployments), or
- Add a small script to compress/cleanup rotated logs older than N days.
