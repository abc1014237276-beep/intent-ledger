# Acceptance Criteria

## Functional Behavior

- [ ] User can register with a valid email and password (min 8 characters)
- [ ] User receives a 400 error with clear message if email is already taken
- [ ] User receives a 400 error with clear message if email format is invalid
- [ ] User receives a 400 error with clear message if password is too short
- [ ] User can log in with correct credentials and receive a session cookie
- [ ] User receives a 401 error with clear message if credentials are incorrect
- [ ] User can log out and session cookie is cleared
- [ ] Protected endpoints return 401 if user is not authenticated

## Edge Cases

- [ ] Login with non-existent email returns 401 (not 404, to prevent user enumeration)
- [ ] Multiple failed logins are rate-limited and return 429
- [ ] JWT expiry correctly invalidates the session
- [ ] Case-insensitive email lookup works correctly

## Security / Privacy

- [ ] Passwords are stored as bcrypt hashes (never plaintext)
- [ ] JWT is stored in httpOnly cookie (not accessible via JavaScript)
- [ ] Login endpoint has rate limiting applied
- [ ] API does not leak whether an email exists in error messages

## Performance

- [ ] Registration endpoint responds in < 500ms under normal load
- [ ] Login endpoint responds in < 500ms under normal load

## Manual Verification

- [ ] Register with a new email and confirm login works
- [ ] Try to register with the same email twice and confirm error
- [ ] Log in with wrong password and confirm error
- [ ] Log out and confirm protected route returns 401
- [ ] Wait for JWT expiry (or manually expire) and confirm session is invalid
