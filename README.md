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
- `css/style.css` contains the responsive light and dark themes.
- `js/theme-init.js` applies the saved or operating-system theme before the page is styled.
- `js/site.js` controls theme preference, section navigation, the mobile menu, and certificate previews.
- `assets/` contains the existing portrait, résumé and CV PDFs, favicon, and certificate files.
- `robots.txt` and `sitemap.xml` describe the canonical public page to crawlers.

The existing section `.html` paths remain available and redirect to their matching section on the single-page portfolio. `thanks.html` remains the return page for the contact form.

The contact form continues to use its existing FormSubmit endpoint. The domain is configured in `CNAME`; `.cpanel.yml` contains the existing cPanel deployment task.
