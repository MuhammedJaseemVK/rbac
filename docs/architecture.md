# Architecture Notes

## Backend boundaries

Controllers translate HTTP requests to service calls and serialize HTTP responses. Services own business rules such as self-deletion prevention and role existence checks. Repositories are the only layer coupled to Mongoose queries. Route modules declare validation and permission policy close to the endpoint.

The application composition root is `backend/src/app.ts`. It creates the concrete repositories and injects them into services and controllers. This makes services independently unit-testable by passing repository fakes.

## Authentication

`POST /auth/login` validates the request, compares a bcrypt hash, calculates the user’s effective permissions from their roles, and signs a JWT. The JWT travels only as the `accessToken` HttpOnly cookie. The frontend Axios instance sends cookies via `withCredentials`; Zustand stores no secret or token.

For cross-site deployments, switch cookie `sameSite` to `none`, require `secure`, configure the exact CORS origin, and add CSRF protection. Same-site deployment is intentionally the default for the supplied local stack.

## Authorization

Permissions are intentionally granular rather than treating the `admin` role name as a special case. This lets a professional team introduce roles such as support administrator without changing authorization code. The supplied seed roles are `admin` (all permissions) and `user` (profile-only access).
