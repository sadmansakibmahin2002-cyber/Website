# Md Sadman Sakib Mahin — Professional Portfolio (2026)

A polished, single-page portfolio based on the uploaded design, the supplied two-page CV,
and verified public links from the previous portfolio / GitHub.

## What's included

- `index.html`: semantic, SEO-friendly portfolio and structured Person metadata.
- `style.css`: dark/light responsive design, readable typography, refined profile block.
- `script.js`: theme preference, project filters, project-detail modal, mobile navigation
  via Bootstrap, accessibility updates, email copy, and direct-send contact form (via FormSubmit).
- `assets/favicon.svg`: branded SVG favicon (previously missing).
- `assets/Md_Sadman_Sakib_Mahin_CV.pdf`: public-safe CV download (previously missing).
- `REVIEW_AND_CHECKLIST.md`: findings, verifications, and full CV coverage checklist.

## Review of the uploaded new design

The overall look was already strong: mint/teal-and-purple dark theme, a code-editor
hero, responsive project cards, research section, timeline, light/dark toggle,
a keyboard skip link, and reduced-motion support.

The changes focus on real launch blockers and professional clarity:

1. Fixed the missing downloadable CV and favicon referenced by `index.html`.
2. Made the hero message more specific to software development and applied ML.
3. Added the professional portrait already published on your previous portfolio.
   The site references that HTTPS image; its image-load failure gracefully shows initials.
4. Added a verified source-code link **only** for the Matrimony project. No fake
   links are created for the other four projects.
5. Updated internship date to the exact **24 October 2026** and used the
   CV-confirmed title **Research Communication Intern**.
6. Added direct contact options: phone number and LinkedIn profile linked
   from your public GitHub profile.
7. Linked the IEEE paper via its existing, verified IEEE article page and
   added an accurate DOI display. The reported 98.11% test-data accuracy for
   Random Forest and XGBoost is sourced from the research paper, not inferred.
8. Added Open Graph tags, JSON-LD Person metadata and accessibility feedback
   for project filtering.
9. Corrected the college club name display to its conventional spelling
   “Rotaract”; the uploaded CV spells it “Rotract”.
10. The CV on this public website **redacts third-party reference details**.
    It keeps a “References available upon request” line. Keep the original
    privately if you need to send it directly to recruiters.

## Run and deploy

For development, open `index.html` directly in a modern browser or serve
the extracted folder with VS Code Live Server or:

    python -m http.server 8000

Then open http://localhost:8000

To publish on GitHub Pages, commit **the entire folder contents** (`index.html`,
`style.css`, `script.js`, `assets/`, etc.) to the root of a repository and enable
Pages from that branch/root.

The site uses Bootstrap 5.3.3, Bootstrap Icons and Google Fonts over HTTPS CDNs;
internet access is required for those resources. The profile photo is hotlinked
from the publicly hosted previous portfolio, so consider uploading a copy of the
photo as `assets/profile.jpeg` and changing its `src` if you want to make the new
site independent of the old site.

## Direct-send contact form (no draft / no email app)

The **Send message** button now submits through [FormSubmit](https://formsubmit.co/),
a third-party form-delivery service. It works from a hosted browser on desktop,
iPhone or Android without using Gmail, Outlook, or any other email app.

The current recipient is `sadmansakibmahin2002@gmail.com`.

### Required one-time activation

1. Publish this updated portfolio to GitHub Pages (or run it from a local HTTP server).
   Do **not** test the form by directly opening an `index.html` file using `file://`.
2. Fill in the form **once** with a genuine test submission.
3. Check `sadmansakibmahin2002@gmail.com` (and Spam) for an activation message
   from FormSubmit. Open it and **confirm the form**.
4. Submit a second test message and verify that it arrives in the inbox.
   The service says it queues submissions prior to confirmation, but delivery
   isn't guaranteed until activation.

**Until you activate the form, messages will not start arriving directly.**
The activation action must be done by the owner of that email inbox; it cannot
be completed from this website bundle.

### How it works

- The browser validates all required fields and POSTs over HTTPS to
  `https://formsubmit.co/ajax/sadmansakibmahin2002@gmail.com`.
- FormSubmit handles forwarding to your mailbox. No email draft appears.
- Inline status shows "Sending", "Submitted" or "Could not be confirmed".
- If JavaScript is disabled, the HTML form uses a normal POST to FormSubmit,
  which may navigate to the provider's confirmation/thank-you page.
- The form includes a honeypot field and the service's anti-spam controls.
- A third party processes submissions and may retain them temporarily
  (FormSubmit documents a 30-day submissions archive). Do not request passwords
  or other sensitive information via the form.
- If the service is down/offline or the request is blocked, the form shows
  an error and keeps the visitor's typed message.
- API success means the service **accepted** the submission; this alone is
  not proof that the email has reached the recipient's inbox.

### Test notes

Use the `Send message` button on the **live site** once activated. Test on
a desktop browser and an Android/iPhone browser. Confirm the email arrives,
and use the inbox Reply action to reply to the visitor's supplied address.
You can consult FormSubmit documentation at
https://formsubmit.co/documentation and
https://formsubmit.co/ajax-documentation.


## Research references

- Official IEEE Xplore article: https://ieeexplore.ieee.org/document/11491480
- DOI supplied in CV, confirmed on article first page:
  `10.1109/ICCIT68739.2025.1149148`
- Verified Matrimony repository:
  https://github.com/sadmansakibmahin2002-cyber/MatryMony_Website

## Privacy

Only your publicly disclosed phone and email appear on the site. Third-party
references from your CV are intentionally NOT published in the site or linked
public CV. Do not upload unredacted referees' contact information to a public
repository without their consent.

## Next best improvements if you have the materials

- Upload one screenshot or short demo clip for each real project; don't use
  mock screenshots as evidence.
- Add code repositories for the other four projects **if** publicly available
  and suitable to share.
- Add relevant measurable outcomes, tests and your exact contribution to each
  project if you can verify them.
- Add a custom domain and site URL to SEO metadata once it is published.
