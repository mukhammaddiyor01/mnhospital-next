# Testing

## 2027-01-02 live public Android catalog and card render pass

- Android API 36 `medium_phone` Expo Go ran the current `mobile` source with supported Node 22 Metro, a public HTTPS GraphQL URL, and the configured public asset base. The anonymous `/search?q=a` Services card initially showed its image frame, then its remote image loaded. The same term was present in both search fields. Doctors and Articles each produced a settled result action in the same live session; no record names, clinical text, or request variables were retained in test output.
- A direct anonymous search with an unmatched synthetic term showed the empty state and the term in both fields. A live Load more transition was not confirmed. During later scrolling/navigation the emulator returned to the launcher; AndroidRuntime did not report a stack trace, so no application crash or pagination result is inferred.
- Metro reported a generic VirtualizedList slow-update warning while a long list was rendered. Service and Article cards now use React memoization, as the existing Doctor card does; this is a source-level render optimization, not a measured frame-time fix. After the edit, Node 22 mobile typecheck, localization verification (358 keys), and separate Android and iOS Metro exports with blank public URLs passed. No new installed APK, post-edit emulator UI, physical Android, iOS UI, or screen-reader speech was checked.
- The test emulator's 8082 reverse mapping was removed and its reverse list was empty before shutdown. Metro and the AVD were stopped. The signed-in phone APK and private data were untouched.

## 2026-12-31 live anonymous HTTPS search on Android emulator

- Android API 36 `medium_phone` Expo Go loaded the current mobile branch through localhost Metro with `EXPO_PUBLIC_API_URL=https://mnhospital.uz/graphql` and no credentials. The public `/search?q=a` screen showed the same committed term in the header and screen fields, a visible loading state, then a settled Services card with a server supplied public list price. This confirms one live anonymous HTTPS UI path on an Android emulator, not private data access or a physical device check.
- The first run left `EXPO_PUBLIC_ASSET_URL` blank, so its image fallback appeared. A rerun with the public asset base from `.env.example` remained on the Expo Go splash; remote image loading was not verified. Doctors, Articles, pagination, empty/error states, TalkBack speech, iOS UI, and the installed APK remain separate checks.
- No application source changed in this pass. Metro bundled during the emulator run; no new typecheck, export, or native build was run. The test AVD exited; a later sandboxed ADB cleanup check could not start its daemon, so port cleanup was not independently confirmed. The signed-in phone APK and patient data were untouched.

## 2026-12-31 public catalog status accessibility

- Source review against React Native's Android `accessibilityLiveRegion` guidance found that public loading had only a named spinner and the generic error text had no live region. The shared `StateView` now renders localized visible loading text with a polite live region and marks the spinner decorative. Its error text retains the alert role and gains an assertive live region. The existing empty-state polite live region is unchanged. This is a source-level accessibility improvement, not proof of speech.
- Android API 36 `medium_phone` Expo Go used only the credential-rejecting synthetic `QA retry` fixture. A settled screenshot showed the generic unavailable message and Retry; tapping Retry then showed the synthetic Article card. The loading transition completed before a settled screenshot, so the new loading label was not visually captured. A separate TalkBack attempt bound its service, but focus gestures did not yield a reliable element sequence. Computer audio capture was unavailable in this session. TalkBack was restored off and its service list cleared.
- On the separate iPhone 17 simulator, Dynamic Type was changed from `large` to `accessibility-large` and Expo Go bundled the public app, but the Expo developer tutorial covered the screen. No iOS app layout or VoiceOver result was accepted. The setting was restored to `large` and read back; the test simulator was shut down.
- Node 22.24.0 mobile typecheck, localization (358 keys), and source accessibility checks passed. Separate Android (1274 modules) and iOS (1280 modules) Metro exports with blank public URLs passed. The Android QA reverse ports were removed and verified absent; fixture, Metro, and emulator were stopped. These are not installed APK, physical phone, live HTTPS, or spoken screen-reader results.

## 2026-12-30 narrow Android search categories and localization

- On the 360 dp `small_phone` Android API 36 emulator at temporary 2.0x font scale, Expo Go used only the credential-rejecting synthetic public `QA` fixture. Swiping the search category row revealed the full Articles chip; tapping it showed the synthetic Article result. Before the fix, changing category reset the row and left the selected Articles chip partly clipped. The search now puts the selected category first; a fresh Metro reload showed Articles fully visible and selected. This is public fixture UI evidence, not live backend matching.
- The Korean search and six bottom tabs were observed at 2.0x with no split tab words. In Uzbek, the bottom Services label split `Xizm` / `at`; the narrow visible label now reads `Xizm.` on one line in a settled screenshot. The full accessibility name remains from `nav.services` in code; spoken TalkBack and UI Automator were not repeated in this pass. The selected Uzbek category and its synthetic result remained visible.
- Node 22.24 mobile typecheck, localization (358 keys), and source accessibility checks passed. Separate Android (1274 modules) and iOS (1280 modules) Metro exports with blank public URL variables passed. These exports are bundle checks, not installed builds or iOS UI validation. The emulator font scale was restored to 1.0 and read back; its 9091/8082 reverse ports were removed and verified absent. Metro, fixture, and AVD were stopped. No patient request, live API call, or physical phone was used.

## 2026-12-30 narrow Android 2.0x tab layout

- Created a separate Android `small_phone` AVD, 720×1280 pixels at 320 dpi (360 dp width), and ran the current Expo Go source against the credential-rejecting synthetic public fixture. At font scale 2.0, a settled `/search?q=QA` screenshot showed the bottom `Doctor` label split into `Docto` and `r`; the larger `medium_phone` QA had not exposed this.
- The tab layout now chooses a short visible Doctor label only below 390 dp when font scale is above 1.4. A fresh Metro bundle on the same `small_phone` at 2.0x showed `Home`, `Care`, `Doc`, `Read`, `Appts`, and `Help` on one line. Android UI Automator showed the tab's full `Doctors` accessibility name and visible `Doc` text. Korean keeps `의사`; Uzbek uses `Dok` in the same narrow condition. Spoken TalkBack and those language layouts were not checked here.
- The search title, inputs, first synthetic Service card, and category row remained visible; the third category was partly clipped, and horizontal swipe was not checked. The emulator font scale was restored to 1.0 and read back. This is emulator UI evidence, not a physical phone, installed APK, iOS UI, or live HTTPS backend result.
- After the source edit, Node 22.24.0 mobile typecheck, localization (357 keys), and source accessibility checks passed. Separate Android and iOS Metro exports with blank public URL variables passed. The emulator's 9091/8082 reverse ports were removed and verified absent; fixture, Metro, and emulator were stopped. No patient or live backend request was made.

## 2026-12-30 public card link accessibility

- In the Android API 36 `medium_phone` emulator, the synthetic Service card's link appeared in the accessibility tree as `Explore,` plus an icon glyph, without identifying which Service would open. The Article and Offer cards used the same `More` component. The link now has a localized action plus its card title as an explicit accessibility label; navigation, publication, and pricing rules did not change.
- After a fresh Metro bundle, Android UI Automator showed `Explore: QA public service 1` for the synthetic Service and `Read article: QA Article One` for the synthetic Article. This confirms Android accessibility-node names, not spoken TalkBack output or iOS VoiceOver behavior. The Offer variant was source-reviewed but not rendered in this fixture.
- TalkBack was temporarily enabled and `dumpsys accessibility` showed its spoken-feedback service bound. A first-run notification prompt was denied. In this headless emulator session, swipe/key attempts did not produce a reliably observable item-focus sequence or captured speech, so spoken focus order and loading/empty/error announcements remain open. TalkBack was restored to off (`accessibility_enabled=0`, service list `null`).
- Node 22.24.0 mobile typecheck, localization (356 keys), and source accessibility checks passed. Android and iOS Metro exports with blank public URLs passed separately. The emulator's 9091/8082 reverse ports were removed; Metro, fixture, and emulator were stopped. The installed preview APK, patient data, and live API were not used.

## 2026-12-30 Android emulator public search QA

- Installed Google's Android emulator and created a separate `medium_phone` AVD (Android API 36, Google Play ARM64). Expo Go opened the current `mobile` source through localhost Metro and the credential-rejecting synthetic public fixture. This is an emulator result, not a physical Android phone, installed preview APK, or live backend check.
- In one Expo Go session at font scale 1.0, keyboard submission of `QA` showed the same committed term in the global header and search-screen field, with a synthetic Service result. Editing the screen draft to `missing` left the header at `QA` before submission; after keyboard submission both fields showed `missing` and the empty state appeared. Tapping Clear then emptied both fields and showed the search prompt. Screenshots were inspected after each settled state.
- At temporary Android font scale 2.0, the search title/input, the first two category chips and part of the third, the first synthetic card, and all six bottom-tab names remained visible on the `medium_phone` viewport. The category row supports horizontal scrolling in code, but its gesture was not checked here. Expo Go's developer menu briefly overlaid the screen after reopening and was dismissed before judging the settled layout. The scale was restored to 1.0 and read back.
- Only the emulator's 9091/8082 ADB reverse ports were removed and verified absent. Metro, fixture, and emulator were stopped. No app source changed in this QA pass. TalkBack speech/focus, narrower devices, physical Android, live HTTPS device UI, and a standalone APK remain separate gates.

## 2026-12-29 updated Expo simulator smoke and search action label

- GitHub `mobile` commit `d9d231b` completed `Frontend quality` (run 52292713722) and `Repository secret scan` (run 52292713813) successfully. These are CI results for that commit, not a production release.
- Node 22.24.0 `npm ci` restored local dependencies to the lockfile and reported 0 vulnerabilities. Before reinstalling, local `node_modules` still held Expo 58.1.4 and Expo Router 58.1.1, so that first Metro start was not counted as an updated-package check.
- After reinstalling, iOS 27.3 iPhone 17 simulator with Expo Go 58.0.9 bundled the app. The `QA` deep link showed the same term in the global header and search-screen field plus a synthetic Service result from the credential-rejecting loopback fixture. This verifies initial iOS runtime rendering with updated packages; edit/clear, VoiceOver, Dynamic Type, live HTTPS matching, and standalone iOS/Android builds remain unverified. No real patient account or backend was used.
- The shared native `SearchBar` icon now uses the localized `search.submit` action label instead of the input placeholder. After this source edit, Node 22.24.0 mobile typecheck, localization (356 keys), and source accessibility checks passed; Android and iOS Metro exports with blank public URL variables passed separately. The simulator screenshot above preceded this label edit, so spoken VoiceOver and TalkBack output remain device validation gates. Bundle exports do not establish installed-app behavior.

## 2026-12-28 CI repair: outdated Expo packages and semver advisory

- `Frontend quality` had been failing since at least `385b24c` (2026-12-18) on branch `mobile`. In run 52276667097 the `verify` job failed at `npm audit` (moderate semver ReDoS) and the `mobile` job at `expo install --check` (`expo` and `expo-router` behind); neither came from the header change in `5fd85d8`.
- Updated `expo` to ~58.1.5, `expo-router` to ~58.1.2 and the locked `semver`. From a clean worktree on Node 22.20.0, every workflow step passed, including `npm ci`, web build, audit (0 vulnerabilities), Expo check and Android/iOS exports.
- On an iOS 27.3 simulator in Expo Go, before the package update, header search, clear and search-screen resubmit worked without a crash. The updated packages were not run on a device or simulator. `yarn.lock` was not regenerated.

## 2026-12-28 public search state and live anonymous API

- The global header now reads the active `/search` query parameter and updates its controlled input when the committed term changes; the on-screen search view and header use the same bounded term. This change does not add a request or private state.
- A read-only Node 22.20.0 run loaded the actual mobile catalog model and adapter with `EXPO_PUBLIC_API_URL=https://mnhospital.uz/graphql`, `__DEV__=false`, and a generic `a` term. Services returned total 13 (10 first-page rows), Doctors 12 (10), Articles 7 (7). The run printed only these counts; it made no authenticated request or mutation. Publication, match semantics, and totals remain server-owned. This is API evidence, not a device render or privacy audit.
- Node 22.20.0 `npm run mobile:typecheck`, `test:mobile:catalog`, `test:mobile:localization` (356 keys), and source-level `test:mobile:a11y` passed. Separate offline Android and iOS Metro exports with blank public URL shell variables passed. These are source and bundle checks, not installed APK/iOS UI results.
- Android 13 Samsung SM-A516N, Expo Go against the local synthetic fixture via USB ADB: after submitting `QA`, both header and search-screen inputs displayed `QA` with a synthetic Services card. USB ADB disappeared before the search-screen clear/edit transition could be observed. The fixture and Metro were stopped; with no connected device, the two QA reverse ports could not be explicitly removed or checked. Confirm their state on reconnection. The signed-in preview APK and private data were untouched.

## 2026-12-27 public search pagination, detail, and 2.0x Android text

- The credential-rejecting loopback fixture now serves matching synthetic public `getService`, `getDoctor`, and `getArticle` detail items, with no real backend forwarding. Node 22.20.0 `npm run test:mobile:public-fixture` passed its list, page-two, empty, retry, detail, missing-item, and credential-boundary assertions. This adapter harness is not a device result.
- Android 13 Samsung SM-A516N, Expo Go, font scale 1.0: tapping the global header search icon with `QA` opened the public Services search. Tapping the first synthetic service opened its detail with the matching title; Back returned to search. After scrolling to the tenth result, Load more appended `QA public service 11`. Scrolling to the footer showed no second Load more button. The source was the local synthetic fixture over ADB reverse, not a live API or installed APK.
- A temporary 2.0x font scale on the Home screen showed the compact six-tab names splitting midword before the fix. With `maxFontSizeMultiplier={1.5}` on the tab labels, a settled 2.0x Android screenshot showed Home, Care, Doctor, Read, Appts, and Help on one line. The same cap was applied to the two constrained single-line search inputs. A second 2.0x run opened `/search` with `QA`; the search field, horizontally scrollable category chips, and first synthetic service card were visible. One intermediate screenshot caught Metro's blank reload screen and was not counted as a layout result.
- The phone's original font scale 1.0 was restored and read back after each temporary run. The fixture, Metro, and only the 9091/8082 ADB reverse ports were stopped/removed. The signed-in preview APK and private data were untouched. TalkBack spoken behavior, narrow Android layout, iOS UI, and live HTTPS backend matching remain unverified.
- After the final source edit, Node 22.20.0 mobile typecheck, catalog, localization (356 keys), source-level accessibility, and public-fixture checks passed; `git diff --check` passed. Separate offline Android (1272 modules) and iOS (1278 modules) Metro exports with blank public URL shell variables passed. Exports are bundle checks, not native installs or iOS UI validation.

## 2026-12-27 public search Android QA fixture

- The existing anonymous loopback fixture was extended with synthetic Services (11), Doctors (2), and Articles (2) for `QA`, empty results for `missing`, and fail-once HTTP 503 for `QA retry`. It still rejects Authorization/Cookie headers and does not forward requests to a real backend. Node 22.20.0 `npm run test:mobile:public-fixture` passed, including each category, page two, empty, retry, and credential rejection; `npm run mobile:typecheck` passed.
- Android 13 Samsung SM-A516N at system text scale 1.0: Expo Go with ADB reverse to the local fixture and Metro showed header keyboard Search opening `/search`; Services, Doctors, and Articles tabs each displayed matching synthetic cards. Clear showed the prompt. The search-screen icon submitted `missing` and Articles showed its empty state. `QA retry` showed generic unavailable and Retry on Services; one tap recovered the synthetic service card without leaving the screen. This is device UI evidence against a fixture, not live backend matching.
- During the scroll toward Services `Load more`, Expo Go showed a different project's bundling screen; page-two append and result-to-detail were not observed. Header icon submission, large-text search, TalkBack, and iOS UI also remain unverified. Metro, fixture, and the two ADB reverse ports were stopped/removed. No font setting, installed signed-in preview APK, or private data was changed.
- After the device run, the header search icon's touch target was widened from 36 to 44 points. Separate offline Android (1272 modules) and iOS (1278 modules) Metro exports with blank public URL shell variables passed after this final source change; `git diff --check` passed. The final width was not rechecked on device. Bundle exports are not installed-app or iOS UI checks.

## 2026-12-27 unified public search

- Header Enter and search icon now route a nonblank bounded term to `/search`; that screen switches Services, Doctors, and Articles while retaining the same term. An empty term shows a prompt rather than fetching the full catalog. Result components remount for a changed term or category, reusing existing anonymous adapter pagination, empty/error, pull-to-refresh, and retry handling. No private API or patient state is used.
- Node 22.20.0 `npm run mobile:typecheck`, `npm run test:mobile:catalog` (term normalization and each resolver input), `npm run test:mobile:localization` (356 keys), and source-level `npm run test:mobile:a11y` passed. Separate offline Android (1272 modules) and iOS (1278 modules) Metro exports with blank public URL shell variables passed. `git diff --check` passed. These are source and bundle checks, not installed-app or live search results.
- Device navigation, live backend matching, screen-reader behavior, and iOS UI were not checked for this change. The installed signed-in preview APK and private data were untouched.

## 2026-12-27 scalable bottom reserve

- Source review found that `useTabBarHeight` stopped growing at 84 points after 1.3x, while `Page` and `CatalogList` kept a fixed 220-point bottom reserve. The tab bar, assistant dock offset, and both scrollable bottom reserves now derive from the same font scale, preserving the previously observed 64/84-point values at 1.0/1.5 and calculating 104 points at 2.0. This is a layout calculation, not a new patient or API rule.
- Node 22.20.0 mobile typecheck, `test:mobile:a11y`, and `test:mobile:localization` (353 keys) passed. Separate Android and iOS `EXPO_OFFLINE=1 EXPO_NO_DOTENV=1` Metro exports with blank public URL shell variables passed; `git diff --check` passed. Exports are bundle checks, not native UI results.
- Wireless ADB initially listed the Android phone and Expo Go opened with the synthetic public fixture, but screenshot/shell transport then closed. No 2.0x font setting was applied, no screenshot or layout result was obtained, and the temporary fixture/Metro were stopped. The installed signed-in APK and private data were untouched. Repeat the 2.0x visual check only with stable USB ADB or an emulator; TalkBack and iOS UI remain unverified.

## 2026-12-27 Android large-text bottom navigation

- USB ADB detected Android 13 Samsung SM-A516N with initial system `font_scale` 1.0. Current source ran in Expo Go against the local synthetic public catalog fixture. At temporary `font_scale` 1.5, Services hero, search, category chips, More filters, and a synthetic service card remained visible and scrollable. Doctors and Articles hero, filter, retry, and bottom tabs rendered; the fixture does not serve those catalog queries, so their card layouts were not checked.
- Before the fix, six bottom-tab names were fixed at a small font. Allowing scaling and two lines alone split words mid-letter at 1.5. The final compact EN/KR/UZ tab labels were observed on the device at 1.5 without those splits; the bar grew and the assistant buttons stayed above it. At restored 1.0, the shorter tab labels and normal-height bar rendered. An Android UI hierarchy dump exposed the full English accessibility labels Home, Services, Doctors, Articles, Appointments, and Contact, but this does **not** verify TalkBack spoken order or announcements.
- The original `font_scale` 1.0 was restored and checked after the temporary device runs. Metro, local fixture, ADB reverse, and temporary screenshots/XML were removed. The installed signed-in preview APK and private data were untouched.
- Node 22.20.0 mobile typecheck, `test:mobile:localization` (353 keys), and the source-level `test:mobile:a11y` passed. Separate Android and iOS `EXPO_OFFLINE=1 EXPO_NO_DOTENV=1` Metro exports with blank public URL shell variables passed. These are bundle checks, not an installed native build or iOS UI check; 2.0x text, smaller screens, TalkBack, and VoiceOver remain open.

## 2026-12-27 public card text accessibility

- Public service, doctor, and article card titles no longer use one-line truncation. Decorative catalog photos and fallback initials are excluded from accessibility focus; the named doctor image links retain their explicit labels. No API, patient data, or business rule changed.
- Node 22.20.0 `npm run mobile:typecheck` and `npm run test:mobile:a11y` passed. The existing accessibility script checks shared source semantics; it does not simulate TalkBack or font scaling. Separate Android and iOS `EXPO_OFFLINE=1 EXPO_NO_DOTENV=1` Metro exports with blank public URL shell variables passed. `git diff --check` passed.
- USB ADB detected the Android phone at its existing `font_scale` 1.0. Its font setting was not changed, and no new Expo Go screen-reader or 1.5x text check was performed. The installed signed-in preview APK was untouched. Android/iOS Metro exports are bundle checks, not installed-app results.

## 2026-12-27 catalog request guard

- Extracted the existing public catalog request sequencing into a feature-owned guard and added a deterministic regression: a pending second page becomes stale immediately when refresh is queued, a same-tick Load more is rejected, the refreshed request is accepted, and an aborted request is rejected. `npm run test:mobile:catalog` passed (`MOBILE_CATALOG_VERIFIED`); Node 22.20.0 `npm run mobile:typecheck` passed.
- Separate `EXPO_OFFLINE=1 EXPO_NO_DOTENV=1` Android (1269 modules) and iOS (1275 modules) Metro exports with blank public URL shell variables passed. These are bundle checks, not native installs or iOS UI checks. `git diff --check` passed.
- The first Android Expo Go attempt ended when the phone moved to another foreground app. After the user left Expo Go ready, the controlled fixture was restarted on USB ADB. With the public Services Load more visible after service 10, it was tapped, the list was moved to the top, and pull-to-refresh showed its spinner during the fixture's eight-second page-two delay. After the delay, the list still ended at `QA public service 10` with Load more visible; service 11 had not appended. This is device UI evidence for refresh winning the delayed-page sequence, not a capture of every network frame or an installed APK result. No private API, patient action, or installed preview APK was used. Metro, ADB reverse, and temporary screenshots were cleaned up.

## 2026-12-27 synthetic public catalog on Android Expo Go

- USB ADB detected Android 13 Samsung SM-A516N. Expo Go loaded the local synthetic fixture through `adb reverse` for Metro port 8082 and catalog port 9091. The first Services request returned HTTP 503; the device showed the generic unavailable state and Retry. Tapping Retry in the **same Expo Go session** showed `QA public service 1` without restarting Metro or the app.
- The first page contained 10 synthetic services. Tapping Load more appended `QA public service 11` on the device. This confirms the ordinary second-page transition for the fixture, separately from the host adapter test.
- A delayed Load more followed by pull-to-refresh showed the refresh spinner. The foreground then changed to another app before the final Services list could be inspected, so stale-page rejection in this device race remains **unverified**. Do not treat the earlier host adapter check as that race result.
- This was a development Expo Go public-data check, not a standalone APK, live API, iOS, screen-reader, or patient-session test. No credentials, private data, or mutations were used. The installed signed-in preview APK was untouched.

## 2026-12-25 synthetic public catalog retry fixture

- `test:mobile:catalog` passed for the release HTTPS guard and development-only `http://127.0.0.1` exception; localhost, LAN HTTP, and URL parameters remain rejected. Mobile TypeScript typecheck passed.
- `test:mobile:public-fixture` started the synthetic HTTP server on loopback and used the real catalog adapter. The first ranked Services page returned HTTP 503, the next request returned 10 synthetic items of 14, and the delayed second page returned 4 after at least 7.5 seconds. The fixture rejected synthetic Authorization and Cookie headers. No production API, patient data, or mutation was involved.
- Separate Android (1268 modules) and iOS (1274 modules) `EXPO_NO_DOTENV=1` Metro exports with blank public URLs passed in removed temporary directories. ADB listed no attached device, so Expo Go same-session Retry and refresh-versus-page-two behavior remain unverified. The signed-in standalone APK was untouched.

## 2026-12-25 public catalog failure state

- Android 13 Samsung SM-A516N ran Expo Go with a deliberately unreachable HTTPS public API URL. Services showed the generic unavailable message and Retry control without displaying transport details. Retry was tapped, but the endpoint rejected immediately, so a visible loading transition or successful retry within that bundle was not established.
- After restarting Expo Go with a cleared Metro cache and the normal public HTTPS endpoint, Home showed 14 services and 16 doctors and Services showed a public card. This confirms recovery after a development bundle restart, not recovery by Retry in the same session. The signed-in standalone APK and private backend operations were untouched.
- The public list view now hides Load more while `refreshing` is true; that exact button transition was not observed on the device. Node 22 mobile typecheck, catalog and accessibility checks passed. Separate Android (1268 modules) and iOS (1274 modules) `EXPO_NO_DOTENV=1` Metro exports with blank public URLs passed in removed temporary directories. Metro, ADB reverse, and temporary captures were cleaned up.

## 2026-12-23 public doctor detail and list render

- Android 13 Samsung SM-A516N ran current source in Expo Go against the public HTTPS API. Two read-only public doctor IDs opened in sequence via detail deep links; after navigation settled, the second doctor's name and photo replaced the first. The immediate capture still showed the first route while Android/Expo handled the new link, so a frame-by-frame guarantee against transient old content is not claimed.
- The Doctors tab and first public card rendered after memoizing `DoctorCard`. The catalog regression now checks that appending a page preserves the existing item's object reference. This supports skipping unchanged card renders, but no frame timing, render count, or repeat of the earlier `VirtualizedList` warning was measured.
- Node 22 mobile typecheck, catalog and accessibility checks passed. Separate Android (1268 modules) and iOS (1274 modules) `EXPO_NO_DOTENV=1` Metro exports with blank public URLs passed in removed temporary directories. These do not validate standalone APK performance or iOS UI. The signed-in preview APK and private data were untouched.
- Metro and ADB reverse were stopped; temporary public-ID and screenshot files were removed.

## 2026-12-22 public catalog refresh race guard

- Source review found a same-tick gap: `refresh()` set the reload ref, but `loadMore()` did not read it before React rendered the new loading state. A pending page response could also settle before effect cleanup. The hook now rejects Load more while a reload is queued and uses a request generation to ignore that stale response immediately.
- Node 22 mobile typecheck, `test:mobile:catalog`, and `test:mobile:a11y` passed. Separate `EXPO_NO_DOTENV=1` Android (1268 modules) and iOS (1274 modules) Metro exports with blank public URLs passed in removed temporary directories; `git diff --check` passed. The generic catalog harness does not simulate this exact same-tick hook race.
- No device race, network fault, installed APK, patient session, or backend mutation was tested for this change. A controlled delayed-response device check remains open.

## 2026-12-22 public detail route identity

- Code review found that a mounted detail screen can retain its previous item's state when the route ID changes before the effect for the new request runs. The Doctor detail also holds a services list whose fetch effect intentionally reads its filter only at mount. Doctor, Service, and Article detail content now remounts by route ID so those states start under the new ID.
- Node 22 mobile typecheck, `test:mobile:catalog`, and `test:mobile:a11y` passed. Separate Android (1260 modules) and iOS (1266 modules) `EXPO_NO_DOTENV=1 npx expo export` runs with blank public URLs passed in removed temporary directories; `git diff --check` passed. These are code, test, and bundle checks, not a same-screen route-ID device test or standalone APK validation.
- Switching between two public detail IDs on a retained navigation screen still needs Expo Go or native-device observation. No patient data, private request, backend mutation, or installed preview APK was used.

## 2026-12-22 Android Doctors pagination and refresh

- Android 13 Samsung SM-A516N ran current `mobile` source in Expo Go with the public HTTPS API through a temporary Metro/ADB reverse connection. The signed-in standalone preview, patient session, and private mutations were untouched.
- On the unfiltered Doctors list, the page-one footer showed Load more. After a stationary accessibility-bounds tap, a new doctor card appeared below the former last card. Scrolling through the appended cards reached the footer without another Load more button. The API's previously observed total was 16 (10 on page one, 6 on page two); the device check confirmed the appended list and terminal state, not a separate count of every rendered card ID.
- From the loaded list, returning to the top and pulling down showed the native refresh spinner. After it settled, the page-one cards remained and Load more reappeared at the footer, consistent with a page-one replacement. A refresh racing an in-flight page-two request was not exercised on this device.
- Metro emitted one React Native `VirtualizedList` slow-update warning during the long Doctors scroll. No frame timing or repeated reproduction was measured; profile the list before claiming a performance defect or fix.
- Public error/retry, screen reader, dynamic text, iOS UI, and standalone APK behavior remain unverified. This was device observation only; no source or automated test changed.

## 2026-12-21 Android public category filters

- Android 13 Samsung SM-A516N connected over wireless ADB. Current `mobile` source ran in Expo Go via a temporary reversed Metro port and the documented public HTTPS API. Home showed 14 services and 16 doctors. No installed preview APK, patient session, private mutation, or clinical data was used.
- Public API read-only filters returned Obstetrics/Gynecology services 1, Dentist doctors 2, Pediatrician doctors 2, and Announcement articles 0. On Expo Go, the three nonempty category chips produced matching public cards. Announcement showed the localized empty state. After the chip-order adjustment, the selected Obstetrics/Gynecology, Pediatrician, Dentist, and Announcement chips remained visible beside All with selected styling.
- Node 22 mobile typecheck, catalog regression, localization (347 keys), and accessibility checks passed. Separate Android and iOS `EXPO_NO_DOTENV=1 npx expo export` runs with blank public URLs passed (1260 Android, 1266 iOS modules) into removed temporary directories. These bundle checks do not verify iOS UI or a standalone APK.
- Doctors Load more was visible, but the attempted activation was inconclusive because the foreground screen changed to Contact; no second-page device result is claimed. Pull-to-refresh, error/retry, screen reader, dynamic text, native cookie behavior, and iOS remain open. Metro and ADB reverse were stopped and temporary QA captures removed, without changing the phone's foreground app.

## 2026-12-20 complete public catalog filter options

- Read-only live public GraphQL checks returned Services 10+4 of 14, Doctors 10+6 of 16, and Articles 7+0 of 7, with no duplicate IDs across the checked pages. The second pages contained one service type and two doctor specialties absent from page one. Backend enum files and web filter enums matched those values.
- Mobile chips now use the shared backend enum set rather than a first-page catalog request. Node 22 mobile typecheck, catalog regression, and localization (347 keys) passed. Web typecheck passed after granting access to its incremental cache. The first web build failed because Next did not transpile the new TypeScript workspace; after adding `transpilePackages`, the production web build passed with existing Sass `@import` deprecation warnings. The web standalone gate passed (11 checks). Separate Android and iOS `EXPO_NO_DOTENV=1 npx expo export` runs with blank public URLs passed (1260 and 1266 modules) into removed temporary directories.
- Android ADB reconnected and current Expo Go source bundled, but the phone foreground switched to another app before filter controls could be observed. Device chip selection, category result/empty states, standalone APK, and iOS UI remain unverified. Metro and the temporary ADB reverse were stopped; temporary local QA captures were deleted. The signed-in preview APK and private data were not used.

## 2026-12-19 anonymous mobile fetch credentials

- Reviewed installed Expo 58 native fetch: the JavaScript wrapper defaults to `include`; Android uses a no-cookie jar for `omit`, and iOS disables request cookie handling for non-`include`. Catalog and assistant adapters now pass `credentials: omit` explicitly.
- `npm run test:mobile:catalog` passed (`MOBILE_CATALOG_VERIFIED`) with assertions on catalog and assistant request credentials; `npm run mobile:typecheck` passed after the source edit. Session, localization (347 keys), and accessibility checks also passed earlier this turn. Separate Android and iOS `EXPO_NO_DOTENV=1 npx expo export` runs passed into temporary directories with blank public URLs (1259 Android, 1265 iOS modules); those directories were removed. These are source, synthetic, and Metro checks, not native cookie capture or an installed build. ADB listed no attached device.

## 2026-12-19 catalog refresh during pagination

- Node 22 `npm run mobile:typecheck` and `npm run test:mobile:catalog` passed (`MOBILE_CATALOG_VERIFIED`). Separate Android and iOS `EXPO_NO_DOTENV=1 npx expo export` runs with blank public URLs passed (1259 Android, 1265 iOS modules) into temporary directories, which were removed.
- The hook now allows a refresh to supersede an in-flight next-page fetch; React effect cleanup aborts that request and its aborted completion cannot update the list. Existing catalog regressions cover the pure model and adapter, not this timing path. No controlled slow response, phone refresh, standalone APK, private account, or iOS device result was observed for this change.

## 2026-12-19 Android public Services pagination

- Wireless ADB detected an Android 13 Samsung SM-A516N. Current `mobile` source ran in Expo Go through `adb reverse tcp:8081`; Metro bundled 1419 Android modules. The public Home showed 14 services and 16 doctors with the live HTTPS API.
- On Services, Load more was visible after the initial cards. Tapping it revealed another public card (Dentistry). At the end of the resulting list, the cards flowed directly into the footer and Load more was absent. This is a live device check of the basic Services pagination transition, not a proof of duplicate-free cards across every page or all filters.
- A downward gesture from the top of Services left the same screen visible; no refresh indicator or changed data was observable, so pull-to-refresh remains unverified. Doctors/Articles pagination, error/retry, screen reader, dynamic text, standalone APK, private account behavior, and iOS remain open. No patient action or mutation was submitted; the signed-in installed preview was left untouched.

## 2026-12-16 public catalog pagination boundary

- The pure catalog regression verifies page one with total 18 can load more; page two reaches that total boundary even though 20 fetched rows with overlapping IDs render only 15 cards. An empty page with a larger reported total also stops. `npm run test:mobile:catalog` passed (`MOBILE_CATALOG_VERIFIED`). Node 22 `npm run mobile:typecheck` passed.
- Separate Android and iOS `EXPO_NO_DOTENV=1 npx expo export` runs passed into temporary directories with public URL variables unset. These are Metro bundles, not native builds. No live public API, device pagination, private data, or APK was used for this increment.

## 2026-12-16 terminal native cleanup retry

- Synthetic controller test: a rejected refresh with SecureStore deletion failure hides the owner, retains the stored credential, and returns `unavailable`. A repeated restore while deletion still fails sends no second refresh. Once deletion succeeds, restore clears storage without refreshing; `npm run test:mobile:session` passed (`MOBILE_SESSION_VERIFIED`). Node 22 `npm run mobile:typecheck` passed.
- Separate Android and iOS `EXPO_NO_DOTENV=1 npx expo export` runs passed into temporary directories with public URL variables unset. These are Metro bundles, not native builds. ADB listed no connected device; no APK, real SecureStore fault, backend revocation, patient account, or device flow was tested.

## 2026-12-15 Android public catalog and search action

- USB ADB detected Android 13 Samsung SM-A516N. Current `mobile` source ran in Expo Go through `adb reverse tcp:8081`, Node 22 Metro, and the public HTTPS catalog endpoint. Home showed 14 services and 16 doctors; Services loaded public cards, the Procedure chip selected, and an unmatched submitted search reached the empty state. Public live chat connected, displayed the Guest notice and history, and showed one online participant. No message or patient action was sent.
- On the device, typing a query then dismissing the keyboard left the old cards visible because Search/Enter had not submitted it. After making the magnifier an accessible submit button, clearing the query restored cards; entering an unmatched query and tapping the magnifier changed the list to the empty state. Node 22 `npm run mobile:typecheck` and `npm run test:mobile:a11y` passed. Separate Android and iOS `expo export` runs passed into temporary directories.
- This is Expo Go public-flow evidence. No APK was built or installed, no isolated backend or disposable patient was available, and no login, account switch, SecureStore failure, private mutation, or iOS device behavior was tested. The installed APK still predates the recent source changes.

## 2026-12-14 account replacement storage failure

- Synthetic tests first sign in patient one, force SecureStore clear failure, and verify a proposed patient-two login is never called. Patient one remains the current owner with the same stored credential and access token. After clear is restored, patient two login succeeds and becomes the stored owner. A second case starts signed out with an unread stored credential, forces clear failure, and verifies that no new login request is sent. `npm run test:mobile:session` passed (`MOBILE_SESSION_VERIFIED`).
- Node 22 `npm run mobile:typecheck` passed. Separate Android and iOS `expo export` runs passed into temporary directories. No APK was built or installed, no real SecureStore fault or backend account was used, and no device account switch was observed. `git diff --check` is the final whitespace gate.

## 2026-12-14 manual sign-out storage failure

- The synthetic session harness forces a SecureStore clear failure during manual logout. It verifies a retryable `unavailable` error, retained owner and credential, continued access for that owner, and no premature server revocation call. A second attempt with deletion restored verifies that the owner and stored credential clear and one revocation is attempted. `npm run test:mobile:session` passed (`MOBILE_SESSION_VERIFIED`).
- Node 22 `npm run mobile:typecheck`, `npm run test:mobile:localization` (347 keys), and `npm run test:mobile:a11y` passed. Separate Android and iOS `expo export` runs passed into temporary directories. `git diff --check` is the final source/Markdown whitespace gate.
- These are synthetic controller, TypeScript, localization, accessibility, and Metro checks. No Android APK was rebuilt or installed; no physical device, real SecureStore failure, app restart, backend revocation, or patient data was used.

## 2026-12-13 mobile Guest live chat

- Read backend `master` socket gateway and focused tests without editing its checkout. `npm test -- --runInBand --no-cache apps/mnhospital-api/src/socket/socket.gateway.spec.ts` passed: 1 suite, 8 tests, including Guest send/history and no private participant event delivery. The backend checkout had two pre-existing deleted AI-chat spec files; they were not touched.
- Mobile `npm run test:mobile:session` passed (`MOBILE_SESSION_VERIFIED`), including a URL regression that removes a supplied query/fragment. `npm run test:mobile:localization` passed (346 keys), the mobile accessibility check passed, and Node 22 `npm run mobile:typecheck` passed. Separate Android and iOS `expo export` runs passed into temporary directories.
- These are source, mocked backend, TypeScript, and Metro checks. No updated APK was built or installed, no physical device or live WebSocket was used, and no patient account or clinical data was touched. Web authenticated token-query behavior and deployed proxy logs were not tested.

## 2026-12-13 native restore read failure

- The session harness now rejects a simulated SecureStore read failure as `unavailable`, verifies the stored credential and signed-out view state are unchanged, and verifies that no refresh request starts. A delayed failed read after a replacement login is ignored and the new account remains current. `npm run test:mobile:session` passed (`MOBILE_SESSION_VERIFIED`).
- Node 22 `npm run mobile:typecheck` passed. Separate Android and iOS `expo export` runs passed into temporary directories. These checks do not validate Android/iOS SecureStore, an installed APK, a real backend, or a two-account device flow.

## 2026-12-12 focused private polling

- Reviewed the chat's ten-second private reader: interval ticks could overlap one another, allowing an older response to replace a newer result. The hook now skips ticks while a read is pending and checks cancellation after token acquisition as well as after the read.
- Node 22 `npm run mobile:typecheck` passed. Separate Android `expo export` (1259 modules) and iOS `expo export` (1265 modules) passed, writing only to temporary directories. These verify TypeScript and Metro bundling; no installed APK, native UI, delayed network fixture, real backend, or account-switch behavior was exercised.

## 2026-12-11 Android test APK build and inspection

- Created a clean Git archive from `mobile` HEAD `5e351cf`; no `.env.local` was copied. Node 22 `npm ci`, Expo Android prebuild, and Java 17 Gradle `app:assembleRelease` passed (532 tasks; 6m 25s). Android SDK Platform/Build Tools 37.0.0 and NDK 27.1.12297006 were used. This was a local native build, not an EAS cloud build.
- The 100,443,565-byte APK is `uz.mnhospital.preview`, version 0.1.0, target SDK 36. SHA-256: `1f407badfd3cc730ae420166204d7895ee969668fda822ff4fff0072a3d94bdb`. `apksigner verify` passed; certificate SHA-256 `fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c` matches the prior connected APK. This is an Android Debug signer, not a production release key. The artifact is Git-ignored under `apps/mobile/builds/`.
- Exact byte inspection found each expected public URL once in APK entries and no `.env.local` entry. This is a narrow artifact inspection, not proof that all runtime data is private. No phone, app account, backend request, signup, or patient data was used. The previously installed 2026-12-09 APK was not replaced, so current code has no installed-app validation.

## 2026-12-10 patient-bound private mobile actions

- Node 22.20.0 `npm run mobile:typecheck` and `npm run test:mobile:session` passed. Separate Android and iOS `expo export` runs passed. `git diff --check` passed, and a source search found no remaining `controller.accessToken()` or unconditional `controller.expire()` call sites in `apps/mobile/src`.
- Reviewed the owner-captured request paths and keyed private view boundaries. These are code, synthetic session, and bundle checks only. No installed-app account switch, delayed live response, private backend mutation, Android APK build, or iOS device check was performed; the user's signed-in account was not changed.

## 2026-12-10 mobile session generation isolation

- Node 22.20.0 `npm run test:mobile:session` passed with delayed two-account refresh, stale SecureStore write, and stale restore-read regressions. The tests assert that the new patient keeps the stored credential and owner, old token requests reject, and a new rotation remains shared after the old promise settles. `npm run mobile:typecheck` passed.
- Separate Android and iOS `expo export` runs passed (1259 Android modules; iOS export passed). `git diff --check` passed. These are synthetic/controller and bundle checks, not an installed native build, real backend rotation, account switch, or patient-data test. No real credentials or application data were used.

## 2026-12-10 Expo Go auth navigation on Android

- ADB detected the Android 13 Samsung SM-A516N over Wi-Fi. Node 22 Metro served the current `mobile` branch to Expo Go through an ADB reverse port; the Android bundle completed with 1419 modules. The native Create an account form rendered. Submitting it empty showed the local full-name validation message. The Sign in button returned to the native sign-in form.
- No registration or login credentials were entered, and no signup/login mutation was submitted by this check. Pending-request controls and duplicate-login prevention could not be exercised without a disposable account and isolated backend. This was Expo Go UI validation, not a rebuilt or installed standalone APK test. Temporary screenshots were deleted, and Metro and ADB reverse were stopped.

## 2026-12-10 auth form request guard

- Node 22.20.0 `npm run mobile:typecheck` passed. Separate Android and iOS `expo export` runs passed and wrote bundles to temporary directories. `git diff --check` passed. These confirm TypeScript and Metro bundling, not a native build or installed-app behavior.
- Reviewed the mounted sign-in form: its previous `sending` state could lag a rapid second tap. A synchronous ref now blocks that second request, and both auth forms disable editing and the alternate route button while pending. No credentials, signup, backend mutation, device UI, or patient data were used for this check.

## 2026-12-09 connected APK installation

- USB ADB detected Android 13 Samsung SM-A516N. Free `/data` space rose from 758 MB to about 1.0 GB. `adb install -r --no-streaming apps/mobile/builds/preview-connected-2026-12-09.apk` pushed the 35 MB APK and returned `Success` without uninstalling the old package. The installed `base.apk` SHA-256 matched `462a63f96a93411c5604e71646e572b37781d9ab66432fde02f5edcc85f141cf`; `adb shell monkey -p uz.mnhospital.preview 1` opened `MainActivity`. About 0.9 GB remained on `/data`.
- Public Home rendered live catalog totals for services, doctors, and articles. The user reported signing in personally after installation; My page then displayed private account and booking content. This is an observed signed-in screen plus user-reported sign-in, not a controlled authentication, ownership, or privacy test. The assistant did not submit credentials, registration, or a mutation. No signup, cookie isolation, account switch, or error case was validated. Temporary device screenshots were deleted and no private values were recorded in the repository.

## 2026-12-09 connected auth APK preflight

- The installed preview deliberately has empty public API URLs, which explains why its native sign-in and signup cannot reach a backend. A read-only production GraphQL `__typename` probe returned HTTP 200; a POST of empty JSON to the native login route returned HTTP 400, indicating the route responds. Neither request used account details or changed application data. Live schema introspection was inconclusive (HTTP 400); no signup or login with credentials was attempted.
- Rebuilt the clean temporary source with only public `https://mnhospital.uz/graphql` and `https://mnhospital.uz/backend` URLs. Gradle `app:assembleRelease --rerun-tasks` passed. The 35 MB APK has package `uz.mnhospital.preview`, version 0.1.0, and the same Android Debug signing certificate as the installed blank-URL preview. Exact URL strings appear once each in the embedded Hermes bundle; `.env.local` is absent. SHA-256 `462a63f96a93411c5604e71646e572b37781d9ab66432fde02f5edcc85f141cf`. The binary is Git-ignored under `apps/mobile/builds/`.
- Wi-Fi ADB disconnected before installation. USB ADB reconnected, but both streamed and non-streaming `adb install -r` remained pending with only about 773 MB free on `/data`; they were interrupted without uninstalling the old package. The existing API-free app remains installed. No connected-app UI, sign-in, signup, cookie isolation, patient flow, or account mutation has been verified.

## 2026-12-09 patched dependencies and local Android APK

- In a clean temporary Git archive of `84f8e8b`, patched root overrides resolved `cross-spawn` 7.1.1 and `minimatch` 11.0.10. `npm ci --ignore-scripts` and `npm audit --omit=dev` reported zero vulnerabilities; the canonical patched lockfile also returned zero in `npm audit --omit=dev --audit-level=moderate`. Node 22.20.0 mobile typecheck and `test:mobile:session` passed; Android and iOS Metro exports passed. The web `npm run build` passed in that archive, with expected no-Git-repository warnings because the archive has no `.git`. These checks covered the dependency patch, not live patient flows.
- Expo prebuild generated Android source only in the temporary archive. Java 17, SDK Platform 37.0, Build Tools 37.0.0, and NDK 27.1.12297006 were installed locally. The first Gradle `app:assembleRelease` failed while fetching Maven artifacts (`No route to host`); after both Maven hosts returned HTTP 200, the second build passed (`BUILD SUCCESSFUL`, 496 tasks). The 35 MB `app-release.apk` reports package `uz.mnhospital.preview`, version 0.1.0, target SDK 36, and an Android Debug signer. SHA-256: `2527c06a1bf0f3ef673a26dd8f4222b89920c288f52dfc1e0d00968b35a2b17e`.
- The build archive contained no `.env.local`; blank public URL variables were supplied. An exact byte scan of all APK zip entries found no `https://mnhospital.uz/graphql`, `https://mnhospital.uz/backend`, or `.env.local` strings. This is a narrow artifact check, not proof of all runtime network behavior. The APK was copied to the ignored `apps/mobile/builds/` directory. Wi-Fi ADB detected Samsung SM-A516N. The first `adb install` failed because Android could not free 561118885 bytes on `/data`; `df -h /data` showed only 533 MB available. After the user freed space, availability rose to 853 MB and a second `adb install` returned `Success`. Android listed `uz.mnhospital.preview` as installed. MainActivity opened without Expo Go or Metro; public Home displayed `—` catalog counts, and Services displayed the generic missing-API-URL state with Retry. A force-stop and reopen brought MainActivity to the foreground again. Temporary screenshots were deleted. No sign-in, patient/clinical mutation, live catalog, EAS cloud build, or iOS device run occurred.

## 2026-12-08 USB Android Expo Go check

- ADB detected Android 13 Samsung SM-A516N over USB. Node 22.20.0 Metro started, `adb reverse tcp:8081 tcp:8081` connected Expo Go, and the public Home screen rendered after an Android bundle of 1419 modules. This is an Expo Go device check, not a standalone APK install. No private screen, signup, booking, payment, or patient mutation was tested.
- The attempted no-configuration check was inconclusive: despite empty shell `EXPO_PUBLIC_API_URL`/`EXPO_PUBLIC_ASSET_URL` and `EXPO_NO_DOTENV=1`, the served Metro bundle included the ignored local `.env.local` module with public production URLs. Home displayed catalog totals (14 services, 16 doctors). The same result followed a Metro cache clear and Expo Go force-stop. The local env file was not changed or committed. Do not use this run as evidence that the blank-URL preview APK cannot contact the backend; inspect the actual EAS archive and generated build configuration before distributing an APK.
- The temporary screenshots were deleted; Metro, ADB reverse, and the Expo Go test session were stopped. No APK, EAS archive inspection, or standalone launch occurred.

## 2026-12-07 preview APK configuration

- Expo SDK 58 config resolved the Android package as `uz.mnhospital.preview`; a local JSON check confirmed the EAS `preview` profile has internal distribution, `android.buildType: apk`, and empty public API/asset URLs. `git check-ignore -v` confirmed `apps/mobile/.env.local`, `android/`, and `ios/` are ignored. Only documented `.env.example` files appeared in the tracked env-name listing.
- Node 22.20.0 `npm run mobile:typecheck` passed. Separate Android and iOS Metro exports passed with empty public URL shell variables and `EXPO_NO_DOTENV=1`, writing only temporary `/tmp` outputs. The resulting embedded URL values were not inspected; the 2026-12-08 Metro check showed that an ignored `.env.local` can still enter a local bundle. These are bundle checks, not native compilation or installed-app behavior.
- A temporary EAS CLI 28.2.0 invocation succeeded; `eas whoami` returned `Not logged in`. No EAS project link, archive inspection, cloud build, APK signing, download, installation, device launch, or patient API call occurred. `git diff --check` is the final whitespace check.

## 2026-12-06 APK readiness and push handoff

- Read-only preflight: `mobile` was clean and matched `origin/mobile` at `145f439`; `apps/mobile/app.json` lacks `android.package`, and no mobile `eas.json` or generated `android/` directory exists. `eas` was not in `PATH`; `/usr/libexec/java_home -V` listed JDK 25/27, and the standard user Android SDK path was absent. This was a local path/tool check, not a full system inventory.
- No APK, native Gradle build, EAS cloud build, signing, install, or phone launch was performed. The last code checks remain the Node 22 typecheck, session regression and separate Android/iOS Metro exports recorded below. This documentation change requires `git diff --check`; it does not require repeating those builds.

## 2026-12-06 owner-bound private mobile requests

- Node 22.20.0: `npm run mobile:typecheck`, `npm run test:mobile:session` (`MOBILE_SESSION_VERIFIED`, including a new old-patient rejection after account switch case), and `git diff --check` passed. Separate offline Android and iOS Metro exports passed into temporary `/tmp` output directories. The first typecheck also passed under the shell's Node 20.10.0, but Node 22.20.0 was used for the supported-runtime checks.
- My page, appointment cancellation, and checkout hooks were changed to bind credentials and rejection handling to the patient who started the request. No backend, web, API, application database, patient record, payment, or device was touched. Typecheck and bundle exports do not prove live account-switch, late network response, or installed-app behavior.

## 2026-12-05 offline card-payment contract review

- Read the separate backend `master` commit `8d53363` (checkout resolver/service, Eximbay service, return/status controller, payment verification), web payment page/SDK hook/result page, and mobile checkout adapter/view read-only. The backend checkout has pre-existing deleted AI-chat spec files; none were changed. Compared the local flow with the official Eximbay API reference and Expo WebBrowser documentation.
- Found no native gateway launch endpoint or verified return link. The current web page needs a browser PATIENT session, while native uses its own credential. The mobile app still opens the website for card payment. No payment, account, database, environment, deployment, web build, native typecheck, Metro export, or device run occurred in this documentation-only audit. `git diff --check` is the documentation validation for this change.

## 2026-12-04 signup cookie source and Android probe

- Reviewed the installed Expo 58.1.1 native fetch implementation. `runtime.native.ts` installs Expo fetch globally; `fetch.ts` forwards explicit `credentials: 'omit'`. Android selects `CookieJar.NO_COOKIES` when credentials are not `include`; iOS sets `httpShouldHandleCookies = false` in that case. This is source evidence for the registration request, not a device or backend result.
- Started a disposable local HTTP cookie probe without patient data. The host endpoint responded, Metro bundled the temporary probe route, and Android Expo Go showed its splash screen. ADB then reported no connected device before the probe result could be read. Cookie storage and resend behavior was **not** confirmed on Android or iOS. No signup mutation, patient account, payment, or application database was touched. The probe route, server, and screenshots were removed and both processes stopped.
- A later isolated device check should seed a synthetic cookie with `credentials: 'include'`, verify an `omit` request sends none, set a cookie through an `omit` response, and verify the original cookie remains on a final `include` request. Keep the real GraphQL signup and standalone/iOS gates separate.

## 2026-12-03 pause and handoff

- This pause update changes Markdown only. Last code evidence is the native registration entry below: typecheck, session/localization/accessibility/catalog regressions, Android/iOS Metro exports, and Android Expo Go UI/navigation check. No real signup, cookie-isolation test, standalone build, iOS device run, or backend/deployment validation was performed. The Metro process was stopped after the device check.

## 2026-12-03 native registration

- Node 22.20.0 mobile typecheck, mobile session regression (including name/phone/username/password validation and a mocked minimal GraphQL signup request), localization regression (346 keys), accessibility and catalog regressions, and separate Android/iOS Metro exports passed. Web code was not changed; the earlier web build result is in the dependency entry below.
- On USB Android 13 Samsung SM-A516N in Expo Go, the Create an account button opened the new native form. Empty submission showed a local validation message. Sign in returned to the native My page. No signup mutation was sent, no patient account was created, and the successful request or native login after signup was not validated. iOS and standalone installed builds remain untested.

## 2026-12-03 dependency and USB check

- Node 22.20.0: `npm ci`, production `npm audit --omit=dev --audit-level=moderate` (zero reported vulnerabilities), Expo dependency check, fingerprint generation, web/mobile typecheck, web production build, mobile session/accessibility/localization/catalog regressions, and separate Android and iOS Metro exports passed. The web build printed existing Sass `@import` deprecation warnings. Exports are bundle checks, not installed native builds or iOS device checks.
- Android 13 Samsung SM-A516N was visible to ADB over USB. Expo Go opened the signed-out app and My page. The Create account action opened `mnhospital.uz/account/join` in a Chrome Custom Tab. Chrome's Desktop site option was checked; after turning it off, the signup form used the readable mobile layout. Android Back and the Custom Tab X both returned to Expo Go home, rather than native My page. The X result repeated after restarting Metro and reopening the experience. An experimental `createTask: false` option did not change this result, so it was removed. Whether a standalone app behaves differently is unverified. No account was created and no patient data was mutated. No device screenshots were committed.

## 2026-12-02 pause and handoff

- This update changes Markdown only. The last mobile code validation remains the native phone edit entry below: Node 22.20.0 typecheck, session/accessibility/localization checks and Android/iOS Metro exports passed. Neither the registration handoff nor phone edit was exercised on the device, and no real patient contact or booking was changed.
- At pause, `mobile` pointed to pushed `d3e995c` with a clean worktree. This documentation handoff was checked with `git diff --check`; no web build, mobile bundle, live API, or device check was repeated for this Markdown-only change.

## 2026-12-02 native phone edit

- Node 22.20.0: `npm run mobile:typecheck`, `npm run test:mobile:session` (phone normalization, minimal mutation and response check, expected patient token, stale refresh rejection), `npm run test:mobile:a11y`, `npm run test:mobile:localization` (339 keys), and `git diff --check` passed. Android (1259 modules) and iOS (1265 modules) Metro exports passed after the final session guard change.
- Android SM-A516N was connected and Expo Go opened from the existing Metro server. A screenshot showed the Home screen, but the foreground app changed to Instagram before My page could be inspected. No registration browser, phone edit, actual GraphQL mutation, signup, payment, or iOS device behavior was validated. No real patient contact was changed. The temporary screenshots were removed.

## 2026-12-02 in-app registration handoff

- Node 22.20.0: `npm run mobile:typecheck`, `npm run test:mobile:localization` (334 keys), `git diff --check`, Android Metro export (1257 modules), and iOS Metro export (1263 modules) passed. Expo selected `expo-web-browser` ~58.1.0. The first install attempt under Node 20.10.0 failed on Expo's `parseEnv`; retry with Node 22 passed.
- No registration submission, in-app browser interaction, native sign-in after registration, standalone build, or device/iOS UI check was performed. The new package install reported two audit advisories, but `npm audit --omit=dev` could not reach the npm registry, so their current scope was not verified. No payment or social-login flow changed.

Record distinct evidence for web build, mobile typecheck, Metro start, simulator/device launch, browser checks, API contract tests, and backend ownership tests. A passing typecheck is not a device test. The initial welcome screen needs a typecheck and native launch before claiming it runs on a device. Existing web checks remain in `.github/workflows/quality.yml`.

## 2026-11-25 initial checks

- Node 22.20.0: `npm ci` passed from the root.
- `npm run mobile:typecheck` passed.
- `EXPO_OFFLINE=1 npx expo install --check` reported dependencies up to date; offline validation is limited.
- `EXPO_OFFLINE=1 npx expo export --platform android` bundled successfully (1127 modules). This is a bundle export, not a device build or launch.
- `npm run build` passed for Next.js after excluding the mobile workspace from web TypeScript scope. It emitted Sass `@import` deprecation warnings.
- Android/iOS simulator or physical device was not used. No authenticated API flow was exercised.

## 2026-11-26 documentation checks

- Checked that every skill link in `SKILLS.md` and every new local documentation link resolves.
- Checked the Markdown changes and Git diff for whitespace errors.
- No web/mobile build or device check was repeated because this change only updates guidance and Markdown.

## 2026-11-26 native readiness audit

- Backend GitHub `master` and `develop` both pointed to `ea1601a`; reviewed matching local resolver, interceptors, cookie helper, session service, and tests read-only.
- `xcrun simctl list devices available` could not run because `simctl` is unavailable; `adb` was not found. No device or simulator validation was performed.
- No backend or mobile runtime changes were made. No API request with credentials or application database access was made.

## 2026-11-26 public mobile services

- Node 22.20.0 `npm ci --offline` passed from the monorepo root.
- `npm run mobile:typecheck` passed after correcting the FlatList empty-component type.
- Offline Android Expo export passed: 1132 modules bundled. This is a bundle export, not an installed app or device test.
- Five response-shape cases passed (valid service, empty list, malformed container, malformed item, invalid total).
- Mocked public request checks passed for GraphQL URL, page/limit/search variables, selected fields, returned title, and GraphQL error handling without exposing the raw error.
- No live GraphQL API, browser, simulator, or physical device was tested. Existing web code was not changed; web build was not rerun.

## 2026-11-26 roadmap and privacy documentation

- Checked local Markdown links in updated entry documents and `git diff --check`.
- No runtime files or dependencies changed in this documentation step; no build or device check was repeated.

## 2026-11-26 public transport guard

- Mobile TypeScript check passed on Node 22.20.0.
- Offline Android Expo export passed (1132 modules). This verifies bundling, not an installed build or device behavior.
- Eight URL/request cases passed: valid HTTPS, missing/invalid URL, HTTP rejection, embedded credentials rejection, query/fragment rejection, and an anonymous public request with an empty catalog response.
- No live HTTPS endpoint, TLS certificate, simulator, or physical device was checked. Existing web code was not changed; web build was not rerun.

## 2026-11-26 native session design

- Reviewed the backend patient login resolver, session resolver, interceptor, cookie helper, and session service source read-only; checked Expo SecureStore and RFC 9700 primary documentation for storage and rotation assumptions.
- Checked local Markdown links and `git diff --check`. This was documentation only: no backend endpoint, mobile auth, API integration test, browser check, or device test was performed.

## 2026-11-26 backend native patient route draft

- Separate backend branch `codex/native-patient-session` at `2768d2d`: `npm ci --offline --ignore-scripts`, `npm run build:api`, and three focused Jest suites passed (34 tests total). The HTTP suite used a local test server and an in-memory mock session store; it checked login/refresh/logout, role injection, request headers, replay, and session binding. Existing browser cookie and auth-session suites passed.
- The first HTTP test attempt failed because the sandbox blocked a loopback socket (`listen EPERM`); the same tests passed when rerun with loopback permission. No application database, deployed API, browser UI, simulator, or physical device was tested.
- Route is disabled by default. Distributed rate limiting, proxy request-size and HTTPS verification, real persistence integration, and live mobile validation remain open. This documentation update did not change web/mobile runtime code; no web/mobile build was rerun.

## 2026-11-26 native login protection

- Backend `codex/native-patient-session` through `1e0e7af`: `npm run build:api` passed. Seven focused Jest suites passed (170 tests): native HTTP, shared rate limits, proxy/body parsing, browser cookies, owned auth sessions, GraphQL session integration, and role policies.
- Mock tests verified five account/network and twenty network attempts per 15 minutes, HMAC-only counter keys, fail-closed persistence errors, 8 KiB native bodies, fixed malformed/oversized responses, production HTTP rejection, proxy hop bounds, credential rotation/replay, and browser cookie regression. Existing auth guards no longer log account nicknames.
- Persistence was mocked and HTTP used local test servers. No application/disposable Mongo database, deployed API, public TLS/proxy, browser UI, simulator, or physical device was tested. Mobile runtime was unchanged, so mobile typecheck/export was not rerun.

## 2026-11-26 mobile CI gates

- Node 22.20.0 mobile typecheck passed. Offline Expo dependency validation reported dependencies up to date, with Expo's explicit warning that offline validation is limited.
- Offline Expo exports passed for Android (1132 modules) and iOS (1138 modules). These are Metro bundle exports, not native builds, installed apps, simulator launches, or physical-device checks.
- Added a separate Node 22 GitHub Actions mobile job for `npm ci`, mobile typecheck, online `expo install --check`, and Android/iOS exports.
- The first remote mobile job (`45821110744`, job `139913283368`) passed install and typecheck, then failed before exports because Expo SDK 58 expected mobile TypeScript `~6.0.3` while the workspace declared `~5.9.0`.
- After aligning the mobile-only TypeScript range, the online Expo dependency check, TypeScript 6 typecheck, Android export (1132 modules), and iOS export (1138 modules) passed locally on Node 22.20.0. Follow-up mobile job `139916944191` in run `45822169761` then passed `npm ci`, typecheck, online dependency compatibility, and both exports. The exports remain bundle evidence only; the device gate remains open.
- The web `verify` job failed in both earlier runs at `verify-doctor-directory.cjs` because the harness still delegated the page's newer `useRef` call to React outside a renderer. The harness now models a persistent ref alongside its existing state mocks. Follow-up run `45822703035` passed both the complete web `verify` job and the separate mobile job; secret-scan run `45822703066` also passed.
- `xcrun` exists locally but `simctl` is unavailable; `adb` was not found. The roadmap device gate remains open.

## 2026-11-26 mobile accessibility readiness

- Added screen-reader heading, link, list loading, empty-state announcement, alert, and button semantics to the welcome and public services screens. Navigation and action controls retain at least 44-point touch targets.
- `MOBILE_ACCESSIBILITY_VERIFIED 11 checks` passed and the check is part of the separate mobile CI job. This is source-level regression evidence, not VoiceOver/TalkBack behavior.
- Node 22.20.0 mobile TypeScript 6 typecheck passed. Offline Android export passed with 1132 modules and iOS export passed with 1138 modules.
- GitHub Actions run `45823748497` passed the complete web `verify` job and the mobile job, including the new accessibility gate, Expo compatibility, typecheck, and both exports. Secret-scan run `45823748380` passed.
- `simctl` remains unavailable and `adb` is not installed. No simulator, physical device, live HTTPS API, screen reader, dynamic type, contrast, or dark-mode behavior was observed.

## 2026-11-26 idempotent public service pagination

- `MOBILE_SERVICE_PAGINATION_VERIFIED 8 checks` passed for duplicates within one response, overlapping pages, a repeated page, stable first occurrence, unchanged inputs, and empty pages.
- Node 22.20.0 mobile TypeScript 6 typecheck passed. Offline Android export passed with 1132 modules and iOS export passed with 1138 modules.
- The new pure merge rule is included in the separate mobile CI job. No cache dependency, credential, patient data, mutation, live API, simulator, or physical device was introduced or tested.
- GitHub Actions run `45824720737` passed the new pagination gate, the complete mobile job, and the web `verify` job. Secret-scan run `45824720636` passed.

## 2026-11-28 mobile dependency advisory remediation

- Confirmed the vulnerable tree was Expo 58.0.26 → `@expo/fingerprint` 0.21.10 → `minimatch` 10.2.6. The advisory affects availability through attacker-controlled glob pattern amplification; no confidentiality or integrity impact was identified by the advisory.
- Updated Expo to 58.1.0 and Expo Router to 58.0.33, then pinned transitive `minimatch` to patched 11.0.1 because Expo fingerprint 0.22.0 still declares `^10.2.6`.
- Node 22.20.0 `npm ci --offline` passed from the canonical package lock. Online Expo dependency compatibility reported up to date, the resolved tree showed fingerprint 0.22.0 with overridden minimatch 11.0.1, and `npm audit --omit=dev --audit-level=moderate` reported zero vulnerabilities.
- Expo fingerprint generation passed for Android and iOS. The web production build, mobile TypeScript 6 typecheck, 11 accessibility checks, and 8 pagination checks passed.
- Offline Android export passed with 1131 modules and iOS export passed with 1137 modules. These remain bundle exports, not installed builds or device checks.
- GitHub Actions run `46097436439` passed the moderate-level production audit, complete web `verify` job, and mobile job. Secret-scan run `46097436503` passed.

## 2026-11-28 public mobile localization

- Mobile TypeScript typecheck passed. `MOBILE_LOCALIZATION_VERIFIED 51 checks` passed for three language codes, all typed public UI keys, and representative Korean/Uzbek values.
- Existing `MOBILE_ACCESSIBILITY_VERIFIED 11 checks` and `MOBILE_SERVICE_PAGINATION_VERIFIED 8 checks` still pass; localization is included in the separate mobile CI job.
- Offline Android export passed with 1134 modules and iOS export passed with 1140 modules. The local Node 20.10.0 runtime emitted Expo's Node >=22.13.0 warning, so CI remains the supported-runtime authority.
- No live HTTPS API, simulator, installed build, physical device, VoiceOver, or TalkBack was tested. Server-provided service content remains unchanged and language preference is not persisted.

## 2026-11-28 public catalog refresh

- Mobile TypeScript typecheck passed. Existing localization (51), accessibility (11), and idempotent pagination (8) checks passed.
- `MOBILE_SERVICE_REFRESH_VERIFIED 9 checks` passed for a guarded reload owner, page-one replacement, native `FlatList` refresh wiring, and the refresh loading state.
- Offline Android export passed with 1134 modules and iOS export passed with 1140 modules. These prove Metro bundling only; the local Node 20.10.0 runtime emitted Expo's Node >=22.13.0 warning, so CI is the supported-runtime authority.
- No live API, simulator, installed build, physical device, or actual pull gesture was observed.

## 2026-11-28 web relocation preflight

- Read-only inspection confirmed root-level coupling in npm scripts, TypeScript aliases, Next standalone tracing, Docker/Compose output paths, CI commands, and verification scripts that read web directories directly.
- `adb` remains unavailable. `xcrun simctl` is not installed, so no Android/iOS simulator or physical-device validation was performed.
- Local Node is 20.10.0 while the repository requires Node 22.13 or newer; no build was run for this documentation-only preflight. CI remains configured for Node 22.

## 2026-11-28 web workspace relocation

- Root `npm install --package-lock-only --ignore-scripts --offline` completed, updating the authoritative lockfile with `apps/web` while reporting the expected unsupported local Node 20.10.0 warnings.
- The relocated web TypeScript check, production build, auth (65 + 12), SEO (55), booking draft (18), catalog localization (108), booking focus (29), preference controls (8), doctor directory (13), booking submit (15), and contrast (70) checks passed. Additional relocated-source checks for profile, booking options, payment checkout, promotions, service options/calendar, follow refresh, signup, homepage, profile presentation, and workspace refresh also passed.
- Mobile regression gates still passed after the workspace change: typecheck, localization (51), accessibility (11), pagination (8), refresh (9), Android export (1134 modules), and iOS export (1140 modules).
- The Next build emitted pre-existing Sass `@import` deprecation warnings. Its standalone output contains `apps/web/server.js`, matching the updated Docker command.
- Docker daemon was unavailable locally, so no image build, container healthcheck, browser, live API, simulator, or device validation was performed.

## 2026-11-28 relocated standalone health preflight

- Rebuilt the current migration commit `58a2f08`, started `apps/web/.next/standalone/apps/web/server.js` temporarily on loopback, and received `{"status":"ok","service":"mnhospital-next","release":"58a2f085e5acb40c28218de4a6f27646a398d80e"}` from `/api/health`.
- The normal sandbox disallowed loopback binding (`listen EPERM`); the same ephemeral local check passed with explicit loopback permission. The process was stopped after the check.
- Docker daemon remains unavailable, so this does not validate a Docker image, container healthcheck, browser behavior, live API, simulator, or device.

## 2026-11-28 web standalone regression gate

- `WEB_STANDALONE_VERIFIED 11 checks` verifies the registered web workspace, root build delegation, source directories, monorepo tracing root, Docker manifest/output/server paths, and the current build's standalone/static artifacts.
- The check runs after `npm run build` in the web CI job. It prevents a relocated path regression without requiring a Docker daemon.

## 2026-11-28 public catalog request timeout

- `MOBILE_SERVICE_TIMEOUT_VERIFIED 8 checks` passed for the 15-second bound, caller cancellation, timeout cancellation, pre-aborted callers, cleanup, and adapter wiring. Existing accessibility (11), localization (51), pagination (8), and refresh (9) gates also passed.
- Mobile TypeScript typecheck passed. Offline Android export passed with 1134 modules and iOS export passed with 1140 modules. These are Metro bundle exports only; the local Node 20.10.0 runtime emitted Expo's Node >=22.13.0 warning, so CI remains the supported-runtime authority.
- No live HTTPS API, simulator, installed build, physical device, or timed-out network request was observed. `simctl` and `adb` remain unavailable, so device validation stays open.

## 2026-11-28 public catalog response bounds

- `MOBILE_SERVICE_RESPONSE_VERIFIED 10 checks` passed for valid and empty pages, malformed container/item/total values, an oversized list, and valid/invalid page numbers. Existing pagination (8), refresh (9), and timeout (8) gates also passed.
- Mobile TypeScript typecheck passed. Offline Android export passed with 1134 modules and iOS export passed with 1140 modules. These are Metro bundle exports only; the local Node 20.10.0 runtime emitted Expo's Node >=22.13.0 warning, so CI remains the supported-runtime authority.
- No live HTTPS API, simulator, installed build, physical device, or malicious endpoint response was observed. Source-level response bounds do not prove a device or production transport check.

## 2026-11-28 public catalog adapter integration

- `MOBILE_SERVICE_API_VERIFIED 10 checks` passed with the real public-service adapter and model compiled together against a mocked anonymous transport. It verified selected fields, the HTTPS target, no credentials in request headers, page/limit data, and fixed generic handling for HTTP, GraphQL, malformed JSON, and malformed response cases.
- Existing response-bounds (10), timeout (8), pagination (8), and refresh (9) gates plus mobile TypeScript typecheck passed. Offline Android export passed with 1134 modules and iOS export passed with 1140 modules. These are Metro bundle exports only; the local Node 20.10.0 runtime emitted Expo's Node >=22.13.0 warning, so CI remains the supported-runtime authority.
- The mock is not a live API, TLS, simulator, installed build, or physical-device test. No patient, staff, credential, or real server error data was used.

## 2026-11-28 Android physical-device smoke check

- Android 13 Samsung SM-A516N ran the Expo Go development build through an authenticated Wi-Fi `adb` connection. The Mac and phone were on different local subnets, so `adb reverse` carried Metro traffic; this is a development transport only, not a production network result.
- With Node 22.23.5, Metro bundled 1293 modules and the welcome screen rendered on the device. English, Korean, and Uzbek selection was observed; Korean and Uzbek text wrapped without overlap on the observed portrait screen.
- The public services route was opened without `EXPO_PUBLIC_API_URL`. It displayed the localized generic configuration state and retry control without calling an API or exposing an endpoint, credential, patient, staff, or clinical data.
- This did not test a reachable HTTPS catalog, pagination, pull-to-refresh, timeout, screen reader, dynamic type, dark mode, landscape/tablet, iOS, or a standalone installed application. Expo Go is not a release build.

## 2026-11-28 Android public-flow interaction check

- On the same Android 13 Samsung SM-A516N Expo Go session, Korean localization was changed from the services route, the configuration retry action was invoked without an API URL, and the Home link returned to the welcome screen with Korean selection retained.
- The configuration screen remained generic and disclosed no endpoint, response, credential, patient, staff, or clinical data. This verifies the visible public no-configuration path only; it does not exercise a reachable API, network timeout, pagination, refresh, or screen reader.

## 2026-11-28 mobile public catalog and tabs

- Node 22.20.0: mobile typecheck, `test:mobile:catalog`, `test:mobile:localization` (28 keys) and `test:mobile:a11y` passed. The catalog harness replaces the five former service harnesses.
- Offline-config Android (1149 modules) and iOS (1155 modules) Metro exports succeeded.
- Live anonymous check from Node against `https://mnhospital.uz`: services 10 of 14 (page 2 returned 4), doctors 10 of 16, articles 8 of 8; one detail query and one image per kind returned successfully.
- Not checked: any rendering on a simulator or device, dark mode, screen reader, tab navigation, website hand-off.

## 2026-11-28 Android check of catalog tabs and details

- Android 13 Samsung SM-A516N, Expo Go 58.0.5, wireless `adb` with `adb reverse tcp:8081`, Node 22.20.0, live `https://mnhospital.uz` API.
- Observed in system dark mode: Home, Services, Doctors and Articles tabs; one service, doctor and article detail; remote images (one doctor photo appeared after a delay); EN/KR/UZ switching with translated type labels; back navigation. The booking button brought Chrome to the front; the opened page itself was not inspected.
- Not checked: light mode, pagination past page one, pull-to-refresh, error/timeout states, screen reader, dynamic type, small/large screens, iOS, standalone build.

## 2026-11-28 mobile redesign check

- Node 22.20.0: typecheck, `test:mobile:catalog`, `test:mobile:localization` (39 keys), `test:mobile:a11y` and Android/iOS Metro exports passed.
- Android 13 Samsung SM-A516N, Expo Go 58.0.5, live API: light and dark mode toggle, floating tabs, Home banner and grid, type chip, discount toggle, text search from Home and Services, service detail with related items, doctor detail with services, article detail, Uzbek Home.
- Not checked: Korean layout after the redesign, doctor/article search and chips, pagination, pull-to-refresh, error states, keyboard over small screens, screen reader, dynamic type, iOS, standalone build. The Expo Go tools button covers the theme button's lower half in development.

## 2026-11-28 glass redesign and website parity

- Node 22.20.0: `npm run mobile:typecheck`, `test:mobile:catalog` (now includes assistant reply parsing), `test:mobile:localization` (210 keys) and `test:mobile:a11y` passed. Android and iOS Metro exports passed, also after the final fixes.
- Android 13 Samsung SM-A516N, Expo Go, live API: Home in dark mode (hero, counts 14/16/8, services/doctors carousels, discounts, footer) and light mode (discounts), Services, Articles, Contact, Doctors list, AI sheet opening, service detail and system Back.
- Found and fixed on the device: black glass borders in dark mode, a cut navbar label, content under the status bar, hidden side cards, and Expo Router 58 redirecting `href: null` routes to Home.
- Not checked: doctor and article detail, About, Visit guide, Appointments, About/Visit links from the footer, sending an assistant question, Live chat link, header search, Korean and Uzbek layout, hero autoplay timing, carousel swipe/loop/arrows, Reduce Motion, Reduce Transparency, screen reader, large text, keyboard behavior, iOS device or simulator, standalone build.

## Backend native session (reported by the backend session, not rechecked here)

- Backend repository commits `d1faa0d` and `3f5dc01`: build and 460 tests passed, disposable MongoDB 13/13. It later reported `3f5dc01` deployed, `/graphql` 200 and the mobile login route 404 because `NATIVE_PATIENT_SESSION_ENABLED` is off. Real proxy/TLS login and device checks remain open.

## 2026-11-29 My page and website-style catalog lists

- Node 22.20.0: typecheck, `test:mobile:catalog`, `test:mobile:localization` (228 keys), `test:mobile:a11y` and Android/iOS Metro exports passed.
- No device was attached, so the two-row header, My page link and the new Services, Doctors and Articles list layouts were not seen on a phone or simulator. The website's `/service`, `/doctor` and `/article` mobile views were the reference.

## 2026-11-29 website-style detail screens

- Node 22.20.0: typecheck, `test:mobile:catalog`, `test:mobile:localization`, `test:mobile:a11y` and Metro exports passed (iOS export before the final copy-key fix).
- A live anonymous `getDoctors` query returned the added doctor fields. No device was attached, so the doctor, service and article detail layouts were not seen on a phone.

## 2026-11-29 service ordering and price range

- Node 22.20.0: typecheck, `test:mobile:catalog` (ordering and price-range cases), `test:mobile:localization` (257 keys), `test:mobile:a11y` and Android/iOS Metro exports passed.
- A live anonymous `getServices` with `serviceRank` ordering and `priceRange` 0–50000 returned 5 services at or below 50,000.
- No device was attached; the filter panel was not seen on a phone.

## 2026-11-29 device pass over the new screens

- Android 13 Samsung SM-A516N, Expo Go, wireless adb, live API, dark mode: two-row header, Services list, filter panel with a 50,000 maximum price, Doctors list, doctor detail, Articles list, article detail, About, Visit guide, Appointments, and KR/UZ labels on Services and the navbar.
- Fixed: secondary actions looked like primary buttons, and scrolled text showed through the header and navbar. Both fixes were checked on Services; typecheck and the three mobile tests passed. Metro exports were not rerun after these style changes.
- Not checked: light mode on the new screens, My page link, footer links, sending an assistant question, Live chat link, header search, carousel gestures, screen reader, large text, Reduce Motion, iOS, standalone build.

## 2026-11-29 native patient sign-in and My page

- Node 22.20.0: typecheck, `test:mobile:session` (new: status mapping, shared refresh, rejected vs temporary failure, storage failure, late refresh after logout, account parsing), `test:mobile:catalog`, `test:mobile:localization` (268 keys), `test:mobile:a11y` and Android/iOS Metro exports passed (exports before the final error-code fix).
- Android SM-A516N, Expo Go: the signed-out My page opened.
- Live: login route 404 (disabled); an invalid bearer token returned `code: UNAUTHENTICATED`.
- Not checked: any real sign-in, SecureStore on a device, restart restore, refresh, sign-out, account and appointment display, iOS, reinstall behavior.

## 2026-11-29 live native sign-in

- Backend side, reported by the backend session: the route is enabled and the user ran `check-native-session.py` with 9/9 OK (login, refresh, replay revocation, logout). Rate-limit/IP from two networks and the server log check are still open.
- Android SM-A516N, Expo Go, test patient account: the user signed in; after a force stop and reopen the My page showed the profile with an empty appointment list; Sign out returned to Sign in and stayed signed out after another restart.
- Not checked: refresh after the 15-minute access expiry, 15-minute idle expiry, a non-empty appointment list, account switch, offline sign-out, blocked account, reinstall, iOS, standalone build.

## 2026-11-29 mobile booking

- Node 22.20.0: typecheck, `test:mobile:session` (adds booking month, parsing and request-key rules), `test:mobile:catalog`, `test:mobile:localization` (288 keys), `test:mobile:a11y`, Android and iOS Metro exports passed.
- Android SM-A516N: the signed-out booking screen opened.
- Not checked: service and time selection, availability responses, creating an order, retry with the same key, the order on My page, website payment link, KR/UZ layout. No order was created.
- Later on 2026-11-29 the user signed in, tried the booking flow on their phone and reported it good. Which steps were run, including whether an order was created, was not stated.

## 2026-11-30 mobile checkout

- Node 22.20.0: typecheck, `test:mobile:session` (adds checkout state and promo-code cases), `test:mobile:catalog`, `test:mobile:localization` (303 keys), `test:mobile:a11y`, Android and iOS Metro exports passed.
- No device was attached. The payment screen, cash confirmation, promo codes and the website card link were not run; no live mutation was sent.
- Android SM-A516N, wireless adb, test patient signed in by the user: My page listed one `PENDING` booking order (so order creation works). Payment opened and showed the server's line, subtotal and total, the promo-code field, cash confirmation, the card-on-website button, refresh and My page. Not run: promo apply/remove, cash confirmation, the website card link. A swipe sent while the keyboard was open may have typed a character into the promo field.

## 2026-11-30 order cancellation and promo offers

- Node 22.20.0: typecheck, the four mobile tests (new promo-offer parsing and cancel-state cases, 310 localization keys) and Android/iOS Metro exports passed.
- The live public promo query returned an empty list earlier the same day. Neither the cancel action nor the offers block was run on a device; no cancel request was sent.

## 2026-11-30 reports and messages

- Node 22.20.0: typecheck, `test:mobile:session` (adds message order, sides, report parsing), the other three mobile tests (324 localization keys) and Android/iOS Metro exports passed.
- Live schema validation of the three read queries with an invalid token; no mutation was sent.
- Not run on a device: reports list, conversations, sending, read marking, polling, the doctor-page message button, account switch, screen reader.
- Later on 2026-11-30, Android SM-A516N with the test patient: My page showed one pending order with a total lower than the earlier 252,000 KRW and one pending appointment (consistent with the user trying promo and payment choice; the steps were not observed). Medical reports opened with the empty state. Messages, sending and the doctor-page message button were not checked.

## 2026-12-01 parity features and icon

- Node 22.20.0: typecheck, the four mobile tests (new cases for comments, like state, notifications, advertisements, chat frames; 335 keys) and Android export passed after each feature; iOS export passed at the end.
- Live checks: comment and like/follow read queries passed schema validation; `getAdvertisements` returned a published ad; the chat socket accepted a guest connection and sent history and info frames.
- Not run on any device (none attached): every screen added on 2026-12-01, posting a comment, like, follow, notification read, sending a chat message, the app icon, light mode, screen reader.

## 2026-12-01 review without a device

- Fixed: an open mobile chat marked messages read on every 10-second poll even when nothing was unread; now only for unread incoming messages (`test:mobile:session` covers the flag). Typecheck, mobile tests and Android export passed.
- Ported the website booking-detail style fix into `apps/web`. `npm run build` passed in a clean copy with `npm ci`. In the local checkout it fails because a stray `apps/web/node_modules/react` duplicates the hoisted React; `npm ci` should clear it (not run).

## 2026-12-02 device pass (Android SM-A516N, Expo Go, wireless adb, signed out)

- Seen and working: Home (hero, counts 14/16, promo offers from the server, discounted services section), doctor detail (new message, like and comment blocks), public live chat (guest connection, history, online count).
- The test patient session had expired (15-minute idle refresh window), so signed-in screens were not checked yet.
- Changed after seeing it: chat screens now show the input first and newest messages first.
- Not checked: signed-in like, follow, comment, message send, notifications, reports, checkout actions, advertisements (none visible in the scrolled area), light mode, KR/UZ, iOS.
- Later on 2026-12-02, signed in by the user: notifications (two entries, unread marker and "Mark all as read"), messages (empty list), payments (one cash payment), and My page (the website-cancelled appointment showed CANCELLED while its booking order stayed PENDING) all loaded. Appointment cancel from the app, comment posting, like, follow, sending messages and chat were not run.

## 2026-12-02 appointment cancel feedback

- The mobile cancel action now disables repeated submissions and displays a localized generic failure on a temporary server error. An authenticated rejection still expires the session; the account reload runs only after a successful cancel.
- Node 22.23.5 mobile typecheck, session/catalog/localization/accessibility checks, and Android/iOS Metro exports were run before this fix; repeat validation results for the fix are recorded below.
- After the fix, Node 22.23.5 `mobile:typecheck` and `test:mobile:session` passed. Android (1250 modules) and iOS (1256 modules) Metro exports passed from `apps/mobile`. The first export attempt from the repository root failed because Expo is installed in the mobile workspace; rerunning from that workspace passed.
- The connected Android device was detected, but no live cancel mutation was submitted. A bundle export does not establish that the updated button or failure feedback works on a device.

## 2026-12-02 cancellation layer refactor

- Node 22.23.5 `mobile:typecheck`, `test:mobile:session`, and `git diff --check` passed. Offline Android (1251 modules) and iOS (1257 modules) Metro exports passed after moving the mutation to `accountApi` and orchestration to `useAppointmentCancellation`.
- No live cancellation or device UI interaction was repeated. The server still decides appointment ownership and cancellability; this change only moves client responsibilities between modules.

## 2026-12-02 My page view-model

- Node 22.23.5 `mobile:typecheck` and `test:mobile:session` passed after moving account/order requests into `useAccountViewModel`; `git diff --check` passed. Offline Android (1252 modules) and iOS (1258 modules) Metro exports passed.
- No live account switch, slow-request navigation, cancellation, or device UI run was performed for this refactor. The screen remains keyed by patient ID; the hook aborts stale reads when reloading or leaving focus.
