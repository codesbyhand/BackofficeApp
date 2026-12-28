# BackofficeApp — Roadmap

> A living document. **You** own the work; your mentor (Claude) owns the steering and the reviews.
> Started 2026-10-21. Restructured 2026-12-25 (see [Revision history](#revision-history)). Revised at every phase retro.

The product is an **infrastructure / ops console**: services, deployments, live logs, alerts, incidents, and users with roles. It has a retro green CRT terminal look. The real product is **you**. The goal is to become noticeably better at modern Angular and at programming in general, and to be able to explain every line of this app and why it was written that way.

---

## How this document works

- Work is broken down as **Phase → Ticket**. Later phases are listed as **epics** and get broken into tickets when we reach them. That's rolling-wave planning: what you learn in Phase 2 changes how Phase 5 should be designed.
- **This file is the plan, not the status.** Don't tick boxes here. Status lives in GitHub issues and PRs. This file only changes at retros.
- **Every ticket builds something.** The concepts you need to learn are attached to the feature that needs them, not taught in separate theory tickets.
- **Sizes** are in sessions (1 session = 1 hour). If a ticket runs past 2× its estimate, say so at standup.
- Each ticket has these parts:
  - **Why**: the reason the ticket exists (sometimes)
  - **Build**: what to make
  - **Learn**: the concepts the build forces you to understand
  - **AC**: acceptance criteria, i.e. how we know it's done
  - **Checkpoint**: 2–3 questions you answer in the PR, in your own words
  - **Sources**: where to read
  - **Guard** (sometimes): where the rabbit holes are

---

## Working agreements

1. **Every session ships code or a test.** Reading happens in service of the current ticket. A session with no code is a signal to raise at standup.
2. **The master rule:** everything on `master` is code you can explain line by line. If you can't explain it, it doesn't merge.
3. **Ticket → issue → branch → PR → review → merge.**
   - **Issue:** when you start a ticket, create it with `gh`. The title is the ticket ID and name (e.g. `T1.1 — App shell & layout routes`). The body is just a link to the ticket in this file. That takes about 30 seconds.
   - **Labels:** optional. The `type:` labels exist; use them if they help you filter.
   - **The board** updates itself through its built-in workflows. No manual card moving.
   - **Branch:** `type/ID-short-name`, e.g. `feat/T1.1-app-shell`, `chore/T1.3-tooling`.
   - **Merge:** with a merge commit (the only method the repo allows).
4. **Commits** follow [Conventional Commits](https://www.conventionalcommits.org), in the imperative mood ("If applied, this commit will ___"). Commit messages and PR titles get reviewed like code. That's a team skill.
5. **You never merge unreviewed.** I review with [Conventional Comments](https://conventionalcomments.org) labels: `blocking:`, `issue:`, `suggestion:`, `question:`, `nit:`, `praise:`.
   - These block a merge: bugs, code you can't explain, an accessibility-floor violation, and checkpoint answers graded **misconception**.
   - Answers graded **partial** don't block. You merge and move on, and I bring the gap back as a question in a later ticket.
   - Everything else is a non-blocking comment. I raise it once; if you skip it, it carries forward instead of holding the merge.
6. **Hint ladder.** Before any hint, you tell me what you tried and what you think is happening. The levels are:
   1. I ask a question back.
   2. I give you the concept or keyword to look up.
   3. I point you at a primary source.
   4. I describe an approach in prose or pseudocode.
   5. I give you the solution, but **only** if you explicitly ask for it.
7. **20-minute timebox.** If you've been stuck on the same quirk for 20 minutes, stop. Write down what you tried and ask. Knowing when to escalate is a professional skill, not a weakness.
8. **Primary sources first**: angular.dev, MDN, web.dev, the WAI-ARIA Authoring Practices Guide (APG), OWASP, the specs. Blog posts come second. Never paste code you can't explain. If you adapted something, say so in the PR and expect to be grilled on it.
9. **ADRs only for big decisions**, meaning ones that are expensive to reverse: the forms API, the i18n approach, state management, the auth approach, the monorepo, the ORM. One page each, in `docs/adr/`. Smaller decisions go in the PR's **Decisions** section.
10. **Session rhythm.**
    - Open each session with a one-line standup: `Today: T1.1 sidebar toggle. Blocker: none.`
    - Close each session with your work pushed.
    - If a ticket hasn't moved in 3 sessions, say so at standup instead of going quiet.
11. **Every phase ends with a retro**: 5 minutes in chat on what worked, what didn't, and what to change. Then I revise this file.
12. **AI autocomplete is off in this repo.**
13. **Experiments never go on `master`.** Scratch work belongs outside the repo or on the `playground` branch.

## Review standards (applies to every PR)

I check these in review; you don't tick anything. From T1.3 on, CI checks the ones it can.

- The acceptance criteria are met, and you can explain every line.
- Tests cover the new behavior and pass. *(from T1.2)*
- Lint and CI are green. *(from T1.3)*
- Accessibility floor: keyboard-operable, visible focus, semantic HTML, `prefers-reduced-motion` respected.
- No hardcoded colors or z-index values outside the tokens. *(from T1.4)*
- Every user-facing string is translatable. *(from T2.6)*
- No `any` without a comment explaining why.

---

## Baseline: placement test (2026-10-21)

The same 12 questions get re-taken at the end of Phase 2 (T2.7).

| # | Topic | Grade | Gap | Fixed in |
|---|-------|-------|-----|----------|
| 1 | `<div (click)>` vs `<button>` | Partial | Got focus and keyboard. Missed the screen-reader role, `disabled` semantics, and form participation. The "cursor" claim is wrong: browsers don't give buttons a pointer cursor; *your own CSS* adds it. | T1.6 |
| 2 | `<form>` behavior | Partial | `(submit)` is a native DOM event, not an Angular emitter. Missed implicit submission, password managers, native validation, and the default `type` of a button inside a form. | T2.4 |
| 3 | The cascade | Misconception | Specificity is one cascade criterion of several, and not the first. Inline styles are not "higher specificity". | T1.4 |
| 4a | Overlay vs. clicks | Canonical | — | — |
| 4b | Picker scanlines | Partial | The picker isn't "taken out of the document". The concept you need to name and understand is the **top layer**. | E5.1 |
| 5 | Event loop | Partial | The output is right, but `setTimeout` doesn't queue a microtask, so your explanation contradicts itself. | T2.3 |
| 6 | Closures | Partial | Your example is valid, but the definition is imprecise, and you didn't explain why closures matter. There's a more important closure in `shared/utils`. | T1.2 |
| 7 | `any` vs `unknown` | Partial | The point of `unknown` is **narrowing**. "Might change in the future" is wrong. | T2.3, E4.1 |
| 8 | `inject()` | Misconception | `inject()` *resolves* a dependency; it doesn't register one. It throws when called outside an injection context, so it won't work inside `onCheck()`. | T1.5 |
| 9 | `detectChanges()` | Misconception | It has nothing to do with `@Input`. The real cause is zoneless change detection plus a plain field mutated inside a subscription. | T1.1 |
| 10 | Signal vs Observable | Partial | Good intuition, but "Angular does its magic" is not a mechanism. Missed laziness, cancellation and completion. | E4.3 |
| 11a | Search-as-you-type | Partial | `debounceTime` is right, but you missed the **race condition**, which is the bug that ships to production. | E4.2 |
| 11b | Double-clicked Save | Canonical | `exhaustMap` is correct. Bonus: what else protects you besides the operator? | T2.3 |
| 12 | Token storage | Misconception | You swapped XSS and CSRF. JavaScript can't set an `httpOnly` cookie; only the server can. You also missed in-memory storage. | E3.0 |

**The pattern:** you usually reach for the right tool, but you can't explain the mechanism underneath it. Phrases like "magic", "something to do with" and "or whatever" mark every gap. That's why the checkpoints target *how it works*, not *what to call it*.

---

## Phase map

| Phase | Theme | Backend | Detail level |
|-------|-------|---------|--------------|
| **0** | Wrap-up: finish the GitHub setup, clean `master` | — | Detailed |
| **1** | Angular core: app shell, testing, tooling, tokens, theme, first primitives | — | Detailed |
| **2** | Forms, async state, the login screen, routing, i18n | Fake service | Detailed |
| 3 | NestJS arrives: real authentication and RBAC | NestJS | Epics |
| 4 | Data layer and RxJS core: HTTP, caching, URL state, signals ↔ RxJS | NestJS | Epics |
| 5 | Ops-console features and the remaining primitives | NestJS | Epics |
| 6 | Real-time and high volume: WebSockets, backpressure, virtual scroll | NestJS | Epics |
| 7 | Performance and rendering | NestJS | Epics |
| 8 | Security hardening | NestJS | Epics |
| 9 | Production: Docker, deployment, observability | NestJS | Epics |
| 10 | *Optional:* visual polish (typography, motion, CRT effects) | — | Epics |

**Threads that run through every phase:** tests, accessibility, commit and PR quality, and refactoring old code when you learn something that makes it wrong.

---

# Phase 0 — Wrap-up

**Goal:** close out the setup work so that from Phase 1 on every session is Angular.

> **Order:** finish T0.2 first, then T0.1. That way T0.1's cleanup PR is the first one your template fills in automatically.

### T0.1 — Clean `master` *(issue #4)*
**Why:** the master rule. `master` contains copied code you can't explain: the Bootstrap classes, `ExampleDataSource`, the CDK select and the CDK table.

**Build**
- On a branch off `master`, remove all scratch and copied code:
  - the dashboard contents (keep it as an empty placeholder page)
  - `select-custom/` and `select-modal/`
  - `table-custom/`
  - the placeholder sidebar text
- Remove the remaining Angular CDK usage: the `OVERLAY_DEFAULT_CONFIG` provider and the `@angular/cdk` dependency. Write two or three sentences in the PR's **Decisions** section on why we build primitives without the CDK for now. Virtual scrolling gets revisited in E6.3.
- Keep `minSelectedItems`. It's the subject of your first tests (T1.2).
- Every file you **keep**, you must be able to explain line by line in review. That includes `ripple.ts`. Anything you can't explain goes.

**AC**
- `master` builds, and `/login` and `/app/dashboard` still render.
- `@angular/cdk` is gone from `package.json` and the lockfile.
- Review finds no line on `master` you can't explain.

**Checkpoint**
- Why use a PR for a solo cleanup? (There are at least two reasons.)
- What's in `package-lock.json`, and why is it committed?

**Size:** 1 session

### T0.2 — GitHub setup, wrapped up *(issue #6, PR #5)*
**Already done:** the board, the `type:` labels, branch protection (admins included), merge commits as the only merge method, `gh` with the `project` scope, and the PR template.

**Dropped, with reasons:**
- **Issue templates:** they pay off when many people file issues. Here one person copies tickets from this file.
- **`CONTRIBUTING.md`:** it's for outside contributors. The working agreements above cover it.
- **`area:` and `phase:` labels:** with one person and a handful of open issues, they filter nothing.
- **Creating every issue up front:** issues get created when a ticket starts.

**Build**
- Replace issue #6's body with a link to this ticket.
- Fill in PR #5's description: what, why, `Closes #6`, how to test, and the checkpoint answers.

**AC**
- After this ticket merges, the **next** PR you open auto-fills from the template.

**Checkpoint**
- Why do teams standardize commit messages? Name two things that read them, at least one of which is a tool.
- What exactly does *your* branch protection prevent? Answer from your actual settings.
- Why can't this ticket's own PR be the one that tests the template?

**Size:** under 1 session

---

# Phase 1 — Angular core

**Goal:** a real app shell built with modern Angular (standalone components, signals, the new control flow, zoneless change detection), plus tests, tooling and CI. After that come design tokens, a theme, and your first two primitives. From this phase on, every PR includes tests.

### T1.1 — App shell & layout routes *(fixes placement Q9)*
**Why:** `AuthShell` renders `<app-login />` directly, **and** your router config lists `Login` as its child route. One of those is lying.

**Build**
- Explain what the router does with that child route today. Then fix `AuthShell` so it works as a real **layout route**.
- Replace the login card's fixed `h-[400px] w-[600px]` with intrinsic, responsive sizing (`min()`, `clamp()`, max widths).
- Main shell landmarks: `header`, `nav`, `main`, with exactly one `main`. Check whether your shells nest or duplicate landmarks right now.
- Add a **skip link** to the main content.
- Make the sidebar collapsible using the APG **Disclosure** pattern. Your toggle has an `aria-label`, but it doesn't say whether the sidebar is open. What's missing?
- Decide which component **owns** the open/closed state: the sidebar or the shell. Pass it with `input()`/`output()` or `model()`, and justify the choice in the PR.
- Only `main` scrolls, and keyboard users can scroll it too. Pick `100vh`, `100dvh` or `100svh`, and explain why.

**Learn: zoneless change detection**
- Compare your `package.json` with an Angular app from a few major versions ago. A dependency every Angular app used to have is missing. Which one, and what did it do?
- Change the sidebar's `isOpen` into a **plain boolean field** (not a signal) and keep toggling it in the same `(click)`. **Predict first:** does the sidebar still update? Then run it. If your prediction was wrong, find out what else notifies Angular in a zoneless app. Revert afterwards.
- List what **schedules** change detection in a zoneless app.

**AC**
- `/login` renders through the auth shell's outlet.
- The DevTools accessibility tree shows the expected landmarks.
- The skip link becomes visible on focus.
- The sidebar toggle works by keyboard and announces its state.
- Works from 320 px to 2560 px wide, with no horizontal scroll at 320 px.

**Checkpoint**
- What does `<router-outlet>` do, and what happens to the child routes of a component that has no outlet?
- What schedules change detection in a zoneless app? Why did your plain-field experiment behave the way it did?
- `input()` vs `model()` vs `output()`: which way does data flow in each?

**Sources:** angular.dev guides on Routing, Signals, Component inputs/outputs and Zoneless; APG "Disclosure" pattern; MDN "Landmark roles"

**Size:** 3 sessions

### T1.2 — Testing with Vitest & TestBed *(fixes placement Q6)*
**Build**
- Run the suite once, not in watch mode. Is it green? Add an npm script that runs it once (CI needs it in T1.3).
- For every existing spec, either fix it or delete it, and say why for each in the PR.
- Write a component test for the sidebar toggle. Test it through the DOM the way a user would (click, check `aria-expanded`), not through the component's fields.
- Write thorough unit tests for `minSelectedItems`:
  - boundary values (below, at, and above `min`)
  - empty input
  - `null` and other non-array input
- Before writing that last group, answer this: **Angular's built-in validators (except `required`) treat an empty value as valid. Does yours? Should it? Why do they do that?** Change the validator if your answer says so.
- Write one test you expect to fail, and watch it fail before making it pass.

**Learn: closures**
- `minSelectedItems` is a function that returns a function. When does the outer function run, how often, and what triggers it? Same three questions for the inner function.
- Find the value the inner function captures, and when it's used.
- Rewrite your closure definition until it holds up. Hint: lexical scope, and the outer function having already *returned*.

**AC**
- The suite is green.
- Every branch of the validator is covered.
- The sidebar test fails if `aria-expanded` stops updating. Prove it by breaking it once.

**Checkpoint**
- What's the difference between a unit, an integration and an end-to-end test?
- What makes a test brittle, and why test behavior rather than implementation?
- Your closure definition, plus the `minSelectedItems` walk-through.

**Sources:** angular.dev "Testing" guide; Vitest docs; MDN "Closures"

**Size:** 2 sessions

### T1.3 — Tooling & CI
**Why:** tools should enforce what a reviewer shouldn't have to. Also, every `git add` warns `LF will be replaced by CRLF`, yet your `.editorconfig` says `end_of_line = lf`. Two of your tools disagree.

**Build**
- **Line endings:** find out what `core.autocrlf` does and what yours is set to. Make line endings deterministic **at the repo level**, then renormalize existing files.
- **Lint:** add the official Angular ESLint integration, with the recommended rules **plus the template accessibility rules**. Fix every violation, or justify it in a comment.
- **Format:** decide who owns formatting so that ESLint and Prettier don't fight. Add `lint` and `format:check` scripts.
- **Strict TypeScript:** your `tsconfig.json` has no `strict` and no `strictTemplates`. Is strict mode on? Don't guess; prove it with code:
  - an implicit-`any` parameter
  - accessing something that may be null
  - passing the wrong type to a component input from a template

  Then make the strictness **explicit** in your config, whatever the defaults turned out to be.
- **CI:** add a GitHub Actions workflow that runs on pull requests and on pushes to `master`. It should run `npm ci`, lint, check formatting, run the tests once, and do a **production** build. Cache dependencies.
  - Make the workflow a **required status check** in branch protection.
  - Open a deliberately broken PR and watch CI block it.
- *Carried over from the placement test:* your `unknown.ts` returned `string | void`. Explain why `void` in a union is a smell, what the type should be, and what the function actually returns at runtime on the path that doesn't `return`.

**AC**
- No CRLF warnings appear.
- `npm run lint` and `npm run format:check` pass.
- The strict flags are explicit.
- Every PR shows a green check, and the broken PR is red and can't be merged.

**Checkpoint**
- What does each of these catch that the other two don't: linter, formatter, type checker?
- `npm ci` vs `npm install`: what's the difference, and why does CI use one and not the other?
- Why is repo-level config (`.gitattributes`, explicit `tsconfig`) better than per-machine settings or defaults? Picture a team of ten on mixed operating systems.

**Guard:** this is hygiene. Don't tune lint rules one by one. Spend 2 sessions at most.

**Size:** 2 sessions

### T1.4 — Design tokens & cascade layers *(fixes placement Q3)*
**Why:** a Tailwind padding class on your `<input>` does nothing, and six greens are hardcoded across the app.

**Build**
- **Reproduce first; don't fix yet.** Put a Tailwind padding or background utility on one `<input>`, then on a `<td>`. Explain **exactly** why it fails, using the full cascade algorithm, not just specificity. Look at which rules in `styles.css` are inside an `@layer` and which aren't, and at where Tailwind v4 puts its utilities.
  - *Carried over from the placement test:* put Tailwind's `overflow-visible` on an element with `appRipple` (which adds your own `.ripple-host` class). Predict the result, run it, and explain it.
- **Color inventory:** find every color value in `src`. Look in CSS files, in templates (`bg-[#…]`, `drop-shadow-[…]`), in inline SVG data URIs, and in the autofill override. Group the colors by the job each one does, and decide how many greens you actually need.
- **Tokens:** define primitive tokens (the raw palette) and semantic tokens (roles such as `surface-raised`, `text-muted`, `status-danger`) in Tailwind v4's `@theme`. Decide which ones should generate utility classes. Write the naming convention in the PR.
  - Also tokenize border widths and a **z-index scale**. Look at your `z-index: 9999`.
  - **Design question:** how do you show "down" for a service in a single-hue green theme?
- **Layers:** move your unlayered global rules into the right layers, so utilities work everywhere.
- **Encapsulation:** in DevTools, find out how Angular's emulated view encapsulation actually scopes your component CSS. Look at the generated attributes.
- **Styling strategy:** decide which styling goes in component `.css` files, which in global CSS, and which as Tailwind classes in templates, including when `@apply` is acceptable. Put the decision in the PR's Decisions section.

**AC**
- Tailwind utilities work on inputs and table cells.
- Searching `src` for hex colors finds them only in the token definitions.
- Changing one semantic token changes the UI everywhere it's used.

**Checkpoint**
- List the cascade criteria in order. Where do layers, inline styles and `!important` fit? Why does `!important` *reverse* the order of layers?
- Why do semantic tokens make theming possible?
- Compare Emulated, None and ShadowDom encapsulation. What does `:host` mean?

**Sources:** MDN "Introducing the CSS cascade" and "Cascade layers"; Tailwind v4 docs "Theme variables"; angular.dev "Styling components"

**Guard:** don't redesign the UI. Tokenize what exists.

**Size:** 3 sessions

### T1.5 — Theme service & the amber theme *(fixes placement Q8)*
**Why:** your first real service, and the test of T1.4. **If adding a theme means editing a component's CSS, T1.4 failed. Go back to it.**

**Build**
- Build an amber theme using semantic tokens only.
- Create a `ThemeService` that holds the active theme in a signal. Decide where the theme is applied in the DOM. Use `inject(DOCUMENT)` rather than the global `document`, and find out why that's the convention.
- Sync the theme to the DOM and to storage. Decide whether `effect()` is the right tool for that, and why.
- Persist the choice. What's safe to keep in `localStorage`, and what isn't? (That links to placement Q12.)
- Avoid a **flash of the wrong theme** on load. Why does it happen in an SPA, and where must your fix run?
- Set the `color-scheme` property, and find out what it changes: scrollbars, form controls, autofill.
- Choose the right control for the switcher (radio group, toggle button, or select), and justify it.

**Learn: dependency injection**
- Call `inject(...)` inside a click handler, trigger it, and read the error code. Look the code up in angular.dev's error reference.
- List every place `inject()` is allowed, and explain *why* it's limited to those places. (Ask yourself: how would `inject()` know *which* injector to ask?)
- Explain providers vs. `inject()`, i.e. registration vs. resolution.
- Provide the service with `providedIn: 'root'`, then in a component's `providers` instead. Do two instances of that component share one service instance?
- Read `auth-interceptor.spec.ts` line 7. Look up that function, and explain why `inject()` works inside an interceptor but not inside `onCheck()`.

**AC**
- Switching themes requires no component CSS changes.
- Reloading keeps the theme, with no flash.
- The switcher is keyboard-operable and has correct semantics.
- The service has tests.

**Checkpoint**
- What does `inject()` do, where does it work, which injector does it ask first, and where does the lookup go from there?
- `providedIn: 'root'` vs. a component's `providers`: what changes?
- `signal` vs. `computed` vs. `effect`: when is an effect the wrong tool?

**Sources:** angular.dev guides "Dependency injection", "Hierarchical injectors" and "Signals" (the effects section); the angular.dev error reference

**Size:** 3 sessions

### T1.6 — Button primitive & component showcase *(fixes placement Q1)*
**Decision to make in your PR:** a wrapper component (`<app-button>`) or an attribute selector on the native element (`button[appButton]`)? Research how established design systems do it, and what a wrapper component costs you. Think about placement Q1 and about forms.

**Build**
- A dev-only route (e.g. `/dev/components`) that shows every primitive in every state. Find out how to make sure it **never ships** in a production build.
- The button:
  - Variants: primary (your striped style), secondary, ghost, danger.
  - Two sizes.
  - States: hover, active, `:focus-visible`, disabled, loading.
  - Icon + text, and icon-only. An icon-only button **must** still have an accessible name. How?
- Know what a button's `type` defaults to inside a `<form>`, and why that's a trap.
- Your login "button" navigates with `routerLink`. Explain why that's wrong on two levels, and fix it.

**AC**
- All variants and states appear on the showcase page, and the page isn't in the production bundle.
- Tests cover these:
  - a disabled button doesn't fire its handler
  - the loading state
  - icon-only buttons have an accessible name
- Enter and Space both activate the button. (They fire at different moments. Find out which.)

**Checkpoint**
- `:focus` vs. `:focus-visible`.
- `disabled` vs. `aria-disabled`: the trade-offs.
- When is something a link, and when is it a button?

**Sources:** APG "Button" pattern; MDN `<button>`; angular.dev "Host elements"

**Size:** 3 sessions

### T1.7 — Ripple directive revisit
**Build**
- Explain every line of `ripple.ts`.
- What happens when someone clicks rapidly?
- **What happens to the ripple spans if the animation never runs**, for example under reduced motion? Fix whatever that reveals.
- Decide who cleans up the event listeners and when. Compare host listeners, `addEventListener` and `DestroyRef`.
- Respect `prefers-reduced-motion`.

**AC**
- The ripple can't leak DOM nodes.
- Reduced motion is respected.
- Tests cover the leak case.

**Checkpoint**
- How does an attribute directive attach to its host element?
- Host listener vs. `addEventListener`: who removes the listener in each case?
- Why are `transform` and `opacity` cheap to animate?

**Sources:** angular.dev "Attribute directives"; web.dev "How to create high-performance CSS animations"; MDN `prefers-reduced-motion`

**Size:** 2 sessions

**Phase 1 retro.**

---

# Phase 2 — Forms, async state & the login screen

**Goal:** a production-grade login screen built from your own primitives. It needs proper form semantics, validation UX and async state handling, plus a real routing architecture and i18n. The backend is a fake service here; it becomes real in Phase 3.

### T2.1 — ADR: which forms API?
**Build**
- Create `docs/adr/` and a template with these sections: Status, Context, Decision, Consequences, Alternatives considered. Look up Michael Nygard's original ADR format.
- Compare typed Reactive Forms with **Signal Forms**. Check angular.dev for Signal Forms' current stability status. Consider:
  - stability
  - typing
  - integration with your custom controls
  - how much you'll find in docs and real codebases
  - what your job's codebase uses
- Write `0001-forms-api.md`. Include at least one consequence or risk I didn't mention.

**Checkpoint**
- Why are ADRs never edited after they're accepted? What happens instead?

**Size:** 1 session

### T2.2 — Text field & ControlValueAccessor
**Decision to make in your PR:** where's the component boundary?
- Option A: one `<app-text-field>` that wraps the label, input, hint and error, and implements CVA.
- Option B: a styled native `<input>` plus a field wrapper that **projects** it.

Research the trade-offs: autofill, passing attributes through, and how the ARIA ids connect.

**Build**
- The label is always visible. Find out why a placeholder is never a label.
- Hint text, error text, and a required indicator.
- Unique ids, plus `aria-describedby` linking the hint and error, plus `aria-invalid` at the right moment.
- Disabled and readonly states.
- A **password variant** with a reveal toggle:
  - It must not submit the form.
  - It announces its state accessibly.
  - Think about what happens to the cursor position when the toggle changes.
- The autofill styling uses tokens.

**AC**
- It works with the forms API you chose in T2.1.
- Tests cover these:
  - the label is associated with the input
  - the error shows at the right time
  - the ARIA attributes are correct
  - value flows correctly in both directions

**Checkpoint (expect a hard interrogation)**
- Who calls each of the four CVA methods (Angular or your component), and which way does data flow in each?
- What does `NG_VALUE_ACCESSOR` with `multi: true` mean?
- Why is `forwardRef` needed?

**Size:** 4 sessions

### T2.3 — Fake auth service & async UI state *(fixes placement Q5, Q7, Q11b)*
**Build**
- Create a stub `AuthService.login()` that returns an Observable after a realistic delay and **can fail in every way a real one can**:
  - wrong credentials
  - too many attempts
  - server error
  - network down
  - very slow response (5 s)
- Pick a way to trigger each case, such as magic test credentials.
- Model the screen state as a **discriminated union** rather than a handful of booleans.
- Get an **exhaustiveness check** from the compiler, so that adding a new state breaks the build until you handle it.
- Errors arrive as `unknown`. Narrow them properly instead of casting.
- Prevent double submission. Decide whether that belongs at the UI level, the stream level, or both, and justify it.
- Tests for every failure mode.

**Learn: the event loop** (your fake delay runs on it)
- Correct your placement-test explanation of the `setTimeout` line.
- Predict first, then run, then explain:
  - (a) A `.then` callback schedules another `.then`. Does that one still run before a `setTimeout`? How can this freeze a page?
  - (b) Where does **rendering** fit in the event loop?
  - (c) `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))`, and then the same loop with `let`.
- Is your RxJS delay a task or a microtask? Find out which scheduler it uses.

**Checkpoint**
- What does "make impossible states impossible" mean, and how does `never` give you exhaustiveness?
- How many tasks does the event loop take per iteration, and how many microtasks does it run? Why does that difference matter?
- What protects you from a double submit *besides* the operator?

**Sources:** Jake Archibald, "Tasks, microtasks, queues and schedules" (article) and his talk *In The Loop*; MDN "Using microtasks"; the TypeScript Handbook on narrowing

**Size:** 3 sessions

### T2.4 — Login screen *(fixes placement Q2)*
**Route:** `/login`, public. After a successful login, go to `/app/dashboard`. Decide what the browser's **Back** button should do after that, and implement it.

**Fields**
| Field | Rules |
|-------|-------|
| Email | required; valid email format |
| Password | required **only**, with a reveal toggle |

**Validation strategy** (decide before building)
- **When** do errors appear: on blur, on submit, or live after the first error? Research it rather than guessing.
- Map validation error keys to messages in one central place, and keep them translatable.

**Behavior**
- It's a real `<form>`, so **Enter submits** from any field.
- Password managers offer to fill **and** save the credentials. Look up the correct `autocomplete` tokens for a sign-in form.
- On a submit attempt with errors, focus moves somewhere sensible. Decide where.
- **A login form does not validate password strength or show password rules.** Explain why.
- Don't trim the password. Don't block paste. Explain why for both.
- Wrong credentials show **one generic message**. It never says whether the email or the password was wrong. Explain why (look up user enumeration).
- Every failure mode from T2.3 shows an appropriate message. While submitting, the button shows a loading state and double submission is impossible.
- The page title updates for this route.
- Works at 320 px.
- *Stretch:* a Caps Lock warning on the password field.

**AC**
- Everything above is demonstrable.
- Component tests cover:
  - Enter submits
  - errors appear at the right time
  - the generic error on bad credentials
  - the pending state
  - no double submission
- Keyboard-only and screen-reader walkthroughs are done and noted in the PR.

**Checkpoint**
- What is implicit submission, and how do password managers detect a login form?
- What is user enumeration?
- `(submit)` vs. `(ngSubmit)`: what's the difference?

**Sources:** web.dev "Sign-in form best practices"; GOV.UK Design System "Error message"; OWASP "Authentication Cheat Sheet"

**Size:** 5 sessions

### T2.5 — Routing architecture
**Build**
- **Lazy-load** the feature routes. Compare the build output chunks before and after.
- Give every route a page title.
- Replace `** → ''` with a **real 404 page**. Explain why silently redirecting unknown URLs to login is bad, both for the user and for debugging.
- Make `/app` redirect to a default child.
- Guards, against the fake auth state for now:
  - `/app/**` requires a logged-in user.
  - `/login` is only for logged-out users.
  - Find out the difference between `CanActivate` and `CanMatch`. It matters for lazy loading.
- **Focus after navigation:** in an SPA, where does focus go after a route change, and what does a screen-reader user hear? Make it right.
- Agree on URL conventions (casing, plural nouns, nesting) and record them in the PR's Decisions section.

**AC**
- Separate chunks appear in the build output.
- An unknown URL shows the 404 page.
- Titles update on every route.
- The guards behave correctly and have tests.
- Focus is managed after navigation.

**Checkpoint**
- `CanActivate` vs. `CanMatch`: what's the difference, and why does it matter for lazy loading?
- What does a screen-reader user experience after an SPA route change if you do nothing?

**Size:** 3 sessions

### T2.6 — i18n: English + Slovenian
**Why now:** adding i18n to an app with hundreds of hardcoded strings is miserable. From this ticket on, review checks that every user-facing string is translatable.

**Build**
- Write an ADR comparing Angular's **built-in compile-time i18n** with a **runtime** library. Find out what "compile-time" means for switching language without a reload, for builds, and for deployment.
- Translate the shell and the login screen.
- Update the `lang` attribute when the language changes.
- Add an accessible language switcher.
- Write an **ICU plural** message, e.g. "N failed attempts". Find out how many plural categories Slovenian has. (It's more than English.)
- Format dates and numbers by locale. Check which character Slovenian uses as the decimal separator.

**Checkpoint**
- What is CLDR?
- Why does string concatenation break translations?
- What's the difference between plural *categories* and numbers?

**Size:** 3 sessions

### T2.7 — Phase 2 retro & placement re-test
- Hold a retro.
- Re-answer the 12 placement questions **without looking at your old answers**.
- Compare the grades.

---

# Phase 3 — NestJS: real authentication & authorization *(epics)*

> Keep the backend tickets lean: learn enough NestJS to serve the app well. The Angular learning in this phase sits in E3.4 and E3.5.

- **E3.0 Security reading** *(fixes Q12).* Read the OWASP cheat sheets on XSS prevention, CSRF prevention and session management. Then write your own comparison table: every place a credential can live, which attack each is exposed to, and the mitigations. *Carried over from the placement test:* your sentence "it can call your server with a POST request with the user's cookies attached" actually describes **two different attacks**, depending on which page sends the request. Separate them, and name both.
- **E3.1 Monorepo.** Write an ADR on npm workspaces vs. Nx. Restructure the repo, and add a shared package of TypeScript types for API contracts.
- **E3.2 Backend basics.**
  - NestJS fundamentals: modules, controllers and providers. Compare them with Angular.
  - DTO validation.
  - Config and secrets: what never gets committed.
  - Logging and exception filters.
  - OpenAPI docs.
  - Docker basics.
  - PostgreSQL.
  - An ADR on ORM choice.
  - Migrations and seed data.
- **E3.3 Authentication (server).**
  - Password hashing: compare the algorithms and say why plain SHA is wrong.
  - An ADR on **httpOnly cookie sessions vs. tokens**.
  - Login, logout and current-user endpoints.
  - Rate limiting and brute-force protection.
  - Secure cookie flags.
  - Generic error responses.
- **E3.4 Authentication (client).**
  - Auth state.
  - The interceptor and 401 handling.
  - CSRF handling with Angular's `HttpClient`.
  - If you choose tokens: **concurrent refresh**. Ten requests fail with 401 at once; exactly one refresh should happen. This is your first serious RxJS concurrency problem.
  - Guards on real state.
  - A `returnUrl` parameter, with **open-redirect** protection.
  - Logout that propagates across tabs.
  - Dev-server proxy vs. CORS: what CORS actually protects, and whom.
- **E3.5 RBAC.**
  - Model roles and permissions (admin / operator / viewer).
  - Enforce them **on the server**.
  - In the UI: a permission directive, permission-aware routes, and a deliberate choice between hiding and disabling.
  - The key lesson: **frontend checks are UX, never security**.
- **E3.6 End-to-end tests.** Playwright tests for the login, logout, session expiry and role flows.

# Phase 4 — Data layer & RxJS core *(epics)*

- **E4.1 HTTP layer.**
  - A typed API client.
  - **Runtime validation** of responses: compile-time types prove nothing about network data, which is effectively `unknown`. Write an ADR on Zod vs. Valibot vs. building your own.
  - An error-handling strategy: decide what's handled globally and what locally.
  - Retries with backoff, **only for idempotent requests**.
  - Timeouts and cancellation.
- **E4.2 RxJS through real features** *(fixes Q11a).*
  - Search-as-you-type, including the race condition.
  - *Carried over from the placement test:* walk your "abc → backspace" sequence through `debounceTime` + `distinctUntilChanged` in both orders, and show where the duplicate request appears.
  - All four higher-order mapping operators, each used where it belongs.
  - Where `catchError` goes so one error doesn't kill the stream.
  - Hot vs. cold observables; `share` / `shareReplay` and their pitfalls.
  - Subjects.
  - **Marble testing.**
- **E4.3 Signals ↔ RxJS boundary** *(fixes Q10).*
  - The mechanism behind signals: reactive context, dependency tracking, push-then-pull.
  - `toSignal` / `toObservable`.
  - `resource` / `httpResource`.
  - An ADR on state management: services with signals vs. NgRx SignalStore.
- **E4.4 Caching.**
  - Dedupe in-flight requests.
  - Stale-while-revalidate.
  - Invalidation after mutations.
  - **Optimistic updates with rollback.**
  - HTTP caching headers (`Cache-Control`, `ETag`).
  - Decide: build your own vs. TanStack Query.
- **E4.5 URL as state.** Filters, sorting and pagination live in query params. Views are deep-linkable, and Back/Forward behave correctly.
- **E4.6 MSW in tests.** Simulate latency, 500s and flaky networks in component and integration tests.

# Phase 5 — Ops console features & remaining primitives *(epics)*

- **E5.1 Dialog** *(fixes Q4b).*
  - Research the **top layer** first: which elements render there, and why your `body::after` scanlines can't draw over them.
  - Native `<dialog>`.
  - Return focus to the trigger on close.
  - Enter and exit animations with `@starting-style`.
  - Confirmation dialogs for destructive actions.
- **E5.2 Popover / menu button / tooltip.** Popover API, CSS anchor positioning, APG patterns.
- **E5.3 Listbox / multi-select, rebuilt properly.** Start with a UX question: should a multi-select open a modal at all?
- **E5.4 Toasts and tabs.** Toasts use `aria-live` with the right politeness; tabs follow the APG pattern.
- **E5.5 Data table.**
  - Server-side pagination, sorting and filtering.
  - Row selection.
  - Bulk actions, gated by role.
  - Loading, empty and error states, plus skeletons.
- **E5.6 Screens.**
  - Services overview
  - Service detail
  - Deployments, where only operators can trigger a deploy, with a confirmation
  - Incidents: create/update, assignment, comments
  - Users & roles admin, admin only
- **E5.7 Hand-built SVG charts.**
  - Sparkline, bar and line charts.
  - The math of scales and axes.
  - An accessible alternative (a data table).
  - Decide which library to use for the complex charts.

# Phase 6 — Real-time & high volume *(epics)*

- **E6.1 Event generator (server).** A NestJS WebSocket/SSE endpoint that produces synthetic metrics and logs at a configurable rate, from 10 up to 10,000+ events per second.
- **E6.2 Transport in RxJS.**
  - Decide: WebSocket vs. SSE.
  - Reconnect with backoff, and heartbeats.
  - Multiplexed subscriptions.
  - A connection-status UI.
- **E6.3 Live log viewer.**
  - **Virtual scrolling**: build a naive version first, then decide whether to adopt the CDK's (revisiting the no-CDK decision from T0.1).
  - Batch updates to the frame rate.
  - **Backpressure** strategies: sample, throttle, buffer or drop.
  - Pause/resume, with a bounded buffer.
  - Filtering inside a Web Worker.
- **E6.4 Live metrics.** Canvas vs. SVG at high update rates; `requestAnimationFrame`.
- **E6.5 Alerts pipeline.** Alerts become in-app notifications, and optionally desktop notifications with good permission UX.

# Phase 7 — Performance *(epics)*

- Core Web Vitals (LCP, INP, CLS) and how to measure them, in the lab and in the field.
- The DevTools Performance panel and Angular DevTools profiling.
- Bundle analysis and budgets.
- `@defer`.
- `track` in `@for`.
- Hunting memory leaks: heap snapshots and forgotten subscriptions.
- Web Workers.
- SSR/hydration: is it worth it for an app that sits behind a login?

# Phase 8 — Security hardening *(epics)*

- Angular's XSS model: sanitization, and the dangers of `bypassSecurityTrust*`.
- A strict **CSP**, and Trusted Types.
- Security headers: HSTS, `frame-ancestors`, Referrer-Policy, Permissions-Policy.
- Dependency auditing and automated update PRs.
- Secrets scanning.
- An **OWASP Top 10** review of *your own* app.
- A lightweight threat model (STRIDE).
- An OWASP ASVS level-1 checklist.

# Phase 9 — Production *(epics)*

- Docker images for both apps.
- Environments: dev, staging, prod.
- Frontend runtime config, keeping in mind that **anything in the bundle is public**.
- Continuous deployment on merge.
- Hosting choice.
- HTTPS/TLS basics.
- Error tracking.
- Structured logging, health checks and uptime monitoring.
- *Optional:* a PWA with offline support.

# Phase 10 — Visual polish *(optional epics)*

- **E10.1 Typography & font loading.**
  - Yours is a bitmap-style 8×14 pixel font. Which sizes render crisp, and why? Build type-scale tokens from that answer.
  - `.woff` vs. `.woff2`, `font-display`, and whether to preload. Measure in the DevTools Network panel.
- **E10.2 Motion foundations.**
  - Motion tokens: durations and easings, including `steps()` for the CRT feel.
  - The rendering pipeline: style → layout → paint → composite. Verify with DevTools paint flashing.
  - An app-wide `prefers-reduced-motion` strategy.
- **E10.3 CRT effects & the effects toggle.**
  - Glow, flicker or a vignette, all driven by tokens.
  - A persisted effects on/off toggle. Animated effects switch off under reduced motion.
  - **Flicker safety:** stay under WCAG's flash threshold.
  - Measure the cost of the fixed `mix-blend-mode` overlay while scrolling.

---

## Appendix — formats

**Standup** (start of every session, one line)
```
Today: <ticket id> <what you'll attempt>. Blocker: <none / what's stuck + what you tried>.
```

**PR description** (`.github/pull_request_template.md` fills this in)
```
## What
## Why            (Closes #N)
## How to test
## Decisions      (delete if none)
## Checkpoint answers
```

**ADR:** Title · Status (proposed / accepted / superseded by …) · Context · Decision · Consequences · Alternatives considered

## Primary sources

- **angular.dev**: guides, API reference, error reference
- **MDN** (developer.mozilla.org): HTML, CSS and JS reference
- **web.dev**: performance, forms, best practices
- **WAI-ARIA Authoring Practices Guide** (w3.org/WAI/ARIA/apg): component keyboard and ARIA patterns
- **WCAG 2.2 Quick Reference** (w3.org/WAI/WCAG22/quickref)
- **OWASP Cheat Sheet Series** (cheatsheetseries.owasp.org)
- **GOV.UK Design System** (design-system.service.gov.uk): battle-tested form patterns
- **RxJS docs** (rxjs.dev), plus the operator decision tree
- **Tailwind CSS v4 docs** (tailwindcss.com)

## Revision history

- **2026-10-21:** created.
- **2026-12-25:** restructured around writing Angular code. Process and theory tickets were cut or folded into feature tickets. The design-system phase was trimmed: typography, motion and CRT effects moved to an optional Phase 10. Partial checkpoint answers no longer block a merge. Issues are now lightweight (title + link).
- **2026-12-28:** dropped the Definition of Done checklist from PRs. The same standards are now checked in review, and CI takes over the ones it can from T1.3. Only the agreed blocking list holds a merge.
