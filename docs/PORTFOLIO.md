# MN Hospital walkthrough

A multilingual hospital booking application using Next.js Pages Router, React, TypeScript, Apollo GraphQL, NestJS and MongoDB. The existing clinical design and role boundaries are retained.

## Demonstration
1. Switch EN/KR/UZ and light/dark; compare service and doctor directories.
2. Filter services and paginate doctors. Open a profile and use its appointment link.
3. Select a service, available date and time. Show clinic time zone, break/room checks and price review. Use payment sandbox only.
4. Reload while signed in; log out and demonstrate that appointment selection clears.
5. Show patient, doctor, receptionist and admin workspaces with test accounts. Use synthetic data and redact personal details.
6. Read the visit guide and demonstrate authenticated private messaging from a doctor profile.

## Architecture and evidence
```mermaid
flowchart LR
  Patient[Patient browser] --> Next[Next.js Pages Router]
  Staff[Role workspaces] --> Next
  Next --> Apollo[Apollo authenticated requests]
  Apollo --> Guards[NestJS auth and role guards]
  Guards --> Services[Domain services and ownership checks]
  Services --> Mongo[(MongoDB)]
```

| Capability | Evidence to show |
| --- | --- |
| Sessions | `scripts/verify-auth-session.cjs`, `docs/AUTH_SESSIONS.md`, role-isolated refresh and logout |
| Booking | `verify-booking-submit.cjs`, `verify-booking-draft-reset.cjs`, service calendar and room validation |
| Public content | Live GraphQL catalog, service price/discount logic, real doctor pagination |
| Theme/localization | `verify-dark-contrast.cjs`, EN/KR/UZ dictionaries, visit guide |
| Deployment | Docker standalone image, CI quality gates, commit-aware health endpoint, TLS proxy configuration |

## Limits

This is a demo, not a clinic. Payments run in the Eximbay sandbox, the clinic address and contact details are placeholders, and the legal and refund texts have not been reviewed for real use.
