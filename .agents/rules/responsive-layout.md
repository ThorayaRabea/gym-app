---
trigger: model_decision
description:
  Mobile-first Tailwind layout for a gym app screen (home, about, classes/
  workouts, healthy/meal plans, account, auth/onboarding, AI chat) whose page
  logic already works. Apply only
  when adapting breakpoints, spacing, grids, images, navigation, touch targets,
  or RTL layout so that screen works on mobile, tablet, and desktop. Do not
  apply while writing data fetching, Server Actions, forms, auth, or other page
  logic.
---

# Responsive Layout: Gym App (Tailwind v4)

Apply this after a screen's data loading, actions, and forms already work. Use it to adapt layout and styling from mobile through desktop. Match responsive patterns already in the codebase.

> Navigation and filter rules below were verified against the Super Fitness Figma file (`Super-Fitness--Enhanced---Copy-`).

## Design Tokens & Styling

This narrows the Tailwind token rule in `.agents/rules/clean-code.md` while adapting layout. That file's examples (`bg-primary`, `text-destructive`) are generic. Use the token names defined in `src/app/globals.css`. An explicit request from the developer is the only reason to leave those tokens.

- Inspect `src/app/globals.css` and existing semantic tokens before choosing colors or text styles.
- Prefer semantic tokens over raw Tailwind colors or hex values.
- Do not introduce raw palette classes (e.g. `text-zinc-*`) or static hex colors unless the developer explicitly requests them.
- If a screenshot or Figma frame appears to require a color or style with no matching token, flag it and ask rather than inventing a value.

## Layout & Breakpoints

- Mobile-first: unprefixed utilities = mobile/base. Use `sm:`, `md:`, `lg:` only to enhance upward.
- Default breakpoints: sm 640px, md 768px, lg 1024px, xl 1280px.
- Card grids (classes/workouts, healthy/meal plans) follow: `grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`. Add `xl:grid-cols-4` only when the layout needs a fourth column.
- Keep `gap-4` on those grids. Use `md:gap-6` only when a specific layout needs the extra space.
- Type size, spacing, and generic tracks use `min()`, `max()`, `clamp()`, and `auto-fit`.
- Use container queries (`@container` + `@md:`, `@lg:`) for reusable cards that appear in multiple contexts (e.g. a workout or meal-plan card used on Home, the listing grid, and the detail recommendations row). Cards used by more than one feature live in `shared/components/` (per `.agents/rules/components.md`), e.g. `shared/components/workout-card.tsx`.
- Prefer content-driven breakpoints over device-specific ones. Avoid excessive `max-*` overrides.

## RTL / Arabic

- Spacing, alignment, borders, and positioning must use logical properties (`ms-`/`me-`, `ps-`/`pe-`, `inset-s-`/`inset-e-`, `text-start`, `border-s`/`border-e`, `rounded-s`/`rounded-e`). Never introduce new `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/`text-left` classes.
- Do not add `flex-row-reverse` for RTL. Flex and grid already reverse when `dir="rtl"` is set on `<html>`.
- Mirror only directional icons (arrows, chevrons, next/previous) with `rtl:rotate-180` or `rtl:-scale-x-100`. Do not mirror logos, checkmarks, play buttons, media (workout videos), or charts' data direction unless the design says so.
- Arabic text needs generous line-height. Avoid negative letter-spacing on Arabic content.
- Numbers, times, and dates follow the locale's formatting. Do not hard-code digit style or 12/24-hour format in layout code.

## Images & Media (Next.js)

- Use `<Image>` with `fill` or responsive width + required `sizes` prop.
- Example sizes for cards: `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"`.
- Always set `className="object-cover"` (or appropriate) and provide meaningful `alt`.
- Reserve aspect ratio (`aspect-video`, `aspect-square`) so media does not cause layout shift.
- Workout videos: responsive `aspect-video` container, controls reachable by touch, no autoplay with sound.

## Navigation

- Desktop nav: `hidden md:flex`. Mobile trigger: `md:hidden`.
- The mobile/desktop navigation switch is `md`. Do not add another navigation breakpoint.
- Mobile uses a **drawer**, opened from the header menu button (`md:hidden`).
  - Drawer destinations (matching desktop primary nav): **Home**, **About**, **Classes**, **Healthy**.
  - Secondary settings (`Change Password`, `Select Language`, `Mood` dark/light toggle, `Security`, `Privacy Policy`, `Help`, `Logout`) live on the Account screen reached via the header user icon.
- Header on mobile stays compact: logo, profile/account icon (when signed in), and drawer menu trigger. When signed out on mobile (no dedicated signed-out mobile frame in Figma), keep the header compact and place `Login` / `Sign Up` actions inside the drawer below the primary nav links (`Home`, `About`, `Classes`, `Healthy`). Language and theme live on the Account screen.
- Header on desktop: logo, primary nav (`Home`, `About`, `Classes`, `Healthy`), then profile/account icon when signed in (or `Login` / `Sign Up` buttons when signed out, as shown on the light-mode home frame). No notifications, language, or theme controls appear in the header; language and theme live on the Account screen. Separate groups with a `border-s` divider using a semantic border token.
- Never reorder with `order-*` or `flex-row-reverse`. DOM order plus `dir="rtl"` handles mirroring.
- Keep header height constant on scroll. No promo banners inside a sticky header.

## Filters (Classes, Workouts, Healthy)

- Filters are rendered as pill tabs, with no sort and no search:
  - Classes / Workouts list: **muscle group** (`Full Body`, `Chest`, `Arm`, `Shoulder`, `Back`, `Legs`, `Stomach`).
  - Workout detail exercise list: **muscle group** (same options above) + **difficulty level** (`Beginner`, `Intermediate`, `Advanced`).
  - Healthy / Meal Plans: **meal type** (`Breakfast`, `Lunch`, `Dinner`).
- Use a single pill row at every width: horizontally scrollable on mobile (`overflow-x-auto`), using the same component and URL param names on desktop.
- Filter changes follow `.agents/rules/nextjs.md`: write the selected tab to the URL and fetch already-filtered data from the server.
- Indicate the selected pill tab by more than color alone (e.g. `aria-pressed` / `aria-selected`, filled background, and font weight).
- Show a no-results state with an action to reset the filter to its default tab.

## Touch, Hover & Interactive Elements

- Tailwind v4 `hover:` only applies when `@media (hover: hover)`. Do not rely on hover for critical functionality.
- Ensure all interactive elements have clear `:active` states and minimum ~44px touch targets.
- Drawers and bottom sheets are for menus and content panels.
- Use `env(safe-area-inset-*)` for sticky headers and footers.

## Cards, Forms & Content Priority

- On mobile, surface the most important information and the primary CTA first (for a class/workout card: photo, title, and `Explore` link with arrow; for a meal-plan card: photo, title, and `Explore` / `Read More` link with arrow).
- Stack multi-column desktop layouts with `flex-col md:flex-row` or grid changes.
- Forms: full-width inputs, generous spacing, labels always visible. Avoid hover-only validation cues.
- When adapting desktop-only Figma: reduce padding/gaps/type size, move secondary content into progressive disclosure, keep primary actions visible.

## Home & About

- Hero: two-column on desktop (headline, subcopy with start accent bar, 3 inline stats, `Get Started` / `Explore More` CTAs, and hero photo on the end side). Stack vertically on mobile (`headline -> subcopy -> stats -> CTAs -> photo`). Use `min-h-[100dvh]` rather than `h-screen` if sizing the hero to the viewport.
- Wrap the `bg-primary` scrolling ticker band in `overflow-x-hidden` so moving marquee content never causes horizontal scrolling on the page body, and pause or disable the marquee animation under `prefers-reduced-motion: reduce` (e.g. `motion-reduce:animate-none`).
- About and Why Us sections pair an overlapping photo collage with text and feature items (2x2 on About, numbered `01`-`03` on Why Us) on desktop, and stack vertically on mobile.
- Home previews `Workouts` (with horizontal muscle-group pill tabs) and `Healthy` meal plans as 3-column card rows with carousel pagination dots on desktop, collapsing to stacked single-column cards on mobile, followed by the ticker and 4-column footer (stacked on mobile).

## Auth & Onboarding

- Desktop uses a split-screen layout (logo and illustration/3D character on the start side, centered form or step card on the end side). Collapse to a single column on mobile showing the logo, heading, and form card.
- Covers Login, Register, Forget Password, OTP (4-digit code row with `Confirm` and `Resend Code`), New Password, and the 6-step onboarding flow (progress ring e.g. `6/6`, radio rows or selectors for goal/gender/age/weight/height/activity level, and full-width primary button).
- Use `min-h-[100dvh]` (not `vh`) and `overflow-y-auto` on the auth/onboarding shell with `env(safe-area-inset-bottom)` padding so the mobile soft keyboard never traps or clips inputs, OTP fields, or the primary submit button.

## AI Chat

- Triggered by the floating `Hey Ask Me` widget (toggles to `Tap to Close` when open) at the bottom-end of main screens. Keep bottom/end clearance around cards so the floating widget does not cover `Explore` / `Read More` actions.
- Desktop (`md` and up) opens as a floating bottom-end panel (`w-[min(23.4375rem,100vw)]`) over the page. Below `md`, the floating panel becomes a full-height (`100dvh`) view with a slide-out `Previous conversations` drawer listing past threads with directional arrow icons.
- Give the message list `min-h-0 flex-1 overflow-y-auto`, pin the composer at the bottom with `env(safe-area-inset-bottom)` padding, and size the chat container with `dvh` so the mobile soft keyboard keeps the input visible.

## Account

- Top profile row: 3 tappable stat controls (`Your Goal`, `Level`, `Weight`, each labeled `TAP TO CHANGE` with a pill button and refresh icon). Use `grid-cols-1 sm:grid-cols-3` (stacked on mobile, 3-up from `sm`/`md` up).
- Settings layout: 6 tiles (`Change Password`, `Select Language`, `Mood` dark/light toggle, `Security`, `Privacy Policy`, `Help`) in a centered 3-column grid on desktop (`grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3`), collapsing cleanly on mobile, with `Logout` centered below on its own row.
- Tapping `Your Goal`, `Level`, or `Weight` opens the selection modal (`max-h-[90dvh] overflow-y-auto` with safe-area padding on mobile) so options and the `Next` button stay reachable.

## Accessibility & QA Reminders

- Maintain focus order and keyboard access. Do not disable zoom.
- Test intermediate widths (not only breakpoints). Verify on real devices for notches, keyboard, and orientation.
- Test both `dir="ltr"` and `dir="rtl"` for every adapted screen.
- Prefer `dvh` over `vh` for full-height mobile sections when relevant.

When in doubt, match the responsive pattern already used in similar existing components in the repo rather than inventing a new one.
