# Project memory

## Product intent & audience

- Website for "Royal Living Girls Hostel" (owner/brand: Shoaibranjha90), located in Old Anarkali.
- Targets prospective female residents (and likely their families) seeking secure, comfortable accommodation.
- Marketing/landing-style site showcasing rooms and facilities; production-quality expectation set in `.bolt/prompt`.

## Brand personality & voice

- Warm, safe, homelike, trustworthy; "home base" rather than transactional hostel.
- Premium-leaning presentation (golden branding, "Royal" identity) but friendly and inviting.
- Brand mark: golden "RL" sign board — must always render full and uncropped.

## Visual design & UX direction

- Palette, typography, and layout are frozen (user treats them as fixed).
- Round "Royal Living" badge overlay is a recurring image treatment — preserve when swapping photos.
- Rooms section: four cards — Cubicle Room, Biseater Room with AC, Biseater Room with Washroom, Triseater Room with AC — fixed photos, names, layout; do not alter structure.
- Hero: full-width/full-height low-opacity room-with-beds photo background with dark overlay, original hero text retained; hero is not to be modified.
- Intro section ("Step Inside Royal Living") shows the RL sign image large, full-width, rounded, uncropped.
- "A Look Inside" section: three interior images with captions ("Green Corner", "Corridor", "Plant Wall") — kept as-is.
- Responsive behaviour verified on edits; photos must be high-quality, not blurry.

## Decisions, constraints & rationale

- User makes highly scoped requests; minimal diffs only — never touch unrelated sections, design, text, logo, or hero without explicit instruction.
- Verification-first workflow: inspect actual files/code before claiming or changing anything; verify fixes (e.g., HTTP 200 image responses) before reporting done. Do not claim fixed if anything is broken.
- Room section, site text, and "A Look Into" content are frozen; new content must blend seamlessly.
- Room/gallery image sources: previously local `public/`-root files were used after the old fallback domain (`royal-living-girls-hostel-8b2f.netlify.app`) returned authorization errors.
- Current source of truth (verified HTTP 200): `https://royal-living-girls-hostel.netlify.app` with exact filenames — `cubicle-room-1.jpg`, `cubicle-room-2.jpg`, `biseater-ac-.jpg`, `biseater-with-washroom-.jpg`, `triseater-ac-.jpg`. Note the three trailing-hyphen filenames: clean-name versions 404 on the live site.
- Hero background reuses the existing cleaned beds photo; unchanged and off-limits in scoped edits.
- Keep brand imagery (sign, badge overlay) intact and uncropped.

## Open questions & assumptions

- Assumed informational site (no booking engine); confirm if online booking/contact flows are wanted.
- Scope so far is homepage-only.
- Live-site filenames depend on the Netlify deployment; if images break again, re-verify exact URLs (including hyphen variants) against the live domain before changing code.