# Mobile privacy boundaries

Anonymous catalog and AI assistant fetches explicitly omit native cookies. Expo's native fetch otherwise defaults to including cookies, so the absence of an Authorization header alone does not establish an anonymous request. The assistant question remains transient and is not logged by the app. The installed APK and native cookie jar have not been tested for this change.

After a terminal native session rejection, a failed credential deletion leaves private state hidden and a retryable cleanup state in memory. A retry removes the stored credential without displaying or refreshing the rejected account again. This is a client boundary; real SecureStore failure and server revocation still need isolated device/backend checks.

Account replacement now stops before calling the login endpoint if SecureStore cannot remove the previous credential. A failed switch keeps the prior in-memory account and stored refresh credential aligned instead of showing a new or signed-out account while an old credential remains on disk. Terminal rejection cleanup and real device storage failure remain open checks.

Manual sign-out no longer presents a completed logout when SecureStore deletion fails. While deletion is pending, My page hides its private details; after failure it retains the signed-in account and shows a retry message. This avoids a false signed-out state with a still-stored refresh credential. Other credential-cleanup paths and actual device-storage failures remain separate release checks.

Mobile public chat no longer attaches a patient access token to the WebSocket URL. All posts are still public and stored under the server's Guest identity; the on-screen EN/KR/UZ notice makes this visible. Account-scoped remounting discards an unsent public chat draft on account change. This does not change the separate authenticated doctor messaging flow or remove the existing web/backend token-query design.

Patient-bound mobile reads and actions now capture their initiating account before obtaining a token; a late rejection cannot sign out another account. Private reader state clears when its focus or owner changes, and public comment drafts remount with the account so one patient's unsent text is not presented to another. These client controls reduce cross-account display/action races but do not replace backend authorization or an installed two-account test.

Native signup holds full name, phone, username and password only in the mounted form. The password is cleared after a completed or unconfirmed request; all form state is discarded when the screen unmounts. The app requests no role or patient ID, logs no submitted values, and does not explicitly persist signup form fields. The backend creates the account and hashes the password under its own retention policy. The existing GraphQL interceptor may set a browser cookie; verify native fetch cookie behavior and deployed backend log redaction before release.

My page phone edit sends the current phone only to the authenticated GraphQL mutation. The entered value remains in the mounted screen's memory, is not copied to SecureStore or logs, and is discarded when the account view unmounts. The backend retains the updated contact field under its existing account policy; the mobile app does not set retention. Email remains read only in the native view.

Public catalog: services, public doctor profiles and published articles, with their images, are fetched anonymously. No patient ID, token, location, contact, or device identifier is included. The current app does not collect analytics or request camera, microphone, location, contacts, or notification permission.

Future private features need an explicit data inventory before implementation: field names, purpose, verified owner/role, server retention, device retention, screen visibility, logs, notifications, exports, and account deletion behavior. Keep clinical records in authorized server responses and transient screen state unless an offline-use requirement is approved and designed. Never use general local storage for passwords, JWTs, refresh credentials, or medical data. SecureStore is for credentials after the native session contract is verified; it is not a clinical-record store.

On logout or account switch, clear the matching credential and all owned private query/state caches, cancel or ignore in-flight responses from the old identity, and hide private screens. A network failure must not silently display a previous account's data. Notifications, previews, analytics, crash reports, and support messages must omit clinical details and patient identity. Review any third-party SDK's data collection before adding it.

This file describes engineering controls, not a legal privacy policy. Clinic-approved retention, consent, deletion, contact, and jurisdictional text must be supplied and reviewed before public launch. See `SECURITY.md` and `BACKEND_CONTRACT.md` for session and authorization boundaries.
