# Security

2026-12-10 session switch race: The previous controller kept one global pending refresh across account changes, and late SecureStore writes/clears could race with a replacement login. Refresh now shares a promise only within its session generation, storage operations are serialized, and stale refresh/restore completions cannot replace or clear the new session. Synthetic delayed two-account regressions pass. This does not validate real backend rotation, device persistence, or an installed account switch; use isolated disposable accounts for those gates.

2026-12-10 auth form guard: Rapid sign-in taps are now rejected synchronously before a second login request can start from the same mounted form. Login and registration fields and the alternate route action are disabled while a request is pending, so the visible form cannot change the submitted identity mid-request. This is a client interaction guard only; server authentication, throttling, signup uniqueness, and native session validation remain authoritative. The change has not been installed on a device.

2026-12-09 connected build boundary: The API-free preview could not authenticate. A separately built local test APK embeds only the public production GraphQL and asset URLs and is Git-ignored; no credential was packaged by the build or sent by the assistant. It is now installed on the Android test phone. The user reported signing in personally, and My page displayed private content; no controlled session or ownership check was performed. Signup submission would reach the live backend and create an account. Do not use real patient details for testing. The backend `develop` source redacts duplicate signup values, but the deployed revision is unverified; native signup cookie isolation also remains unverified on an installed app. Keep this as a test build, not a clinical or production release.

2026-12-09 dependency and APK preflight: The previous exact pins are now affected by [cross-spawn GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) and [minimatch GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w). Root overrides and the npm lockfile now resolve 7.1.1 and 11.0.10; a clean temporary install reported zero vulnerabilities. The local Android test APK came from a Git archive with no `.env.local`, and exact production API/asset URL strings were absent from its zip entries. This byte check is not a complete network/privacy audit. The APK uses a generated Android debug signing key, so it is for this device test only. It is Git-ignored; do not distribute it as a production or EAS-signed build.

2026-12-07 preview APK boundary: `apps/mobile/eas.json` sets empty public API/asset URLs and uses the `preview` environment. Local `.env.local` is ignored by the root `.gitignore`; no `.easignore` override was added. This prevents the checked-in build profile from intentionally targeting live patient data, but only an inspected EAS upload archive and built binary can confirm what a cloud build actually contains. Keep Expo login and signing credentials outside Git, and use disposable identities when an isolated test API is later configured.

2026-12-06 private mobile session binding: My page reads, appointment cancellation, and checkout reads/actions now request access through `accessTokenFor(patientId)` and handle rejected credentials with `expireIfPatient(patientId)`. A late rejection from an old patient's request cannot clear a newly selected patient's native session. The server still checks ownership and payment/appointment rules; the client binding does not grant authority. Account switch during an already submitted mutation and private response display still need installed-device checks with disposable accounts.

Card-payment handoff review (2026-12-05): the current Eximbay integration is sandbox-only and uses the web JavaScript SDK. Backend verification and a conditional pending-to-paid update own the result; a browser return or future app link must never mark an order paid. There is no authenticated native launch contract or verified app return today. A future handoff needs a short-lived, single-use, patient-bound launch capability; approved HTTPS destinations; no native bearer/refresh credential or clinical data in URLs; and a fresh owner-scoped checkout read after return. Keep provider credentials, card fields, and gateway callbacks outside the React Native view. See `BACKEND_CONTRACT.md` for source evidence and open gates.

Native registration sends only the four patient signup fields to the HTTPS GraphQL endpoint with `credentials: omit` and requests no native session token. It never logs form values or response errors, and does not auto-retry an uncertain create. The existing GraphQL signup interceptor still creates a browser refresh cookie. Installed Expo 58.1.1 source forwards `omit` and disables cookie handling on Android and iOS, but the disposable Android probe ended before its result was visible when ADB disconnected. Confirm cookie isolation on both native platforms before release, or introduce a backend native signup route that issues no browser cookie. The backend `develop` branch now logs only a duplicate error code/name, but the deployed revision and runtime logs still need verification. Registration success is not native authentication; the existing native login must verify credentials and store its refresh credential in SecureStore.

## Dependency review — 2026-12-03

The npm lockfile now resolves `minimatch` 11.0.8 and `cross-spawn` 7.1.0 through exact root overrides. These address the current minimatch pattern/escape advisories and the cross-spawn Windows batch-file command injection advisory without downgrading Expo. Expo and Expo Router moved to their SDK-recommended patch versions, 58.1.1 and 58.0.34. Node 22.20.0 `npm ci` and `npm audit --omit=dev --audit-level=moderate` passed with zero reported production vulnerabilities. This is dependency evidence only; it does not establish backend, device, or deployed security. Review the overrides against future upstream dependency ranges before removing them.

Phone editing uses the server's PATIENT guard and token-derived owner. The GraphQL input `_id` is required by the existing schema but explicitly ignored by the resolver for authority. `accessTokenFor` checks the expected patient and session generation before sending the mutation, so a delayed refresh cannot turn an old view's request into a write by a newly signed-in patient. `expireIfPatient` does not clear a different patient's session after an old request fails. No phone value, GraphQL variables, or raw server error is logged.

The previous registration button opened `/account/join` in Expo WebBrowser; that path was replaced by the native form after the Android Expo Go return-flow check. Card payment and social login still require separate handoff and return-flow reviews.

Store mobile credentials only in Expo SecureStore. Never log tokens, passwords, patient/staff details, GraphQL variables, or raw server errors. Public API URL alone may be exposed through `EXPO_PUBLIC_`; private keys stay on the server or deployment storage. Notifications must use generic text without clinical details. Wipe owned private caches on account switch/logout. The historical credential finding and release restrictions remain documented in `docs/SECURITY_AUDIT.md`.

Do not add a mobile auth provider merely because SecureStore is installed. First verify whether the backend can rotate and revoke a native refresh credential without relying on browser HttpOnly cookie behavior. On terminal rejection, clear the correct account's credential and private cache; on temporary network failure, keep a retryable state without exposing the error body. Background notifications may identify an action generically but must not include diagnosis, treatment, report, or patient identity.

The backend `codex/native-patient-session` draft binds patient refresh/logout to a signed prior access JWT, uses HMAC-keyed shared login counters, bounds native bodies/proxy trust, rejects production HTTP, and is disabled by default. Keep it off until the remaining persistence, ingress, and device controls in `NATIVE_SESSION_DESIGN.md` are verified; a native-facing route is still callable by an untrusted client with stolen credentials.

## Threats and required checks

| Threat | Boundary and check |
| --- | --- |
| Wrong account sees private data | Derive role/profile from verified session on server; scope service queries; clear client cache and reject late responses on identity switch. |
| Lost or copied device credential | Native refresh must rotate and revoke server-side; store it in SecureStore only; test logout, expiry, replay, and reinstall behavior. |
| Network disclosure | Require HTTPS for mobile API URLs outside an explicitly controlled development setup; never embed private credentials in the URL or `EXPO_PUBLIC_` variables. |
| Sensitive logs or notifications | Do not log tokens, GraphQL variables, raw error payloads, patient/staff/clinical details; use generic push text. |
| Duplicate booking or payment | Preserve server-owned idempotency, ownership, price, availability, and status transitions; client retries must not create a second effect. |
| Supply-chain or release drift | Review dependencies and lockfile, run secret/dependency scans and role smoke checks, verify the deployed commit and rollback path. |

Review these against the actual backend and deployment; a UI check alone cannot prove them. Privacy data handling is recorded in `PRIVACY.md`.

The public mobile service adapter now rejects missing or malformed API URLs, plain HTTP, embedded username/password, URL query parameters, and fragments. This is a client configuration guard; HTTPS certificate and backend authorization still require deployment/device verification.

Public catalog requests are also bounded to 15 seconds and settle into a generic unavailable state on timeout. The adapter does not log request variables, endpoint response bodies, or raw transport errors; a caller abort is forwarded without converting it into a user-visible error.

The anonymous catalog parser rejects invalid page inputs and lists larger than its fixed ten-row contract. This limits malformed public responses before UI rendering; it does not replace backend publication or authorization controls.

The adapter replaces malformed JSON and GraphQL/HTTP failure details with fixed generic errors before the view-model handles them. It selects only anonymous catalog fields and sends no credential, role, patient, or staff identifier.

## Mobile supply-chain hardening — 2026-11-28

Expo 58.1.0 currently brings `@expo/fingerprint` 0.22.0, whose declared `minimatch` range still accepts the vulnerable 10.2.6 release from GHSA-g3hv-75wg-m249. The root npm override pins `minimatch` 11.0.1, the patched release. Keep this override exact and remove it only after Expo's compatible dependency range resolves to a patched version and the same fingerprint, build, export, and audit gates pass.

The project requires Node 22, which satisfies the patched package engine. CI now fails for moderate-or-higher production dependency advisories. This closes the confirmed availability advisory in the tested dependency tree; it does not replace device, deployment, API authorization, or privacy review.
