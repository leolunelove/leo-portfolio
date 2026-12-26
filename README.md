# Leo Lune

[**Visit leolune.com ↗**](https://leolune.com/)

I’m Leo, a designer from Gibraltar. This is where I share the identities, websites, artwork and films I’ve worked on.

## Explore the portfolio

| Section | What’s inside |
| --- | --- |
| Branding | 11 visual identities, including Brandbun, Calpernia Planters and Flowstone. Open a project to browse its presentation. |
| Web | 18 websites with project notes, screenshots and live previews where available. |
| Artwork | 99 pieces in a gallery that shuffles on each visit. Open a piece and use the arrow keys or swipe to browse. |
| Media | 8 individual films and 5 channel collections. Film covers show the running time. The grid fits three across on desktop, two on tablets and one on phones. |

### Recent films

- [Doctor Doom · Hell Answers To Me](https://leolune.com/#film-6M4x3Sq4g-w)
- [Clint Eastwood · Tribute](https://leolune.com/#film-ZseW1AJuUBE)
- [Have you heard of Gibraltar?](https://leolune.com/#film-qGpBQkOEbh8)

Search within any section to narrow the list. Artwork and Media have shareable links, so you can send someone straight to a piece or return to it with the browser’s Back and Forward buttons.

## Run locally

The site uses HTML, CSS and JavaScript. There’s no build step. From the repository root, run

```sh
python3 -m http.server 8088 --bind 127.0.0.1
```

Open [localhost on port 8088](http://127.0.0.1:8088/). YouTube videos, thumbnails and external website previews need an internet connection. The contact form opens a draft in the visitor’s email app.

## Maintain the site

- [projects.js](projects.js) holds the catalogue. Keep IDs stable so shared links keep working. Set `hidden: true` to take a project off the site while keeping its files.
- [assets/](assets/) contains the portfolio imagery. For artwork, include the full WebP, 480 px and 800 px previews, intrinsic dimensions and a screen reader description.
- Media entries are curated by hand. Add the YouTube ID, title and duration in seconds. Brandbun’s `animationId` shows how to link a film to a branding project.
- [app.js](app.js) handles search, galleries, playback and navigation. [style.css](style.css) defines the responsive layouts and motion. Check keyboard focus, touch controls and reduced motion after interaction changes.
- [index.html](index.html) loads the scripts and stylesheet. Refresh the version query strings when those files change so returning visitors get the latest release.

GitHub Pages serves the site at the domain in [CNAME](CNAME). See the [design notes](DESIGN.md) and [earlier browser review](REVIEW.md) for more context.
