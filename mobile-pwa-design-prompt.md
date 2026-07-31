# Design Prompt: AERIX Student Mobile PWA

Use this prompt as-is with a design tool or design-capable AI (Figma AI, v0, Claude + the `impeccable` skill, etc.) to produce a complete, pixel-consistent UI/UX design for the mobile PWA experience of AERIX.

---

## 1. Context

Design the **mobile Progressive Web App (PWA)** experience for **AERIX Training Center**, an HRD Corp-accredited and NFPA-authorized provider of fire safety, rescue, and emergency response training courses, based in Shah Alam, Selangor, Malaysia. AERIX's tagline is **"Learn. Everywhere. Anywhere."**

AERIX runs on a Laravel backend today with a Bootstrap/jQuery front end that was never designed mobile-first. A real PWA shell already exists in production (service worker, offline fallback page, web app manifest, install icons, app shortcuts) and the student area has an early bottom tab bar (Home / Courses / Wishlist / Profile). Your job is **not** to invent PWA plumbing — it's to design the complete, polished, consistent visual and interaction system that should sit inside that shell, replacing the current desktop-derived Bootstrap screens with a true mobile-native-feeling design.

Design for **the student role only** — the learner-facing app. This is the primary and most-used surface of AERIX and the only role with mobile-first intent so far. Do not design instructor or admin screens.

## 2. Brand Identity

- **Name / wordmark**: AERIX (all caps, bold)
- **Tagline**: "Learn. Everywhere. Anywhere."
- **Primary color**: `#D2232A` (strong red — also the PWA theme-color and status bar color)
- **Secondary / accent color**: `#FFA729` (amber/orange)
- **Body/ink color**: `#0F1F1F` (near-black, not pure black)
- **Neutral base**: `#FFFFFF` background, with a light neutral gray scale to build cards/surfaces/dividers on top of
- Logo is a red rectangular badge with a white bold "AERIX" wordmark and tagline beneath it; dark and light variants exist.
- The subject matter is safety-critical training (fire, rescue, emergency response, compliance with Malaysia's Fire Services Act 1988 and DOSH Act A1648) — the tone should read as **trustworthy, competent, and calm**, not playful or gimmicky. Think "professional safety brand" (closer to a certification/compliance product) rather than a consumer edtech app. Avoid cutesy illustration styles; favor clean iconography, real photography of training scenarios where imagery is used, and confident typography.
- Build the design as a **token-based system** (color, spacing, radius, elevation, type scale) so it can be themed consistently and so admins can still override primary/secondary brand colors from Settings → Branding without breaking layout.

## 3. Platform & Technical Constraints

- **Form factor**: mobile web, installable as a standalone PWA (`display: standalone`, portrait-primary). Design for a 360–430px wide viewport primarily; the layout should also degrade gracefully up to tablet width, but phone is the priority.
- **Navigation shell**: bottom tab bar is the primary navigation pattern (already started: Home, Courses, Wishlist, Profile — feel free to propose a better tab set, e.g. adding a central "Learn/Continue" or "Community" tab, but justify any change). Use a top app bar for contextual titles, back navigation, and page-level actions.
- **Offline behavior**: the app shell (nav, static assets) is cached; course/lesson/quiz content and API calls are always network-fresh. Design an explicit **offline state** (reusing/restyling the existing `offline.html` concept) and inline offline/error/retry states for any screen that depends on live data.
- **Localization**: the app ships in 5 languages (English, Bengali, Spanish, French, Hindi), including Bengali and Hindi with non-Latin scripts. Design text containers, buttons, and nav labels to tolerate significant string-length variation and non-Latin glyph rendering without breaking layout.
- **Install & engagement surfaces**: design an "Add to Home Screen" install prompt/banner, and respect the existing app shortcuts ("My Courses", "Dashboard") when relevant to navigation entry points.
- **Performance**: this is a training platform used on varied devices/connections in Malaysia — prioritize lightweight, fast-loading layouts, skeleton loading states over spinners, and lazy-loaded imagery.

## 4. Full Feature Scope (design screens/flows for all of these)

### 4.1 Onboarding & Auth
- Splash/launch screen
- Login, register, forgot/reset password, email verification, optional login OTP step
- First-run onboarding (optional) introducing the app's value prop

### 4.2 Home / Dashboard
- Stats summary: active enrollments, completed courses, pending items, total lessons, **points balance**
- Continue-learning shortcut(s) to resume the most recent course/lesson
- Daily check-in prompt (points gamification)
- Recommended/featured courses
- Notifications entry point (with unread badge)

### 4.3 Course Discovery
- Browse/search courses (filters: category, language, level, price/free)
- Browse mentors/instructors
- Course detail page (curriculum outline, instructor info, reviews, price/enroll or "included" state, requirements, certificate info)
- Wishlist / favorites (add, view, remove)

### 4.4 Learning / Course Player
- Enrolled "My Courses" list with progress indicators (not started / in progress / completed)
- In-course player: video/content area, lesson list sidebar collapsed into a mobile-friendly drawer or accordion, next/previous navigation, in-course search, mark-complete
- Quizzes: question flow, timer (if applicable), submit, results/feedback screen, retake state
- Assignments: instructions, file upload submission, submission status, grade/feedback view
- Course completion celebration screen
- Certificate view + download

### 4.5 Events
- Browse/upcoming events list
- Event detail (schedule, speakers, highlights)
- Booking flow + confirmation
- My bookings / printable ticket view

### 4.6 Points, Wallet & Rewards (core differentiator — design this thoroughly)
- Points wallet balance + transaction history (earned/spent, with reason: daily check-in, lesson complete, quiz pass, module complete, referral, course approved, redemption)
- Points packages (buy more points) — purchase flow
- Points catalog / redemption store (browse redeemable items, item detail, redeem confirmation)
- Redemption history / status
- Referral program (referral code/link sharing, referral status, rewards earned)

### 4.7 Community
- Q&A feed (ask a question, browse/filter questions)
- Question detail (answers, accept-answer, upvote/downvote)
- Post a question / post an answer composer

### 4.8 Messaging
- Conversation list (student ↔ instructor)
- Chat thread (text messages, attachments, request/accept conversation states, typing/sent/read indicators as applicable)

### 4.9 AI Assistant
- Chat interface for the Gemini-powered assistant (scoped to fire-safety/AERIX topics)
- Suggested prompts/quick actions, message history, clear "AI assistant" identity so it's not confused with human messaging

### 4.10 Notifications
- Notification center list (mark read/unread, mark all read, categorized by type)

### 4.11 Profile & Account
- Profile hub (avatar, name, stats summary, quick links)
- Payment/purchase history
- Account settings (profile edit, password/security, notification preferences)
- Account deletion request flow
- Language switcher (all 5 locales)
- Logout

### 4.12 Cross-cutting states
For every screen above, explicitly design: empty state, loading/skeleton state, error state, and offline state — not just the happy path.

## 5. UX & Consistency Requirements

- **One system, not per-screen one-offs**: define and reuse a single set of components — buttons (primary/secondary/ghost/destructive), form fields, cards (course card, points card, event card, notification row, chat bubble, etc.), badges/pills (status, points, level), modals/bottom sheets, tabs, top app bar variants, empty states, toasts. Every screen should be assembled from this component set — no ad hoc styling.
- **Navigation clarity**: at any point the user should know where they are (active tab state, breadcrumb/back affordance in nested flows like course player → lesson → quiz) and how to get back without dead ends.
- **Touch ergonomics**: minimum 44×44px tap targets, primary actions reachable within thumb zone (bottom half of screen), destructive actions require confirmation.
- **Gamification without clutter**: points, streaks, and badges should feel motivating and visible (e.g. persistent points balance in the header/home) without overwhelming the core learning tasks.
- **Trust & compliance tone**: certificates, quiz results, and compliance-related content (HRD Corp, NFPA, Bomba/DOSH references) should look authoritative — clean data presentation, no decorative noise on official documents.
- **Accessibility**: meet WCAG AA color contrast (verify `#D2232A` red and `#FFA729` amber pairings against text/background use), support dynamic text sizing, provide non-color status indicators (icons/labels alongside color for pass/fail, complete/incomplete).
- **Dark mode**: propose a dark theme variant that preserves brand recognition (red/amber accents) — flag this as optional if it's out of scope, but note the token system should support it either way.
- **Consistency with brand overrides**: because admins can change primary/secondary colors from Settings → Branding, don't hardcode red into structural elements that would break if the palette changes — keep the deep-red as a themeable primary token, not a hand-set literal, for any generic UI chrome (though it's fine for it to be the default).

## 6. Deliverables Requested

1. A short **design system reference**: color tokens (light + optional dark), type scale, spacing scale, radius/elevation scale, and the core component library described above.
2. **High-fidelity mobile screens** for every flow in Section 4, including all cross-cutting states from Section 5.
3. A **navigation map** showing how the bottom tabs, top app bars, and nested flows connect (what's a tab root vs. a pushed/modal screen vs. a bottom sheet).
4. Redlines or spacing/sizing annotations sufficient for a developer to implement directly against the existing Laravel/Blade + Tailwind setup (the codebase is migrating from Bootstrap to Tailwind CSS v4 — favor utility-class-friendly, standard spacing/sizing values).
5. Before/after notes where the new design meaningfully departs from the current Bootstrap-based student UI (e.g., bottom nav tab set, card layouts), so the rationale is clear to stakeholders.

## 7. Explicitly Out of Scope

- Instructor and admin experiences (desktop-first today; not part of this pass).
- Introducing new PWA infrastructure (manifest, service worker, install prompts logic) — that already exists; only design the UI that lives inside it.
- The unused `Habit`/`FocusSession` models in the codebase — no habit-tracking or focus-timer features exist in the product; do not design for them.
