<!--
Title: Conventional Commits format, imperative mood.
Example: feat(login): add password visibility toggle
-->

## What
<!-- What this PR changes, in two or three lines. -->

## Why
<!-- Link the ticket. "Closes #N" closes the issue when this PR merges. -->
Closes #

## How to test
<!-- Steps a reviewer can follow to see this working. -->

## Screenshots
<!-- UI changes only. Otherwise write "N/A". -->

## Decisions / trade-offs
<!-- What you chose between and why. Scope you dropped and why. Link the ADR if you wrote one. -->

## Checkpoint answers
<!-- Answer every checkpoint from the ticket, in your own words. -->

## Definition of Done
<!-- Tick what's done. Mark anything that doesn't apply yet as N/A, with a reason. -->
- [ ] All acceptance criteria are met.
- [ ] All checkpoints are graded **canonical**.
- [ ] Tests cover the new behavior, and the full suite is green.
- [ ] Lint, format and type-check pass, and CI is green. *(from T0.8)*
- [ ] Accessibility floor: fully keyboard-operable, visible focus at all times, semantic HTML with ARIA only where HTML isn't enough, `prefers-reduced-motion` respected.
- [ ] No hardcoded colors, spacing or z-index values outside the tokens. *(from T1.2)*
- [ ] Every user-facing string is translatable. *(from T2.8)*
- [ ] No `any` without a comment explaining why.
- [ ] The PR description covers what changed, why, how to test it, and includes screenshots for any UI change.
- [ ] An ADR was written if a decision was made.
