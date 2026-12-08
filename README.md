# keycard-portal

A self-service access portal with temporary keys for a platform team.

Developers request time-limited access to a system, a platform engineer approves or denies the request, and an approved request produces a temporary key that is shown once, stored only as a hash, and stops working automatically when it expires or is revoked.

This is the group project for the course DevSecOps med säkerhetsinriktning (DSOHT26, NBI/Handelsakademin). All data in this repository is synthetic.

## Team

- Qandeel Javed
- Karlos Massoudi
- Kabir Bhuiyan
- Minerva González

## Status

Early stage. This README will evolve as requirements, architecture decisions and the pipeline take shape.

## Project proposal

This section reproduces the project proposal as submitted. It is the baseline for scope and will be refined during the course.

### What we want to build and who it is for

An access portal with temporary keys, a self-service system for a platform team. Developers request access to a system for a limited time and write a short justification. A platform engineer approves or denies the request. When a request is approved, the developer receives a temporary key that is shown only once and stored securely (hashed) in the database. The key stops working automatically when its time has expired, or when a platform engineer revokes it. The key grants access to a demo endpoint inside the application, backed by synthetic data.

The application is intended for developers and platform engineers in a platform team.

### User roles and access rules

Developer:
- Logs in and creates access requests.
- Sees only their own requests and keys.
- Can end their own key early.

Platform engineer (admin):
- Sees all requests and approves or denies them.
- Revokes keys and removes access to a system.
- Reads the log of all events.

Examples of what a user must not be able to do:
- Developer A cannot see or use developer B's requests or keys (ownership control).
- A developer cannot approve requests or reach admin functions (role control).
- Nobody, including a platform engineer, can approve their own request.
- Nobody can modify or delete the log.

The backend enforces all of these rules. The frontend is never trusted to do so.

### Data to protect

- Keys (shown once, stored hashed).
- Requests and their justifications.
- User credentials (passwords stored hashed).
- The event log.

Only synthetic test data is used.

### Features

Initial scope:
- Log in with different roles.
- As a developer, request temporary access to a system with a justification and a time limit.
- As a developer, see only my own requests.
- As a platform engineer, approve or deny a request (never my own).
- Create a temporary key that is shown once and expires automatically.
- Revoke a key.
- As a platform engineer, read a log of all events.

Planned in phases: the request and approval flow first, then the key lifecycle, and an incident exercise ("a key has leaked") in sprint 3.

Deferred: email notifications, automatic leak detection for keys, a read-only auditor role, more than a couple of test systems, and a polished frontend.

### Technology

| Area | Choice |
|---|---|
| Frontend | HTML, CSS and JavaScript (simple, separate from the backend) |
| Backend | Node.js with Express |
| Communication | REST API |
| Database | SQLite |
| Authentication | An established, well-tested library with hashed passwords; no custom cryptography |
| Pipeline and operations | GitHub Actions, Docker and Docker Compose |
| Pipeline security | Tests (including access tests where users must be denied), CodeQL, Dependabot, secret scanning, Trivy and ZAP, introduced incrementally across sprints |
| Logging | Structured logs for approvals, denials, revoked keys and denied access attempts |

## Roadmap

| Phase | Period | Focus |
|---|---|---|
| Sprint 1 | 8 December to 20 January | Request and approval flow, ownership and role rules, first CI workflow with tests and a first security check |
| Sprint 2 | 27 January to 10 March | Temporary key lifecycle, threat modelling, container hardening, security testing |
| Sprint 3 | 17 March to 7 May | Monitoring, incident exercise, safe change and release, final delivery |

## Contributing

- All changes go through a pull request. Direct pushes to `main` are not allowed.
- Every pull request needs at least one approving review from another team member.
- Keep pull requests small and focused.
- Commit messages are written in English, in the imperative mood, for example `Add request validation`.
- Never commit secrets, tokens, passwords or real personal data.
- Use synthetic data only.

## Getting started

To be added once the first version of the application is runnable.

## License

To be decided.
