# Chatbot, cookie banner and visitor stats: setup

## What's new
- assets/skt-assistant.js: animated chatbot (project cards, project-brief form, WhatsApp hand-off)
- assets/skt-consent.js: cookie banner (Accept / Reject / Preferences) and visit counting
- privacy.html: privacy and cookie policy (the banner links here)
- stats.html: your private dashboard. Open it at yoursite/stats
- netlify/functions/ (track, lead, stats) and netlify/lib/: the backend that stores the counts (Netlify Blobs)
- package.json, netlify.toml: tell Netlify how to run the functions
- Both scripts are already added to all 23 pages, just before </body>

## Steps (one time)
1. In Netlify, go to Site configuration > Environment variables. Add STATS_KEY and give it a long secret password.
   This is what you type to open /stats.
2. Deploy from Git (GitLab or GitHub) or with the Netlify CLI (`netlify deploy --prod`).
   Drag-and-drop deploys do NOT run functions. Without functions, the chatbot and banner still work, but nothing gets counted.
3. Open your site, click Accept, chat a little, then open /stats and enter your key.

## Email for chatbot leads
Leads are emailed to sktdesignsofficial@gmail.com through FormSubmit, the same service your contact form uses.
They also appear in /stats.

## Editing answers
Open assets/skt-assistant.js and change the KB (contact info) and INTENTS (questions and answers).
The "Questions the chatbot couldn't answer" list in /stats shows what to add next.
