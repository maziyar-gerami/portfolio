# Maziyar Gerami — Portfolio

Static, single-page portfolio for Maziyar Gerami. It uses HTML, CSS, and vanilla JavaScript; there is no build step or dependency installation.

## Run locally

From the repository directory, start a local static server:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. A local server keeps PDF previews and page routing closer to the deployed experience than opening the HTML file directly.

## Site files

- `index.html` contains the portfolio sections and structured metadata.
- `css/style.css` contains the responsive light and dark themes; `css/rtl.css` adds Persian typography and RTL-specific adjustments.
- `js/theme-init.js` applies saved theme and language preferences before the page is styled.
- `js/i18n.js` contains English and Persian interface copy and applies the saved language without reloading.
- `js/site.js` controls theme preference, section navigation, the mobile menu, certificate previews, and localized date/year presentation.
- The site defaults to English and stores language (`portfolio-language`) separately from theme (`portfolio-theme`) in local storage. Explicit `?lang=en` / `?lang=fa` and `?theme=light` / `?theme=dark` URL parameters can initialize a shared view; choosing a new value removes that parameter and keeps the new preference. Vazirmatn and Manrope are loaded from Google Fonts; local font files are not included.
- `assets/` contains the existing portrait, résumé and CV PDFs, favicon, and certificate files.
- `robots.txt` and `sitemap.xml` describe the canonical public page to crawlers.

The existing section `.html` paths remain available and redirect to their matching section on the single-page portfolio. `thanks.html` remains the return page for the contact form.

The contact form continues to use its existing FormSubmit endpoint. The domain is configured in `CNAME`; `.cpanel.yml` contains the existing cPanel deployment task.
