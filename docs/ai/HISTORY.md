# History

- 2027-01-02: Extended live public Android catalog UI evidence to image loading, Doctors, Articles, and empty search; reduced avoidable Service/Article list renders after a VirtualizedList warning, with native performance and pagination still open.

- 2026-12-31: Closed the first live public HTTPS search UI observation on Android emulator without changing application code; image loading and native accessibility remain open.

- 2026-12-31: Improved public catalog loading/error announcements in source, confirmed synthetic Android Retry recovery, and kept inconclusive TalkBack/iOS accessibility checks open.

- 2026-12-30: Kept the active public search category visible after horizontal selection and corrected the Uzbek narrow large-text Services tab, with synthetic emulator evidence and remaining spoken accessibility gates.

- 2026-12-30: Added a narrow large-text Doctor tab label after the small Android emulator exposed a midword split; preserved the full screen-reader destination name.

- 2026-12-30: Removed the icon glyph and ambiguous repeated action from public card accessibility link names; kept spoken screen-reader validation as a separate gate.

- 2026-12-30: Added an Android test AVD outside the repository and closed the public search edit/clear emulator QA gap while retaining physical-device, TalkBack, live API, and standalone-build gates.

- 2026-12-29: Reinstalled lockfile-matched Expo packages, observed synthetic public search on iOS Expo Go, and labeled the native search action for assistive technology; retained spoken accessibility and device transition gates.

- 2026-12-28: CI was red for outdated Expo patch versions and a semver advisory, not for application code; updated the packages.

- 2026-12-28: Removed stale public search text in the global header by following the active route term; read-only live API counts passed for Services, Doctors, and Articles, with full device transition validation still open.

- 2026-12-27: Closed the synthetic Android search pagination/detail QA gap and adjusted constrained tab/search text scaling after observing 2.0x splitting; retained TalkBack, narrow-screen, iOS, and live API gates.

- 2026-12-27: Exercised the mobile public search against an anonymous synthetic Android fixture and widened the header icon target; Expo Go switched projects before pagination could be observed.

- 2026-12-27: Replaced the mobile header's Services-only search destination with a unified public catalog search screen; retained backend search authority and left device verification open.

- 2026-12-27: Aligned large-text bottom navigation and scroll clearance; left the 2.0x device observation open after Wi‑Fi ADB closed.

- 2026-12-27: Fixed bottom navigation labels that stayed tiny or split midword at 1.5x text on Android Expo Go, and restored the phone's original font setting.

- 2026-12-27: Removed one-line public card title truncation and excluded decorative catalog photos from accessibility focus, leaving device accessibility validation open.

- 2026-12-27: Made the public catalog refresh and pagination request guard directly testable and observed refresh winning the delayed-page sequence on Android Expo Go, without changing server authority or private flows.

- 2026-12-27: Observed public fixture Retry recovery and Services page-two append on Android Expo Go; retained the unverified refresh-race gate.

- 2026-12-25: Added a loopback-only Expo development catalog fixture and adapter integration test for recoverable public failure and delayed pagination.

- 2026-12-25: Hid public Load more during refresh and checked Android Expo Go's generic unavailable/retry presentation with a deliberately unreachable public endpoint.

- 2026-12-23: Memoized the public Doctors card to skip work for unchanged pagination items; checked the settled detail deep-link switch and Doctors list on Android Expo Go.

- 2026-12-22: Closed the same-tick mobile catalog refresh versus Load more gap and invalidated stale page responses before effect cleanup.

- 2026-12-22: Keyed public detail feature content by route ID to prevent a retained screen from carrying the previous item and related state into the next detail.

- 2026-12-22: Observed Doctors second-page append, terminal footer, and page-one pull-to-refresh in Android Expo Go; no app source changed.

- 2026-12-21: Checked public category filters on Android Expo Go and kept the selected chip visible after the filter remounted its result list.

- 2026-12-20: Shared public catalog enums between web and mobile so later-page categories remain selectable without an extra catalog scan.

- 2026-12-19: Removed implicit cookie attachment from anonymous mobile GraphQL and assistant fetches.

- 2026-12-19: Allowed a public catalog refresh to supersede an in-flight next-page request without applying its stale result.

- 2026-12-19: Observed the current public Services Load more transition and end state on Android Expo Go; kept private and broader device validation gates open.

- 2026-12-16: Bound public catalog Load more to fetched page position rather than deduplicated card count.

- 2026-12-16: Preserved the native restore retry path when a server-rejected credential cannot be deleted from SecureStore; avoided repeat refresh of that credential during cleanup.

- 2026-12-15: Paused after the public Android Expo Go check and search-button fix; recorded tomorrow's remaining public checks and the isolated private-session gate. No additional app change or device result was claimed.

- 2026-12-15: Observed the live public catalog and Guest chat in Android Expo Go, then added a tappable catalog search submit action and verified its empty result on the device.

- 2026-12-14: Paused after pushing the native account-replacement guard; recorded the isolated-device gate and phone-free fallback for tomorrow. No new app behavior or device result was claimed in this handoff.

- 2026-12-14: Prevented native account replacement from sending a new login while an old SecureStore credential cannot be deleted.

- 2026-12-14: Made manual native sign-out depend on successful local credential deletion and added a visible retry path for storage failure.

- 2026-12-13: Separated mobile public Guest chat from patient credentials in the WebSocket handshake; documented the remaining authenticated web/backend socket contract.

- 2026-12-13: Preserved retryable native session state when credential storage cannot be read, with synthetic stale-login coverage.

- 2026-12-12: Prevented overlapping private chat polls from applying out of order and recorded the remaining device and backend checks.

- 2026-12-11: Prepared the updated Android test APK without a phone and recorded its artifact, signer, public configuration, and remaining isolated-device validation gates.

- 2026-12-10: Applied initiating-patient session binding across remaining mobile private actions and owner-scoped view state without changing backend authority.

- 2026-12-10: Prevented a stale mobile refresh or storage completion from interfering with a replacement patient session; kept server authorization final.

- 2026-12-10: Checked native signup navigation and empty-form validation on Android Expo Go; left the signed-in standalone app and production account untouched.

- 2026-12-10: Added a synchronous native sign-in request guard and pending form controls; kept backend session and signup authority unchanged.

- 2026-12-09: Replaced the API-free Android preview with the connected test APK, verified its installed hash, launch, and public catalog, and observed My page after the user's self-reported sign-in. Signup and privacy validation gates remain open.

- 2026-12-09: Prepared a connected local APK for the existing native login/signup code; retained the API-free installed app after storage-blocked update attempts.

- 2026-12-09: Updated exact dependency overrides and produced the first local Android test APK. After an initial device-storage failure, installed it and observed public standalone screens; private-flow and EAS gates remain open.

- 2026-12-08: Verified USB Expo Go public Home rendering and corrected the blank-URL test evidence after finding local public URLs embedded from `.env.local`.

- 2026-12-07: Added the first isolated Android test APK configuration and recorded its cloud-build, archive-review and device-install gates.

- 2026-12-06: Synchronized mobile handoff documentation with GitHub and recorded the first standalone test APK preflight and remaining install gate.

- 2026-12-06: Prevented stale private mobile requests from expiring a different patient's session after account switch; recorded automated and remaining device evidence separately.

- 2026-12-05: Reviewed card-payment handoff read-only and documented why the web sandbox flow cannot yet be treated as a native, in-app payment.

- 2026-12-04: Audited native signup cookie omission in installed Expo source; recorded an inconclusive Android probe and the remaining isolated device/backend validation gates.

- 2026-12-03: End-of-day mobile handoff written for 2026-12-04; native signup account-creation and release gates remain open.

- 2026-12-03: Moved patient signup entry into the app after the Expo Go Custom Tab failed to return to My page. Kept the server as account authority and the native session separate.

- 2026-12-03: Patched mobile dependency advisories and checked the signed-out signup entry on a USB Android device. Recorded the Custom Tab return gate for the next session.

- 2026-12-02: Stopped at the user's request; documented the 2026-12-03 resume order and open Android checks.

- 2026-12-02: Added an in-app patient phone edit slice and bound its token request to the current session owner.

- 2026-12-02: Added the in-app registration browser handoff; native sign-in remains a separate action after web signup.

- 2026-11-25: Initial mobile branch and staged monorepo layout. Web remains at root while the Expo workspace is introduced.
- 2026-11-26: Added directory-specific agent rules and task-specific skill workflows. No application behavior or dependencies changed.
- 2026-11-26: Recorded native session contract evidence and device-tool availability. Login remains gated on backend work.
- 2026-11-26: Added the first public mobile data flow, limited to active service titles/descriptions from the backend.
- 2026-11-26: Set explicit delivery gates, privacy inventory requirements, and security threat checks.
- 2026-11-26: Added the first roadmap control to the mobile public service adapter: strict API URL validation.
- 2026-11-26: Recorded the native patient session design and kept login gated on backend and device validation.
- 2026-11-26: Tracked the gated patient route draft in the backend repository and its outstanding release checks.
- 2026-11-26: Added backend native login abuse controls and removed profile identity from auth guard logs; real persistence, ingress, and device gates remain open.
- 2026-11-26: Added repeatable mobile CI gates without treating bundle exports as simulator or device evidence.
- 2026-11-26: Corrected the mobile-only TypeScript range required by Expo SDK 58; web TypeScript remains isolated at its existing version.
- 2026-11-26: Restored the web quality gate's doctor-directory verification by keeping its hook mock aligned with the page component.
- 2026-11-26: Prepared the public mobile screens for native accessibility review without claiming the still-open device gate.
- 2026-11-26: Prevented repeated or overlapping public service responses from rendering duplicate mobile cards.
- 2026-11-28: Patched the mobile Expo fingerprint dependency chain and raised CI supply-chain enforcement to moderate severity.
- 2026-11-28: Localized client-owned public mobile UI in English, Korean, and Uzbek while preserving server-owned service content and authorization boundaries.
- 2026-11-28: Added one guarded reload path for public-catalog retry and pull-to-refresh, retaining page-one replacement and duplicate suppression.
- 2026-11-28: Audited root-level web build coupling and recorded the isolated `apps/web` migration plan without moving runtime files.
- 2026-11-28: Moved the Next.js Pages Router, its source tree, workspace manifest, build config, Docker output paths, and web verification paths to `apps/web` without changing product behavior.
- 2026-11-28: Confirmed the relocated standalone server serves its health endpoint with the migration release SHA; Docker image validation remains open.
- 2026-11-28: Added a build-artifact regression gate for the web workspace's standalone and Docker layout.
- 2026-11-28: Bounded public mobile catalog requests with cancellation-safe cleanup and a mobile CI regression gate; device/API validation remains open.
- 2026-11-28: Added bounded public-catalog page/response validation before native rendering; server publication authority and device/API validation remain unchanged.
- 2026-11-28: Added a mocked adapter integration gate for the anonymous public catalog and fixed generic handling for malformed JSON; live device/API validation remains open.
- 2026-11-28: Observed the welcome and generic public-catalog configuration state on an Android 13 Samsung SM-A516N through Expo Go; no live catalog or private flow was exercised.
- 2026-11-28: Confirmed Android route navigation and Korean localization state across the public configuration error/retry path without contacting an API.
- 2026-11-28: Rebuilt the mobile public experience around the backend catalog (services, doctors, articles) and replaced the service-only data layer and harnesses.
- 2026-11-28: Card-based mobile redesign with floating tabs; installed the `mobile-app-ui-design` skill locally (not committed).
- 2026-11-28: Mobile moved to a blue and white glass design with website parity for public screens; work paused for the day with device checks and the My page button still open.
- 2026-11-29: Two-row mobile header and website-style catalog lists.
- 2026-11-29: Website-style mobile detail screens.
- 2026-11-29: Website-style service filters on mobile.
- 2026-11-29: Android device pass over the website-style screens.
- 2026-11-29: Mobile patient sign-in wired ahead of server enablement.
- 2026-11-29: Mobile booking order creation.
- 2026-11-29: Paused. Standalone Android install approved but not started; resume from `NEXT_STEPS.md`.
- 2026-11-30: Mobile checkout; standalone install deferred by the user.
- 2026-11-30: Mobile order cancellation and promo offers.
- 2026-11-30: Mobile reports and messaging.
- 2026-12-01: Remaining website features added to mobile.
- 2026-12-01: Review pass without a device.
- 2026-12-01: Removed five unused translation keys; typecheck, localization test (330 keys) and Android export passed.
- 2026-12-02: Signed-in device pass; payments and appointment cancel.
- 2026-12-02: Prevented duplicate appointment cancel taps and exposed generic failure feedback; live cancellation remains untested.
- 2026-12-02: Moved appointment cancel request and pending/error orchestration out of the My page view; server policy unchanged.
- 2026-12-02: Separated My page read lifecycle from presentation and ignored late reloads after leaving the screen.
