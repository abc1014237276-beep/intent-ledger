# 001 User Authentication

## Problem

Users currently have no way to create accounts or log in to my-app. All features are accessible without authentication, which means there is no personalization, no data ownership, and no security boundary.

## Goal

Implement a secure user authentication system that allows users to register, log in, and log out. Sessions should persist across browser refreshes using JWT tokens stored in httpOnly cookies.

## Non-goals

- OAuth / social login (planned for 002-oauth-login)
- Two-factor authentication (planned for 003-2fa)
- Password recovery (planned separately)
- Admin user management UI

## User Stories

### Story 1

As a new user, I want to create an account with my email and password, so that I can save my data and return to it later.

### Story 2

As a returning user, I want to log in with my email and password, so that I can access my personalized data.

### Story 3

As a logged-in user, I want to log out, so that my session is cleared and my account is protected on shared devices.

## Constraints

- Passwords must be hashed with bcrypt (cost factor >= 12)
- JWTs must expire after 24 hours
- httpOnly cookies must be used (no localStorage for tokens)
- Email must be validated (format check + uniqueness)
- Rate limiting must be applied to login endpoint (max 10 attempts per minute per IP)
- Must work with existing PostgreSQL setup
- API must return RFC 7807 Problem Details on errors

## Open Questions

- Should we support "remember me" (longer session TTL)? → Deferred to post-MVP
- Do we need email verification before login? → No, deferred to post-MVP
