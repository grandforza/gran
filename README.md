# STRADA — PASSO SERA website
Static HTML/CSS/JS. No build step.

## Structure
    index.html          page and copy
    css/style.css       design
    js/main.js          menu, cars, gallery viewer, game frame
    js/gallery-data.js  gallery list
    images/             optimised screenshots (large and -sm)

## Run locally
In this folder: `python3 -m http.server 8000`, then open http://localhost:8000

## Publish
- Netlify: drag the folder onto https://app.netlify.com/drop
- GitHub Pages: upload the files to a repository, then Settings > Pages > Deploy from a branch > main / root
- Cloudflare Pages: create a project with direct upload of the folder

After publishing, change `og:image` in index.html to the full https URL.

## Replace screenshots
Put new files in `images/` and edit `js/gallery-data.js`, e.g.
`{src:"images/new.webp", thumb:"images/new-sm.webp", title:"My shot"}` (add it to the array after `.map(...)` with `GALLERY.push(...)`),
or overwrite an existing file, keeping its name (both sizes).
Hero and car images are set in index.html and in `cars` in js/main.js.

## Check before launch
- Test the Play section on the live site. If the host of the game blocks framing, visitors cannot play on this site.
- Fill the bracketed placeholder in index.html. Confirm the stage order and car descriptions.
