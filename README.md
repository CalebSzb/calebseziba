# Caleb Seziba — Portfolio

A static portfolio site built with Bootstrap 5.3 and a little vanilla JavaScript.

## Structure

```
portfolio/
├── index.html            Page markup
├── css/style.css         Theme and component styles
├── js/main.js            Navbar, scroll-reveal, back-to-top
├── assets/img/           Favicon and project images
│   ├── favicon.svg
│   └── fraxora/          Fraxora icon and screenshots
└── downloads/PolAI.apk   PolAI Android install file
```

## Run locally

```bash
cd /home/caleb/portfolio
python3 -m http.server 8080
# open http://localhost:8080
```

Opening `index.html` directly also works. Bootstrap, Bootstrap Icons and the Inter font load from CDNs, so an internet connection is needed.

## Updating content

- **New PolAI build:** replace `downloads/PolAI.apk` (and update the size shown in `index.html`).
- **Links:** the Fraxora website link and GitHub link are in `index.html` (search for `fraxora.pages.dev` and `github.com`).
- **Colours:** edit the variables at the top of `css/style.css`.

## Hosting note

`downloads/PolAI.apk` is about 111 MB. Some static hosts cap individual file size (Cloudflare Pages, for example, limits files to 25 MiB). If you deploy there, host the APK elsewhere (such as object storage or GitHub Releases) and point the download button at that URL.
