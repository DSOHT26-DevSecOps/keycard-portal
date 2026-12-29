# Keycard Portal API Documentation

## Base URL

http://localhost:3000/api

## Authentication

POST /api/auth/login

## Health Check

GET /api/health

## Access Requests

POST /api/requests

GET /api/requests/my

## Admin Operations

GET /api/admin/requests

PATCH /api/admin/requests/:id/approve

PATCH /api/admin/requests/:id/reject

## User Roles

- developer
- admin

## Request Status

- Pending
- Approved
- Rejected
