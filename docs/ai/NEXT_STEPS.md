# Next steps

## 2027-01-02 live catalog and list-render handoff

Android Expo Go with the configured public HTTPS API and asset base showed a loaded Service image, settled Doctors and Articles search actions, and an empty result for an unmatched term. A generic VirtualizedList slow-update warning prompted memoization of unchanged Service and Article cards. Typecheck, localization, and Android/iOS Metro exports passed after the edit; no post-edit device performance measurement was made. See `TESTING.md`.

Next: on a stable Expo Go or reviewed test build, verify live Services Load more from page one to page two, then public error/retry and refresh without logging record details. Measure the card-render change on device before claiming a performance gain. Check actual TalkBack speech/focus and iOS VoiceOver/Dynamic Type separately. Physical Android and standalone APK checks remain distinct. Private-session checks still require isolated HTTPS, disposable accounts, and a reviewed native build; payment and release gates remain open.

## 2026-12-31 live public Android search handoff

Android API 36 Expo Go showed the current mobile search screen move from loading to a live anonymous HTTPS Services result with the committed term in both search fields. The image URL rerun stalled on Expo Go splash, so asset loading is still unverified; see `TESTING.md`. No application code changed and the signed-in phone APK was untouched.

Next: stabilize Expo Go with the configured public asset URL, then check Doctors and Articles search UI, pagination, empty and error states without recording personal or clinical details. Verify actual TalkBack speech/focus and iOS VoiceOver/Dynamic Type separately. Physical Android and standalone APK evidence remain separate. Private-session checks need isolated HTTPS, disposable accounts, and a reviewed native build; payment and release gates remain open.

## 2026-12-31 public status accessibility handoff

The shared public catalog now has visible localized loading text and Android live regions for loading and generic error. Android Expo Go against the synthetic fixture showed error and Retry recovery; loading finished before capture. TalkBack speech/focus was inconclusive because no reliable focus sequence or audio capture was available. The iOS simulator reached an Expo developer tutorial overlay at accessibility-large, so no app layout or VoiceOver result was claimed. See `TESTING.md`.

Next: on a controllable Android device, observe TalkBack focus and actual loading/empty/error speech with the synthetic public fixture. Dismiss the Expo Go developer overlay or use a reviewed test build before repeating iOS Dynamic Type and VoiceOver. Keep live HTTPS public UI, physical Android, and standalone build evidence separate. Private-session checks still need isolated HTTPS and disposable accounts; card payment and release gates remain open.

## 2026-12-30 narrow category and language handoff

The 360 dp Android emulator confirmed horizontal category swipe and Articles selection against the synthetic public fixture. Selection exposed a clipped active chip, so search now puts the active category first. EN/KR bottom tabs stayed on one line at 2.0x; the Uzbek Services tab needed a shorter narrow label and now stays on one line. See `TESTING.md` for exact evidence and limits.

Next: verify TalkBack speech and focus, including loading/empty/error announcements, then iOS VoiceOver and Dynamic Type on the public search screen. A live HTTPS public UI run, physical Android, and an installed standalone build are separate gates. Private-session checks still need an isolated HTTPS backend, disposable accounts, and a reviewed native build; card payment and release gates remain open.

## 2026-12-30 narrow Android layout handoff

The 360 dp `small_phone` emulator exposed a split Doctor tab label at 2.0x. The visible label is now shortened only under the narrow/large-text condition, while the full accessibility name stays `Doctors`; the settled emulator screenshot and UI tree confirmed this. See `TESTING.md` for limits.

Next: check the horizontal category swipe and KO/UZ tab labels at 2.0x on the narrow emulator. Then run TalkBack with observable speech/focus and loading/empty/error announcements, plus iOS VoiceOver/Dynamic Type. Keep the live HTTPS public UI, physical Android, and standalone APK checks separate from synthetic fixture and bundle evidence. Private-session testing still requires an isolated HTTPS backend, disposable accounts, and a reviewed native build; payment and release gates remain open.

## 2026-12-30 accessible public card link handoff

The shared Service, Article, and Offer card action now exposes a localized action with the specific card title. Android UI Automator confirmed the Service and Article link names against synthetic results; see `TESTING.md`. TalkBack was bound in the headless emulator, but spoken focus and announcements were not verified and the emulator was restored to its original accessibility settings.

Next: run TalkBack with observable audio and focus on the search screen, including loading/empty/error announcements; then check a narrower Android AVD and iOS VoiceOver/Dynamic Type. Keep the live HTTPS public UI, physical Android, and standalone APK checks distinct from fixture and bundle evidence. Private-session validation still needs an isolated HTTPS backend, disposable patients, and a reviewed native build; card-payment and release gates remain open.

## 2026-12-30 Android emulator handoff

The `medium_phone` Android API 36 AVD now exists locally. Expo Go against the synthetic public fixture confirmed same-session search submit (`QA`), edit and empty submit (`missing`), Clear, matching header text after each commit, and a settled 2.0x layout; see `TESTING.md`. The test emulator was returned to 1.0x and stopped, and its two reverse ports were removed.

Next: use the emulator for TalkBack spoken focus and loading/empty/error announcements, then check a narrower AVD and iOS VoiceOver/Dynamic Type. Keep a live public HTTPS device UI run separate from fixture evidence. Physical Android and the installed signed-in preview APK remain separate validation; private-session work still needs an isolated HTTPS backend, disposable accounts, and a reviewed native build. Card-payment and release gates remain open.

## 2026-12-29 updated Expo and search accessibility handoff

GitHub `Frontend quality` and secret scan are green for `d9d231b`. With lockfile-matched packages, iOS Expo Go displayed the synthetic `QA` search term in both fields and a Service card. The shared search button now has a localized action label; see `TESTING.md` for the exact check and limits.

Next: verify search edit/clear and category switching on iOS with VoiceOver and Dynamic Type, then Android TalkBack and narrow 2.0x layout when a device is available. Check the old 9091/8082 ADB reverse ports on reconnection. A live public HTTPS device UI check remains separate from the fixture. Private-session checks still require an isolated HTTPS backend, disposable accounts, and a reviewed native build; preserve the signed-in preview APK. Card-payment and release gates remain open.

## 2026-12-28 CI dependency handoff

Check that the `Frontend quality` run for this commit is green on GitHub, then start the app once with the updated Expo packages. `npm audit` and `expo install --check` compare against live registries, so this gate can turn red again without any code change.

## 2026-12-28 public search state and HTTPS handoff

The global header now follows the committed `/search?q=` term, preventing the header from retaining an older value after the search screen edits or clears it. The real anonymous mobile adapter returned nonempty Services, Doctors, and Articles first pages from the HTTPS public API with a generic term; only counts were recorded. Mobile typecheck, catalog/localization/accessibility scripts, and Android/iOS Metro exports passed. On Android Expo Go with a synthetic fixture, the initial `QA` term appeared in both search fields. USB ADB disconnected before the edit/clear transition could be observed; see `TESTING.md`.

Next: when USB ADB is stable, check whether the temporary 9091/8082 reverse ports survived disconnection, then submit another term and clear it on the search screen, confirming the header follows both changes. Then run user-assisted TalkBack spoken focus/announcement checks, narrow Android 2.0x and iOS VoiceOver/Dynamic Type checks. A live public API device UI check remains distinct from the read-only API result. Private-session tests still require an isolated HTTPS backend, disposable accounts, and a reviewed native build; keep the signed-in preview APK untouched. Card-payment handoff and release gates remain open.

## 2026-12-27 public search pagination and large-text handoff

Android Expo Go on the synthetic anonymous fixture now confirms header-icon navigation, a Service result opening its detail page, Services Load more adding result 11 after the first 10, and no further Load more after the total. The fixture's direct item responses were added and tested. At temporary 2.0x system text, the six bottom tab names originally split midword; the constrained tab labels and search inputs now cap at 1.5x, while the search screen and cards retain larger system text. A settled Android screenshot showed full tab names and a visible search result at 2.0x; the original phone setting 1.0 was restored. See `TESTING.md`.

Next: check TalkBack spoken focus order and loading/empty/error announcements with user assistance; check 2.0x on a narrower Android screen or emulator and iOS VoiceOver/Dynamic Type. Verify anonymous search matching against a reachable HTTPS public API separately from this fixture. Private-session tests still need an isolated HTTPS backend, disposable accounts, and a reviewed native build; card-payment handoff and release gates remain open. Preserve the signed-in preview APK.

## 2026-12-27 public search device QA handoff

The anonymous synthetic fixture now covers Services, Doctors, and Articles search, empty results, first-page retry recovery, and Services page two. Android Expo Go showed header keyboard submission, all three category results, clear-to-prompt, an empty Articles search, and a Services HTTP 503 followed by same-screen Retry recovery. The screen's search icon submitted the empty-result term. The header icon, result-to-detail navigation, and pagination were not observed; Expo Go switched to another project during the scroll attempt. See `TESTING.md`.

Next: with Expo Go remaining on MN Hospital, check the header search icon, Services `Load more` from 10 to 11 synthetic results, and result-to-detail navigation. Then check 1.5x/2.0x text and TalkBack with user assistance. The installed signed-in preview APK remains untouched; live backend matching, iOS UI, private-session, payment handoff, and release gates stay open.

## 2026-12-27 unified public search handoff

The header search now opens a public results screen with Services, Doctors, and Articles categories. It uses the existing anonymous catalog queries, bounded term normalization, pagination, empty/error/retry views, and localized labels. Source tests and Android/iOS Metro exports passed; no device UI or live API result was observed for this new screen. See `TESTING.md`.

Next: in Expo Go on a stable device or emulator, submit a header search by keyboard and icon, switch all three categories, edit/clear the term, follow a result to detail, and exercise empty/error/retry/pagination. Check search at large text size and with TalkBack. The signed-in preview APK should remain untouched; private-session, iOS UI, card-payment handoff, and release gates remain open.

## 2026-12-27 scalable bottom reserve handoff

The tab bar, assistant dock, and scrollable bottom reserve now use one font-scale calculation. Mobile typecheck, localization/accessibility scripts, and Android/iOS Metro exports passed. Wireless ADB closed before a 2.0x capture, so this is source and bundle evidence only; see `TESTING.md`. The phone's font setting and signed-in preview APK were not changed.

Next: with stable USB ADB or an emulator, check Services/Doctors/Articles at 2.0x and a narrow screen, including the final footer below the floating assistant controls. Restore any temporary font setting. Then complete user-assisted TalkBack focus/announcement checks and separate iOS VoiceOver/Dynamic Type validation. Private-session, card-payment, and release gates remain as documented below.

## 2026-12-27 large-text navigation handoff

Android Expo Go at temporary 1.5x system text exposed split bottom-tab names. The tab bar now grows for larger text, shows compact localized EN/KR/UZ labels, and keeps the full labels in its accessibility metadata. The assistant dock follows its height. The final 1.5x and restored 1.0 layouts were observed; validation details and limits are in `TESTING.md`. The signed-in preview APK was untouched.

Next: check TalkBack focus order and loading/empty/error announcements with a user-assisted device session. Then test 2.0x text and a narrower Android screen or emulator, plus iOS VoiceOver/Dynamic Type. Keep private-session checks on an isolated HTTPS backend with disposable accounts and a reviewed native build; card-payment handoff and release accessibility review remain open.

## 2026-12-27 public card accessibility handoff

Public catalog card titles now wrap and decorative photo initials are excluded from accessibility focus. Mobile typecheck, the existing source-level accessibility check, and Android/iOS Metro exports passed; device font scaling and screen-reader order have not been observed for this change. See `TESTING.md`. The signed-in preview APK was untouched.

Next: with Expo Go available, temporarily test the Services, Doctors, and Articles lists at larger system text, restore the phone's original font scale, and verify titles, search, chips, and bottom navigation remain usable. Check TalkBack focus order and announcements separately with user assistance; do not infer those from the source-level script. Keep the isolated HTTPS backend/disposable account gate for private flows, plus iOS UI, card-payment handoff, and release accessibility review.

## 2026-12-27 catalog request guard handoff

The public catalog request guard has a deterministic regression for immediate stale-page invalidation, duplicate next-page rejection, and aborted responses. Typecheck and Android/iOS Metro exports passed. On a repeated physical Android Expo Go fixture run, refresh showed its spinner during delayed pagination and the settled list ended at page one with Load more visible. See `TESTING.md` for the observed sequence and limits. The installed signed-in preview was untouched.

Next: check public screen-reader and dynamic-text behavior on a device, then review release accessibility gaps. Keep private-session work on an isolated HTTPS backend with disposable accounts and a reviewed native build; iOS UI, card-payment handoff, and release gates remain open.

## 2026-12-27 Android fixture handoff

Android Expo Go now confirms same-session public Retry recovery after the fixture's HTTP 503 and ordinary Services Load more from 10 to 11 synthetic cards. The delayed page-two versus refresh attempt showed the refresh spinner but lost the final view when the foreground changed to another app; the race remains open. See `TESTING.md` for the exact evidence. The signed-in preview APK was untouched.

Next: repeat the delayed page-two versus refresh check with a stationary device and verify the final list stays at page one after the delayed response. Then check public screen-reader and dynamic-text behavior. Private-session validation still needs an isolated HTTPS backend, disposable accounts, and a reviewed native build; iOS UI, card-payment handoff, and release gates remain open.

## 2026-12-25 synthetic public fixture handoff

The public catalog adapter now permits exact `127.0.0.1` HTTP only in Expo development mode. A local fixture and reproducible adapter test cover an initial 503, successful retry, delayed 10+4 pagination, and rejection of Authorization/Cookie headers; release-mode URL checks still require HTTPS. ADB showed no phone, so this is a host integration check, not an Expo Go or APK result. See `TESTING.md` and the README for fixture use.

Next: with Expo Go attached, run the fixture through ADB reverse and verify same-session Retry and pull-to-refresh while page two is delayed. Keep the installed signed-in preview untouched. Then check screen reader and dynamic text, and pursue private-session validation only with isolated HTTPS backend/disposable accounts and a reviewed native build. iOS UI, card payment handoff, and release gates remain open.

## 2026-12-25 public catalog error handoff

The public list no longer shows Load more while refreshing. Android Expo Go displayed generic unavailable/retry feedback against a deliberately unreachable HTTPS endpoint. A clean development reload with the normal public endpoint restored the catalog; the same-session Retry success and the delayed page-two versus refresh race were not observed. Evidence and limits are in `TESTING.md`. The installed signed-in preview was untouched.

Next: use a controlled public endpoint or fixture that can fail once then succeed to verify the same-session Retry action, and delay page two to observe refresh winning that race. Then check screen reader and dynamic text. Keep private-session validation on an isolated HTTPS backend with disposable accounts and a reviewed native build; iOS UI, card payment handoff, and release gates remain open.

## 2026-12-23 public doctor list handoff

The Doctors card now skips renders for unchanged item references on page append. Catalog regression, mobile typecheck, accessibility check, and Android/iOS Metro exports passed. Expo Go showed the Doctors list and the settled switch between two public doctor detail IDs; no performance measurement or transient-frame proof was made. See `TESTING.md`. The signed-in standalone preview remains untouched.

Next: verify the public catalog refresh versus Load more race with a controlled delayed response, then public unavailable/retry. If a Doctors `VirtualizedList` warning repeats, measure render count/frame timing before further optimization. Same-screen route transitions, screen reader, dynamic text, isolated-backend private-session checks, iOS UI, card payment handoff, and release gates remain open.

## 2026-12-22 public refresh race handoff

The mobile catalog hook now blocks Load more as soon as refresh is queued and discards the old page result even if it settles before React's effect cleanup. Mobile typecheck, catalog/accessibility checks, and Android/iOS Metro bundles passed; the exact race is not covered by the generic harness or a device run. See `TESTING.md`.

Next: use a controlled delayed public response to verify refresh during page-two loading and a rapid Load more tap in Expo Go, then check public unavailable/retry and same-screen detail ID changes. Measure the Doctors list if its VirtualizedList warning repeats before optimizing card rendering. Keep the signed-in standalone preview untouched; private-session, iOS UI, payment handoff, and release gates remain open.

## 2026-12-22 public detail identity handoff

Doctor, Service, and Article detail content now remounts by route ID. This also resets the Doctor's filtered services and the Service detail's related items and selected tab. Typecheck, catalog/accessibility checks, and separate Android/iOS Metro bundles passed; the updated flow was not run on a device or installed APK. See `TESTING.md`.

Next: in Expo Go, change between two public IDs while the same detail route remains mounted and verify that the previous item and related state never appear. Then exercise a controlled public unavailable/retry path and the Load more versus pull-to-refresh race. Screen reader, dynamic text, isolated-backend private-session checks, iOS UI, card payment handoff, and release gates remain open. Preserve the signed-in standalone preview.

## 2026-12-22 Android Doctors pagination handoff

Current `mobile` source in Expo Go appended Doctors page two, reached the footer without another Load more button, and returned to page one after pull-to-refresh. The 16-record public API total and exact device observations are separated in `TESTING.md`. The signed-in standalone preview was untouched.

Next: exercise a controlled public unavailable/retry path and the race between Load more and pull-to-refresh on a device, then review screen reader and dynamic text behavior. Profile the Doctors list if the observed VirtualizedList warning repeats. Keep an isolated HTTPS backend, disposable accounts, and a reviewed native build as prerequisites for cookie/header and private-session validation. iOS UI, card payment handoff, and release gates remain open.

## 2026-12-21 Android public filter handoff

Current `mobile` source in Expo Go displayed the new Obstetrics/Gynecology, Pediatrician, and Dentist filters with matching public cards; Announcement displayed the expected empty state. The active chip now remains visible after the results remount. Read-only API counts and separate automated/device evidence are in `TESTING.md`. The signed-in standalone preview was untouched.

Next: complete Doctors Load more on a stationary Expo Go screen and confirm the six second-page cards and final button state; Articles has seven public records and no second page. Then check pull-to-refresh, public error/retry, screen reader, and dynamic text. A controlled native build and disposable backend state are still needed for cookie/header and private-session checks. iOS device, payment handoff, and release gates remain open.

## 2026-12-20 public filter handoff

Live public API pages exposed mobile's first-page filter gap: one service type and two doctor specialties appeared only on page two. Both apps now use `packages/domain` for the complete backend enum set. Web build, mobile typecheck, catalog/localization checks, and Android/iOS Metro exports passed; see `TESTING.md`. The connected phone switched foreground apps before the new chips could be observed, so no device result is claimed for this code.

Next: in Expo Go, verify the newly available Obstetrics/Gynecology service type and Dentist/Pediatrician doctor chips, their server-filtered results, and an empty category state; then finish Doctors/Articles pagination, refresh/error/retry, screen reader, and dynamic text. Keep the installed signed-in APK untouched until a separate reviewed build and isolated test backend are ready. Native cookie, private session, iOS device, payment handoff, and release gates remain open.

## 2026-12-19 anonymous fetch cookie boundary

Public catalog and AI assistant requests now use `credentials: omit` because Expo's native fetch otherwise includes cookies. Request-level regressions and source review are recorded in `TESTING.md`. No installed APK, native cookie jar, or backend log was observed. ADB currently lists no phone; the signed-in installed app remains untouched.

Next: with a controlled native build and disposable backend state, verify that public catalog and assistant requests send no Cookie header after a test cookie exists. Keep the separate native signup cookie-isolation gate open. Reconnect Android for Doctors/Articles pagination, refresh/error/retry, screen reader and dynamic text checks. Private session, iOS device, payment handoff and release gates remain open.

## 2026-12-19 catalog refresh handoff

The public catalog hook now accepts pull-to-refresh while Load more is in flight. Returning to page one aborts the old request, so its result cannot append to the refreshed list. This is a mobile source change; see `TESTING.md` for automated checks and device limits.

Next: on Android Expo Go, exercise a slow next-page request followed immediately by pull-to-refresh and confirm that only refreshed page-one cards remain. Also verify Doctors and Articles pagination, refresh/error/retry feedback, screen reader, and dynamic text. Private session gates still need an isolated HTTPS backend, disposable accounts, and a reviewed APK; preserve the signed-in installed app.

## 2026-12-19 Android public pagination handoff

Android Expo Go showed the current public Services Load more transition: another card appeared, and the button was absent at the end. This verifies the basic live Services path only. A pull gesture produced no observable refresh result. The signed-in standalone preview and patient data were not used; see `TESTING.md`.

Next: check Doctors and Articles pagination, duplicate-free cards across all fetched pages, pull-to-refresh with an observable loading/result state, and public error/retry in Expo Go. Keep screen reader and dynamic text checks open. Private rejection, logout, account switch, and storage-failure validation still require an isolated HTTPS backend, two disposable patients, and a reviewed APK. Preserve the signed-in installed app. iOS device, signup cookie, card handoff, and release gates remain open.

## 2026-12-16 phone-free public pagination handoff

Public catalog pagination now counts fetched page positions rather than unique cards when deciding whether to show Load more. Synthetic overlapping/empty-page regression and mobile typecheck passed; Metro export results are in `TESTING.md`. No phone, patient account, private environment, or application data was used for this change.

Next: on an attached Android device, verify real Services/Doctors/Articles pagination, duplicate-free cards, pull-to-refresh, and error/retry with a reachable HTTPS public API. Keep screen reader and dynamic text checks open. Private rejection/logout/account-switch tests still require an isolated HTTPS backend, two disposable patients, and a reviewed APK; preserve the signed-in installed app. iOS device, signup cookie, card handoff, and release gates remain open.

## 2026-12-16 rejected-session cleanup handoff

Terminal native rejection now hides private state and exposes the existing restore retry if SecureStore deletion fails. A retry clears the pending credential directly instead of refreshing it again. Synthetic session regressions and mobile typecheck passed; Metro export results are in `TESTING.md`. ADB showed no connected phone today, so no device result or new APK is claimed.

Next: with an isolated HTTPS backend, two disposable patients, and a reviewed APK, verify rejection, storage deletion failure/retry, logout/restart, account switch, and delayed private reads without touching the signed-in installed app or production data. Public pagination, refresh, error/retry, screen reader and dynamic text checks still need an attached device. Backend revocation, signup cookie isolation, iOS device, card handoff, and release gates remain open.

## Paused handoff — 2026-12-15 (resume 2026-12-16, Asia/Seoul)

Stopped at the user's request after `28f34ad` (`fix: submit mobile catalog search by tap`) was pushed to `origin/mobile`. Before this handoff edit, the `mobile` worktree was clean and tracking `origin/mobile`. Android Expo Go public-flow observations and the search fix are recorded in `TESTING.md`; the standalone APK was not rebuilt or installed. Metro was stopped, USB port forwarding removed, and the phone returned to Android Home. Do not assume ADB, Metro, or an app session remains available tomorrow.

Resume by checking Git branch/remote/status, root/mobile agent rules, skills, and this handoff. Next, complete the remaining public device checks that need no patient account: pagination, pull-to-refresh, unavailable/retry, dynamic text and screen-reader behavior. For private session and account-switch validation, first prepare an isolated HTTPS backend, two disposable patients, and a reviewed APK; preserve the signed-in installed app and production data. Terminal-rejection cleanup, signup cookie isolation, iOS device, card handoff, and release gates remain open.

## 2026-12-15 Android public-flow handoff

Current mobile source ran in Expo Go on the USB-connected Android device with the public HTTPS API. Home totals, Services cards, Procedure selection, unmatched search empty state, and Guest chat connection/notice were observed. The catalog search icon now submits the draft query; its device retest, typecheck, accessibility check, and Android/iOS Metro exports passed. No public message was posted. The installed standalone APK was not rebuilt or changed.

Next: prepare the isolated HTTPS backend and two disposable patients before a reviewed APK and account-switch/logout/restart/private-read test. Do not use the current signed-in account or production database for those checks. The broader public gate still needs pagination, pull-to-refresh, error/retry, screen reader, dynamic type, and standalone APK checks. Terminal-rejection credential cleanup, signup cookie isolation, iOS device, card handoff, and release gates remain open.

## Paused handoff — 2026-12-14 (resume 2026-12-15, Asia/Seoul)

Stopped at the user's request after `695792d` (`fix: guard native account replacement`) was pushed to `origin/mobile`. The checkout was clean and the local and remote branch SHAs matched before this handoff update. No phone, APK build/install, live backend, or patient data was used in today's account-replacement work; the installed APK still predates it.

Tomorrow, check branch, remote, status, root/mobile `AGENTS.md`, skills, and this handoff first. The next validation gate is an isolated HTTPS backend, two disposable patients, and a reviewed APK: verify login, account switch, logout/restart, delayed private reads/mutations, Guest chat, and a controlled storage-failure retry without touching the current signed-in production account. If that environment is unavailable, review the remaining terminal-rejection credential cleanup and backend revocation contract in code, recording synthetic checks separately from device results. Signup cookie isolation, iOS device, card handoff, and release gates remain open.

## 2026-12-14 account replacement handoff

Native login and manual sign-out now share a credential-deletion transition. Synthetic storage-failure regressions, mobile typecheck, and Android/iOS Metro exports passed. No phone, private environment, application database, or backend account was used; the installed APK predates these changes.

Next: prepare an isolated HTTPS backend with two disposable patients and a reviewed APK for device tests of normal login/switch/logout/restart, delayed reads and mutations, and a controlled storage-failure fixture. Check that the current signed-in production account is untouched. Terminal-rejection credential cleanup, backend revocation, Guest chat, signup cookie isolation, iOS device, card handoff, and release gates remain open.

## 2026-12-14 manual sign-out handoff

Manual mobile sign-out now reports a storage deletion failure instead of showing a false signed-out state. Synthetic session regression, localization, accessibility, typecheck, and Android/iOS Metro exports passed. The current installed APK predates this and the other recent fixes; no phone or backend was used today.

Next: prepare an isolated HTTPS backend and two disposable patient accounts, then build a reviewed test APK for normal logout/restart, account switch, refresh, delayed private reads and a mutation. Use a controlled development fixture to exercise SecureStore deletion failure and retry; do not force a storage fault on the user's signed-in production app. Review the remaining automatic credential-cleanup paths and backend revocation behavior separately. Guest chat, signup cookie isolation, iOS device, native backend persistence/ingress, card handoff, and release gates remain open.

## 2026-12-13 mobile Guest chat handoff

Mobile public live chat now posts as Guest without a patient token in the URL. Backend Guest tests, mobile regressions, localization, typecheck, and Android/iOS Metro exports passed. No updated APK was built or installed. The previously installed Android APK still uses the old mobile chat path.

Next: prepare the isolated HTTPS backend and two disposable patient accounts, then build a reviewed APK for device tests of account switching, restore failure/retry, private reads/mutations, and public Guest chat. Verify the Guest notice and draft reset on the installed app. Review the separate web/backend authenticated socket token-query design before any claim that credentials are absent from all WebSocket URLs. Signup cookie isolation, native backend persistence/ingress, iOS device, card handoff, and release gates remain open; keep the current production account untouched.

## 2026-12-13 native restore failure handoff

SecureStore read failure now produces a retryable unavailable state instead of silently appearing as an empty session. Synthetic regression, mobile typecheck, and Android/iOS Metro exports passed. No device or backend was used, and the existing APK does not contain the 2026-12-12 or 2026-12-13 fixes.

Next: prepare an isolated HTTPS backend and two disposable patient accounts. Build a new reviewed test APK for that backend, then exercise startup storage failure/retry, session refresh/logout, delayed chat reads, account switch, and one private mutation on a device. Verify that the new account retains its credential and no previous account's data reappears. Signup cookie isolation, native backend persistence/ingress, iOS device, card handoff, and release gates remain open. Do not use the currently signed-in production account for these tests.

## 2026-12-12 private polling handoff

The reusable private reader now waits for one focused request to finish before another polling tick can start. Android/iOS Metro exports and mobile typecheck passed; the 2026-12-11 APK predates this correction, and no phone or backend was used today.

Next: prepare an isolated HTTPS backend and two disposable patient accounts before rebuilding and installing another test APK. Exercise delayed chat polls, account switch, refresh, logout, signup cookie isolation, and a private mutation on the installed build. Confirm that old data cannot reappear, no new-account session is expired by an old response, and a mutation belongs only to its initiating account. Do not use the current signed-in production account for these checks. iOS device, native backend persistence/ingress, card handoff, and release gates remain open.

## 2026-12-11 updated Android test APK handoff

Built `apps/mobile/builds/preview-connected-2026-12-11.apk` from clean `mobile` HEAD `5e351cf`. It contains the 2026-12-10 auth/session changes and the two public live API/asset URLs. Package and Android Debug signing certificate match the installed preview, so an in-place update is technically possible. No phone was connected, no APK was installed, and the user's current signed-in app was not touched. This build alone does not validate the newer session behavior.

Next: prepare an isolated HTTPS backend and two disposable patient accounts, then review device storage and the signed-in app's data before any APK replacement. On the installed updated build, delay a private read and mutation across account switch and verify that the new account never sees old data, a late rejection cannot log it out, and the submitted action belongs only to the initiating account. Check native signup cookie isolation separately. Keep the live production account, payment, iOS, and release gates untouched.

## 2026-12-10 private action ownership handoff

Remaining mobile private reads and actions now request the initiating patient's token and expire only that patient's rejected session. Private reader state and public comment drafts are reset across account changes. Node 22 typecheck, synthetic session regression, and Android/iOS Metro exports passed. The installed Android APK predates this code; no private device flow was exercised.

Next: use two disposable patient accounts on an isolated HTTPS backend and a reviewed installed build to delay a read and a mutation across account switch. Confirm that old data/drafts never appear under the new account, a late rejection does not sign out the new account, and an already submitted action is attributed only to its original account. Keep real patient data and the user's current signed-in app out of this test. Signup cookie isolation, native backend persistence/ingress, iOS, and release gates remain open.

## 2026-12-10 session switch race handoff

The native session controller now ties refresh to the current login generation, serializes SecureStore reads/writes/clears, and ignores stale restore or refresh completions after account change. Delayed two-account regressions, Node 22 mobile typecheck, and separate Android/iOS Metro exports passed. This code is not in the APK currently installed on the user's phone.

Next: validate refresh, logout, and account switch on an installed build with two disposable patients and an isolated HTTPS backend. Confirm that the new account retains its session and no old private response appears after delayed requests; include app restart and temporary storage/network failures. Do not switch or clear the user's signed-in production account for this test. The backend persistence/ingress, signup cookie isolation, iOS device, and release gates remain open.

## 2026-12-10 Android Expo Go signup navigation

The current mobile branch rendered the native signup form in Expo Go on the connected Android phone. Empty submission produced a local validation message, and Sign in returned to the native sign-in form. No credentials or account mutation were sent. The phone still has the prior connected standalone APK, with roughly 799 MB free before this Expo Go check; the revised auth guard was not installed as an APK.

Next: with an isolated HTTPS backend and disposable accounts, validate one pending sign-in, rapid duplicate taps, failure recovery, signup uncertainty, cookie isolation, and account switch. Rebuild and install a separately reviewed APK when device storage and signing/update path permit; keep Expo Go evidence separate from standalone and iOS checks. Do not alter the user's currently signed-in production account or submit a live signup for validation.

## 2026-12-10 auth request guard handoff

Sign-in now rejects rapid duplicate taps before React's pending state renders. Login and registration inputs plus their alternate route action are disabled while their request is pending. Node 22 mobile typecheck and separate Android/iOS Metro exports passed. No new APK was built or installed; the connected APK on the phone still contains the previous UI.

Next: validate this revised interaction on an installed build with a disposable account and isolated HTTPS backend. Check rapid sign-in taps, pending navigation, temporary failure, terminal rejection, signup uncertainty, and account switching without real patient data. Keep the previously documented cookie isolation, deployed backend, and iOS device gates open. Do not replace the user's currently signed-in app merely to test this UI change; inspect its local data and signing/update path first.

## 2026-12-09 connected login/signup build handoff

The first installed preview had empty API URLs, so sign-in and signup could not work in it. A second debug-signed APK with public live API/asset URLs was built at `apps/mobile/builds/preview-connected-2026-12-09.apk` (SHA-256 `462a63f96a93411c5604e71646e572b37781d9ab66432fde02f5edcc85f141cf`). After free space rose to about 1.0 GB, `adb install -r --no-streaming` returned `Success` on the USB Android 13 Samsung SM-A516N. The installed APK hash matches this file, MainActivity opened, and no app data was cleared. About 0.9 GB remained afterward. Public Home showed catalog totals. The user reported signing in personally, and My page displayed private content; the assistant did not submit credentials or mutations.

Next: inspect native signup form navigation without submitting personal details. Use disposable identities and an isolated backend for controlled registration, login/session rotation, cookie isolation, account switch, error handling, and private-data leakage checks; the deployed backend revision and signup-log redaction are not confirmed. The connected build points to the live endpoint, so submitting signup there would create a real account. Keep the remaining low device storage in mind before another build or update.

## 2026-12-09 local APK handoff

A 35 MB debug-signed local release APK was built from a clean Git archive and saved at `apps/mobile/builds/preview-local-2026-12-09.apk`; SHA-256 `2527c06a1bf0f3ef673a26dd8f4222b89920c288f52dfc1e0d00968b35a2b17e`. This is not the EAS-signed preview artifact. The first Wi-Fi ADB install failed with only 533 MB free on `/data`; after the user freed space, the second install succeeded. Standalone Home rendered with `—` catalog totals, Services showed the generic missing-API-URL state, and a force-stop/reopen returned to MainActivity without Expo Go or Metro. No patient flow was run.

Next: keep this local debug-signed APK for public standalone regression only. For patient flows, configure an isolated HTTPS test backend and disposable accounts, then verify signup-cookie isolation, account switching, booking, checkout, and app return on an installed build. Do not use real patient data. Expo cloud build still needs user login and EAS archive inspection. Its signing key will differ from this local debug key; do not replace or uninstall the installed package without checking whether it now contains user data. The isolated-backend signup, account-switch, payment, and iOS device gates remain open.

## 2026-12-08 USB Android handoff

ADB connected to the Android 13 Samsung SM-A516N, and Expo Go rendered the public Home screen through USB Metro. This does not close the standalone APK gate. The attempted blank-URL run picked up public production URLs from the ignored local `.env.local` even with empty shell variables and `EXPO_NO_DOTENV=1`; a cache clear and Expo Go restart did not change that observation. Do not treat the previous empty-variable Metro exports as proof of an API-free APK. No local env file or patient data was changed.

Next: sign in to Expo locally without sharing credentials in chat. Inspect the EAS archive and the preview build configuration to confirm `.env.local` is absent and both embedded public URLs are blank, then build the preview APK. Install it on the connected phone and verify standalone launch plus the no-configuration public state before any isolated-backend patient tests. Keep Expo Go, native APK, and live clinical validation as separate results.

## 2026-12-07 preview APK build handoff

The `mobile` branch now has `apps/mobile/eas.json` profile `preview` and Android package `uz.mnhospital.preview`. Its checked-in public API/asset URLs are blank, so the first APK is a standalone shell for launch/no-configuration checks, not a live patient test. Expo config, Node 22 typecheck, and Android/iOS Metro exports passed. EAS CLI 28.2.0 ran, but `eas whoami` reported `Not logged in`; no APK was built or installed.

Next: sign in to Expo on this machine without sharing a password/token in chat, link the Expo project if prompted, and run `npx eas-cli build:inspect --platform android --stage archive --profile preview --output /tmp/mnhospital-eas-archive` from `apps/mobile` to confirm local env/credentials are absent. Then run `npx eas-cli build --platform android --profile preview`, review the actual public URL configuration and signing, download/install the APK, and observe standalone launch. Use an isolated HTTPS test backend and disposable patients for the signup-cookie, account-switch, appointment, and checkout gates below. The native card handoff and production release remain separate. Do not count a Metro export or EAS queue entry as an installed APK.

## 2026-12-06 sync and test APK preflight

At this handoff, `mobile` and `origin/mobile` were synchronized at `145f439` before this documentation update, with a clean worktree. The user asked when the app can be installed as an APK; a standalone APK has **not** been built or installed. The last Android/iOS results are Metro bundle exports, not native builds. `apps/mobile/app.json` has no `android.package`, and the mobile workspace has no `eas.json` or generated `android/` project. The checked machine has no EAS CLI in `PATH`, no Android SDK at the standard user path, and only JDK 25/27 registered. These observations do not establish that cloud build credentials or other SDK locations are absent.

Next build slice: choose the final Android application ID, add a test-only EAS APK profile and review which public API URL is bundled, set up Expo/EAS access without storing credentials in Git, then run an Android test build. Keep signing credentials private. If the build succeeds, install the APK by a direct download link or ADB when a phone is available. Verify that it launches as a standalone app, then run the disposable-account, cookie, account-switch, checkout and navigation checks already listed below. Do not label the APK production-ready or infer payment/signup success from installation. Local builds instead require a supported JDK and Android SDK. The previously deferred standalone-install gate remains open until an APK is actually installed and observed.

## 2026-12-06 owner-bound request handoff

My page, appointment cancellation, and checkout now use the initiating patient's session for token access and rejected-session cleanup. Typecheck, session regression, and Android/iOS Metro exports passed; no device or live API flow was run. With two disposable patients on an installed app, verify switching accounts while a read or mutation is delayed, then check that the new account remains signed in and no old private data appears. Use disposable appointments/orders only for mutation checks. The native card handoff still needs the backend contract and sandbox tests below; signup cookie isolation and real account creation remain separate device/backend gates. Do not treat the exports as those results.

## 2026-12-05 offline payment handoff

The read-only card-payment contract audit is in `BACKEND_CONTRACT.md`. Native card checkout remains gated because the existing Eximbay sandbox flow needs a web PATIENT session and browser JavaScript SDK, while its return goes to a web page. Next independent work: design and test a backend-issued, short-lived, patient-bound launch/return contract in an isolated environment, then add the native adapter/view and installed-app return checks. The app must re-read owned checkout state after return and never trust a return URL as a paid result. Do not touch real payment or patient data. Signup cookie and disposable-account device checks in the 2026-12-04 handoff remain open; Android ADB was not used today. Keep social OAuth as its own later contract.

## 2026-12-04 cookie isolation handoff

Installed Expo 58.1.1 source indicates that the registration request's `credentials: 'omit'` disables native cookie handling on Android and iOS. A disposable local cookie probe reached the host and bundled in Expo Go, but ADB disconnected while the splash screen was visible, so no device result was observed. Temporary probe files and processes were removed. Reconnect the Android device and finish the synthetic include/omit/after probe, then repeat on iOS or a suitable native build. Do not treat source inspection, Metro bundling, or the splash screen as proof of cookie isolation. Next, use an isolated test backend and disposable account details for the signup/login/duplicate/lost-response checks below. Keep real patient data, application database, card payment, and deployment out of this validation.

## Paused handoff — 2026-12-03 (resume 2026-12-04, Asia/Seoul)

Stopped at the user's request after `c38d7e7` (`feat: register patients in mobile`) was pushed to `origin/mobile`. The `mobile` checkout was clean and synchronized at pause. The Android Expo Go Metro process was stopped; do not assume USB, ADB, API reachability, or a patient session persists tomorrow. Start by checking Git status, remote and branch, then read the root/mobile agent rules, skills, and this handoff. This section supersedes the older signup-browser resume instructions below.

1. Verify native signup against an isolated test backend with disposable details only: one creation, native login, duplicate username/phone, uncertain response, password clearing, and account switch. Confirm the backend revision redacts duplicate-key logs. Check whether the GraphQL signup interceptor's browser cookie is stored or sent by Expo fetch on Android and iOS; if isolation fails, design a native signup endpoint without browser cookie issuance. Do not use a real patient identity.
2. With disposable patient data, finish the pending phone-edit and appointment-cancel device checks. Never change a real contact or booking for validation.
3. Review a server-confirmed Eximbay card payment handoff and return contract, then separate social OAuth redirects. Current card payment opens the website; social login has no native path. Keep payment credentials out of an unreviewed WebView.
4. Standalone Android installation remains deferred by the user; iOS device, release, deployment and clinical privacy gates remain open. Bundle exports and the Android Expo Go UI check do not close them.

## Resume after native registration — 2026-12-03

The prior Chrome Custom Tab signup return problem is avoided by a native registration form. The USB Android UI, local validation and native Sign in navigation passed, but no account was created. With disposable test details and an isolated test backend, verify one signup and native login, duplicate username/phone feedback, lost-response behavior, password clearing, account switch, backend log redaction, and whether the GraphQL signup response's browser cookie is stored or sent by Expo fetch on Android and iOS. If cookie isolation cannot be established, add a backend native signup route without a browser session. Do not submit a real patient identity. After that, examine a server-confirmed Eximbay card handoff and return flow, then separate social OAuth redirect contracts; neither should acquire credentials or payment data through an unreviewed WebView. Current card payment still opens the website. Standalone Android and iOS device checks remain open.

## Resume after 2026-12-03 USB and dependency pass

The npm dependency maintenance passed the checks listed in `TESTING.md`. On the USB Android device, signup opened in a Chrome Custom Tab from signed-out My page. Chrome Desktop site was enabled; turning it off made the form readable. Both Android Back and the Custom Tab X returned to Expo Go home instead of native My page, including after a fresh Metro launch. `createTask: false` did not resolve it and was removed. Verify this return flow in a standalone Android build when that separate build gate is resumed; then decide whether a native handoff change is needed. Do not submit a registration without disposable details. Next, use only disposable patient/appointment data for phone edit and cancellation checks already listed below. iOS device validation remains a separate release gate.

## Paused handoff — 2026-12-02 (resume 2026-12-03, Asia/Seoul)

Work stopped at the user's request after `d3e995c` (`feat: edit patient phone in mobile`) was pushed to `origin/mobile`; the `mobile` checkout was clean and synchronized at pause. Start tomorrow by checking branch, remote, status, root/mobile `AGENTS.md`, `SKILLS.md`, the relevant skill, and this handoff. Do not assume a Metro process, ADB connection, or patient session remains active overnight.

1. With the phone available for testing, verify the existing signup button opens `/account/join` in Expo's in-app browser and closes back to native My page. A web signup does not establish a native session. Do not create an account unless using disposable test details.
2. On a disposable signed-in patient, check native phone editing: invalid format, one valid changed number, duplicate-number failure, return/reload, and leaving during a slow request. Avoid real patient contact changes. Check the account switch guard separately.
3. With a disposable appointment only, verify appointment cancellation, generic failure feedback, and account/order refresh. Do not mutate a real booking.
4. Keep card payment and social OAuth on their existing boundaries until server-confirmed handoff/return contracts are reviewed. Recheck the backend signup exception log and dependency advisories before release. Android and iOS exports are recorded in `TESTING.md`; they are not device validation.

## Patient phone edit — 2026-12-02

On a disposable Android test account, verify My page phone edit with a valid changed number, invalid format, duplicate number, retry and screen exit during a slow request; then re-open My page and verify the server value. Do not edit a real patient's contact details. The phone is the only native profile field edited so far; name, email and clinical profile fields need separate contracts and privacy review. The device shifted to another foreground app during this turn, so registration browser and phone edit UI were not validated on device. Keep the registration return check and appointment cancellation test gate below open.

## Registration handoff — 2026-12-02

Check on Android and iOS that My page opens `/account/join` inside the Expo browser, closes back to native My page, and permits a newly registered test patient to sign in through the native session route. Use only a disposable test account. Registration currently starts a separate web session; native session creation is not inferred from browser completion. Review the backend duplicate-account exception logging and re-run a reachable dependency audit before release. Card payment still needs a server-confirmed payment handoff/return contract; social OAuth needs its own native redirect contract. Continue the My page and appointment-cancel device checks below.

Next: the catalog tabs, details, images, dark mode and language switching passed an Android Expo Go check (see `TESTING.md`). Still check light mode, pagination, pull-to-refresh, error states, screen reader, dynamic type, the opened booking page, iOS and a standalone build. This supersedes the older welcome/services-only wording below.

Follow the ordered gates in `ROADMAP.md`. Public mobile transport hardening is implemented; an Android Expo Go smoke check passed, while the broader device validation gate remains open. Backend native session release work can progress without treating that gate as passed.

The following older roadmap notes remain for historical context. Native patient login and the `apps/web` move were implemented later; their remaining device, backend and release gates are tracked in the current handoff above and `TESTING.md`.

1. Continue device validation. Android 13 Samsung SM-A516N in Expo Go passed the portrait welcome screen, EN/KR/UZ switching, Korean/Uzbek wrapping, cross-route Korean state, Home navigation, and generic no-API retry state. Still check a reachable HTTPS catalog, pagination uniqueness, pull-to-refresh, timeout, screen-reader labels/order/announcements, dynamic type, 44-point targets, contrast, dark mode, small/large screens, iOS, and a standalone installed build. `simctl` remains unavailable.
2. Complete the patient-first backend route at `mnhospital` branch `codex/native-patient-session` (`1e0e7af`): use a disposable isolated Mongo database to verify atomic rate counters/session persistence, then verify the real proxy hop, forwarded HTTPS, 8 KiB body limit, and generic errors in a non-production ingress environment. Browser/native mock regressions and log redaction passed. The route remains disabled by default; application data and deployment require explicit authorization.
3. Start a Docker daemon or use CI to build the relocated web image and check its container healthcheck. The standalone server already returned a local `/api/health` response for the migration commit, but Docker and browser validation remain separate. The code migration details are recorded in `WEB_RELOCATION_PLAN.md`.
4. Validate the new public services screen on a device with a reachable HTTPS API. Confirm real titles, empty/error/retry, malformed-response handling, pagination, pull-to-refresh, the 15-second generic timeout, and no sensitive data in logs. The mocked adapter integration gate is not a live endpoint check. The GraphQL contract is documented in `BACKEND_CONTRACT.md`; booking remains gated on separate server contract checks.
5. Monitor Expo releases and remove the exact `minimatch` override only when Expo fingerprint resolves to a patched range and fingerprint generation, moderate-level audit, web build, mobile typecheck, and both exports still pass.

## After the 2026-11-28 redesign

Next candidate: the AI assistant screen, since `askHospitalAssistant` is anonymous. Booking, payments, profile and messages still wait for the native session gate. Remaining redesign checks are listed in `TESTING.md`.

## Resume here — 2026-12-01

The planned mobile screens are written. What remains is verification and release.

1. Run on a device: everything added since 2026-11-30 (see `TESTING.md`): payment actions, reports, messages, comments, likes, follow, notifications, advertisements, live chat, in light and dark, KR and UZ. Posting, chat and messages are visible to real users, so use test content only.
2. Standalone Android install (deferred by the user): JDK 17 and Android SDK, set `android.package` (proposed `uz.mnhospital.app`), release APK with the debug key. Confirm before starting.
3. Before release: backend rate-limit/IP and log checks, expiry and refresh, account switch, offline sign-out, blocked account, reinstall, iOS, screen reader, large text, store assets and signing.
4. Not in the app: card payment (website), footer social links, splash screen, push notifications, staff roles, social login and native signup. Website signup opens in an in-app browser; its native sign-in handoff needs a device check.
5. Server cleanup (user's): block the test patient, cancel test bookings, remove `/root/mnhospital.env.bak`.
6. The booking-detail style fix is on `master` and now in `apps/web` here. Run `npm ci` locally before a web build (stray duplicate React). CI `verify` fails on the older `verify-doctor-directory` check.
7. `yarn.lock` was not updated for `expo-blur` and `expo-linear-gradient`; the repository installs with `package-lock.json`.

### Readiness estimate — 2026-12-01

A judgement, not a measurement: patient screens written about 90% (missing card payment in the app, signup and social login, push notifications, splash); device verification about 60% (Android only); release work about 10% (icon done; no standalone build, signing, iOS or store listing). Overall about 65%.

### Leaving the app — 2026-12-02

Remaining website exits for a patient: card payment (Eximbay SDK runs in a browser; in-app payment needs a server-confirmed handoff and return flow) and social login. Account signup now opens `/account/join` in an Expo in-app browser, with separate native sign-in afterward; a fully native signup still needs a backend session contract. My page displays basic account details and now edits the phone number; name, email and clinical profile editing remain open.

### After the 2026-12-02 cancel feedback fix

Appointment cancellation and its generic failure feedback still need a disposable test appointment on Android, followed by an account refresh and payment history check. Do not submit a mutation against a real patient booking. The code has typecheck, session regression and bundle-export evidence only.

The cancellation request is now in `accountApi`, its pending/error lifecycle in `useAppointmentCancellation`, and confirmation rendering in `MyPageScreen`. Device verification with a disposable appointment is still the next gate; bundle export does not close it.

My page account/order requests now live in `useAccountViewModel`. Verify navigation away during a slow reload, account switch, and cancellation refresh on a real Android test session; current evidence covers typecheck, session regression and Metro exports.
