# Business logic

Public catalog cards remain unique by server ID. Pagination continues while the last fetched page had rows and its page position has not reached the server-reported total; duplicate IDs no longer leave an extra Load more action after the final page. A first-page refresh still replaces the list.

Native terminal rejection removes the patient's usable session from memory at once. If device credential deletion fails, restoration stays unavailable until a retry clears storage; it does not refresh the rejected credential again. Patient ownership and server session validity remain backend decisions.

A native login that replaces a stored patient session starts only after the previous credential has been removed from SecureStore. If removal fails, the new login request is not sent; the previous account remains the current in-memory owner when one exists, and the user receives a retryable failure. A successful deletion permits the new server login, whose returned patient identity remains authoritative.

Manual native sign-out is complete only after the stored credential is removed. If SecureStore deletion fails, the account remains signed in, private content is hidden while the attempt is pending, and the My page shows a retry message. A successful local deletion hides the account; server revocation is attempted afterward and may fail offline. The backend still enforces token validity.

Mobile public live chat is a Guest conversation even when a patient is signed in. The backend owns the Guest display identity and public message persistence. The app warns that messages are public and appear as Guest; it does not reuse a patient credential for this channel. Direct medical conversations remain separate authenticated, owner-scoped requests.

Native patient registration (2026-12-03): a guest enters full name, phone, username and password. The client normalizes the phone and validates lengths for immediate feedback; the server alone decides uniqueness and creates a PATIENT account. The mobile request supplies no role, patient ID or session credential. A confirmed signup shows a separate native sign-in action; registration never treats a browser cookie or the signup response as a native refresh session. If a response is lost, the account may already exist, so the app asks the user to try sign-in before resubmitting. The app does not automatically retry the mutation or retain the password after completion or failure.

Patient phone edit: an authenticated PATIENT can submit a changed phone number from My page. The session supplies the patient ID; the backend ignores the input `_id` for authority, validates the number and uniqueness, and owns the saved value. A rejected session expires locally; temporary or duplicate failure leaves the form open with generic feedback. Repeated taps are guarded, unchanged values produce no mutation, and the account is re-read after success. The app does not store the phone outside transient screen state.

The welcome screen has no clinical or booking behavior. Before implementing bookings, preserve backend rules for real service/doctor selection, schedule, room, break time, server-calculated price, payment ownership, and reservation expiry. Client checks improve usability but never grant access or establish final availability. The backend `ProjectLogic.md` and existing booking docs are the detailed source of truth.

For each new mobile flow, write down the actor, allowed role, ownership source, inputs, server decision, success result, failure states, and retry behavior before UI work. Patient, doctor, receptionist, and admin identities are role plus profile ID from the verified session. Do not infer that a profile ID in route params grants access. A failed booking/payment mutation must show the server result and avoid a fabricated success state. Never persist a clinical draft without an explicit data-retention design.

Public services: any guest may list the server's ACTIVE catalog; the server owns publication status. Mobile shows title and optional description, supports pagination and retry, and does not imply that a service can be booked. It does not calculate price or availability. An unconfigured URL or failed request is an error state, not an empty catalog. Pagination uses the server `_id` as the display identity: overlapping pages, duplicate rows, or the same successful response arriving again render one card per ID. The first visible occurrence remains stable; a refreshed first page replaces the old public list before applying the same uniqueness rule.

The guest may pull to refresh the catalog. A refresh can replace an in-flight Load more request; its stale response is ignored. Duplicate reloads and other retries during loading remain guarded. A successful refresh replaces the current list from server page one. This does not imply cache freshness, availability, price, or booking eligibility.

Each public catalog request has a bounded client wait. A caller cancellation remains cancellation; a timeout becomes the existing generic unavailable state. Neither outcome fabricates an empty catalog, changes authorization, nor exposes raw transport details.

The catalog asks only for a positive safe page number and a fixed page size of ten. A response containing more rows than that contract limit is invalid rather than rendered. This bounds an anonymous response's impact on the native list without treating client validation as server authorization.

The public adapter requests only the catalog fields used by the view and maps HTTP, GraphQL, malformed-shape, and malformed-JSON failures to generic error categories. It never forwards server error detail into the view; the view-model decides the localized unavailable state.

Changing the mobile display language translates only client-owned navigation, status, accessibility, and error copy. Service titles and descriptions remain server-owned and are rendered as returned; the client must not invent translations that could change medical meaning. Language selection does not change identity, role, authorization, catalog visibility, booking rules, or request data.

Mobile catalog (2026-11-28): guests may browse services, doctors and articles. Price and discount are shown as returned; mobile computes no payable amount, availability or booking. The booking button only opens the service page on the website. Detail routes accept only a 24-character hex ID.

Guests may search and filter the catalog. The server decides matches; category chips use the complete backend enum set shared by web and mobile, so a category is not hidden because its records appear after page one. A category may legitimately return no published records. The home discount banner shows a server-returned percent and computes no price.
