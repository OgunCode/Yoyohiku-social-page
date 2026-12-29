# Yoyohiku — The Arcade Dweller

A neon arcade–themed social links page for the VTuber **Yoyohiku**: interactive cabinet portals, the game currently being played ("Current Cabinet"), a weekly stream schedule with a live countdown, a media kit for brand partners, and a Ko-fi storefront.

**Live site:** https://oguncode.github.io/Yoyohiku-social-page/ <!-- update if hosted elsewhere -->

## Features

- **Infinite Arcade design:** the logo, avatar and control panel form an arcade machine; socials are a “Select Game” menu and the schedule is a “High Scores” table. On wide screens the cabinet sits beside the content.
- **Interactive world hub:** selectable game cabinets with keyboard navigation, featured clip links, and an extra cabinet for an unlisted category detected by the existing public Twitch category lookup. Manual selections are retained as category data updates.
- **Infinite Arcade Store:** a featured Marshmallow Chat Box listing with a playable promotional demo and direct Ko-fi links, plus an in-development Dragon’s Den teaser. Commercial widget source remains in private Studio repositories.
- **Arcade Hours schedule** with a countdown to the next stream, week-by-week browsing, and a toggle between Eastern time and the visitor's local time (handles EST/EDT automatically).
- **Popups built on native `<dialog>`** — keyboard focus, Escape to close and backdrop click work without extra libraries.
- **Media kit** with featured clips; only one clip plays at a time and clips pause when the kit closes.
- **Partnership inquiry helper** that copies a message template to the clipboard, with a fallback when clipboard access is blocked.
- **Accessibility:** skip link, labelled controls, visible focus outlines, decorative icons hidden from screen readers, and `prefers-reduced-motion` support.
- **Responsive** layout down to small phones.

## Built with

Plain HTML, CSS and JavaScript — no frameworks or build step.

## Project structure

```
index.html            page markup
css/style.css         all styles
js/schedule.js        Arcade Hours schedule and countdown
js/script.js          Current Cabinet, popups, scroll coin, inquiry copy
js/media-kit.js       media kit video behaviour
js/world-hub.js       world portal selection and current category detection
asset/images/         images (avatar, sprites, background, social preview)
asset/video/          media kit clips and their poster images
SCHEDULE.md           how to update stream hours and the Current Cabinet
```

## Run locally

Open `index.html` in a browser, or use a local server such as the VS Code Live Server extension.

## Updating content

See [SCHEDULE.md](SCHEDULE.md) for changing stream hours and the Current Cabinet.

---

Infinite Arcade by YoYoHiku.

