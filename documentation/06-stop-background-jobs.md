# 06 - Stop PowerShell background jobs

What I did:
- Detected and stopped a running background PowerShell job that hosted the server to free port 3000.

Commands used (PowerShell):
- `Get-Job | Format-Table Id, Name, State, HasMoreData -AutoSize` — list jobs.
- `Stop-Job -Id <id>` — stop the running job (PowerShell v5.1 doesn't support `-Force` on Stop-Job).
- `Remove-Job -Id <id>` — remove the job record.

Outcome:
- No running background jobs remained after the stop/remove sequence; port 3000 became available.
