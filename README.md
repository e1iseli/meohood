# MEOHOOD website

A dependency-free, three-page static site ready for Vercel.

## Preview locally

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` from this directory.

## Before publishing

- Replace the illustrative figures in `index.html` with verified totals, or keep the visible illustrative-data note.
- Add the MEOHOOD inbox to `CONTACT_EMAIL` in `script.js` when the address is confirmed. Until then, the contact form prepares an email without a recipient and the footer email icon is inactive.
- LinkedIn is intentionally shown as an inactive icon until the official page is available.
- Instagram and Spotify links were taken from the public MEOHOOD Linktree page.
- The Events links currently use the Luma URL supplied by the owner: `https://luma.com/MEOHOOD/map?period=past`.

There is no build step. Vercel can deploy the repository as a static site with the project root as its root directory.
