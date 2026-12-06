# GSWebIT Agency Website & Live Template Showcase

A fast, static multi-page agency website for **GSWebIT** featuring Web Design, Web Development, Digital Marketing, WordPress Development, Support & Maintenance, and an interactive **Live Website Templates** showcase.

## Project Structure

- `index.html` — Agency home page with hero, services overview, 3 featured live template cards + "View More Templates" button, process steps, testimonials, FAQ, and bottom CTA.
- `templates.html` — Full filterable templates gallery displaying all 7 interactive templates across categories (`Business & Local`, `Creator & Editorial`, `Fitness & Coaching`, `Yoga & Wellness`).
- `about.html` — Agency philosophy and 4-step concept-to-launch workflow.
- `services.html` — Detailed service breakdown and automated project inquiry form.
- `contact.html` — Direct contact form (automated delivery) + email & phone numbers.
- `terms.html` — Combined Terms & Conditions and Privacy Policy (`#privacy`).
- `404.html` & `500.html` — Custom branded error pages.
- `robots.txt` — Search crawler rules.
- `assets/style.css` — Shared design tokens, responsive layout, GPU-accelerated scroll reveals, modals, and card styles.
- `assets/main.js` — Shared header/footer/CTA injector, live template card renderer (`ResizeObserver` scaled homepage `<iframe>` previews), device-switchable Live Preview popup modal, Quick Inquiry popup modal, automated FormSubmit email integration, and scroll animations.

### Live Templates (`templates/`)

1. `templates/nova/index.html` — Studio Nova creative agency & small-business template (word-animated hero, 3D tilt cards, gallery, pricing, FAQ).
2. `templates/pulse/index.html` — Pulse dark neon creator & influencer media kit (rotating roles, bento grid, animated stats, collab rates).
3. `templates/harbor/index.html` — Harbor Bakehouse neighbourhood café & shop template (live open status, menu board, horizontal photo rail, booking).
4. `templates/anaheez-editorial.html` — Luxury editorial personal brand concept (Cormorant Garamond, arched portrait, infinite marquee, advisory & journal).
5. `templates/anaheez-bento.html` — Emerald & cream bento-grid personal website concept with sticky sidebar.
6. `templates/naresh-fitness.html` — Bold sports & online fitness coaching template with animated counters, FAQ, and 6-step qualification quiz.
7. `templates/richa-yoga.html` — Power Yoga & Pre/Postnatal template with breathing orb, live batch seats, 6-step booking wizard, signature pad, and studio dashboard.

## Automated Contact & Inquiry Forms

All inquiry forms (`#cform` on `contact.html` / `services.html` and `#inq-form` in the Quick Inquiry popup) submit via **FormSubmit AJAX** (`https://formsubmit.co/ajax/gswebit23@gmail.com`) without opening the visitor's email client (`mailto:`):

- The visitor's email is passed as `_replyto` so replying in Gmail goes straight to the sender.
- Submitted fields (`Name`, `Email`, `Phone`, `Topic`, `Message`, `Source_Page`) are formatted as a table (`_template: 'table'`).
- **One-Time Activation (Important):** Open the site via a web server (`npx serve .`, VS Code Live Server, or your live domain — not `file://`). Submit the form once: FormSubmit will send a confirmation email to `gswebit23@gmail.com`. Click **"Activate Form"** in that email (check Spam/Promotions if not in Primary). After activating once, every submission is delivered straight to `gswebit23@gmail.com`.
- **Note:** Browsers and FormSubmit block AJAX submissions from `file://` URLs. Always test locally with `npx serve .` or `python -m http.server 8000`.

## Contact

- **Email:** `gswebit23@gmail.com`
- **Phone:** `+91 70429 90297` / `+91 88825 11942`
- **Instagram:** [@gswebit](https://www.instagram.com/gswebit/?hl=en)
