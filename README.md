# keycard-portal
Åtkomstportal med tillfälliga nycklar – gruppprojekt DSOHT26

A self-service application where developers request
temporary access to systems.

Platform Engineers can approve or reject requests.

## Technology Stack

- Node.js
- Express
- SQLite
- Git and GitHub

## Prerequisites

- Node.js LTS
- npm
- Git
- WSL2 with Ubuntu (recommended for Windows users)

## Installation

1. Clone the repository:

   git clone https://github.com/DSOHT26-DevSecOps/keycard-portal.git

2. Enter the project directory:

   cd keycard-portal

3. Install backend dependencies:

   cd backend
   npm install

4. Configure environment variables:

   cp ../.env.example ../.env

5. Start the backend:

   npm start

## API Health Check

GET /api/health

## User Roles

Developer:
- Log in
- Submit access requests
- View request status

Platform Engineer:
- Review requests
- Approve requests
- Reject requests

## Security

Never commit .env files, credentials,
database files containing sensitive data,
or access tokens.

## Team

Four developers.

## Sprint 1

Foundation and Request Management.

## Sprint 2

Temporary Key Management

## Sprint 3

Security + DevSecOps

## Project Folder Structure

keycard-portal/
│
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── admin.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── login.js
│       ├── dashboard.js
│       └── admin.js
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── database/
│   │
│   ├── tests/
│   └── package.json
│
├── .github/
│   └── workflows/
│
├── Dockerfile
├── docker-compose.yml
├── .gitignore
└── README.md