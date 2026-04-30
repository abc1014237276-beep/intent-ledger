# Implementation Plan

## Approach

Implement a standard JWT-based authentication system:

1. Add `users` table to PostgreSQL with `id`, `email` (unique), `password_hash`, `created_at`
2. Create `POST /auth/register` endpoint
3. Create `POST /auth/login` endpoint
4. Create `POST /auth/logout` endpoint
5. Create `GET /auth/me` endpoint (returns current user)
6. Add `authenticate` middleware that validates JWT from cookie
7. Apply middleware to all protected routes

JWT will be signed with `HS256` and stored in a `session` httpOnly cookie.

## Files / Modules Likely Affected

- `src/db/migrations/002_create_users.sql` — new migration
- `src/db/schema.ts` — add User type
- `src/routes/auth.ts` — new file with auth routes
- `src/middleware/authenticate.ts` — new JWT validation middleware
- `src/app.ts` — register auth routes and apply middleware
- `package.json` — add `bcrypt`, `jsonwebtoken` dependencies

## Data Model Changes

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX users_email_idx ON users (lower(email));
```

## API / Contract Changes

New endpoints:

- `POST /auth/register` — `{ email, password }` → `201 { id, email }`
- `POST /auth/login` — `{ email, password }` → `200 { id, email }` + sets cookie
- `POST /auth/logout` — → `200 {}` + clears cookie
- `GET /auth/me` — → `200 { id, email }` (requires auth)

See `contracts/` for full OpenAPI schemas.

## Migration Plan

No migration needed for existing data — this is a new table.

## Risks

- bcrypt is CPU-intensive. High traffic could cause slow responses. Consider a worker pool if needed.
- JWT secret must be stored securely in environment variables. Document this clearly.

## Rollback Plan

If rollback is needed:
1. Revert the migration: `DROP TABLE users;`
2. Remove the auth routes and middleware
3. Re-deploy the previous version
