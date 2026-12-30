# MEOHOOD website

A dependency-free, four-page static site ready for Vercel.

## Preview locally

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` from this directory.

## Before publishing

- Replace the illustrative figures in `index.html` with verified totals, or keep the visible illustrative-data note.
- Contact messages and the footer email icon use `im0meohood@gmail.com`.
- LinkedIn is linked from the official Luma profile.
- Instagram and Spotify links were taken from the public MEOHOOD Linktree page.
- Add new events in events.html with UTC end times and bilingual labels in translations.js. Finished events move to Past on page load. Calendar: `https://luma.com/MEOHOOD/map`.

There is no build step. Vercel can deploy the repository as a static site with the project root as its root directory.
