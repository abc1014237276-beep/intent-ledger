# Tasks

## Phase 1: Preparation

- [x] Review spec.md
- [x] Review acceptance.md
- [x] Identify affected files
- [x] Add `bcrypt` and `jsonwebtoken` to package.json
- [ ] Write OpenAPI contract in contracts/auth.yml

## Phase 2: Implementation

- [x] Create database migration for `users` table
- [x] Add User type to `src/db/schema.ts`
- [ ] Implement `POST /auth/register` endpoint
- [ ] Implement `POST /auth/login` endpoint
- [ ] Implement `POST /auth/logout` endpoint
- [ ] Implement `GET /auth/me` endpoint
- [ ] Create `authenticate` middleware
- [ ] Apply `authenticate` middleware to protected routes
- [ ] Add rate limiting to login endpoint

## Phase 3: Tests

- [ ] Add unit tests for password hashing utility
- [ ] Add unit tests for JWT generation and validation
- [ ] Add integration tests for all auth endpoints
- [ ] Add integration tests for protected route behavior
- [ ] Verify all acceptance criteria are covered

## Phase 4: Review

- [ ] Confirm implementation matches spec.md
- [ ] Confirm behavior matches acceptance.md
- [ ] Update decisions.md if architecture changed
- [ ] Run `intent check` locally
- [ ] Run full test suite
