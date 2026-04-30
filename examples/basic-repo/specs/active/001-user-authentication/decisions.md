# Decisions

## Decision Log

### Decision 1: Use JWT + httpOnly cookies instead of sessions

## Context

We needed to choose between server-side sessions (stored in Redis or the database) and stateless JWTs stored client-side.

## Decision

Use JWTs stored in httpOnly cookies. JWTs are stateless, which means the server doesn't need to store session data. The cookie is httpOnly to prevent XSS attacks from accessing the token via JavaScript.

## Alternatives Considered

- **Server-side sessions with Redis**: More control over invalidation, but adds Redis as a dependency. Overkill for current scale.
- **JWTs in localStorage**: Simpler client-side code, but vulnerable to XSS attacks. Rejected.
- **Server-side sessions in PostgreSQL**: Avoids Redis, but requires additional queries on every request. Deferred to later if needed.

## Consequences

- Sessions cannot be instantly revoked (no server-side state). This is acceptable for MVP — we'll add a token blocklist later if needed.
- JWT secret must be rotated carefully. Loss of secret = all sessions invalidated.

---

### Decision 2: Use bcrypt for password hashing

## Context

We needed a password hashing algorithm.

## Decision

Use `bcrypt` with a cost factor of 12. This is industry standard, widely supported, and has good resistance to brute-force attacks.

## Alternatives Considered

- **Argon2**: Better theoretical security but less widely supported. Deferred for a future upgrade.
- **SHA-256**: Not suitable for password hashing (too fast). Rejected.

## Consequences

- bcrypt is CPU-bound. High concurrency could cause latency issues. Accept this risk at current scale.
