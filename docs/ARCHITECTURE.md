# CARDIORA architecture

## Overview

CARDIORA is a static React + Vite frontend demo of a premium healthcare website. There is deliberately no backend: the appointment flow is a **demo request** stored in the visitor's browser, and all clinical-looking content is labelled sample/demo. The architecture is still layered the way a real product would be, so each part can be replaced independently.

## Layers

1. **Content** — `src/lib/data.js` holds services, sample doctor profiles, articles, FAQs, time slots and sample contact details. A header comment and in-UI labels mark everything as sample content; a test (`tests/storage.test.js`) asserts doctors stay labelled and no ratings/testimonials/patient-count claims creep in.
2. **Pure logic** — `src/lib/validation.js` (appointment rules: required fields, email/phone shape, known service/doctor/time ids, real future date within 90 days, message cap, explicit demo consent), `src/lib/search.js` (accent-insensitive multi-word search + category filters), `src/lib/storage.js` (demo-request records, defensive JSON parsing, capped newest-first list), `src/lib/summary.js` (print/copy/download summary text, always carrying the demo disclaimer), `src/lib/motion.js` (reduced-motion-aware scroll behaviour), `src/lib/format.js`. None of these import React or touch the DOM, so `node:test` covers them directly.
3. **Hooks** — `useContent` loads content through an async boundary exposing `loading | error | ready` plus `reload`, mirroring a future API fetch. `useDemoRequests` owns the only side effect in the app: reading/writing `localStorage` (`cardiora.demoRequests.v1`), surfacing storage failures instead of crashing.
4. **Presentation** — `components/` (header, hero, cards, form, accordion, status states, footer), `sections/` (one per page region, each owning its search/filter state), `views/` (`HomeView` composes sections; `ArticleView` is the focused reader). `App.jsx` is the shell: skip link, header/footer, loading/error screens, home↔article switching, and service pre-selection into the form.

## Appointment demo flow

`AppointmentForm` validates on blur and on submit using the same pure validator the tests cover. Invalid submits show an error summary, inline field errors (`aria-describedby`, `aria-invalid`) and move focus to the first invalid field. A valid submit shows a brief pending state, saves via `useDemoRequests`, then renders a success panel that states plainly: *"This is not a real booking."* Saved demo requests are listed beside the form as expandable `<details>` summaries and can be cleared; each summary can be printed (the print stylesheet isolates it via a `printing-summary` class), copied, or downloaded as text. Nothing leaves the device.

## SEO / schema

`index.html` carries demo-labelled description, Open Graph/Twitter meta (`public/og-image.svg`, 1200×630) and JSON-LD `WebSite` + `WebPage` + `FAQPage`. The FAQ schema is test-locked to the visible FAQs in `data.js`, and medical-provider schema types are deliberately absent — CARDIORA is not a real clinic. Absolute canonical/`og:url` (and an absolute `og:image`) are a deploy-time step once the domain is confirmed; `public/robots.txt` ships without a sitemap line for the same reason.

## Design

Cream (`#faf6ef`), sage (`#7a8b6f` / deep `#3e4a3a`) and terracotta (`#c96f4a` / deep `#a64b2a`) with organic blob radii, serif display type, pill buttons and a heartbeat-line SVG motif in the hero, article view and footer. The trace animation, smooth scrolling and hover lifts all disable under `prefers-reduced-motion`. Focus is always visible; interactive controls are real buttons/inputs with labels; result counts and status regions use `aria-live`.

## Known demo limits

- No real booking, accounts, payments or clinician data — by design, and labelled as such in the UI.
- Demo requests live only in one browser's `localStorage`; clearing site data removes them.
- Content is static and sample-only. A real clinic site would need verified clinician profiles, clinical content governance, a secure booking backend with privacy-compliant data handling, and accessibility/clinical review before launch.
