# Design system

Public catalog loading now shows a localized text label beside its decorative spinner; its Android live region is polite. The generic error text uses an assertive Android live region alongside the existing Retry action, while the empty state retains its polite live region. React Native documents [`accessibilityLiveRegion`](https://reactnative.dev/docs/accessibility#accessibilityliveregion) as Android-specific, so iOS VoiceOver announcements and actual spoken TalkBack behavior remain device checks.

On the 360 dp Android `small_phone` at 2.0x text, the Uzbek Services tab also split midword. The narrow/large-text visible label is now `Xizm.`; the full localized accessibility destination remains unchanged. The unified public search moves its selected category chip first, because changing categories resets the horizontal row and otherwise cuts off a selected chip after a swipe. All other categories remain available by horizontal scroll.

On Android screens narrower than 390 dp with text scale above 1.4, the bottom Doctor tab uses a shorter visible EN/UZ label (`Doc`/`Dok`) so it stays on one line. The full localized `Doctors` accessibility label remains unchanged. This was observed at 360 dp and 2.0x in the `small_phone` emulator; the rest of the screen still follows system text scale.

At Android 2.0x text, even the compact six-tab labels split midword at full scale. Their visible text and the two single-line search inputs now cap scaling at 1.5x within those constrained controls; the rest of the screen still follows system text size, and each tab keeps its full accessibility name. The search category row remains horizontally scrollable. Android Expo Go checked Home tabs and the search header/results at 2.0x; narrow devices, TalkBack speech, and iOS Dynamic Type remain separate checks.

The mobile tab bar and the scrollable page's bottom reserve now grow together with system font scale: 64/220 points at 1.0, 84/240 at 1.5, and 104/260 at 2.0. The assistant dock uses the same tab-bar height. The 1.5x design was observed on Android; 2.0x layout and smaller screens still need a stable device or emulator check.

At larger system text sizes, the mobile bottom tab bar grows from 64 to 84 points and its labels scale instead of shrinking to fit. Compact EN/KR/UZ visible labels keep six destinations readable; each tab retains its full localized accessibility label. The assistant dock follows the same bar height so it stays above the navigation controls.

Public service, doctor, and article card titles now wrap instead of being cut to one line. Card height can grow with the system text size; previews may still shorten descriptions. The photo fallback initial and loaded catalog photos are decorative because the nearby title or named link identifies the item. React Native's [Text](https://reactnative.dev/docs/text) applies system font scaling by default and `numberOfLines` truncates rendered lines; actual large-text and screen-reader behavior still needs device checks.

The public mobile list hides Load more while pull-to-refresh is active. Its controller already blocks the action; the visible control now follows the same pending state.

On mobile category lists, the selected chip stays next to All after a filter change so the active filter remains visible when the horizontal list resets. The selected state is shown by the existing chip color and accessibility state.

The mobile Services, Doctors, and Articles category chips use the complete localized public enum set shared with web. A filter remains visible even when its matching records are beyond the first list page; an empty server result still uses the normal empty state.

On mobile catalog lists and the unified public search screen, the search icon and keyboard Search action both submit the visible draft. The header icon is also a labeled native button. Both icons have 44-point targets; clearing the draft removes the text filter. Dismissing the Android keyboard alone leaves the draft unsubmitted.

Mobile uses native controls and styles. `packages/design-tokens` begins with web light-theme colors from `apps/web/scss/design-system.scss` and a small spacing scale. The welcome and public services screens now expose heading/link/button, loading, empty, and error semantics in code; their navigation and action controls keep at least 44-point touch targets. Screen-reader order, dynamic type, contrast, dark theme, role palettes, and small/large screen behavior still require native device checks before expanding the package. Existing web design remains documented in `docs/DESIGN_SYSTEM.md`.

The public mobile language selector offers `EN`, `한국어`, and `O‘Z`, exposes a localized accessible label and selected state, and keeps 44-point minimum targets. Client-owned public copy and accessibility hints switch together. Server-provided medical/service text is not silently translated.

## Mobile theme tokens — 2026-11-28

`packages/design-tokens` exports light and dark palettes mirroring the web SCSS, plus radius and spacing. Mobile follows the system color scheme.

## Mobile catalog UI — 2026-11-28

Shared native pieces live in `apps/mobile/src/ui/`: card, photo with initial fallback, badge, button, list and state views. Navigation is Home, Services, Doctors and Articles tabs with native headers on detail screens. The language selector sits on Home. Rendering on a device is not yet checked.

## Mobile redesign foundations — 2026-11-28

Direction: the user's card-based store reference, recolored with MN Hospital tokens (primary blue, navy "ink" surfaces) and checked against the `mobile-app-ui-design` skill: four type sizes, two weights, 4/8 spacing, 44-point targets. Added `ink`, `onInk`, `inkAccent` and a `type` scale; theme follows the system until toggled (in memory). Tabs use a floating bar with `@expo/vector-icons` Ionicons.

Screens (2026-11-28): Home has language and theme controls, search, a banner for the highest discount on the first discounted page, type chips and a two-column tile grid. Lists keep search and chips pinned above results. Detail screens have a square back button, centered title and a pinned action. The reference's cart, wishlist, rating and quantity controls have no server counterpart here and were left out. The web font (Manrope) is not loaded yet.
