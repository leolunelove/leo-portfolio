# Leo Lune Portfolio Design Guide

## 1. Purpose and scope

Use this guide to generate and critique UI for the Leo Lune portfolio, a public showcase of work by a designer from Gibraltar. It covers the responsive web experience on phones, tablets, and desktops. Native platforms and the supported browser matrix are [NEEDS TEAM INPUT].

## 2. Product and user principles

- Help visitors browse by discipline, find a project, inspect the work, watch a film, visit a site, or contact Leo. Design for prospective clients, collaborators, agencies, fellow designers and people discovering Leo’s work.
- Give each discipline equal standing in navigation. Choose its layout to suit the work.
- Keep the voice personal, calm, and specific. Let imagery, typography, and small gestures carry the personality.
- Enhance the approved direction incrementally. Fix an observed friction point before adding visual novelty.
- Keep browsing reversible. Return visitors to the work they opened and preserve context during transitions.

## 3. Visual hierarchy and layout rules

- Start with the dark, rounded hero. Anchor the logo upper left, socials upper right, and the headline and contact invitation lower left. Keep the Gibraltar clock lower right on wide screens. Let the hero grow with its content. On short landscape screens from 601px wide, arrange social links in a row to keep the introduction visible.
- Follow with the sticky discipline switcher, search, results, and count. Keep the category heading available to assistive technology.
- Use the existing `1260px` main shell, `1080px` Web index, and `850px` project-detail content maximums. Reuse their gutters.
- Give project artwork room to breathe. Place **Update log** opposite the collection count, above the copyright and **Apps & experiments** footer. Keep it collapsed initially. Add a dated entry for meaningful changes, newest first, and retain the latest four. Use a short sentence and verify details against the published work.

## 4. Token and visual-system guidance

Read the effective CSS cascade before choosing a value. Reuse the matching component styles.

| Area | Use |
| --- | --- |
| Shared colours | `--paper: #faf9f6`, `--ink: #191919`, `--line: #e8e6e1`, `--muted: #69665f`, `--accent: #252525`. Check text contrast against its actual surface. |
| Dark surfaces | Reuse the hero `#111` and cinema `#111210` backgrounds for those components. |
| Typography | Use `--system` for body and headings. Reserve monospace for the clock, row indices, and compact metadata. Use `--meta-size` for the 12px footer, poster counts and viewer position. |
| Spacing and radius | Use the existing gutters and radii. Keep the category switcher spacing at 40px on wide screens and 32px on phones. Identity boards and site screenshots share `--gallery-gap` at 14px, dropping to 10px up to 600px wide. The wide hero uses `36px` corners and Branding covers use `15px`. |
| Elevation | Use rules and surface contrast in the catalogue. Reuse the existing shadows and backdrops for overlays. |
| Motion | Use `--flow-ease: cubic-bezier(.22,.78,.18,1)` with `--flow-fast: 180ms`, `--flow-shift: 280ms`, `--flow-enter: 360ms`, and `--flow-exit: 240ms`. Reuse the `520ms` JavaScript morph for shared-element transitions. |

Formal type, spacing, radius, and elevation scales are [NEEDS TEAM INPUT].

## 5. Component selection and usage rules

| Job | Use |
| --- | --- |
| Switch discipline | Use the segmented filter buttons with one moving selection indicator. Start on Branding and keep the order Branding, Web, Artwork, Media. |
| Browse Branding | Use the image grid with `4:3` covers, project names, and short discipline labels that wrap on narrow screens. Open project details and allow image enlargement. |
| Browse Web | Use the editorial index with a row number, title, hostname when available, type, and a chevron for rows that open details. Keep concepts without images, links or additional copy as plain rows. Point their shared URLs to the row. Reserve ↗ in Web for external links. Use **Visit website** and an optional live preview when a URL exists. |
| Browse Artwork | Use natural-aspect masonry and an image-first lightbox. Keep full artwork uncropped and captions out of the viewer. |
| Browse Media | Separate **Individual projects** from **Channel collections**. Use `16:9` posters and the fullscreen player. Add a playlist when a project contains multiple videos. |
| Contact Leo | Use **Drop me a line** to open the contact dialog. Show name, email, message, and the direct email fallback. |

Pair identity boards in two columns and group website screenshots below. For presentations with mixed proportions, set `matchRowHeights` on the project so each pair shares a height and keeps its original aspect ratios. Use the paper image viewer for project images, with uncropped artwork, arrows and a thumbnail strip. Hide arrows, counter, and thumbnails for single-image projects. A data-table pattern is [NEEDS TEAM INPUT]. Keep Web as an editorial list.

## 6. Interaction states and behavior

- Search project names, descriptions and short summaries within the active discipline. Clear the query when changing disciplines. Keep the active filter a no-op when selected again.
- Filter Branding and Artwork in place. Preserve the current shuffle and limit lightbox navigation to matching work.
- Reserve image proportions before loading. Fetch responsive previews within 360px of the viewport and release gallery, thumbnail and playlist elements when their viewer closes.
- Pause the Gibraltar clock when it is offscreen or the page is hidden. Refresh it immediately on return.
- Name the active discipline in the search placeholder and empty state. Offer **Clear search** beside a filled query and in empty results. Return focus to search after clearing. Let Escape clear a query before it dismisses anything else.
- Stagger visible cards on discipline changes by 32ms, capped at 128ms. Reveal frames independently so one slow download cannot hold up its neighbours. If the visitor has scrolled beyond search, return to the start of the new collection. Keep the card frame still on hover. Use the existing image scale, arrow, or underline feedback.
- Keep the contact close control visible while its form scrolls on short screens. Reject whitespace-only name and message entries with specific recovery copy.
- Give Artwork and Media a project hash on opening. Replace the artwork hash as the image changes; keep playlist changes within the same media project. Browser Back closes the viewer and Forward restores it.
- Support Escape and a visible close control in dialogs. Return through the existing history entry for in-page opens. Close shared links in place. Restore focus to the opener or the visible artwork tile used for the return transition. Preserve project hash links and browser Back behavior.
- Let artwork visitors use arrows, Left and Right keys, image halves, or swipe. Close on outside click. Show a cached preview immediately when available, then blend to the original. Keep the previous image until the next decodes, ignore stale loads, and offer **Try again** on failure.
- Keep artwork data in the shared `artwork(slug, name, width, height, description)` helper in `projects.js`. Describe the composition for assistive technology without repeating the title. Keep the caption fade behind all lines of the title on hover and keyboard focus. Serve 480px and 800px WebP browsing variants with responsive image sources. Keep full-size images for the lightbox. Reuse the selected tile's cached variant on opening, then warm only the next full image after decoding and during idle time. Skip warming with data saving enabled, on 2G connections, and while the page is hidden.
- Load Web embeds on request. Let the preview reverse smoothly and unload it on close. Keep the direct site link available if the embed fails.
- Cover a loading video player with its poster. Preserve playlist focus and selection on video changes. Keep **View on YouTube** available and unload the player on close.
- Use `--field-edge` for contact field borders. Show the first error below its field, associate it with `aria-describedby` and keep it until corrected. Validate required values and email format. Hand off to an email draft and describe the next step accurately.

## 7. Content and microcopy guidance

- Lead with project names, actual disciplines, and concrete channel descriptions. Preserve approved titles, credits, and ordering.
- Use short action labels such as **Visit website**, **Load preview**, and **Continue to email**. Describe the destination for external actions.
| Voice trait | Write this way | Avoid |
| --- | --- | --- |
| Personal | Use first person for contact: **Send me a message.** | **Contact our team.** |
| Specific | Name the work, discipline, channel or next action. Preserve actual credits. | Invented outcomes, clients or claims of sole authorship. |
| Restrained | Use short, useful labels: **Back to Branding**, **Close**. | Sales pressure, exaggerated adjectives and decorative slogans. |
| Approachable | Explain recovery: **Write a message before continuing.** | Blame, technical errors and unsupported success claims. |

- Keep the approved hero headline and **Drop me a line** invitation. Let each project's own identity supply its visual personality.
- Use English for the current UI. Preserve proper names and the Gibraltar time zone for the clock. Additional locales, translation, and right-to-left requirements are [NEEDS TEAM INPUT].
- Treat contact entries as draft content for the visitor’s email app. Keep external embeds tied to visitor actions. Analytics, retention, consent, and formal compliance requirements are [NEEDS TEAM INPUT].

## 8. Accessibility requirements

- Use native buttons for actions, links for destinations, and labelled modal dialogs. Expose selected filter and video states and announce result and image counts.
- Support Tab, Shift+Tab, Enter or Space on buttons, and Escape in dialogs. Inset focus rings within the switcher and video queue to avoid clipping. Give the search field a single outer focus ring. Move focus to the viewer close button when a focused retry button disappears. Pointer clicks and initial programmatic focus can stay quiet until keyboard navigation starts.
- Give meaningful images alt text and icon controls accessible names. Hide decorative icons and animation copies from assistive technology. Test contrast, zoom, and long text.
- Keep existing `44px` minimum targets on key close, gallery, and preview controls. Provide buttons alongside gestures. Respect `prefers-reduced-motion` for CSS and JavaScript.
- Formal accessibility standard and conformance level are [NEEDS TEAM INPUT].
- Use the native details disclosure for the update log. Keep its 44px summary reachable by keyboard and touch. Reveal the entries when opened and respect reduced motion.
- Keep native scrolling. Fine-pointer browsers can show a faint thumb with a clearer hover state. Retain platform defaults for touch and higher contrast preferences.

## 9. Responsive behavior

| Condition | Behavior |
| --- | --- |
| Above `950px` | Use three columns for Branding and Artwork. At `950px` and below use two. |
| Media library | Use three columns for channel collections above `850px`, two at `850px` and below, and one at `600px` and below. Individual films use two columns above `600px` and one below. |
| Width `700px` and below | Expand the discipline control to the available width. Place the clock below contact on portrait phones. Put artwork arrows below the image on narrow portrait screens and beside it in landscape. Allow safe-area padding in viewers. |
| Width `600px` and below | Use `20px` shell gutters. Move Web type to the next row, and stack contact fields. Keep the two-column Branding and Artwork layouts. |
| Cinema at least `1000px` wide and `601px` tall | Use the `248px` side playlist when there are multiple videos. Use a horizontal playlist at other sizes. |
| Height `600px` and below | Constrain the `16:9` player to available height and keep the close bar sticky. Allow vertical scrolling where needed. |

## 10. AI-specific UI patterns

The portfolio has no visitor-facing AI features. Use this guide for agent authoring and critique. AI interaction patterns are [NEEDS TEAM INPUT] if product scope changes.

## 11. Anti-patterns and prohibited choices

- Avoid a centred hero, a visible **Selected work** heading, and redundant footer copy.
- Avoid a universal card grid, uniform crops for artwork, and a visible caption panel in the artwork viewer.
- Avoid legacy coral as the shared accent, speculative tokens, and one-off components where an existing pattern fits.
- Avoid replaying reveals on search, blocking controls during remote loading, or depending on hover or swipe alone.
- Avoid **template based collection** and any claim that the contact form sent a message.

## 12. Canonical design references

- Use the rendered portfolio and its effective component CSS for visuals. [Preview instructions](README.md), [page and contact markup](index.html), [stylesheet](style.css).
- Use the runtime and project data for states, routing, copy, and assets. [Interaction code](app.js), [project data](projects.js).
- Compare the live [portfolio](https://leolunelove.github.io/leo-portfolio/) with the local build at the same width. Check [Brandbun](https://leolunelove.github.io/leo-portfolio/#brandbun) for paired boards and [Surf The Music](https://leolunelove.github.io/leo-portfolio/#media-surfthemusic) for the playlist. See [review notes](REVIEW.md) for earlier coverage and limits.
- Figma, Storybook, and any external component library are [NEEDS TEAM INPUT].

## 13. Preflight checklist before generating UI

- [ ] Name the visitor job and choose its existing pattern.
- [ ] Read the effective styles and check the rendered component at the relevant viewport.
- [ ] Confirm source copy, assets, destination links, and project order.
- [ ] List applicable default, hover, focus, selected, loading, empty, and error states.
- [ ] Plan keyboard, touch, reduced motion, and interrupted transitions. Mark unresolved decisions [NEEDS TEAM INPUT].

## 14. Final UI QA checklist

- [ ] Compare the result with the matching local screen. Check hierarchy, crops, gutters, and long labels.
- [ ] Check desktop, `320 × 700`, `650 × 700`, and `844 × 390`. Check breakpoint edges, viewport overflow, and close-control visibility.
- [ ] Exercise all filters, search and recovery, project links, browser Back, and dialog dismissal and return focus.
- [ ] Test keyboard-only use, touch targets, contrast, zoom, and reduced motion. Record physical-device and browser coverage separately from viewport checks.
- [ ] Try slow and failed assets, rapid artwork navigation, preview reversal, and playlist switching. Confirm embeds unload on close.
- [ ] Verify the contact handoff and exact copy. Record gaps and unverified paths in the handoff.
