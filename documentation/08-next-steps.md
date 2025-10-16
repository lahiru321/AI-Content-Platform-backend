# 08 - Next steps and notes

Potential next tasks:
- Add tests using Jest + Supertest and create a CI workflow (`.github/workflows/ci.yml`).
- Add persistent storage (sqlite or Postgres) and update `models/` accordingly.
- Add OpenAPI documentation and host it under `/docs`.
- Harden dependencies: run `npm audit` and propose safe updates.

Repository-specific notes for agents:
- Always read `documentation/*.md` and `.github/copilot-instructions.md` before changing code.
- Break changes into small steps and ask for confirmation before executing each one.
