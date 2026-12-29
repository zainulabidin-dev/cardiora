# Changelog

## QA responsive fix — 2026-12-29

- Fixed primary nav overflowing 14px at 768px tablet width: tighter nav gap/button padding under 900px. Verified by live CSS injection; local fix pending push/deploy.

## 1.1.0 — 2026-12-29
- Appointment request summary: printable (isolated print stylesheet), copyable and downloadable (.txt) demo summary on the success screen and for each saved request — always with the not-a-real-booking disclaimer.
- FAQ live search (question + answer) with aria-live count, clear and empty states; accordion stays valid under filtering.
- Form validation/UI: stricter email (length, dots, domain labels), phone digit count 7–15, name must contain letters, control characters stripped; field hints via `aria-describedby`, required/inputMode attributes, linked error summary focusing fields, Clear form button.
- SEO/OG/Twitter meta, 1200×630 demo-labelled `og-image.svg`, `robots.txt`, JSON-LD WebSite/WebPage/FAQPage (no medical-provider schema). Canonical/og:url pending deployed domain.
- A11y: skip link targets focusable main, Escape closes mobile nav + focus return, JS scrolling respects prefers-reduced-motion, broader reduced-motion CSS, forced-colors support, print styles.
- CI: Node 20/22 matrix, concurrency cancellation, timeout. Tests 17 → 25. Not pushed/deployed in this change.

## 2026-12-29
- Universal Master Instructions audit completed; see portfolio audit roadmap for phased upgrades.

## 2026-12-29 (Infra)
- Added MIT `LICENSE` and GitHub Actions CI (`.github/workflows/ci.yml`: install, test, check/build as applicable). Not pushed/deployed in this change.

## 2026-12-29 — Premium UI redesign

- Calm Atrium premium redesign: ivory/pine-teal/rose identity, arch hero card with gentle 3D tilt, parallax blobs, card tilt/glow, micro-interactions, reduced-motion + responsive + print preserved.
