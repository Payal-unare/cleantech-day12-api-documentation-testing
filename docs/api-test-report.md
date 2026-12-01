# Day 11 - API Test Report

## Project
CleanTech Authentication and Authorization API

## Test Results

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| PostgreSQL Health Check | 200 OK | 200 OK | PASS |
| User Registration | 201 Created | Registration successful | PASS |
| User Login | 200 OK | Login successful with JWT | PASS |
| Protected Endpoint | 200 OK with valid token | 200 OK | PASS |
| Admin Endpoint as User | 403 Forbidden | Access denied | PASS |

## Conclusion
Authentication and authorization endpoints were tested successfully using Postman.
