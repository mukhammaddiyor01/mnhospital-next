# Next steps

Next: the catalog tabs, details, images, dark mode and language switching passed an Android Expo Go check (see `TESTING.md`). Still check light mode, pagination, pull-to-refresh, error states, screen reader, dynamic type, the opened booking page, iOS and a standalone build. This supersedes the older welcome/services-only wording below.

Follow the ordered gates in `ROADMAP.md`. Public mobile transport hardening is implemented; an Android Expo Go smoke check passed, while the broader device validation gate remains open. Backend native session release work can progress without treating that gate as passed.

Use `SKILLS.md` and the nearest `AGENTS.md` for the next feature. The mobile welcome screen still needs device/simulator validation; the native session contract remains the gate before login. The web move to `apps/web` remains a separate migration.

1. Continue device validation. Android 13 Samsung SM-A516N in Expo Go passed the portrait welcome screen, EN/KR/UZ switching, Korean/Uzbek wrapping, cross-route Korean state, Home navigation, and generic no-API retry state. Still check a reachable HTTPS catalog, pagination uniqueness, pull-to-refresh, timeout, screen-reader labels/order/announcements, dynamic type, 44-point targets, contrast, dark mode, small/large screens, iOS, and a standalone installed build. `simctl` remains unavailable.
2. Complete the patient-first backend route at `mnhospital` branch `codex/native-patient-session` (`1e0e7af`): use a disposable isolated Mongo database to verify atomic rate counters/session persistence, then verify the real proxy hop, forwarded HTTPS, 8 KiB body limit, and generic errors in a non-production ingress environment. Browser/native mock regressions and log redaction passed. The route remains disabled by default; application data and deployment require explicit authorization.
3. Start a Docker daemon or use CI to build the relocated web image and check its container healthcheck. The standalone server already returned a local `/api/health` response for the migration commit, but Docker and browser validation remain separate. The code migration details are recorded in `WEB_RELOCATION_PLAN.md`.
4. Validate the new public services screen on a device with a reachable HTTPS API. Confirm real titles, empty/error/retry, malformed-response handling, pagination, pull-to-refresh, the 15-second generic timeout, and no sensitive data in logs. The mocked adapter integration gate is not a live endpoint check. The GraphQL contract is documented in `BACKEND_CONTRACT.md`; booking remains gated on separate server contract checks.
5. Monitor Expo releases and remove the exact `minimatch` override only when Expo fingerprint resolves to a patched range and fingerprint generation, moderate-level audit, web build, mobile typecheck, and both exports still pass.

## After the 2026-11-28 redesign

Next candidate: the AI assistant screen, since `askHospitalAssistant` is anonymous. Booking, payments, profile and messages still wait for the native session gate. Remaining redesign checks are listed in `TESTING.md`.

## Resume here — 2026-11-30

1. **Install the app on the user's phone (Android SM-A516N)** — deferred on 2026-11-30 until after payment. The user earlier agreed to a local build: JDK 17 and Android command-line tools by Homebrew, SDK and NDK from Google (about 5 GB), accepting the Android SDK license. The first install command was stopped by the user before anything was installed. Then set `android.package` (proposed `uz.mnhospital.app`, not objected to but permanent once published), build a release APK with the debug key, and `adb -s R5CN405P9QX install` it over USB. The app has no icon yet. Confirm before restarting the install.
2. Run the payment screen on a device with a test patient: summary, promo apply/remove, cash confirmation, My page afterwards, website card link. Also cancellation and the promo offers block. Reports and messages are written; run them on a device too.
3. Before release: backend rate-limit/IP and log checks, expiry and refresh, account switch, offline sign-out, blocked account, reinstall, iOS, screen reader and large text.
4. Server cleanup (user's): block the test patient after testing and remove `/root/mnhospital.env.bak`.
5. Not in the app: live chat, comment lists, follow and likes, notifications, advertisement rails, footer social links.
6. `yarn.lock` was not updated for `expo-blur` and `expo-linear-gradient`; the repository installs with `package-lock.json`.
