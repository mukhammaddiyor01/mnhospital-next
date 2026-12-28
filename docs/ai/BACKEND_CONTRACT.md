# Backend contract

## Mobile public chat credential boundary — 2026-12-13

Read-only backend `master` source review: `socket.gateway.ts` accepts a connection without a `token` query as Guest, saves and broadcasts general chat under the Guest name, and sends private message/read events only to verified participants. The focused `socket.gateway.spec.ts` guest and participant tests passed (8 tests). Mobile public chat now uses only `wss://{api host}/`; no patient token, role, or ID is sent. Signed-in mobile users therefore post as Guest and do not receive private socket events through this public chat. Direct patient-doctor messaging remains an authenticated GraphQL flow.

The existing web and backend authenticated socket contract still uses a token query. Authenticated mobile WebSocket identity would require a reviewed backend handshake contract that avoids credentials in URLs and preserves participant authorization. This change does not claim to fix web token handling or deployed proxy logging.

## Native card handoff audit — 2026-12-05

Read-only source review of the separate backend checkout at `master` commit `8d53363` and this monorepo's web/mobile checkout code:

| Step | Existing contract | Native consequence |
| --- | --- | --- |
| Choose payment | `chooseBookingPayment` requires PATIENT and resolves the order owner from the authenticated member. It accepts `EXIMBAY` only when online test mode is enabled, creates pending payment attempts, and reserves appointments. | Native currently invokes only the `CASH` choice. It must not invent an amount, provider result, or successful booking. |
| Prepare gateway | `prepareEximbayPayment(paymentId)` requires PATIENT, checks payment/order ownership, pending status, reservation, and `SANDBOX` mode, then returns `fgkey` and SDK payload. The web calls the Eximbay JavaScript SDK. | There is no server-issued native launch URL or native SDK contract. The current web payment page requires a browser PATIENT session; the SecureStore native credential does not create one. |
| Provider callback | Eximbay `return_url` and `status_url` point to backend routes. Backend verifies with Eximbay, compares stored order ID, amount, currency, transaction ID and final status, and changes a pending payment to PAID with a conditional update. | The provider callback, not an app redirect or URL parameter, is payment authority. Repeated callbacks should not settle twice. |
| Return | The backend return route redirects to the web result page. That page re-queries an owned payment under a web PATIENT session. | No verified app return link or session-independent handoff exists. The mobile checkout button therefore still opens the website; native payment remains gated. |

Before adding a native card action, design a backend-owned, short-lived, single-use handoff bound to the authenticated patient's pending payment. The backend must supply only an approved HTTPS launch target, retain Eximbay credentials and payment decisions, and handle the provider status callback idempotently. A verified app link may return the patient to the same order, but the app must re-query `getMyBookingCheckout` using its current native session and show the server status; a return link is never proof of payment. Define expiry, cancellation, account switch, multiple payment attempts, and closed/expired reservations before implementation. Validate the sandbox and both installed app platforms separately. Do not place a bearer token, refresh token, patient details, or clinical content in a URL or gateway log.

Eximbay's [current API reference](https://developer.eximbay.com/eximbay/api_list/reference.html) describes server-side verification of the status response and amount/currency matching. [Expo WebBrowser documentation](https://docs.expo.dev/versions/latest/sdk/webbrowser/) describes browser redirect behavior; it does not supply the missing backend payment handoff. This is a proposed native contract, not an implemented endpoint or a tested payment.

## Native patient registration — 2026-12-03

| Operation | Arguments and result | Role and authority | Failure and session boundary |
| --- | --- | --- | --- |
| `signup(input: MemberInput!) { _id }` | Only `memberFullName`, `memberPhone`, `memberNick`, `memberPassword`; returns created ID | Public; backend forces `PATIENT` and `PHONE`, validates inputs and unique username/phone | Duplicate or other GraphQL/transport failure is shown generically; response loss may mean creation succeeded. No automatic retry. `SessionLoginInterceptor` sets a browser refresh cookie and access token, neither used as a native session. Patient signs in through `/backend/mobile/session/login` afterward. |

The request uses HTTPS, `Apollo-Require-Preflight: true`, no `Origin`, and `credentials: omit`, matching the backend session request check. Contract source: backend `develop` member resolver/service/DTO and session interceptor. The backend `develop` source logs only duplicate error code/name rather than the duplicate value; deployment state is unverified. Installed Expo 58.1.1 source forwards `omit` to native fetch, where Android uses `CookieJar.NO_COOKIES` and iOS disables HTTP cookie handling. This source review does not prove the actual signup response is isolated on a device. The disposable Android cookie probe was inconclusive after ADB disconnected; no live signup mutation was sent.

## Registration handoff — 2026-12-02

The current web `signup(input: MemberInput!)` mutation creates a PATIENT account and starts a browser session via `SessionLoginInterceptor`. The backend `MemberInput` requires a 3–30 character nickname, 8–32 character password, and a validated phone; `member.service.ts` forces the PATIENT role. Its browser response does not provide the native refresh credential required by mobile session restoration. Mobile therefore opens the existing `/account/join` page in an Expo in-app browser and requires a separate native sign-in afterward. No browser cookie or signup response is imported into SecureStore. The backend's duplicate-account catch currently logs the raw exception message; review that logging before treating native signup or registration privacy as release-ready.

## Patient phone update — 2026-12-02

Backend `updateMember(input: MemberUpdate!)` requires a syntactically valid `_id` in the input, but `member.resolver.ts` deletes it and obtains the actual member ID from the authenticated PATIENT token. `member.service.ts` updates only allowlisted profile fields on an ACTIVE, non-deleted PATIENT row with validators enabled. The mobile request sends only the current verified session's ID and a normalized `memberPhone`, selecting only the returned `memberPhone`. Invalid format and duplicate numbers are rejected by the server; the app shows a generic failure and does not treat the request as saved. Source: backend `member.resolver.ts`, `member.service.ts`, `dto/member.update.ts`, and `member-contact.spec.ts` on local `master` (read only; that checkout has unrelated deleted test files).

The API is a separate NestJS GraphQL repository. Current browser auth uses a bearer access JWT and role-scoped HttpOnly refresh cookies. A patient-only native HTTP contract and shared login limits exist on the separate backend branch `codex/native-patient-session` through `1e0e7af`, disabled by default; they are not deployed or connected to mobile. Do not claim mobile login works or reuse browser session modules. Verify role selection, CSRF/origin behavior, and ownership checks before connecting authentication. Request-body role and patient IDs are never authority. See `docs/AUTH_SESSIONS.md` and `docs/ROLE_SESSIONS.md` for browser behavior.

## Native session audit — 2026-11-26

Read-only review of backend GitHub `master`/`develop` at `ea1601a` and its matching local checkout:

| Operation | Observed contract | Native implication |
| --- | --- | --- |
| Patient/doctor/receptionist/admin login | Each login uses `SessionLoginInterceptor`, returns an access token on the profile, and writes the refresh secret to a role-specific HttpOnly cookie. | The response does not provide a native refresh credential. |
| `refreshSession` | GraphQL response has only `accessToken`. It reads the refresh secret from `Cookie`; a role-selected request also requires the prior bearer access token. It rotates the cookie. | SecureStore alone cannot implement refresh. A native cookie mechanism and its behavior would need separate design and device tests. |
| `logoutSession` | With a role selector, bearer token identifies the session; the matching refresh cookie is cleared. Without a selector, it revokes a cookie credential and optionally the bearer session. | Native logout can revoke by bearer, but durable session restoration remains unresolved. |
| Session request check | Requires `Apollo-Require-Preflight: true`; a supplied `Origin` must be on the configured allowlist. | Native clients must not spoof a browser origin. Server rules remain authoritative. |
| Session lifetime | Access token is 15 minutes; refresh is bound to a 15-minute idle window and a 30-day absolute session. Reuse of an old refresh secret revokes the session. | Rotation must be serialized and persisted atomically. |

Source locations: backend `auth.resolver.ts`, `session.interceptor.ts`, `session-cookie.ts`, `auth.service.ts`, and `session-cookie.spec.ts` under `apps/mnhospital-api/src/components/auth/`. This is a source-code contract audit; no running API or device session was exercised.

**Decision:** Keep mobile login disabled until a supported native session contract is implemented and tested in the backend. A future design should give native clients a separate login/refresh/logout flow whose refresh secret is returned over HTTPS after server credential verification, rotated with the existing session ownership/replay checks, and held in SecureStore. A route or header cannot prove that a caller is native. Do not change the browser cookie flow or expose refresh secrets through the current browser GraphQL operations. Verify account switch, expired access, logout, replay, app restart, and terminal/network failure behavior before wiring UI.

The patient-first route, payload, ownership rules, and remaining exit tests are specified in `NATIVE_SESSION_DESIGN.md`. Route separation is not proof of native app identity; the server still authenticates every request. Local mock HTTP/GraphQL tests and API build passed, but no real API/database, public ingress, or device flow was exercised.

## Public services — 2026-11-26

The existing web `GetServices` operation calls `getServices(input: ServicesInquiry!)`. Backend resolver uses `WithoutGuard`; the service forces `serviceStatus: ACTIVE` even if search includes another status. The mobile request sends `{ page, limit: 10, search: {} }` and selects only `_id`, `serviceTitle`, `serviceDesc`, and `metaCounter.total`. It uses no actor or patient ID, credential, mutation, price, or booking calculation. The API URL is the public `EXPO_PUBLIC_API_URL`. Empty, malformed, HTTP, and GraphQL failure states are handled without displaying raw server errors. Source: backend service resolver/service/DTO and existing web service query, all reviewed at the current commits. No running API response was observed in this change.

Mobile requires this public URL to use HTTPS without embedded credentials, query parameters, or fragments. Development against a local HTTP API needs an explicitly configured HTTPS proxy or a separate reviewed development-only exception; production does not silently downgrade transport.

## Public catalog — 2026-11-28

2026-12-20 filter option review: backend GraphQL registers finite `ServiceType`, `DoctorSpecialty`, and `ArticleCategory` enums. Web and mobile now consume the same pure enum values from `packages/domain`; selecting one still sends the existing `serviceTypeList`, `docSpecialty`, or `articleCategoryList` filter and the server decides published matches. A read-only live query found 14 services (10+4), 16 doctors (10+6), and 7 articles (7+0), with no duplicate IDs across the checked pages. The second pages contained `OBSTETRICS_GYNECOLOGY`, `DENTIST`, and `PEDIATRICIAN`, which first-page-only mobile chips could not offer. This is public API evidence, not a device filter test.

Mobile calls six anonymous operations at `https://mnhospital.uz/graphql`: `getServices`/`getService`, `getDoctors`/`getDoctor`, `getArticles`/`getArticle`. Lists send `{ page, limit: 10, search: {} }`. Resolvers use `WithoutGuard`; the server filters ACTIVE services, public doctors and PUBLISHED articles, and records no view without a member. Selected fields are in `apps/mobile/src/features/catalog/catalogApi.ts`. Uploaded images are served under `https://mnhospital.uz/backend/uploads/...`, so mobile needs `EXPO_PUBLIC_ASSET_URL=https://mnhospital.uz/backend`. This supersedes the narrower field selection in the 2026-11-26 section.

| Operations | Arguments | Role / owner source | Server-owned decisions | Error cases |
| --- | --- | --- | --- | --- |
| `getServices`, `getDoctors`, `getArticles` | `input`: `page`, `limit`, `search` | None; anonymous | Publication/status filter, order, total | Invalid input returns `BAD_REQUEST` in `errors` |
| `getService`, `getDoctor`, `getArticle` | `serviceId`, `doctorId`, `articleId` | None; anonymous | Whether the record is publicly visible | A missing or hidden record returns `INTERNAL_SERVER_ERROR` "No data is found!" |

On 2026-11-28 a live `getService` with an unknown ID and a `getServices` with `page: 0` both returned HTTP 200 with an `errors` array. Mobile maps every error to one generic unavailable state, so a deleted record is not distinguished from an outage.

### Filters and related services — 2026-11-28

Anonymous list filters, verified against the live API: `getServices` `search.text` (server escapes it), `search.serviceTypeList`, `search.discountedOnly`, `search.memberId` (doctor); `getDoctors` top-level `docSpecialty` and `search.text`; `getArticles` `search.articleCategoryList` and `search.text`. `getRecommendedServices(serviceId, limit)` returns related ACTIVE services. The doctor and article resolvers pass `search.text` to `RegExp` unescaped; mobile escapes and caps it at 50 characters, but the backend should escape it too.

The mobile unified search uses these three existing anonymous `search.text` inputs without a new operation or identity field. The adapter still sends no cookie or Authorization header, and the server remains responsible for publication, matching, and totals. On 2026-12-28, the real mobile adapter returned nonempty first pages for all three kinds from the public HTTPS endpoint using a generic one-letter term; only result counts were recorded. This is a read-only API check, not device UI or production privacy validation.

## Mobile home and assistant — 2026-11-28

Added anonymous fields `serviceLikes`, `serviceViews`, `articleLikes`, and list ordering `sort` (`serviceViews`, `POINTS`, `createdAt`) with `direction: DESC`, matching the website home page. `askHospitalAssistant(input: { text, language })` is called anonymously with at most 1000 characters; only `status: READY` text is shown, other statuses map to fixed messages. Clinic time (`UTC+9`, `Asia/Seoul`) is fixed in the app, not read from settings.

2026-11-29: doctor queries also select the anonymous `docLikes` and `docViews` fields shown on the website's doctor cards.
Doctor queries also select `docPatients`, `docPoints`, `docFollowers` and `docFollowings`, shown on the doctor detail like the website. Comments, likes, follow and messages stay on the website.
The services list also sends `sort`/`direction` (`serviceRank`, `createdAt`, `servicePrice`, `serviceViews`) and `search.priceRange` as the website does. Mobile only validates the entered range; the server filters and orders.

## Mobile patient session and My page — 2026-11-29

| Operation | Arguments | Role / owner source | Server-owned decisions | Error cases |
| --- | --- | --- | --- | --- |
| `POST /backend/mobile/session/login` | `memberNick` (3–30), `memberPassword` (5–32) | Server verifies credentials and patient role | Tokens, expiry, patient ID, rate limit | 400/401 rejected, 429 limit, 404 flag off, 403 transport |
| `POST .../refresh`, `.../logout` | `refreshToken`, `previousAccessToken` | Server session record | Rotation, replay revocation | 400/401 sign in again |
| `getMyMemberProfile` | none | Bearer access token | Identity | GraphQL error `code: UNAUTHENTICATED` |
| `getMyAppointments` | `input: { page: 1, limit: 10 }` | Bearer access token; no patient ID sent | Ownership, list, total | Same |

Success status is 201. Requests send no cookies or `Origin`. Source: backend `native-patient-session.controller.ts`, `auth.guard.ts`, `appointment.resolver.ts` on local `develop`. The live login route returned 404 on 2026-11-29 (flag off).

## Mobile booking — 2026-11-29

| Operation | Arguments | Role / owner source | Server-owned decisions | Error cases |
| --- | --- | --- | --- | --- |
| `getAvailableDoctorDates` / `Slots` | `serviceId`, `doctorId`, `month` or `date` | Public query; sent with the patient token | Availability | Generic retry |
| `createAppointmentBooking` | `serviceId`, `doctorId`, `requestedStartAt`, `patientNote?`, `idempotencyKey` (8–100) | PATIENT; patient from token | Slot check, price, total, order; a repeated key returns the same order | Unavailable slot, reused key for another visit |
| `getMyBookingOrders` | `{ page: 1, limit: 10 }` | PATIENT; patient from token | Ownership, status, amount | Generic retry |

A created order is `PENDING`; payment choice (`chooseBookingPayment`) is not in mobile and opens `/booking/{id}/payment` on the website. Source: backend `checkout.resolver.ts`, `checkout.service.ts` on `develop`.

## Mobile checkout — 2026-11-30

| Operation | Arguments | Role / owner source | Server-owned decisions | Error cases |
| --- | --- | --- | --- | --- |
| `getMyBookingCheckout` | `bookingOrderId` | PATIENT; order checked against token | Amounts, discounts, payments, appointments | Generic retry |
| `chooseBookingPayment` | `bookingOrderId`, `paymentProvider: CASH` | PATIENT; same | Payment record, appointment scheduling | Closed order, taken slot |
| `applyBookingPromoCode` | `bookingOrderId`, `promoCode` or null | PATIENT; same | Eligibility, discount, total | Invalid or locked code |

Eximbay card payment is not sent from mobile; it opens `/booking/{id}/payment` on the website. The app re-reads the checkout after every change. Source: backend `checkout.service.ts`, `promotion.resolver.ts` on `develop`; both read queries passed live schema validation with an invalid token.

2026-11-30: `cancelBookingOrder(bookingOrderId)` — PATIENT; the server checks ownership and cancellability, cancels pending payments and releases reservations. `getPublicPromoOffers` — anonymous, at most three active homepage offers in the clinic currency.

## Mobile reports and messages — 2026-11-30

| Operation | Arguments | Role / owner source | Server-owned decisions | Error cases |
| --- | --- | --- | --- | --- |
| `getMyPatientReports` | `{ page: 1, limit: 20 }` | PATIENT; patient from token | Which reports exist | Generic retry |
| `getMyConversations`, `getMyMessages` | paging; `conversationId` | Member from token; membership checked | List, newest first | Generic retry |
| `startDirectConversation` | `targetType: DOCTOR`, `targetId` | Same | Participant validity, reuse | Generic message |
| `sendDirectMessage`, `markMyMessagesRead` | `conversationId`; 1–2000 characters | Same | Delivery, notifications | Delivery unconfirmed; no automatic retry |

Source: backend `doctorReports.resolver.ts`/`service.ts` and `messaging.resolver.ts`/`service.ts` on `develop`. Reports and messages are kept only in screen state and never logged or stored.

## Mobile social, notifications, ads and chat — 2026-12-01

| Operation | Role / owner source | Server-owned decisions | Notes |
| --- | --- | --- | --- |
| `getComments` | Anonymous | Visibility | First 20; non-`ACTIVE` also hidden client-side |
| `createComment` | Signed-in; author from token | Publication | Public text, 1000 characters, no automatic retry |
| `likeTarget{Doctor,Service,Article}`, `subscribeDoctor`, `unsubscribeDoctor` | Signed-in; member from token | Toggle and counts | State is read back with `meLiked` / `meFollowed` |
| `getMyNotifications`, `markMyNotificationRead`, `markAllMyNotificationsRead` | Member from token | Ownership | First 20 |
| `getAdvertisements` | Anonymous | Only published ads | Links followed only if HTTPS |
| WebSocket `wss://{api host}/` | Guest, or token in the `token` query (existing server design) | Name, role, history, storage | `{event:"message",data:{text,requestId}}`, 500 characters |

2026-12-02: `getMyPayments` (PATIENT, `{ page, limit }`, read only) and `cancelAppointment(appointmentId)` (PATIENT; the server allows only PENDING or CONFIRMED and checks ownership). The app re-reads the account after a cancel.
