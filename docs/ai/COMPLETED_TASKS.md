# Completed tasks

- 2027-01-02: Verified live anonymous HTTPS public image loading, Doctors/Articles results, and an empty search on Android Expo Go. Memoized unchanged Service and Article cards; typecheck, localization, and separate Android/iOS exports passed. Live pagination remains unverified.

- 2026-12-31: Observed a live anonymous HTTPS Services search result and matching header/screen term in Android emulator Expo Go. Kept public image loading and other catalog/device gates open.

- 2026-12-31: Added localized visible loading status and Android live-region semantics to the shared public catalog state. Synthetic Android error and Retry recovery were observed; spoken screen-reader and iOS layout checks remain open.

- 2026-12-30: Verified narrow Android public category swipe, fixed the selected search chip being clipped after category change, and shortened the narrow Uzbek Services tab label after observing its 2.0x split.

- 2026-12-30: Fixed the Doctor tab splitting at 2.0x on a 360 dp Android emulator with a conditional short visible label; confirmed one-line tabs and the full accessibility name on the emulator.

- 2026-12-30: Gave public Service, Article, and Offer card links localized action-plus-title accessibility names. Android emulator UI Automator confirmed Service and Article names; spoken TalkBack remains open.

- 2026-12-30: Prepared a local Android API 36 emulator and verified public search submit, edit, empty result, Clear, and settled 2.0x layout against the synthetic credential-rejecting fixture. Restored emulator settings and removed test ports; no production or patient data used.

- 2026-12-29: Confirmed the Expo dependency repair on GitHub CI and in iOS Expo Go with a synthetic public search result; corrected the shared search icon's localized accessibility action label. VoiceOver and search edit/clear remain open.

- 2026-12-28: Repaired the failing `Frontend quality` workflow by updating `expo`, `expo-router` and the locked `semver`; all workflow steps passed locally.

- 2026-12-28: Synced the global mobile search header with the committed route term and confirmed nonempty anonymous HTTPS API results for all three public catalog kinds. Initial dual-field display was seen in Expo Go; edit/clear device validation remains open after USB ADB disconnected.

- 2026-12-27: Verified Android Expo Go public search header-icon navigation, synthetic Service detail, and 10-to-11 pagination; extended fixture item responses. Corrected six-tab label splitting at 2.0x and observed full labels plus the search screen at that scale, restoring the phone setting afterward.

- 2026-12-27: Extended the credential-rejecting public QA fixture across mobile search categories and verified Android Expo Go keyboard submission, category switching, clear/empty, and same-screen retry. Kept pagination, detail, large text, and screen-reader device checks open.

- 2026-12-27: Added one public mobile search route for Services, Doctors, and Articles, wired header keyboard/icon actions, and reused bounded anonymous catalog queries with category-specific pagination and retry. Typecheck, catalog/localization checks, and Android/iOS Metro exports passed; device and live search checks remain open.

- 2026-12-27: Made the mobile tab bar, assistant dock, and page/list bottom reserve scale together above 1.5x text. Typecheck, localization/accessibility scripts, and Android/iOS Metro exports passed; unstable wireless ADB prevented the 2.0x device check.

- 2026-12-27: Reworked mobile bottom-tab labels for system text scaling with compact EN/KR/UZ display names, full accessibility names, a taller large-text bar, and a matching assistant-dock offset. Android Expo Go 1.5x and restored 1.0 layouts, localization/type checks, and Android/iOS Metro exports passed; TalkBack and iOS UI remain open.

- 2026-12-27: Let public service, doctor, and article card titles wrap for larger text and hid decorative photo initials from accessibility focus. Mobile typecheck, source-level accessibility check, and Android/iOS Metro exports passed; device large-text and TalkBack checks remain open.

- 2026-12-27: Consolidated public catalog request sequencing in a testable feature guard and verified delayed-page invalidation, same-tick duplicate blocking, and aborted-response rejection with a deterministic regression. Android/iOS Metro exports and mobile typecheck passed. Android Expo Go showed refresh winning a delayed Services page-two sequence, leaving page one and Load more visible.

- 2026-12-27: Verified same-session public Retry recovery and ordinary second-page append on Android Expo Go using the synthetic fixture. The delayed page-two versus refresh device result remains inconclusive because the foreground changed before final inspection.

- 2026-12-25: Added a development-only loopback public catalog fixture and reproducible adapter integration check for fail-once retry, delayed page two, and credential-header rejection. Release HTTPS restrictions remain tested; device race validation remains open.

- 2026-12-25: Matched the public Load more control to refresh state and exercised a generic unavailable screen on Android Expo Go. Normal public catalog returned after a clean development reload; same-session retry recovery and refresh-race device checks remain open.

- 2026-12-23: Reduced redundant Doctors card rendering during pagination by memoizing the card and checking that page append retains existing item references. Android Expo Go showed the list and a settled public detail ID switch; performance and transient frames remain unmeasured.

- 2026-12-22: Guarded the mobile public catalog against Load more overtaking a queued refresh and against a stale page response settling before effect cleanup. Typecheck, catalog/accessibility checks, and Android/iOS Metro exports passed; device race validation remains open.

- 2026-12-22: Bound public doctor, service, and article detail state to the route ID so a retained screen starts fresh when navigating to another item. Mobile typecheck, catalog/accessibility checks, and Android/iOS Metro exports passed; same-screen navigation device validation remains open.

- 2026-12-22: Checked public Doctors Load more and pull-to-refresh on Android Expo Go. Page two appended cards and ended without another Load more control; refresh returned the list to page one. Device evidence and remaining gates are in `TESTING.md`.

- 2026-12-21: Verified later-page public category filters and the empty Announcement state in Android Expo Go. Kept the active category chip visible after a result remount. Mobile checks and Android/iOS Metro exports passed; Doctors pagination and private device gates remain open.

- 2026-12-20: Corrected mobile public filter options that missed categories present only after page one. Moved backend-matching catalog enums into shared `packages/domain`, kept web exports compatible, and passed web/mobile type and bundle checks. Live public page counts and remaining device limits are in `TESTING.md`.

- 2026-12-19: Explicitly omitted native cookies from public catalog and AI assistant requests. Reviewed Expo 58 Android/iOS fetch behavior, added request regressions, and kept installed-device cookie verification open.

- 2026-12-19: Let public catalog pull-to-refresh replace an in-flight Load more request across Services, Doctors, and Articles. The old page request is aborted before its result can update the refreshed list; validation is recorded in `TESTING.md`.

- 2026-12-19: Reconnected the Android phone over wireless ADB and checked current public Services pagination in Expo Go. Load more revealed another card and was absent at the list end. No private account, installed APK, or mutation was used; remaining device gates are in `TESTING.md`.

- 2026-12-16: Corrected public mobile pagination so overlapping server pages cannot leave Load more visible past the reported total, and an empty page stops the sequence. Synthetic catalog regression and mobile typecheck passed; device pagination remains open.

- 2026-12-16: Made terminal native session cleanup retryable after SecureStore deletion fails. The rejected account remains hidden, and a same-runtime retry clears the old credential without another refresh. Synthetic session regressions and mobile typecheck passed; device validation remains open.

- 2026-12-15: Verified current mobile public Home, Services, Procedure filtering, unmatched search, and Guest chat connection in Android Expo Go over USB. Made the catalog magnifier submit the typed query with an accessible button; Android device retest, mobile typecheck, accessibility check, and Android/iOS Metro exports passed. Private account and APK gates remain open.

- 2026-12-14: Reused the manual sign-out credential-deletion boundary for native login and account replacement. A failed deletion now stops the new login request and retains the previous owner for retry; synthetic active-account and failed-restore cases, mobile typecheck, and Android/iOS Metro exports passed. Device validation remains open.

- 2026-12-14: Prevented manual mobile sign-out from appearing successful when SecureStore credential deletion fails. My page hides details during the attempt and shows a retryable failure while keeping the account signed in. Session regressions, localization, accessibility, typecheck, and Android/iOS Metro exports passed; device and backend gates remain open.

- 2026-12-13: Kept mobile public live chat usable as Guest while removing patient tokens from its WebSocket URL and clearing public drafts on account change. Updated EN/KR/UZ notice; backend Guest tests, mobile regressions, localization, typecheck, and Android/iOS Metro exports passed. Live-device and authenticated web-socket review remain open.

- 2026-12-13: Made native session restoration treat a SecureStore read failure as retryable while preserving the stored credential and ignoring stale failures after account replacement. Session regressions, mobile typecheck, and Android/iOS Metro exports passed; device validation remains open.

- 2026-12-12: Serialized focused private polling and stopped a delayed token lookup from starting a read after screen exit. Mobile typecheck and separate Android/iOS Metro exports passed; installed chat and two-account validation remain open.

- 2026-12-11: Built and inspected an updated local Android test APK from clean `mobile` source, preserving the existing debug-signing identity and embedding only the intended public URLs. Saved the ignored artifact for later controlled device testing; no phone installation or patient flow was performed.

- 2026-12-10: Bound remaining mobile private reads/actions to the initiating patient session and scoped terminal rejection cleanup. Cleared private reader data and unsent public comment drafts on account change; Node 22 typecheck, session regression, and Android/iOS Metro exports passed. Live two-account validation remains open.

- 2026-12-10: Isolated mobile refresh promises by session generation and serialized SecureStore operations across login/logout. Added delayed two-account regressions; Node 22 session test, mobile typecheck, and Android/iOS Metro exports passed. Installed-device account switching remains open.

- 2026-12-10: Opened the current signup form in Android Expo Go, observed empty-form validation and the native Sign in return path without credentials or a server mutation. The latest auth guard has Expo Go UI evidence only; standalone APK and controlled session checks remain open.

- 2026-12-10: Guarded rapid duplicate native sign-in submissions and froze login/registration form interactions during pending requests. Node 22 mobile typecheck and Android/iOS Metro exports passed; the revised UI is not yet installed on a device.

- 2026-12-09: Updated the Android test phone in place with the connected public-API APK after storage increased. ADB reported install success, the installed APK hash matched the new artifact, and MainActivity opened. Public Home loaded catalog totals; the user reported signing in personally and My page displayed private content. Controlled authentication, signup, and privacy checks remain open.

- 2026-12-09: Traced the sign-in/signup failure to the intentionally blank API URL in the installed preview. Built and inspected a separate live-public-API test APK without credentials; installation and auth device validation remain open because the phone has insufficient free storage.

- 2026-12-09: Patched new `cross-spawn` and `minimatch` advisories with a clean audit and web/mobile checks. Built a local debug-signed Android test APK from a clean archive and kept it Git-ignored. After the user freed phone storage, installed it over Wi-Fi ADB and observed standalone Home and Services no-configuration screens without Expo Go or Metro.

- 2026-12-08: Reconnected the USB Android device and observed the public Home screen in Expo Go. Found that the local ignored `.env.local` entered the served Metro bundle despite empty shell public URL values; recorded the remaining EAS archive and standalone APK verification gates. No app code or private data changed.

- 2026-12-07: Prepared a separate Android preview package and EAS APK profile with empty public API URLs; Expo config, Node 22 typecheck and Android/iOS Metro exports passed. Cloud build and install remain open because Expo CLI is not logged in.

- 2026-12-06: Confirmed the previously completed mobile code commits were already pushed, recorded APK build prerequisites and an install/test handoff. No APK or native install was claimed.

- 2026-12-06: Bound My page, appointment cancellation, and checkout requests/rejection handling to the originating patient session. Added a cross-account late-rejection regression case; Node 22 typecheck, session test, and Android/iOS bundle exports passed without a phone.

- 2026-12-05: Audited the existing Eximbay sandbox callback, web SDK, and native checkout boundaries without a phone or payment mutation. Recorded the missing native handoff/return contract and server-owned result rules; implementation remains gated.

- 2026-12-04: Reviewed Expo 58.1.1 Android/iOS native fetch cookie handling and corrected the registration adapter comment. Attempted a disposable Android cookie probe; ADB disconnected before its result, so native cookie isolation and real signup remain open. Removed temporary probe files.

- 2026-12-03: Paused at the user's request, recorded the 2026-12-04 resume order and the remaining native signup, privacy, device and payment gates. No application code or patient data changed in this handoff.

- 2026-12-03: Replaced the web signup Custom Tab with a native patient registration form and minimal GraphQL request, followed by separate native sign-in. Android Expo Go confirmed form entry, local validation and return to My page; real account creation remains untested.

- 2026-12-03: Updated Expo/Router patch versions and exact transitive dependency overrides. Clean npm install, production audit, fingerprint, web build, typechecks, mobile regressions, and Android/iOS Metro exports passed. USB Android confirmed the signup Custom Tab opens and the form is readable with Chrome Desktop site off; its X returned to Expo Go home, leaving the standalone return gate open.

- 2026-12-02: Prepared the next-day mobile handoff, corrected stale README/next-step statements, and recorded the separate automated versus device evidence. No new app behavior was added.

- 2026-12-02: Added native My page phone editing using the verified PATIENT-only `updateMember` contract, with session-owner binding, client validation, duplicate-tap guard, generic failure, and refresh after save. Device interaction remains unverified.

- 2026-12-02: Opened the existing public registration page with Expo's in-app browser from native My page, with localized handoff and generic failure feedback. Browser signup does not create a native session; device validation remains open.

- 2026-11-25: Created the local `mobile` branch and added the initial Expo workspace, welcome view, view-model, design tokens, and monorepo guidance. npm install, mobile typecheck, Android bundle export, Expo dependency check, and web build passed; device validation remains open (see `TESTING.md`).
- 2026-11-26: Expanded agent and skill guidance for mobile features, backend contract review, library selection, readable code, and commit/handoff rules. Documentation checks are recorded in `TESTING.md`.
- 2026-11-26: Audited the current backend session flow against native requirements and recorded the cookie-only refresh gap in `BACKEND_CONTRACT.md`.
- 2026-11-26: Added a read-only mobile services list using the existing public GraphQL contract. Validation is recorded in `TESTING.md`.
- 2026-11-26: Added an ordered roadmap and privacy/security boundaries for subsequent web and mobile work.
- 2026-11-26: Restricted the public mobile GraphQL URL to HTTPS without embedded credentials or parameters; see `TESTING.md` for checks.
- 2026-11-26: Defined a patient-first native session contract and backend/mobile verification gates in `NATIVE_SESSION_DESIGN.md`; implementation remains open.
- 2026-11-26: Added a disabled-by-default native patient session route on the separate backend branch `codex/native-patient-session` (`2768d2d`); focused build/tests passed, release gates remain open.
- 2026-11-26: Added shared HMAC-keyed native login limits, bounded proxy/body controls, production HTTPS enforcement, and auth-log redaction on backend `codex/native-patient-session` through `1e0e7af`; 170 focused tests passed.
- 2026-11-26: Added a separate mobile CI job for typecheck, Expo dependency compatibility, and Android/iOS bundle exports; repeated local Node 22 typecheck and both exports successfully.
- 2026-11-26: Aligned the mobile TypeScript toolchain with Expo SDK 58 after the online CI compatibility check exposed the stale workspace range.
- 2026-11-26: Confirmed the follow-up mobile CI job passes and updated the doctor-directory harness for the page's existing results ref.
- 2026-11-26: Added accessibility semantics and 44-point touch targets to the public mobile screens, with an 11-check regression gate in mobile CI.
- 2026-11-26: Made public mobile service pagination idempotent by server ID and added an 8-check pure-model CI gate for duplicate, overlap, and retry cases.
- 2026-11-28: Remediated the Expo fingerprint minimatch availability advisory with compatible Expo patches, an exact patched override, and a moderate-or-higher production audit gate.
- 2026-11-28: Added typed English, Korean, and Uzbek localization for the public mobile welcome and services experience, including accessible language controls and semantic view-model errors.
- 2026-11-28: Added guarded pull-to-refresh for the public services catalog; repeated retry/refresh actions are coalesced and a successful refresh replaces the visible list from page one.
- 2026-11-28: Moved the Next.js Pages Router application to `apps/web`, retained root command compatibility and a single lockfile, and updated CI, Docker paths, and web verification paths.
- 2026-11-28: Added a CI regression gate for the relocated web standalone build layout and Docker command paths.
- 2026-11-28: Bounded public mobile catalog requests with cancellation-safe cleanup and added an 8-check timeout regression gate to mobile CI.
- 2026-11-28: Added pure public-catalog page and response-size validation, with a 10-check mobile CI regression gate for malformed and oversized input.
- 2026-11-28: Added a 10-check mocked public-catalog adapter integration gate for minimal request fields and generic HTTP, GraphQL, malformed JSON, and malformed response handling.
- 2026-11-28: Completed an Android physical-device smoke check for the Expo Go welcome and public-catalog configuration state on a Samsung SM-A516N; live HTTPS catalog and broader accessibility/device coverage remain open.
- 2026-11-28: Verified the Android public configuration flow across routes: Korean selection, safe retry without an API URL, and Home navigation retain the localized state.
- 2026-11-28: Added mobile Home, Services, Doctors and Articles tabs with detail screens, light/dark theme and images, connected to the live public API; device rendering remains open.
- 2026-11-28: Redesigned the mobile catalog after the user's reference with MN Hospital colors, added search, filters, related and doctor services, and a light/dark switch; checked on Android.
- 2026-11-28: Rebuilt the mobile app after the website's mobile view with a glass design: header, six-tab navbar, Home sections and carousels, footer, AI assistant, Live chat link, Appointments, Contact, About and Visit guide. Partly checked on Android; see `TESTING.md`.
- 2026-11-29: Added the My page header button and rebuilt the Services, Doctors and Articles lists after the website; not yet seen on a device.
- 2026-11-29: Rebuilt doctor, service and article details after the website; not yet seen on a device.
- 2026-11-29: Added service ordering and price-range filters to the mobile Services screen; not yet seen on a device.
- 2026-11-29: Checked the new mobile screens on Android and fixed secondary button and bar styling.
- 2026-11-29: Added native patient sign-in, secure session handling and a read-only My page; the server route was disabled at that point.
- 2026-11-29: Added mobile booking (service, date, time, order creation) and booking orders on My page; the user later tried it on their phone and reported it good.
- 2026-11-30: Added the mobile payment screen (summary, promo code, cash confirmation, card via website); not yet run on a device.
- 2026-11-30: Added booking order cancellation and homepage promo offers to mobile; not yet run on a device.
- 2026-11-30: Added mobile medical reports and doctor messages; not yet run on a device.
- 2026-12-01: Added mobile comments, likes, doctor follow, notifications, advertisements, live chat and an app icon; not yet run on a device.
- 2026-12-01: Fixed repeated read marking in mobile chat and ported the booking-detail style fix to `apps/web`.
- 2026-12-02: Added payments history and appointment cancel to mobile; removed the My page website shortcut.
- 2026-12-02: Added pending and generic failure feedback to mobile appointment cancellation so repeated taps do not submit duplicate mutations.
- 2026-12-02: Separated appointment cancellation transport, request orchestration, and confirmation view into readable adapter/hook/screen modules.
- 2026-12-02: Moved My page account/order loading and retry into a view-model hook with cancellation on reload and screen exit.
