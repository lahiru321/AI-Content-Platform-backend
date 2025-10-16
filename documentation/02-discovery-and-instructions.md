# 02 - Discovery & instruction files

What I did:
- Searched the repository for existing agent instruction files (like `.github/copilot-instructions.md`, `AGENT.md`, `AGENTS.md`, `CLAUDE.md`, and top-level `README.md`).
- Found and read `.github/copilot-instructions.md` before making edits. Its key rules are:
  - Read `documentation/` `.md` files first.
  - Break tasks into clear steps and get confirmation before running them.
  - After executing a step, stop and get confirmation before continuing.

Actions taken:
- Preserved the existing `.github/copilot-instructions.md` content.
- Created `documentation/README.md` to capture layout, run commands, and conventions.

Notes for future agents:
- Always read `documentation/*.md` before making changes. This file documents that requirement and why it exists.
