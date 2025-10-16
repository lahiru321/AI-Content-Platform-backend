# 04 - Restructure app (routes/controllers/models/middleware)

Summary:
- Organized the Express app into common folders and added minimal implementations to illustrate the structure.

Files added:
- `src/routes/hello.js` — defines route paths and maps to controller functions.
- `src/controllers/helloController.js` — handler functions for the hello routes.
- `src/models/exampleModel.js` — an in-memory model used by the controller.
- `src/middleware/logger.js` — simple request logging middleware.
- `src/index.js` — updated to mount middleware and routes, add a health endpoint, static `/docs`, and an error handler.

Conventions:
- Keep controllers focused on request orchestration; business logic should live in models/services.
- Use CommonJS (`require`/`module.exports`) to match existing code.
