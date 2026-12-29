# BackofficeApp — Roadmap

> A living document. **You** own the work; your mentor (Claude) owns the steering and the reviews.
> Started 2026-10-21. Last restructured 2026-12-28 (see [Revision history](#revision-history)).

The product is an **infrastructure / ops console**: services, deployments, live logs, alerts and users with roles, styled as a retro green CRT terminal. The real product is **you**. The goal is to understand code, Angular and everyday front-end practice faster.

**Breadth over depth.** Every ticket touches several concepts, each to working depth: enough to use it correctly and explain it. When something turns into a deep dive, it goes on the [Parking lot](#parking-lot) and we move on.

---

## How we work

1. **Every session ships code or a test.** You learn on the fly while building; there are no theory-only sessions.
2. **The master rule:** everything on `master` is code you can explain line by line.
3. **Ticket → issue → branch → PR → review → merge.**
   - **Issue:** created with `gh` when you start a ticket. The title is the ticket ID and name; the body is a link to the ticket.
   - **Branch:** `type/ID-short-name`, e.g. `feat/T1.2-testing`.
   - **Merge:** by merge commit.
4. **Commits** follow [Conventional Commits](https://www.conventionalcommits.org): a type, an optional scope, and an imperative subject that says what changed.
5. **Review.** These block a merge:
   - bugs
   - code you can't explain
   - an accessibility-floor violation
   - a checkpoint answer that shows a misconception

   Everything else gets raised once, as a non-blocking comment.
6. **Questions and experiments only where you're actually wrong.** If you've shown you understand something, we move on. If you say skip, we skip.
7. **No solutions unless you ask.** You get pointers and primary sources first.
8. **20-minute timebox.** Stuck on the same thing for 20 minutes? Write down what you tried, then ask.
9. **Big decisions** (forms API, state management, auth approach) get a short paragraph in the PR's **Decisions** section. No separate ADR files.
10. **AI autocomplete is off in this repo.** Experiments stay off `master`.

## Review standards

- The ticket's goals are met, and you can explain every line.
- Tests cover new behavior. *(from T1.2)*
- Lint and CI are green. *(from T1.3)*
- **Accessibility floor:**
  - native elements first (a `<button>` for actions, an `<a>` for navigation, a `<label>` for inputs)
  - keyboard-operable, with visible focus
  - ARIA state that matches reality
- No `any` without a comment explaining why.

---

## Known gaps (placement test, 2026-10-21)

These are the gaps the placement test found. Each one is picked up by the ticket named, and the same questions get re-taken at T2.5.

| # | Topic | Gap | Fixed in |
|---|-------|-----|----------|
| 1 | `<div (click)>` vs `<button>` | screen-reader role, `disabled`, form participation | T1.6 |
| 2 | `<form>` behavior | implicit submission, password managers, default `type` of a button | T2.3 |
| 3 | The cascade | specificity isn't the first criterion (misconception) | T1.4 |
| 4b | Picker scanlines | the **top layer** | E5.1 |
| 5 | Event loop | `setTimeout` is a task, not a microtask | T2.2 |
| 6 | Closures | imprecise definition, and why they matter | T1.2 |
| 7 | `any` vs `unknown` | the point of `unknown` is narrowing | T2.2 |
| 8 | `inject()` | it resolves, it doesn't register; injection context (misconception) | T1.5 |
| 9 | `detectChanges()` | zoneless change detection (misconception) | T1.1 |
| 10 | Signal vs Observable | laziness, cancellation, completion | E4.3 |
| 11a | Search-as-you-type | the race condition | E4.2 |
| 12 | Token storage | XSS vs CSRF swapped (misconception) | E3.0 |

---

## Phase map

| Phase | Theme | Detail |
|-------|-------|--------|
| ~~0~~ | ~~GitHub setup, clean `master`~~ (done) | — |
| **1** | Angular core: routing, tests, tooling, styling, DI, components, directives | Tickets |
| **2** | Forms, async state, login screen, routing architecture | Tickets |
| 3 | A NestJS backend: real auth and roles | Epics |
| 4 | Data layer and RxJS | Epics |
| 5 | Ops-console features | Epics |
| 6 | Real-time data | Epics |
| 7 | Performance, security, production | Epics |

---

# Phase 1 — Angular core

### T1.1 — App shell & layout routes *(Q9)*
**Build**
- Make `AuthShell` a real layout route with a `<router-outlet>`.
- Fix the LOGIN link so it reaches the dashboard.
- Build a collapsible sidebar:
  - the sidebar owns its state
  - `aria-expanded` reflects that state
- Only `<main>` scrolls.

**Learn**
- What the router matches, and what the outlet renders.
- How a relative `routerLink` resolves.
- What schedules change detection in zoneless Angular. Template listeners do, which is why a plain field toggled in `(click)` still updates the view.

**Checkpoint**
- What does `<router-outlet>` do, and what happens to the child routes of a component without one?
- What schedules change detection in a zoneless app?
- `input()` vs `model()` vs `output()`: which way does data flow in each?

**Size:** 3 sessions

### T1.2 — Testing with Vitest & TestBed *(Q6)*
**Build**
- Get `ng test` running once (not watch mode) and green. Fix or delete each existing spec.
- **Sidebar:** a component test written the way a user acts. Click the toggle, then assert on `aria-expanded`, not on the component's fields.
- **Router:** a test with `RouterTestingHarness`. Clicking LOGIN lands on `/app/dashboard`, and an unknown URL redirects.
- **`minSelectedItems`:** unit tests at the boundaries (below, at and above `min`), plus empty and `null` input.
- Watch one test fail before you make it pass.

**Learn**
- Arrange-Act-Assert.
- Why to test behavior, not implementation.
- Closures, using `minSelectedItems`. What the inner function captures, and when the outer and inner functions each run.

**Checkpoint**
- What separates a unit, an integration and an end-to-end test?
- Your closure definition, walked through `minSelectedItems`.

**Size:** 2 sessions

### T1.3 — Tooling & CI
**Build**
- Angular ESLint (recommended and template rules) and Prettier, with `lint` and `format:check` scripts.
- Make strict TypeScript and `strictTemplates` explicit in `tsconfig.json`.
- A `.gitattributes` file to end the CRLF warnings.
- A GitHub Actions workflow on PRs: `npm ci` → lint → test → production build. Make it a required check.

**Learn**
- What a linter, a formatter and a type checker each catch.
- `npm ci` vs `npm install`, and what `^` allows in `package.json`.

**Checkpoint**
- Why does CI use `npm ci`?
- Why put config in the repo rather than on each machine?

**Size:** 2 sessions

### T1.4 — Styling in Angular *(Q3)*
**Build**
- Put a Tailwind padding utility on an `<input>`. It does nothing; find out why, then fix it by moving the global rules into a cascade layer.
- Replace the hardcoded greens with a handful of semantic tokens in Tailwind's `@theme` (e.g. `surface`, `text`, `accent`, `danger`).
- Inspect the attributes Angular adds to scope component CSS.

**Learn**
- The cascade order. Specificity is only one criterion, and it isn't the first.
- Emulated view encapsulation, and what `:host` means.
- When to style in a component file, in global CSS, or with utilities in the template.

**Checkpoint**
- List the cascade criteria in order. Where do layers fit?
- How does Angular scope component styles?

**Size:** 2 sessions

### T1.5 — Theme service & dependency injection *(Q8)*
**Build**
- An amber theme made only by switching token values.
- A `ThemeService` that holds the theme in a `signal`. It applies the theme with `inject(DOCUMENT)` and an `effect`, and persists it to `localStorage`.
- A theme switcher in the header. Tests for the service.

**Learn**
- `inject()` resolves a dependency; providers register one.
- Where `inject()` is allowed, and why. Call it in a click handler once and read the error.
- `providedIn: 'root'` vs. a component's `providers`.
- `signal` vs `computed` vs `effect`, and when an effect is the wrong tool.

**Checkpoint**
- Where does `inject()` work, and which injector does it ask?
- When is `effect()` the wrong tool?

**Size:** 2 sessions

### T1.6 — Button component *(Q1)*
**Build**
- A button built as an attribute directive or component on the native element (`button[appButton]`), compared with a wrapper `<app-button>`. Pick one and justify it in Decisions.
- Two or three variants and a loading state, through `input()`s and host bindings. Icon and text are projected with `<ng-content>`.
- Turn the LOGIN control into a real button or a real link. Decide which it should be.
- Tests: a disabled button doesn't fire its handler, and the loading state.

**Learn**
- Host bindings and content projection.
- `:focus-visible`.
- When something is a link and when it's a button.

**Checkpoint**
- What does `<div (click)>` lose compared with a `<button>`?
- Wrapper component vs. attribute selector: what's the trade-off?

**Size:** 2 sessions

### T1.7 — Ripple directive revisit
**Build**
- Explain every line of `ripple.ts`.
- Make sure ripple spans can't leak. What happens if `animationend` never fires?
- Clean up listeners with `DestroyRef`, or replace them with host listeners. Add a test for the leak case.

**Learn**
- How an attribute directive attaches to its host.
- Who removes an event listener, and when.

**Size:** 1 session

**Phase 1 retro:** 5 minutes in chat.

---

# Phase 2 — Forms, async state & the login screen

### T2.1 — Text field & ControlValueAccessor
**Build**
- **Decide the forms API first:** Signal Forms or typed Reactive Forms. Write one paragraph in Decisions.
- An `<app-text-field>` that works with your chosen forms API:
  - a visible `<label>`
  - a hint and an error
  - `aria-describedby` and `aria-invalid`
- A password variant with a show/hide toggle.
- Tests: value flows in both directions, and the error shows at the right time.

**Learn**
- How a CVA connects a component to forms. Who calls each method?
- Why a placeholder is never a label.

**Checkpoint**
- Walk through the four CVA methods: who calls each, and which way does data flow?
- What is `NG_VALUE_ACCESSOR` with `multi: true`?

**Size:** 3 sessions

### T2.2 — Fake auth service & async state *(Q5, Q7, Q11b)*
**Build**
- An `AuthService.login()` that returns an Observable after a delay. It can fail with wrong credentials, a server error, or by being slow.
- Model the screen state as a **discriminated union**, with an exhaustiveness check through `never`.
- Narrow errors from `unknown`; don't cast them.
- Prevent double submission with `exhaustMap`.
- Tests for each outcome.

**Learn**
- "Make impossible states impossible".
- The event loop: tasks vs. microtasks, and where your delay runs.

**Checkpoint**
- How does `never` give you exhaustiveness?
- Why does a `.then` callback run before a `setTimeout`?

**Size:** 3 sessions

### T2.3 — Login screen *(Q2)*
**Build**
- A real `<form>` built from your text fields and button:
  - Enter submits from any field
  - the correct `autocomplete` tokens, so password managers work
- Decide **when** errors appear.
- Show one generic message for wrong credentials.
- Use the loading state while submitting.
- On success, go to `/app/dashboard`.
- Component tests: submit, errors, pending state.

**Learn**
- Implicit form submission.
- `(submit)` vs `(ngSubmit)`.
- Why a login form never says *which* field was wrong.

**Checkpoint**
- What does a `<button>` inside a `<form>` default to, and why is that a trap?
- What is user enumeration?

**Size:** 3 sessions

### T2.4 — Routing architecture
**Build**
- Lazy-load the feature routes, and compare the build chunks before and after.
- Add page titles.
- Replace `** → ''` with a real 404 page.
- Make `/app` redirect to a default child.
- Guards against the fake auth state:
  - `/app/**` needs a logged-in user
  - `/login` is for logged-out users
- Tests for the guards.

**Learn**
- `CanActivate` vs `CanMatch`, and functional guards.
- Why silently redirecting unknown URLs hurts both users and debugging.

**Checkpoint**
- `CanActivate` vs `CanMatch`: why does the difference matter for lazy loading?

**Size:** 2 sessions

### T2.5 — Retro & placement re-test
Re-answer the placement questions without looking at your old answers, then compare.

---

# Phase 3 — NestJS: real authentication *(epics)*

Keep the backend lean. Learn just enough NestJS to serve the app; the Angular learning is in E3.3 and E3.4.

- **E3.0 Where credentials live** *(Q12).*
  - Cookies vs. storage vs. memory.
  - What XSS and CSRF each actually do. Use the OWASP cheat sheets.
- **E3.1 Monorepo.** npm workspaces, and shared TypeScript types for the API contract.
- **E3.2 Backend basics.**
  - Modules, controllers and providers, compared with Angular's DI.
  - DTO validation.
  - PostgreSQL through an ORM.
  - Config and secrets.
- **E3.3 Auth, end to end.**
  - Hashed passwords.
  - httpOnly cookie sessions.
  - Login, logout and current-user endpoints.
  - On the client: an `HttpClient` interceptor, 401 handling, guards on real state, and a `returnUrl`.
- **E3.4 Roles.**
  - Admin / operator / viewer, enforced on the server.
  - In the UI: a permission directive and role-aware routes. Frontend checks are UX, never security.
- **E3.5 End-to-end tests.** Playwright tests for login, logout and roles.

# Phase 4 — Data layer & RxJS *(epics)*

- **E4.1 HTTP layer.**
  - A typed API client.
  - Validate responses at runtime: network data is really `unknown`.
  - Error handling, global vs. local.
  - Retries for idempotent requests only.
- **E4.2 RxJS through features** *(Q11a).*
  - Search-as-you-type, including the race condition.
  - The four higher-order mapping operators.
  - Where `catchError` goes.
  - `shareReplay`.
  - Marble tests.
- **E4.3 Signals ↔ RxJS** *(Q10).*
  - How signals track dependencies.
  - `toSignal` / `toObservable`.
  - `resource` / `httpResource`.
  - State management: services with signals vs. NgRx SignalStore.
- **E4.4 Caching & mutations.**
  - Dedupe in-flight requests.
  - Invalidate after writes.
  - Optimistic updates with rollback.
- **E4.5 URL as state.** Filters, sorting and pagination live in query params, and Back/Forward work.

# Phase 5 — Ops console features *(epics)*

- **E5.1 Dialog** *(Q4b).* A native `<dialog>`, the top layer, focus return, and a confirm dialog for destructive actions.
- **E5.2 Data table.**
  - Server-side pagination, sorting and filtering.
  - Row selection.
  - Loading, empty and error states.
- **E5.3 Screens.**
  - Services overview and detail.
  - Deployments, where operators trigger them.
  - Incidents.
  - Users and roles admin.
- **E5.4 Toasts.** Notifications with `aria-live`.
- **E5.5 i18n basics.** English + Slovenian for the shell and login, plus locale formatting for dates and numbers.

# Phase 6 — Real-time *(epics)*

- **E6.1 Live events.**
  - A NestJS WebSocket or SSE endpoint.
  - Reconnect with backoff.
  - A connection-status UI.
- **E6.2 Live log viewer.**
  - Virtual scrolling (the CDK is fine here).
  - Batch updates per frame.
  - Pause/resume.
  - Throttle vs. buffer vs. drop.

# Phase 7 — Performance, security & production *(epics)*

- **E7.1 Performance.**
  - Core Web Vitals.
  - The DevTools Performance panel and Angular DevTools.
  - Bundle budgets.
  - `@defer`.
  - `track` in `@for`.
  - Finding memory leaks.
- **E7.2 Security.**
  - Angular's XSS model and sanitization.
  - A Content Security Policy.
  - Dependency auditing.
  - An OWASP Top 10 pass over your own app.
- **E7.3 Production.**
  - Docker.
  - Environments and runtime config. Anything in the bundle is public.
  - Deploy on merge.
  - Error tracking.

---

## Parking lot

These deep dives were cut to keep the plan broad. Pick one up only if you want to, after its phase.

- **Accessibility depth:**
  - skip links and focus management after navigation (watch out for the `<base href>` trap)
  - APG listbox and menu patterns
  - screen-reader walkthroughs
- **Visual polish:**
  - typography and font loading
  - motion tokens
  - CRT effects (glow, flicker)
  - responsive sizing from 320 to 2560 px
- **Component extras:**
  - a component showcase route
  - popovers with CSS anchor positioning
  - hand-built SVG charts
- **Process:**
  - ADR files
  - issue templates and labels
  - a security threat model (STRIDE/ASVS)
- **Advanced:**
  - SSR and hydration
  - PWA and offline support
  - Web Workers
  - Canvas metrics
  - i18n plural rules

---

## Appendix

**PR description** (filled in by `.github/pull_request_template.md`): What · Why (`Closes #N`) · How to test · Decisions · Checkpoint answers.

**Primary sources:**
- angular.dev: guides, API reference, error reference
- MDN
- web.dev
- the WAI-ARIA APG
- the OWASP Cheat Sheets
- rxjs.dev
- the Tailwind v4 docs

## Revision history

- **2026-10-21:** created.
- **2026-12-25:** restructured around writing Angular code, with process cut and theory folded into feature tickets.
- **2026-12-28:**
  - Dropped the Definition of Done checklist.
  - Trimmed the whole plan for breadth over depth.
  - Phase 0 is done.
  - Ticket scope and checkpoints shrank.
  - The deep accessibility and visual work and the separate ADRs moved to the Parking lot.
  - i18n moved to Phase 5.
  - Phases 7–9 merged into one.
  - Old T2.1 (forms ADR) folded into T2.1 (text field). The remaining Phase 2 tickets were renumbered T2.2–T2.5.
