# Portfolio refinement review — 24 November 2026

Completed the six agreed passes against DESIGN.md and the rendered local portfolio. The left-aligned hero, headline, palette, system typography, project data and discipline-specific layouts were preserved. This is a local preview; no deployment was made.

## 1. Visual Hierarchy Audit

Expected attention path: introduction → discipline/search → work → project actions. This is a visual review judgment, not a user-research finding. The dark hero and distinct browsing layouts already establish that hierarchy.

| Priority | Observed issue | Result |
| --- | --- | --- |
| High | Contact close scrolled above the viewport at 844 × 390. | Sticky contact header keeps the close control visible. Measured its top at 47px after scrolling to the bottom. |
| Medium | Project instructions and footer text were faint and small. | Reused the existing darker secondary colour; preview instructions are 14px, metadata/footer 12px, launch/preview controls 13px. |
| Medium | Artwork and Media opened without updating the URL. | Both now create project hashes. Artwork navigation updates the current image hash. Back closes, Forward restores. |
| Medium | Whitespace-only contact values silently returned. | Specific native validation, visible status text and an invalid field state. Editing clears the custom error. |
| Medium | A single-image artwork result showed disabled arrows. | Removed the selector specificity collision. Single-image viewers hide arrows and counter; multi-image controls remain centred. |

## 2. Brand Voice & Tone Guide

Recorded four traits in DESIGN.md: personal, specific, restrained and approachable. Retained the hero and “Drop me a line”. Preserved all project titles, descriptions, credits and image content.

- “All projects” → “Back to Branding” or the relevant discipline.
- Project “Done” → “Close”, matching other viewers.
- Preview fallback names the website action directly.
- Email handoff says the email app should open, without claiming that a message was sent.

## 3. Polish frontend UI

Applied the hierarchy fixes using the existing surfaces, typography and neutral colours. Preserved the Branding grid, Web editorial list, Artwork masonry and Media collections. Kept icon slots centred and 44px close/preview targets. Removed the unused legacy coral default and its old selection shadow from the stylesheet.

The darker secondary text (#747066) measures 4.69:1 against the paper background (#faf9f6). This pairing check is not an accessibility conformance audit of the entire site.

## 4. Polish UI motion

Kept the existing easing and durations, image decoding/crossfades, category-only stagger and shared-element transitions. Rapid artwork navigation settled on the latest requested image without leftover image layers.

The browser-history interruption test found that Back then Forward during a close could erase the requested route. Routing now waits for active dialogs to close, ignores stale navigation completions, and prevents close callbacks from overwriting newer browser navigation. Rechecked this on Artwork, Media and Brandbun details.

## 5. Brand Consistency Checklist

- Same hero composition, headline, logo and social layout.
- Same effective palette and type family.
- Same four discipline layouts and content ordering.
- Consistent close and return wording.
- Shared SVG control geometry: multi-image arrows measured centre offsets of 0px on both axes.
- Intentional keyboard focus remains distinct from pointer/programmatic focus.
- Personal, factual and restrained copy rules recorded in DESIGN.md.

## 6. Design Completeness Checklist

### Verified in the in-app browser

- All four category layouts at 320 × 700, 650 × 700 and 1440 × 1000: correct result totals, 44px search, no horizontal page overflow.
- Branding remains two columns on phone/tablet and three on desktop. Media remains one/two/three columns at those sizes. Artwork retains its masonry layout.
- Phone Brandbun details and two-column identity boards at 390 × 844.
- Short-screen contact scrolling and visible close at 844 × 390.
- Search filtering, recovery, Escape clearing and category-switch reset.
- Artwork next/previous, single-result controls, Back/Forward and focus restoration.
- Media player open, close, browser history and iframe removal after closing.
- Rapid Back/Forward during closing on Artwork, Media and project details.
- Web preview open/close/reopen: one iframe after reversal; project close unloads it.
- Whitespace-only name and message validation; no email was sent.
- Failed image → recovery message → file restored → Try again displayed the image, in an isolated fixture.
- Reduced-motion branches in an isolated fixture: zero animation calls for category changes, image navigation and contact opening; CSS transitions reported 0s. The fixture forced the same CSS branches and JavaScript preference result; it did not change the OS setting.
- No errors recorded by the main preview console at the final check.
- JavaScript syntax, local entry assets, unique HTML IDs and balanced stylesheet braces passed. Project data and hero markup are byte-identical to the pre-pass backup.

### Limits

Physical touch devices, Safari, native OS preference switching, screen-reader operation and the external email-app handoff were not exercised. YouTube embeds loaded, but every video across all collections was not played. Full network throttling and every third-party website's embedding policy were not tested. A nested branding image viewer still shares its parent's project hash; image-level history is limited to Artwork.

Temporary QA fixture files were removed after checks. Screenshots: [desktop](../portfolio-six-pass-desktop-20261124.jpg), [phone](../portfolio-six-pass-mobile-20261124.jpg).

## Asset optimisation — 12 December 2026

The deployed asset set was reduced from 195.1 MB to approximately 75 MB. Superseded PNG/JPEG exports and the unused standalone Brandbun prototype were removed. Current project descriptions, hidden states, image counts, full image dimensions and transparency were preserved. Images use WebP, with lossless encoding retained where comparable in size, and responsive 480px/800px variants for browsing. Source exports remain recoverable in Git history.

Automated checks covered every referenced image, decoding, full dimensions, alpha preservation, absence of orphaned assets, responsive source markup, unchanged project content, 99 unique artwork records, randomized artwork order, selected-image request priority, data-saving rules, stale request guards and retry recovery. JavaScript syntax and Git whitespace checks passed. Original and optimised artwork/branding samples were visually compared.

Browser automation failed to start with an operating-system permission error in this pass. The browser checks recorded above belong to earlier reviews; current desktop/mobile layout and physical-device checks were not repeated. CSS layout and motion styles were unchanged.
