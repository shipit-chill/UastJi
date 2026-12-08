# Security policy

## Supported versions

The `main` branch is the only supported version. Security fixes are released
from it; older branches and forks are not maintained.

## Reporting a vulnerability

Please do not open a public issue for security problems.

Send a private report to the repository owner with:

- a short description of the issue;
- steps to reproduce it;
- the affected route, action or module;
- the potential impact and any suggested fix.

You will get an acknowledgement as soon as possible. Please give the owner a
reasonable amount of time to fix the issue before publishing details.

## Scope

In scope:

- authentication and session handling;
- authorization and access to another user's clients, memberships, sessions or
  notifications;
- exposure of secrets or personal data;
- email sending and cron endpoints;
- injection, XSS, CSRF and open redirects.

Out of scope:

- issues that require access to the production database or hosting account;
- reports from automated scanners without a reproducible scenario;
- missing headers or rate limits without a concrete exploit path.
