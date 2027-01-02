# MN Hospital web

The website for MN Hospital: a public catalog and booking for patients, plus separate workspaces for doctors, receptionists and admins. Korean, English and Uzbek, light and dark.

[Live site](https://mnhospital.uz/) · [API](https://github.com/mukhammaddiyor01/mnhospital) · [Case study](https://mukhammaddiyor01.github.io/portfolio/#mn-hospital)

This is my own 2026 project, based on what I learned building a hospital system at Quantum Labs. No company code is used. It is a demo: the data is for demonstration and payments run in the Eximbay sandbox.

![Home page](docs/images/home.jpg)

![Doctor search](docs/images/doctors.jpg)

## What's inside

- Booking: pick a service, a doctor and a free time, check the price, then pay by cash or test card
- Doctor panel with the appointment queue, reports and working hours
- Reception panel with check-in and tasks
- Admin panel for accounts, services, promo codes and articles
- Chat between patients and staff over WebSocket
- An assistant that answers from the public doctor and service lists

The React Native app lives on the [`mobile`](https://github.com/mukhammaddiyor01/mnhospital-next/tree/mobile) branch and talks to the same API.

## Stack

Next.js (Pages Router), TypeScript, Apollo Client, React Query, Sass.

## Running it

Start the [API](https://github.com/mukhammaddiyor01/mnhospital) first. It listens on port 2001.

```bash
npm ci
cp .env.example .env.local
npm run dev                 # http://localhost:2002
```

Use `PORT=4005 npm run dev` for another port. In Docker Compose the container listens on 4002 and is mapped to 2002.

## Checks

GitHub Actions runs the type check, the build and a set of scripts in `scripts/verify-*.cjs` on every push. The longer notes are in `docs/`: [sessions](docs/AUTH_SESSIONS.md), [release, HTTPS and rollback](docs/PRODUCTION_RELEASE.md), [walkthrough](docs/PORTFOLIO.md).
