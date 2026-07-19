# RBAC System

A production-oriented user-management and role-based access-control application. It uses a Next.js App Router client and an Express/MongoDB API arranged as independently deployable workspace packages.

## Architecture

- `frontend/`: feature-first Next.js application. Authentication state contains only user metadata and permissions; the session token is never exposed to application JavaScript.
- `backend/`: layered Express application: routes -> validation -> authentication/authorization -> controller -> service -> repository -> MongoDB.
- `docs/`: operational and API notes.

Roles carry permissions and users carry role references. The API derives permissions at login, signs them into a short-lived JWT, and sets that token as an `HttpOnly`, `SameSite=Lax` cookie. The authorization middleware validates the cookie and enforces a permission per route.

## Quick Start

1. Copy `backend/.env.example` to `backend/.env` and set a strong `JWT_SECRET`: `cp backend/.env.example backend/.env`.
2. Install dependencies: `npm install`.
3. Start MongoDB: `docker compose up mongo -d`.
4. Seed default roles and an administrator: `npm run seed --workspace=backend`.
5. Start both applications: `npm run dev`.

The client is served at `http://localhost:3000`, the API at `http://localhost:4000/api/v1`, and interactive API documentation at `http://localhost:4000/api/docs`.

Default local seed credentials are `admin@example.com` / `AdminPassword123!`. Override `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` when seeding outside local development.

## API

| Method | Endpoint | Permission |
| --- | --- | --- |
| POST | `/auth/login` | Public |
| POST | `/auth/logout` | Public |
| GET | `/users` | `users:read` |
| POST | `/users` | `users:create` |
| DELETE | `/users/:id` | `users:delete` |
| POST | `/roles/assign` | `roles:assign` |
| GET | `/me` | Authenticated |
| GET | `/me/permissions` | Authenticated |

All successful API responses expose their payload under `data`. Failures use `{ error: { code, message, details? } }`. Detailed schemas, examples, auth requirements, and response statuses are available in Swagger.

## Quality Commands

```bash
npm run lint
npm run build
npm run format
```

The Docker Compose stack launches MongoDB, backend, and frontend together. Before production deployment, configure a non-default JWT secret, production client origin, HTTPS, MongoDB credentials, and a durable centralized log transport.

The frontend build sets `NEXT_IGNORE_INCORRECT_LOCKFILE=1`. This works around a Next.js 15 false-positive for npm workspaces: npm hoists the platform SWC packages to the root lockfile while Next incorrectly looks beneath the frontend workspace. It does not disable SWC or change the runtime compiler.
