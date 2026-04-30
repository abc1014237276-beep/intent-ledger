# Test Plan

## Automated Tests

- [ ] Unit tests for `hashPassword` and `verifyPassword` utilities
- [ ] Unit tests for JWT generation (`createToken`) and validation (`verifyToken`)
- [ ] Integration test: `POST /auth/register` with valid data → 201
- [ ] Integration test: `POST /auth/register` with duplicate email → 400
- [ ] Integration test: `POST /auth/register` with invalid email → 400
- [ ] Integration test: `POST /auth/register` with short password → 400
- [ ] Integration test: `POST /auth/login` with correct credentials → 200 + cookie
- [ ] Integration test: `POST /auth/login` with wrong password → 401
- [ ] Integration test: `POST /auth/login` with unknown email → 401
- [ ] Integration test: `POST /auth/logout` → 200 + cookie cleared
- [ ] Integration test: `GET /auth/me` with valid session → 200
- [ ] Integration test: `GET /auth/me` without session → 401
- [ ] Integration test: rate limiting on login endpoint → 429 after threshold

## Manual Tests

- [ ] Register, log in, and log out in a real browser
- [ ] Verify httpOnly cookie is set (not accessible via `document.cookie`)
- [ ] Verify session expires after 24 hours

## Not Tested

- Email verification flow — out of scope for this intent (deferred to post-MVP)
- Password recovery flow — out of scope for this intent
- Admin user management — out of scope for this intent
