# MN Hospital Next

## Mobile workspace

The synthetic public search fixture also serves matching Service, Doctor, and Article detail items for navigation checks. These are QA-only records and never reach the live backend.

For isolated public catalog QA, `npm run test:mobile:public-fixture` checks a synthetic fail-once response, delayed second page, and cross-category search through the real mobile adapter. To exercise the same fixture in Android Expo Go, run `node scripts/qa-mobile-public-catalog.cjs`, then `adb reverse tcp:9091 tcp:9091` and `adb reverse tcp:8082 tcp:8082`. From `apps/mobile`, start Metro with `EXPO_NO_DOTENV=1 EXPO_PUBLIC_API_URL=http://127.0.0.1:9091/graphql EXPO_PUBLIC_ASSET_URL= npx expo start --localhost --port 8082`. The search fixture returns synthetic Services, Doctors, and Articles for `QA`, an empty list for `missing`, and one HTTP 503 before `QA retry` recovers; its existing unfiltered Services sequence stays separate. This HTTP URL is accepted only in Expo development mode on that exact loopback host. The fixture has no patient records and rejects Authorization/Cookie headers. Do not use it for private flows or release builds.

Mobile public live chat connects as Guest, including while a patient is signed in. It sends no patient token in the WebSocket URL; the screen tells users that messages appear publicly as Guest. Private doctor messaging remains a separate authenticated flow.

A newer phone-free Android test APK from the 2026-12-10 mobile source is at `apps/mobile/builds/preview-connected-2026-12-11.apk` (Git-ignored, SHA-256 `1f407badfd3cc730ae420166204d7895ee969668fda822ff4fff0072a3d94bdb`). It was built and inspected on 2026-12-11 but has not been installed or tested on a phone. The signed-in Android app still runs the older 2026-12-09 APK. Use an isolated HTTPS backend and disposable accounts before testing account-switch or signup behavior; see `docs/ai/NEXT_STEPS.md`.

For auth testing, a second local APK with the public `https://mnhospital.uz/graphql` and asset URLs is at `apps/mobile/builds/preview-connected-2026-12-09.apk` (Git-ignored, SHA-256 `462a63f96a93411c5604e71646e572b37781d9ab66432fde02f5edcc85f141cf`). It replaced the API-free preview on the Android 13 Samsung SM-A516N via `adb install -r`; the installed APK hash matches and MainActivity opened. Public Home showed catalog totals, and the user reported signing in personally; My page then rendered private content. The public URL is embedded in the binary; no private key is included. Signup and controlled session/privacy checks remain open. Signup against this endpoint would create a real account, so use only approved disposable details for validation until backend privacy and cookie-isolation gates are closed.

A local Android test APK was built on 2026-12-09 from a clean Git archive with blank public API URLs. It is saved at `apps/mobile/builds/preview-local-2026-12-09.apk` (Git-ignored, debug-signed, SHA-256 `2527c06a1bf0f3ef673a26dd8f4222b89920c288f52dfc1e0d00968b35a2b17e`). It was installed on the Android 13 Samsung SM-A516N after the user freed storage. Standalone Home and the Services no-configuration state were observed without Expo Go or Metro. This local test build is separate from the EAS `preview` cloud build and is not a production release.

The separate EAS cloud APK profile uses `apps/mobile/eas.json` profile `preview` and the separate package ID `uz.mnhospital.preview`. Its public API and asset URLs are intentionally empty; this build can check standalone launch and public no-configuration screens but cannot verify live patient flows. Configure only an isolated HTTPS test API for later clinical validation. From `apps/mobile`, sign in to Expo locally, inspect the EAS build archive for excluded local files, then run `npx eas-cli build --platform android --profile preview`. A successful cloud build yields an installable APK; it is not a production release or a device test until installed and observed. See `docs/ai/NEXT_STEPS.md` for open gates.

The `mobile` branch is a monorepo: the Next.js Pages Router lives in `apps/web`, Expo lives in `apps/mobile`, and platform-neutral design tokens and catalog enums live in `packages/design-tokens` and `packages/domain`. Read [the architecture and gates](docs/ai/ARCHITECTURE.md) before connecting private API flows.

Work follows the ordered [mobile delivery roadmap](docs/ai/ROADMAP.md), with [privacy boundaries](docs/ai/PRIVACY.md) and validation recorded separately.

Use Node 22.13 or newer, then run `npm ci`, `npm run mobile:typecheck`, and `npm run mobile:start` from the root. The mobile app follows the website's mobile view with a blue and white glass design: Home, Services, Doctors, Articles, Appointments and Contact tabs, detail, About and Visit guide screens, and the AI assistant, in EN/KR/UZ with light and dark themes. Patients can sign in, book, confirm cash payment, cancel, read medical reports, message doctors and see notifications; comments, likes, doctor follow, advertisements and the public live chat are included. My page can edit a patient's phone number. Registration now has a native patient form followed by native sign-in; its live account-creation flow still needs a disposable-device check. Card payment currently opens the website, and social login has no native flow; both require separate server-confirmed native handoffs. The app has an installed local standalone test APK as well as the Expo Go development flow, and many device and release checks remain open; see `docs/ai/NEXT_STEPS.md`.

To load the catalog on a device, copy `apps/mobile/.env.example` to `apps/mobile/.env.local` and restart Expo. `EXPO_PUBLIC_API_URL` is the reachable HTTPS GraphQL endpoint and `EXPO_PUBLIC_ASSET_URL` is the public prefix for uploaded images. Only public URLs belong in these variables.

MN Hospital web frontend is built with Next.js Pages Router and TypeScript in `apps/web`.

## Structure

- `apps/web/pages/` contains route-level web screens, following the Nestar Next setup.
- `apps/web/libs/components/` contains web UI and domain components.
- Domain `types/` and `enums/` live inside their component domain, matching the backend shape:
  `components/<domain>/{dto,enums,schema,types}`.
- `apps/web/apollo/` contains GraphQL client setup and domain queries for the MN Hospital API.
- `apps/web/scss/` contains the global clinical design system based on the Stitch palette.

## Run locally

```bash
npm ci
cp apps/web/.env.example apps/web/.env.local
npm run dev
```

The GraphQL API defaults to `http://localhost:2001/graphql`.

The frontend defaults to `http://localhost:2002`. To use a different local port:

```bash
PORT=4005 npm run dev
```

Both `dev` and `start` respect the `PORT` environment variable. With the current
Docker Compose configuration, Next.js listens on port 4002 inside the container
and is available at `http://localhost:2002` on the host (`2002:4002`).

## Release and portfolio

- [Production release, HTTPS and rollback](docs/PRODUCTION_RELEASE.md)
- [Portfolio walkthrough and technical evidence](docs/PORTFOLIO.md)
- [Auth/session guarantees](docs/AUTH_SESSIONS.md)
- Visit preparation: `/visit-guide` in EN/KR/UZ.

Docker/CI use the root `package-lock.json`. Preserve local `.env` files; copy their public settings into the Compose `.env` before building. Production refresh sessions require HTTPS.
