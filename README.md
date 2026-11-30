# Md Sadman Sakib Mahin — Responsive Portfolio

A single-page HTML/CSS/JavaScript portfolio, ready for GitHub Pages. The original
content, project screenshots and links, CV, light/dark themes and FormSubmit
destination are preserved.

## Run locally

Extract this archive and open `index.html`, or serve its root with VS Code Live
Server or `python -m http.server 8000` and open `http://localhost:8000`.
Use an HTTP/HTTPS server when testing the contact form.

## Publish with GitHub Pages

1. Extract the ZIP.
2. Upload the extracted files and the complete `assets/` folder to the root of
   your GitHub repository. Keep the file/folder names and case unchanged.
3. In the repository, go to Settings > Pages, choose Deploy from a branch,
   select `main` (or your actual publishing branch) and `/ (root)`, then save.
4. Open the URL shown by GitHub Pages after the deployment finishes.

## Responsive changes

- Mobile/tablet collapsible navigation below 1200px, scrollable on short screens.
- Fluid hero text, editor illustration, statistics, and touch-friendly controls.
- Hero decoration is constrained to the hero section so it does not extend the
  document width. No global horizontal-overflow masking is needed.
- Flexible project filters, screenshot aspect ratios, grid and card spacing.
- Contact sections stack below 1200px; form inputs stack below 768px.
- Modal content can scroll inside the viewport, including in landscape mode.
- Bootstrap 5.3.6 CSS and JS are included locally to avoid relying on their CDN
  for the grid, navbar, and modal. Google Fonts and Bootstrap Icons still use
  their original CDN links. The original remote portrait and its monogram
  fallback are unchanged except for improved error handling.

## Validation

Chromium layout checks (with local Bootstrap, locally simulated icon CSS, local
project images, and fallback system fonts; remote services were not accessed):
320, 360, 375, 390, 412, 480, 575, 576, 767, 768, 820, 991, 992, 1024, 1199,
1200, 1280, 1440, 1920, and 2560px widths, plus 667x375 and 844x390 landscape.
All 22 had no document-level horizontal overflow or overflow in the selected
layout controls. Menu open/close via Escape, project filtering, project modal
opening/closing, and theme switching were exercised in Chromium. JavaScript
syntax was checked with Node.js. Physical devices, Safari, Firefox, external
portrait availability, and live email delivery were not verified.

## Contact form

The existing recipient and FormSubmit AJAX/native POST configuration are retained.
On the live site, submit a genuine test message, confirm the FormSubmit activation
email if required, and submit a second test to verify email delivery.
No real email was sent during local testing.

## Privacy

The public CV and all assets are copied from the supplied portfolio archive.
Review all personal information in the portfolio and CV before publishing.
