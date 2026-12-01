# Day 11 - Security Checklist

- [x] Passwords hashed using bcrypt
- [x] Passwords are not returned in API responses
- [x] Parameterized SQL queries used
- [x] JWT used for authentication
- [x] JWT expiry configured
- [x] JWT secret stored in environment variables
- [x] Protected endpoint requires authentication
- [x] Role-based authorization implemented
- [x] Public registration assigns user role only
- [x] .env excluded from Git
- [x] Invalid credentials return an error
- [x] Unauthorized admin access returns 403

## Security Notes
Never commit passwords, JWT secrets, or authentication tokens.
Use HTTPS in production and keep dependencies updated.
