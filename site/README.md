# SKT portfolio — v3

Static site, no build step needed to deploy. Drag this folder onto Netlify (or push it to the repo behind sktdesign.netlify.app).

## Pages
- `index.html` — home (hero, about, 6 stacked case studies, services, process, style, promises, industries)
- `work.html` — all 17 case studies with filters (All, Real Estate, E-commerce, Business & Services, Tech & SaaS)
- `work/<project>.html` — one full case study per project (brief, scope, how it works, process, live link, next case)
- `about.html`, `services.html`, `contact.html`

Old URLs keep working: `/about`, `/services`, `/contact` map to the `.html` files on Netlify, and `netlify.toml` redirects `/projects` and `project-details.html?p=…` to the new pages.

## Before you go live
1. **Portrait** — done: `assets/img/skt-portrait.jpg` (your photo on the red brand gradient). Replace that file to change it.
2. **Resume** — links point to `Sandeep-Kumar-Web-Designer-Resume.pdf`. Copy your PDF to `assets/cv/resume.pdf` in this folder so it survives the redeploy.
3. **Contact form (FormSubmit)** — the form posts to `https://formsubmit.co/sktdesignsofficial@gmail.com` without reloading the page. **The first time anyone submits it, FormSubmit emails you an activation link. Click it once, or no messages are delivered.** After activating, FormSubmit gives you a random alias; you can swap it in for the email in `build.py` (search `formsubmit`) to hide your address from bots. If sending fails, the visitor gets a one-click "send by email instead" link with their message filled in.
4. **Case-study photos** — every project has 3 photos (`assets/img/work/<slug>-1.webp`, `-2`, `-3`) shown as an image-only slider on the home page, the work grid and each case page. They are stock photography (Unsplash, free licence). Replace any file with a real screenshot of the client's site (same name, about 1600px wide, 16:10) and it is used automatically.

## Brand
- The logo appears only in the navbar and as the favicon (`assets/favicon.svg`, `apple-touch-icon.png`), in its original colours (red #E21E34).

## Editing
All project content lives in one file (`projects.json` in the source package). Rebuild with `python3 build.py <out_dir>`.
Shared styles: `assets/site.css` (design system) and `assets/motion.css`; interactions: `assets/skt.js` (smooth scroll via Lenis, MIT).
Fonts are self-hosted (Bricolage Grotesque + Manrope, SIL OFL).
