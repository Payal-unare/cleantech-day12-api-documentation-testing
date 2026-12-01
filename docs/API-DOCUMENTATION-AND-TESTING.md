# Day 12 - API Documentation and Testing

## Project Overview
This project improves backend predictability through API documentation, input validation, pagination, and automated testing.

## Technologies
- Node.js
- Express.js
- PostgreSQL
- OpenAPI 3.0
- Swagger UI
- Jest
- Supertest
- JSON Web Tokens

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API welcome |
| GET | /api/health | Database health |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/protected | Authenticated route |
| GET | /api/admin | Admin-only route |
| GET | /api/users?page=1&limit=10 | Paginated users |
| GET | /api/users/:id | Retrieve user by ID |

## Pagination
The users endpoint supports:
- page: page number, minimum 1, default 1
- limit: records per page, minimum 1, maximum 100, default 10

## Validation and Error Responses
- 200: Successful request
- 201: Resource created
- 400: Invalid input
- 401: Authentication required
- 403: Insufficient permissions
- 404: Resource not found
- 409: Duplicate email
- 500: Internal server error

## Authentication
Protected routes use JWT Bearer token authentication.
User listing and individual user retrieval require the admin role.

## Swagger Documentation
Start the API and visit:
http://localhost:5001/api-docs

## Automated Testing
Testing framework: Jest and Supertest.
Database queries are mocked in automated tests.

Run tests:
npm test

## Test Coverage
Tests include:
- API welcome response
- Swagger documentation access
- Unknown endpoint
- Missing registration fields
- Short password
- Missing login credentials
- Missing authentication token
- Invalid pagination
- Invalid user ID
- Missing user resource
- Successful pagination
- Invalid email

## Learning Outcomes
- Documented API request and response contracts
- Added input validation
- Implemented pagination
- Documented endpoints using OpenAPI
- Created automated API tests
- Verified invalid input and missing-resource behavior
