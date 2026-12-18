# ZURI LUZ — website

Static multi-page site (RU / EN) for the ZURI LUZ professional nail brand.

Pages: `index.html` (home), `about.html`, `system.html` (products and application steps), `colors.html` (interactive shade palette with a saved selection), `gallery.html` (photos and videos), `contact.html`.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `zuriluz`.
2. Upload every file and folder from this archive to the root of the repository (Add file → Upload files, drag the contents in, Commit). GitHub accepts up to 100 files per upload, so upload `assets/video` in a second commit if needed.
3. Open Settings → Pages. Under "Build and deployment" choose Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, then Save.
4. After a minute the site is live at `https://<your-username>.github.io/zuriluz/`.

To use your own domain (for example `zuriluz.am`), enter it under Settings → Pages → Custom domain and add the DNS records GitHub shows.

## Editing content

- Texts in both languages: `assets/js/i18n.js`
- Products: `assets/js/products.js`
- Shades (names, codes, colours): `assets/js/palette.js`
- Instagram link: `window.ZL_IG` at the top of `assets/js/i18n.js`
- Photos: `assets/img/`, videos: `assets/video/`

Opening a page with `?lang=en` shows the English version.
