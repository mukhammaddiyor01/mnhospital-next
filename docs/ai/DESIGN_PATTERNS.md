# Design patterns

Public Service and Article list cards are memoized like the existing Doctor card. Their model objects retain identity when `useCatalogList` appends a page, so unrelated loading or pagination updates can skip rendering unchanged cards. Theme and localization context updates still render their current labels and colors. This reduces avoidable React work; it does not change server ordering, publication, pricing, or the need for device performance measurement.

The mobile header's public search opens one hidden Expo Router screen for Services, Doctors, and Articles. `usePublicSearch` reads the bounded route term and owns category selection; the global header observes that committed route term so both visible search fields agree after an edit or clear. Draft input remains local until submission. `normalizePublicSearch` is a pure model rule shared with the existing resolver inquiry builder. Each category reuses `useCatalogList` and its existing anonymous GraphQL adapter. Changing term or category remounts the result view so its pages, error, and retry state cannot mix with the previous search. No patient session or private cache participates.

The public catalog hook keeps request sequencing in a small feature-owned guard. It decides whether a next page or reload may start and invalidates a delayed page as soon as refresh is queued. The hook still owns React state and the adapter still owns network transport; the guard makes same-tick behavior testable without a device or backend.

The Doctors list keeps previously fetched doctor objects when it appends a page. `DoctorCard` is memoized so an unchanged card can skip rendering when pagination or loading state updates the list; theme and language context changes still update its text and colors. This is render work reduction, not a change to backend ordering or pagination authority.

Refreshing a mobile public catalog list invalidates the pending request immediately, before React cleans up its effect. Load more also checks the synchronous reload guard, so a rapid second action cannot advance the page while refresh is queued. The backend still decides which published records the new first page contains.

Public doctor, service, and article detail views remount their feature content when the route ID changes. This resets the item's loading/error state and any related list or selected tab before the next ID is rendered. The adapter still fetches by the route ID, and the backend remains the authority for published content.

The active mobile catalog category is placed immediately after All in the horizontal chip list. Changing a filter remounts its results, which resets the chip scroll position; this keeps the active choice visible without imperative scrolling. Category membership and published results remain server decisions.

Public filter options come from pure `packages/domain` catalog enums. Web enum modules re-export those values, and mobile `useCategoryOptions` labels them in the active language without fetching a second copy of the catalog. The server still owns which records match and are visible.

When a user refreshes the public catalog during a Load more request, `useCatalogList` returns to page one and the effect aborts the stale page request. Retry and duplicate reload guards still prevent parallel requests for the same transition. The view only forwards the refresh gesture.

The pure catalog model decides whether another page exists from page number, server total, and received row count. `useCatalogList` owns fetch state and applies that rule; the native list only renders Load more when the hook exposes it. Deduplication stays in the model and does not determine the pagination boundary.

The native session controller owns a short-lived pending-cleanup state after terminal rejection and SecureStore deletion failure. The provider presents the existing generic restore retry; views do not read or delete credentials. The serialized storage adapter remains the only persistence boundary.

Native login and manual sign-out share one credential-deletion transition. It invalidates the old request generation before the serialized SecureStore clear, restores the prior in-memory session if deletion fails, and publishes a signed-out state only after deletion succeeds. Login sends credentials to the server only after this transition; stale refresh completion cannot write after the clear.

Manual sign-out detaches the active session generation before deleting the stored credential, so an older refresh cannot write a replacement during deletion. The account view shows a pending state, then publishes signed-out UI only after the delete succeeds. A delete failure restores the current in-memory session and leaves the keyed private view mounted for retry; the backend remains the authorization authority.

The public live-chat view-model opens one guest WebSocket while focused and owns retry and acknowledgement state. Its URL model derives only the secure host, stripping source path, query, and fragment. The view remounts by account so an unsent public draft and socket state do not carry into another patient's screen. Private doctor messaging continues through its separate session-bound adapter.

Native session restore distinguishes an absent credential from a storage read failure. Only a successful read returning `null` means no stored session; a failed read becomes a retryable unavailable state without publishing an account or clearing SecureStore. A restore from an older session generation remains inert after a newer login.

The focused private reader runs at most one read at a time. A polling tick is skipped while its previous token/read request is pending; leaving the screen aborts the active request and prevents a delayed token lookup from starting a read. This keeps chat polling responses in request order within one patient view. Account-scoped remounting and server ownership checks remain separate protections.

Private mobile reads and actions capture the patient ID when they start, obtain credentials through `accessTokenFor(patientId)`, and use `expireIfPatient(patientId)` for terminal rejection. `PrivatePage` and booking/checkout views remount by account; the reusable private reader also clears old data on focus or owner change. Public detail comments remount their draft by account, and a delayed doctor-message action navigates only for its initiating account. The backend still enforces ownership for every operation.

Native session rotation belongs to one session generation. A new login or logout detaches the previous generation's pending refresh, while SecureStore reads, writes, and clears run in order. An old refresh or restore cannot publish an owner or remove a newer credential. Access-token retrieval checks the generation again after an awaited refresh. The backend still validates each token and patient ownership.

Sign-in submission uses a synchronous in-flight guard in the screen to reject rapid duplicate taps before React renders the pending state. While login or registration is pending, the corresponding form fields and route-changing action are disabled. The session controller still owns credential persistence and account identity; the backend still decides whether login or signup succeeds. These UI guards do not make signup idempotent or replace server rate limiting.

Native registration uses the existing feature boundary: `register.tsx` selects the screen, `RegisterScreen` renders inputs and feedback, `useRegistrationViewModel` guards submission and clears the password, `registrationApi` sends one HTTPS GraphQL mutation, and `registrationModel` prepares only the four allowed input fields. Browser cookies are not used to establish native identity.

Organize each mobile feature as `app/` route → `src/features/<name>/` view → view-model hook → API adapter → pure model. The initial home feature has a view and view-model only because no API operation is connected. Use explicit function names, small modules, typed inputs, and readable error states. Avoid a generic service layer with no concrete behavior.

For a feature with real data, the route chooses the screen; the screen renders state and forwards events; the view-model controls request lifecycle; the adapter calls GraphQL or device APIs; the model contains pure rules and contract types. Dependencies point toward pure rules. A screen must not call SecureStore or decide server permission, and a model must not import React.

Use one owner for each kind of state: local input stays in the screen/view-model; server data belongs to the chosen query cache; identity comes from the verified server session. On identity change, cancel or ignore stale responses and remove private cache data. Do not represent permission using only a disabled button.

Since 2026-11-28 the public catalog lives in `features/catalog/` (`catalogModel.ts`, `catalogApi.ts`, `useCatalog.ts`) and serves the services, doctors and articles screens; the `serviceApi.ts`, `serviceModel.ts` and `useServicesViewModel.ts` names below refer to its predecessor. The adapter returns items with resolved image URLs, so `src/ui/` views receive plain values and import only model types; formatting lives in the model and screen actions such as opening the website live in a view-model. The first real mobile feature, public services, shows the pattern without a cache library: `app/services.tsx` is the route; `ServicesScreen.tsx` renders; `useServicesViewModel.ts` owns loading/pagination/retry; `serviceApi.ts` performs the public GraphQL request; `serviceModel.ts` validates the small response shape and merges pages by unique server ID. This flow has no private cache or session dependency.

Cross-screen mobile localization uses one narrowly scoped context rather than a generic global store. `localizationModel.ts` owns typed language codes, keys, and pure lookup; the provider owns the current in-memory choice; the switcher and screens render it. View-models expose semantic error codes instead of presentation strings so business orchestration stays independent of language.

Public services keeps reload ownership in `useServicesViewModel.ts`: retry and pull-to-refresh share one guarded reload action. The screen only forwards the native refresh gesture and renders its state; it does not create transport requests itself.

`serviceApi.ts` owns the bounded public-request signal. It forwards caller cancellation into an inner signal, disposes its timer/listener after settlement, and lets the view-model retain its existing generic error mapping. This keeps timeout mechanics out of the screen and leaves the caller's cancellation authority intact.

`serviceModel.ts` owns public-catalog request and response shape bounds: page numbers are positive safe integers and the parsed list cannot exceed its declared page size. The adapter sends only the validated page; the screen never parses untrusted transport data.

The public catalog's adapter integration harness compiles the real model and adapter together with a mocked anonymous transport. It proves the selected fields, request boundary, generic failure mapping, and cleanup behavior without calling a live endpoint or using patient data.

Catalog filters live in route params (`useListFilter.ts`); results remount on a filter change so stale pages cannot mix. `buildInquiry` in the model owns the per-resolver input shapes.

Appointment cancellation follows the same boundary: `MyPageScreen` asks for confirmation and renders feedback; `useAppointmentCancellation` serializes the action and maps failure to UI state; `accountApi` owns the verified GraphQL mutation. The server remains authoritative for ownership and cancellability.

`useAccountViewModel` owns the My page's account/order reads and reload lifecycle. A new reload cancels the previous request, and leaving the screen aborts the active request. `MyPageScreen` renders the current state and sends user actions to the hooks.

For phone editing, `phoneModel` normalizes and validates user input, `accountApi` sends the minimal mutation, `usePhoneEditor` owns pending/error state and refresh, and `MyPageScreen` renders the form. `sessionController.accessTokenFor` rejects a request whose expected patient no longer owns the native session, including a session switch during refresh; `expireIfPatient` avoids clearing a different patient's session after a stale error.
