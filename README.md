# Leo Lune portfolio

Leo Lune’s portfolio at [leolune.com](https://leolune.com/), built on the leolune.fun interaction foundation. Hosted with GitHub Pages.

## Preview

Run `python3 -m http.server 8088 --bind 127.0.0.1` from this directory and open http://127.0.0.1:8088/.

## Views

- Branding: 11 visible identity projects, with expanding details and image viewing.
- Web: 14 projects in an editorial index, with optional website previews.
- Artwork: 67 images in a masonry feed and an image-only lightbox with arrow keys, edge clicks and swiping.
- Media: two film projects and five channel collections, with a fullscreen player, a desktop side playlist, and a horizontal queue on smaller screens.

Portfolio imagery is bundled in this repository, including assets preserved from the former leolune.com site. Videos and thumbnails are hosted by YouTube. Channel lists are curated snapshots, not live synchronization. The contact form prepares an email draft in the visitor's email app; it does not send through a server.

All artwork has verified intrinsic dimensions to reserve layout space. Image browsing waits for decoding and crossfades between images; opening and closing connect back to the source thumbnail when it is visible. Category changes use a restrained image-aware stagger; search and repeated selection of the active category do not replay it. Focus rings appear after Tab navigation. Reduced-motion preferences disable animation.

Artwork and Media use project hashes with browser Back/Forward support. The contact close control stays visible while scrolling, and whitespace-only entries receive specific validation.

Dialogs, category indicators, previews and hover states share one motion rhythm. Interrupted transitions preserve their current visual state, and live previews unload after closing.

See [REVIEW.md](REVIEW.md) for the six-pass refinement review, local browser checks and verification limits. The earlier motion review is in ../portfolio-motion-review-2026-11-05.md.

Phonepaper, Coverbat, PosterHub, Silken’s branding project and Scanwave are temporarily hidden with `hidden: true` in `projects.js`. Their project records and assets are retained.
