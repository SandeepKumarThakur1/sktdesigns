/* SKT Assistant v2 — chat assistant for sktdesign.netlify.app
   Features: animated bot launcher + greeting teaser, live "online/away" status (IST),
   project cards from SKT_DATA, industry filter, step-by-step project brief (lead form)
   saved to /api/lead + emailed via FormSubmit, WhatsApp hand-off, chat kept across pages,
   restart, copy email, mobile full-screen, unanswered questions logged for improvement.
   Edit KB / INTENTS below to change answers. */
(function () {
  if (window.__sktAssistant) return; window.__sktAssistant = true;

  var KB = {
    email: "sktdesignsofficial@gmail.com", phone: "+91 83602 01942", tel: "+918360201942", waNum: "918360201942",
    linkedin: "https://www.linkedin.com/in/sandeepkumarthakur1", behance: "https://www.behance.net/sktdesigns",
    github: "https://github.com/SandeepKumarThakur1", resume: "/assets/Sandeep-Kumar-Web-Designer-Resume.pdf", resumeAts: "/assets/Sandeep-Kumar-Web-Designer-Resume-ATS.pdf"
  };
  var FALLBACK = [
    { slug: "asvayuk-technologies", title: "Asvayuk Technologies", industry: "IT Services" },
    { slug: "hkw-wealth", title: "HKW Wealth", industry: "Real Estate & Wealth Advisory" },
    { slug: "chattels-design", title: "Chattels Design", industry: "Interior Design" },
    { slug: "clevercat-d2c", title: "CleverCat for D2C", industry: "SaaS · E-commerce" },
    { slug: "aluminate-life", title: "Aluminate Life", industry: "Wellness E-commerce" },
    { slug: "clevercat", title: "CleverCat", industry: "SaaS · E-commerce" }
  ];
  function projects() { return (window.SKT_DATA && window.SKT_DATA.projects) || FALLBACK; }
  function wa(text) { return "https://wa.me/" + KB.waNum + "?text=" + encodeURIComponent(text); }
  function a(href, label, cls) { return '<a href="' + href + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "") + (cls ? ' class="' + cls + '"' : "") + ">" + label + "</a>"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function track(t, d) { try { window.SKTTrack && window.SKTTrack(t, d); } catch (e) {} }

  /* Online between 10:00 and 20:00 IST, Mon–Sat */
  function status() {
    try {
      var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", weekday: "short", hour12: false }).formatToParts(new Date());
      var h = +p.find(function (x) { return x.type === "hour"; }).value, d = p.find(function (x) { return x.type === "weekday"; }).value;
      return d !== "Sun" && h >= 10 && h < 20;
    } catch (e) { return true; }
  }

  function cards(list) {
    return '<div class="skt-cards" data-lenis-prevent>' + list.map(function (p) {
      return '<a class="skt-card" href="/work/' + esc(p.slug) + '.html"><span class="im"><img loading="lazy" alt="" src="/assets/img/work/' + esc(p.slug) + '-1.webp" onerror="this.remove()"></span><b>' + esc(p.title) + "</b><small>" + esc(p.industry) + "</small><em>View case study →</em></a>";
    }).join("") + "</div>";
  }

  var INDUSTRY = [
    { k: ["real estate", "property", "realty"], m: /real estate/i, n: "real estate" },
    { k: ["health", "clinic", "hospital", "medical", "doctor"], m: /health/i, n: "healthcare" },
    { k: ["hospitality", "restaurant", "bar", "lounge", "hotel", "cafe"], m: /hospitality/i, n: "hospitality" },
    { k: ["sport", "padel", "gym", "club"], m: /sport|fitness/i, n: "sports & fitness" },
    { k: ["interior", "decor", "furniture", "home"], m: /interior|decor/i, n: "interior & home decor" },
    { k: ["saas", "app", "software", "startup"], m: /saas/i, n: "SaaS" },
    { k: ["ai", "artificial", "tech company", "it company"], m: /\bai\b|it services/i, n: "AI & tech" },
    { k: ["pet", "dog", "cat food"], m: /pet/i, n: "pet" },
    { k: ["wellness", "fitness", "supplement"], m: /wellness|fitness/i, n: "wellness & fitness" },
    { k: ["grocery", "ecommerce", "e-commerce", "store", "shop", "d2c"], m: /e-commerce/i, n: "e-commerce" }
  ];

  var INTENTS = [
    { id: "hi", k: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening"], n: ["Services", "See projects", "Start a project"],
      r: function () { return "Hey! 👋 Good to see you. I can show you Sandeep's work, explain his services, or help you plan your project. What do you need?"; } },
    { id: "bot", k: ["are you a bot", "are you human", "are you real", "who are you", "your name"], n: ["Talk to Sandeep", "Services"],
      r: function () { return "I'm Sandeep's website assistant 🤖, a bot that knows his work inside out. For anything I can't answer, I'll connect you to Sandeep himself."; } },
    { id: "about", k: ["who is", "about", "sandeep", "yourself", "introduce", "skt", "designer", "developer", "freelancer"], n: ["See projects", "Tech stack", "Why choose Sandeep?"],
      r: function () { return "<b>Sandeep Kumar Thakur (SKT)</b> is an independent web developer &amp; UI/UX designer from India, working with clients worldwide. He designs <i>and</i> builds every site himself, with no templates. Each project starts from your audience, goals and story.<div class='skt-stats'><span><b>17+</b>projects</span><span><b>4</b>countries</span><span><b>14</b>industries</span></div>"; } },
    { id: "services", k: ["service", "offer", "what do you do", "what can you", "help with", "provide", "do you make", "can you build"], n: ["Start a project", "Pricing", "See projects"],
      r: function () { return "Four ways Sandeep can help:<ul><li><b>UI/UX design</b>: research, user flows, wireframes, high-fidelity UI, prototypes, app design, design systems</li><li><b>Web development</b>: HTML/CSS/JS, React/Next.js, WordPress/Elementor, Webflow, GSAP animation, fast and SEO-ready</li><li><b>E-commerce &amp; landing pages</b>: stores, product pages, checkout UX, lead forms/CRM, analytics &amp; GTM</li><li><b>Redesign &amp; support</b>: UX audits, redesigns, mobile/accessibility fixes, maintenance</li></ul>"; } },
    { id: "stack", k: ["skill", "tech", "stack", "tools", "technology", "figma", "react", "next", "tailwind", "gsap", "framework", "language"], n: ["See projects", "WordPress?", "Start a project"],
      r: function () { return "<b>Design:</b> Figma, prototyping, design systems, user research<br><b>Code:</b> HTML, CSS, JavaScript, React, Next.js, Tailwind, GSAP<br><b>Platforms:</b> WordPress/Elementor, Webflow, Shopify<br><b>Growth:</b> SEO, speed optimisation, GA4 &amp; Google Tag Manager"; } },
    { id: "cms", k: ["wordpress", "elementor", "webflow", "shopify", "cms", "edit myself", "update myself"], n: ["See projects", "Pricing", "Start a project"],
      r: function () { return "Yes, Sandeep builds on <b>WordPress</b>, <b>Webflow</b> and <b>Shopify</b>, so you can edit text and images yourself after launch. Need something custom? He also codes in React/Next.js."; } },
    { id: "ecom", k: ["ecommerce", "e-commerce", "online store", "sell online", "landing page", "checkout", "product page"], n: ["Start a project", "See e-commerce work"],
      r: function () { return "Online stores and landing pages are a big part of his work: product pages, checkout UX, lead forms and CRM, plus GA4 and GTM tracking so you can see what sells." + cards(projects().filter(function (p) { return /e-commerce/i.test(p.industry); }).slice(0, 6)); } },
    { id: "redesign", k: ["redesign", "fix", "maintain", "maintenance", "support", "existing site", "slow", "speed", "old website", "improve"], n: ["Start a project", "Pricing"],
      r: function () { return "Already have a site? Sandeep can audit the UX, redesign it, fix mobile and accessibility issues, speed it up and look after it month to month. Share the link in a brief and he'll tell you what he'd change."; } },
    { id: "seo", k: ["seo", "google ranking", "rank", "search engine", "traffic"], n: ["Start a project", "Services"],
      r: function () { return "Every build is SEO-ready: clean structure, fast loading, meta tags, schema, sitemap and GA4/GTM setup. That gives you a solid base for ranking on Google."; } },
    { id: "process", k: ["process", "how do you work", "steps", "workflow", "approach", "how does it work"], n: ["Start a project", "Timeline?"],
      r: function () { return "How a project runs:<ol class='skt-steps'><li><b>Discover</b>: goals, audience, story</li><li><b>Design</b>: wireframes, then polished UI you approve</li><li><b>Develop</b>: fast, responsive, SEO-ready build</li><li><b>Launch &amp; support</b>: go live, then keep improving</li></ol>"; } },
    { id: "why", k: ["why", "why choose", "count on", "different", "trust", "guarantee", "quality"], n: ["See projects", "Start a project"],
      r: function () { return "What you can count on:<ul><li>One person designs <i>and</i> builds it, so nothing gets lost in hand-offs</li><li>No templates; every site is made for your brand</li><li>Fast, mobile-first, SEO-ready builds</li><li>Replies within 1 day</li></ul>"; } },
    { id: "price", k: ["price", "cost", "budget", "rate", "charge", "quote", "fee", "how much", "pricing", "expensive", "cheap"], n: ["Get a quote", "Talk to Sandeep"],
      r: function () { return "Pricing depends on scope: number of pages, features, and whether you need design, build or both. The fastest way to a clear number is a 1-minute brief. Answer a few quick questions and Sandeep will reply with a quote within a day."; } },
    { id: "time", k: ["timeline", "how long", "duration", "deadline", "delivery", "weeks", "urgent", "asap", "timeline?"], n: ["Start a project", "Talk to Sandeep"],
      r: function () { return "A landing page is usually quickest, and a multi-page site or store takes longer. Mention your deadline in the brief and Sandeep will confirm a schedule."; } },
    { id: "hosting", k: ["hosting", "domain", "deploy", "server", "launch", "go live"], n: ["Start a project"],
      r: function () { return "Sandeep can handle launch end to end: connecting your domain, hosting (Netlify, Vercel or WordPress hosting), SSL, analytics and a final speed check."; } },
    { id: "contact", k: ["contact", "email", "phone", "call", "reach", "whatsapp", "hire", "talk to sandeep", "talk", "meeting", "book", "speak"], n: ["Start a project", "Copy email"],
      r: function () { return (status() ? "🟢 Sandeep is <b>online now</b>." : "🌙 Sandeep is away right now (he's on IST) and replies within 1 day.") + "<div class='skt-btns'>" + a(wa("Hi Sandeep, I found you on your website and I'd like to talk about a project."), "💬 WhatsApp", "skt-b pri") + a("mailto:" + KB.email, "✉️ Email", "skt-b") + a("tel:" + KB.tel, "📞 Call", "skt-b") + "</div><small class='skt-mute'>" + KB.email + " · " + KB.phone + "</small>"; } },
    { id: "available", k: ["available", "availability", "free now", "online", "taking projects", "open for work"], n: ["Start a project", "Talk to Sandeep"],
      r: function () { return (status() ? "🟢 Yes, Sandeep is online right now" : "🌙 He's offline at the moment, but he") + " is taking new projects. Send a brief and you'll hear back within 1 day."; } },
    { id: "resume", k: ["resume", "cv", "experience", "education", "qualification", "years", "job", "worked", "nxuniq", "career", "hire full time", "full-time", "role"], n: ["See projects", "Talk to Sandeep"],
      r: function () { return "<b>2.5+ years</b> designing and building live websites:<ul><li><b>Web Developer Executive</b>, Nxuniq · Apr 2026 – now (Bengaluru, hybrid)</li><li><b>Junior Web Designer</b>, Asvayuk Technologies · Feb 2024 – Mar 2026</li><li><b>Teaching Faculty</b>, SCI Computer Education · 2022 – 2023</li></ul>Diploma in Web Designing &amp; Development, B.A. (IGNOU, pursuing). Open to remote roles or on-site in Chandigarh Tricity.<div class='skt-btns'>" + a(KB.resume, "📄 Resume (PDF)", "skt-b pri") + a(KB.resumeAts, "ATS version", "skt-b") + "</div>"; } },
    { id: "social", k: ["linkedin", "behance", "github", "social", "pinterest", "instagram", "dribbble"], n: ["See projects"],
      r: function () { return "Find Sandeep online:<div class='skt-btns'>" + a(KB.linkedin, "LinkedIn", "skt-b") + a(KB.behance, "Behance", "skt-b") + a(KB.github, "GitHub", "skt-b") + "</div>"; } },
    { id: "where", k: ["where", "location", "based", "country", "india", "remote", "worldwide", "timezone"], n: ["Talk to Sandeep"],
      r: function () { return "Based in India 🇮🇳 (IST), working remotely with clients in India, Malaysia, the UAE and the USA."; } },
    { id: "industries", k: ["industr", "niche", "sector", "which business", "what kind of clients"], n: ["See projects"],
      r: function () { return "He's worked across 14 industries, including real estate, healthcare, hospitality, sports &amp; recreation, interior design, AI, SaaS, wellness, pet care and grocery e-commerce. Ask me for a specific one, like <i>“real estate projects”</i>."; } },
    { id: "privacy", k: ["cookie", "privacy", "data", "gdpr", "tracking"], n: ["Cookie settings"],
      r: function () { return "This site uses analytics cookies only if you accept them, and your data is never sold. You can change your choice any time." + "<div class='skt-btns'>" + a("/privacy.html", "Privacy policy", "skt-b") + "</div>"; } },
    { id: "thanks", k: ["thank", "thanks", "great", "awesome", "cool", "nice", "perfect", "bye", "ok"], n: ["Start a project", "See projects"],
      r: function () { return "Anytime! 😊 When you're ready, I can take a quick brief for Sandeep."; } }
  ];

  var DEFAULT_CHIPS = ["Services", "See projects", "Pricing", "Start a project", "Talk to Sandeep"];

  function answer(text) {
    var t = " " + text.toLowerCase().replace(/[?!.,]/g, " ") + " ";
    // a project by name
    var hit = projects().filter(function (p) { return t.indexOf(p.title.toLowerCase()) > -1 || t.indexOf(p.slug.replace(/-/g, " ")) > -1; });
    if (hit.length) return { html: "Here it is 👇" + cards(hit), n: ["See all projects", "Start a project"] };
    // projects / work, optionally by industry
    if (!/how (do|does) (you|it|this) work|\bwhy\b|process/.test(t) && /project|work|portfolio|case stud|client|example|sample|previous|built|show me/.test(t)) {
      for (var i = 0; i < INDUSTRY.length; i++) {
        var ind = INDUSTRY[i];
        if (ind.k.some(function (w) { return t.indexOf(" " + w) > -1; })) {
          var list = projects().filter(function (p) { return ind.m.test(p.industry); });
          if (list.length) return { html: "Here's Sandeep's " + ind.n + " work (" + list.length + "):" + cards(list), n: ["See all projects", "Start a project"] };
        }
      }
      var all = projects();
      return { html: "<b>" + all.length + " projects</b> across 4 countries. Swipe through 👉" + cards(all) + "<small class='skt-mute'>Tip: ask for an industry, like “healthcare projects”.</small>", n: ["Real estate projects", "E-commerce projects", "Start a project"] };
    }
    var best = null, score = 0;
    INTENTS.forEach(function (it) {
      var s = 0; it.k.forEach(function (w) { var re = new RegExp("(^|[^a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")); if (re.test(t)) s += w.length; });
      if (s > score) { score = s; best = it; }
    });
    if (best) return { html: best.r(), n: best.n };
    track("chat_unanswered", { q: text.slice(0, 200) });
    return { html: "Hmm, I'm not sure about that one. Sandeep can answer it directly:<div class='skt-btns'>" + a(wa("Hi Sandeep, I have a question: " + text), "💬 Ask on WhatsApp", "skt-b pri") + "</div>Or ask me about services, projects, pricing or the process.", n: DEFAULT_CHIPS };
  }

  /* ---------- Project brief flow ---------- */
  var FLOW = [
    { key: "type", q: "Great, let's plan it! 🚀 What do you need?", opts: ["New website", "Online store", "Landing page", "UI/UX or app design", "Redesign", "Something else"] },
    { key: "budget", q: "What budget do you have in mind?", opts: ["Under ₹25k", "₹25k–₹75k", "₹75k–₹2L", "₹2L+", "Not sure yet"] },
    { key: "timeline", q: "When do you need it?", opts: ["ASAP", "2–4 weeks", "1–2 months", "Flexible"] },
    { key: "name", q: "What's your name?", input: "Your name" },
    { key: "contact", q: "What's the best email or WhatsApp number to reach you?", input: "Email or phone number" },
    { key: "details", q: "Anything else? Your business, a website link, or ideas. (Optional)", input: "A few words about the project…", opts: ["Skip"] }
  ];
  var flow = null;

  function flowAsk() {
    var s = FLOW[flow.i];
    bot(s.q + "<small class='skt-mute'>Step " + (flow.i + 1) + " of " + FLOW.length + "</small>", (s.opts || []).concat(["Cancel"]), s.input);
  }
  function flowTake(v) {
    var s = FLOW[flow.i];
    if (/^cancel$/i.test(v)) { flow = null; save(); return bot("No problem, brief cancelled. Anything else I can help with?", DEFAULT_CHIPS); }
    if (s.key === "contact") {
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || v.replace(/[^\d]/g, "").length >= 8;
      if (!ok) return bot("Hmm, that doesn't look like an email or phone number. Could you check it?", ["Cancel"], s.input);
    }
    if (s.key === "name" && v.trim().length < 2) return bot("Please enter your name 🙂", ["Cancel"], s.input);
    flow.d[s.key] = /^skip$/i.test(v) ? "" : v.slice(0, 600);
    flow.i++;
    if (flow.i < FLOW.length) { save(); return flowAsk(); }
    var d = flow.d; flow = null;
    d.page = location.hostname + location.pathname; submitLead(d);
    var msg = "Hi Sandeep, I'm " + d.name + ".\nProject: " + d.type + "\nBudget: " + d.budget + "\nTimeline: " + d.timeline + (d.details ? "\nDetails: " + d.details : "") + "\nContact: " + d.contact;
    bot("✅ <b>Brief sent!</b> Thanks " + esc(d.name.split(" ")[0]) + ". Sandeep will reply within 1 day.<div class='skt-sum'><span>Project</span><b>" + esc(d.type) + "</b><span>Budget</span><b>" + esc(d.budget) + "</b><span>Timeline</span><b>" + esc(d.timeline) + "</b><span>Contact</span><b>" + esc(d.contact) + "</b></div>Want a faster reply? Send it on WhatsApp too:<div class='skt-btns'>" + a(wa(msg), "💬 Send on WhatsApp", "skt-b pri") + "</div>", ["See projects", "Thanks!"]);
    confetti();
  }
  function submitLead(d) {
    track("lead", { type: d.type, budget: d.budget });
    try { fetch((location.hostname === "sktdesign.netlify.app" ? "" : "https://sktdesign.netlify.app") + "/api/lead", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(d), keepalive: true }).catch(function () {}); } catch (e) {}
    try { /* Email to Sandeep via FormSubmit (same service as the contact form) */
      fetch("https://formsubmit.co/ajax/" + KB.email, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "New project brief from website chatbot: " + d.name, _template: "table", _captcha: "false", Name: d.name, Contact: d.contact, Project: d.type, Budget: d.budget, Timeline: d.timeline, Details: d.details || "-", Page: d.page }) }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- UI ---------- */
  var BOT_SVG = '<svg class="skt-bot" viewBox="0 0 64 64" aria-hidden="true"><g class="ant"><line x1="32" y1="9" x2="32" y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="7" r="4" class="bulb"/></g><rect x="10" y="16" width="44" height="36" rx="14" fill="currentColor"/><rect x="16" y="23" width="32" height="20" rx="9" class="face"/><g class="eyes"><rect x="22" y="28" width="6" height="9" rx="3" class="eye"/><rect x="36" y="28" width="6" height="9" rx="3" class="eye"/></g><path d="M27 40.5q5 3 10 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" class="mouth"/><rect x="5" y="29" width="5" height="10" rx="2.5" fill="currentColor"/><rect x="54" y="29" width="5" height="10" rx="2.5" fill="currentColor"/></svg>';

  var css = "\
html.nx-js:not(.nx-ready) #sktl{opacity:0;pointer-events:none}\
#sktl{position:fixed;right:22px;bottom:22px;z-index:99998;font-family:Manrope,system-ui,sans-serif;transition:opacity .3s}\
html.skc-on #sktl{opacity:0;pointer-events:none}@media(min-width:521px){html.skc-on #sktl{opacity:1;pointer-events:auto}}\
#sktl .fab{position:relative;width:64px;height:64px;border-radius:22px;border:0;cursor:pointer;color:#fff;background:linear-gradient(145deg,#FF3D5E,#E21E34 55%,#B3142A);box-shadow:0 14px 34px rgba(226,30,52,.45),inset 0 1px 0 rgba(255,255,255,.25);display:grid;place-items:center;transition:transform .35s cubic-bezier(.3,1.5,.5,1),border-radius .35s;animation:sktFloat 3.2s ease-in-out infinite}\
#sktl .fab:hover{transform:scale(1.08) rotate(-4deg)}\
#sktl .fab:focus-visible{outline:3px solid #fff;outline-offset:3px}\
#sktl .fab .skt-bot{width:40px;height:40px;color:#fff;transition:transform .35s,opacity .25s}\
#sktl .fab .x{position:absolute;width:24px;height:24px;opacity:0;transform:rotate(-90deg) scale(.5);transition:.35s}\
#sktl.open .fab{border-radius:50%;animation:none}#sktl.open .fab .skt-bot{opacity:0;transform:scale(.4) rotate(90deg)}#sktl.open .fab .x{opacity:1;transform:none}\
#sktl .ring{position:absolute;inset:0;border-radius:22px;border:2px solid #E21E34;animation:sktRing 2.6s ease-out infinite;pointer-events:none}#sktl .ring.r2{animation-delay:1.3s}#sktl.open .ring{display:none}\
#sktl .badge{position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;border-radius:11px;background:#fff;color:#E21E34;font:800 12px/22px Manrope,sans-serif;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.3);transform:scale(0);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}#sktl.unread .badge{transform:scale(1)}\
.skt-bot .face{fill:#14141A}.skt-bot .eye{fill:#fff;transform-box:fill-box;transform-origin:center;animation:sktBlink 4.5s infinite}.skt-bot .eyes{animation:sktLook 7s ease-in-out infinite}.skt-bot .bulb{fill:#FFD166;animation:sktBulb 1.6s ease-in-out infinite}.skt-bot .ant{transform-origin:32px 16px;animation:sktAnt 3.2s ease-in-out infinite}\
#sktl .teaser{position:absolute;right:76px;bottom:8px;width:max-content;max-width:240px;background:#fff;color:#0B0B0C;border-radius:16px 16px 4px 16px;padding:12px 30px 12px 14px;font-size:14px;line-height:1.4;box-shadow:0 14px 40px rgba(0,0,0,.35);opacity:0;transform:translateX(10px) scale(.9);transform-origin:right bottom;pointer-events:none;transition:.35s cubic-bezier(.3,1.4,.5,1);cursor:pointer}\
#sktl .teaser b{display:block;font-size:14.5px}#sktl.tease .teaser{opacity:1;transform:none;pointer-events:auto}\
#sktl .teaser button{position:absolute;top:4px;right:4px;border:0;background:none;font-size:18px;line-height:1;color:#6F6F76;cursor:pointer;padding:4px 7px}\
#sktb{position:fixed;right:22px;bottom:100px;width:392px;max-width:calc(100vw - 28px);height:600px;max-height:calc(100vh - 124px);background:#0B0B0C;color:#ECECEE;border:1px solid #242428;border-radius:24px;display:flex;flex-direction:column;overflow:hidden;z-index:99999;font:14.5px/1.55 Manrope,system-ui,-apple-system,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.6);opacity:0;transform:translateY(18px) scale(.96);transform-origin:bottom right;pointer-events:none;transition:.3s cubic-bezier(.2,.9,.3,1.1)}\
#sktb.open{opacity:1;transform:none;pointer-events:auto}\
#sktb .hd{position:relative;display:flex;align-items:center;gap:12px;padding:16px 14px 16px 16px;background:radial-gradient(120% 140% at 0 0,#3a0d16 0,#131315 60%);border-bottom:1px solid #242428}\
#sktb .av{position:relative;width:44px;height:44px;border-radius:15px;background:linear-gradient(145deg,#FF3D5E,#E21E34);display:grid;place-items:center;flex:none}#sktb .av .skt-bot{width:30px;height:30px;color:#fff}\
#sktb .av i{position:absolute;right:-3px;bottom:-3px;width:13px;height:13px;border-radius:50%;background:#3DDC84;border:2.5px solid #131315}#sktb .av i.away{background:#F5A524}\
#sktb .hd b{display:block;font:700 16px/1.2 'Bricolage Grotesque',Manrope,sans-serif;letter-spacing:-.01em}#sktb .hd small{color:#9B9BA3;font-size:12.5px}\
#sktb .hd .act{margin-left:auto;display:flex;gap:2px}#sktb .hd .act button{width:36px;height:36px;border-radius:10px;border:0;background:none;color:#9B9BA3;cursor:pointer;display:grid;place-items:center}#sktb .hd .act button:hover{background:#1f1f23;color:#fff}\
#sktb .ms{flex:1;overflow-y:auto;padding:18px 14px 8px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;scroll-behavior:smooth}\
#sktb .ms::-webkit-scrollbar{width:6px}#sktb .ms::-webkit-scrollbar-thumb{background:#2a2a2e;border-radius:3px}\
.skt-row{display:flex;gap:8px;align-items:flex-end;animation:sktIn .32s cubic-bezier(.2,.9,.3,1.2)}.skt-row.me{justify-content:flex-end}\
.skt-row .mini{width:26px;height:26px;border-radius:9px;background:#E21E34;display:grid;place-items:center;flex:none}.skt-row .mini .skt-bot{width:19px;height:19px;color:#fff}\
.skt-m{max-width:84%;padding:10px 13px;border-radius:16px;overflow-wrap:anywhere}\
.skt-row.bot .skt-m{background:#17171A;border:1px solid #232327;border-bottom-left-radius:5px}\
.skt-row.me .skt-m{background:#E21E34;color:#fff;border-bottom-right-radius:5px}\
.skt-m ul,.skt-m ol{margin:6px 0 2px;padding-left:18px}.skt-m li{margin:4px 0}.skt-m a{color:#FF6B7F}\
.skt-mute{display:block;color:#6F6F76;font-size:12px;margin-top:6px}\
.skt-stats{display:flex;gap:6px;margin-top:10px}.skt-stats span{flex:1;background:#0B0B0C;border:1px solid #242428;border-radius:10px;padding:6px;text-align:center;font-size:11.5px;color:#9B9BA3}.skt-stats b{display:block;color:#FF3D5E;font:700 18px/1.1 'Bricolage Grotesque',sans-serif}\
.skt-steps{counter-reset:s;list-style:none;padding:0!important}.skt-steps li{counter-increment:s;position:relative;padding-left:30px}.skt-steps li:before{content:counter(s);position:absolute;left:0;top:1px;width:21px;height:21px;border-radius:50%;background:#E21E34;color:#fff;font-size:11.5px;font-weight:800;display:grid;place-items:center}\
.skt-btns{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 2px}.skt-b{display:inline-flex;align-items:center;gap:4px;padding:8px 13px;border-radius:999px;border:1px solid #34343A;color:#ECECEE!important;text-decoration:none;font-weight:600;font-size:13px;transition:.2s}.skt-b:hover{border-color:#9B9BA3}.skt-b.pri{background:#E21E34;border-color:#E21E34;color:#fff!important}.skt-b.pri:hover{background:#FF3D5E}\
.skt-sum{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:10px 0;padding:10px 12px;background:#0B0B0C;border:1px solid #242428;border-radius:12px;font-size:13px}.skt-sum span{color:#6F6F76}\
.skt-cards{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:10px -4px 2px;padding:0 4px 6px}.skt-cards::-webkit-scrollbar{height:4px}.skt-cards::-webkit-scrollbar-thumb{background:#34343A;border-radius:2px}\
.skt-card{flex:0 0 172px;scroll-snap-align:start;background:#0B0B0C;border:1px solid #242428;border-radius:14px;overflow:hidden;text-decoration:none;color:#ECECEE!important;display:flex;flex-direction:column;transition:border-color .2s,transform .2s}.skt-card:hover{border-color:#E21E34;transform:translateY(-2px)}\
.skt-card .im{display:block;height:96px;background:linear-gradient(135deg,#2a0b12,#E21E34);overflow:hidden}.skt-card img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}.skt-card:hover img{transform:scale(1.06)}\
.skt-card b{padding:8px 10px 0;font-size:13.5px;line-height:1.25}.skt-card small{padding:2px 10px;color:#9B9BA3;font-size:11.5px}.skt-card em{padding:4px 10px 10px;margin-top:auto;font-style:normal;color:#FF3D5E;font-size:12px;font-weight:700}\
.skt-typing .skt-m{display:flex;gap:4px;padding:14px 15px}.skt-typing i{width:7px;height:7px;border-radius:50%;background:#6F6F76;animation:sktDot 1.1s infinite}.skt-typing i:nth-child(2){animation-delay:.15s}.skt-typing i:nth-child(3){animation-delay:.3s}\
#sktb .chips{display:flex;gap:6px;overflow-x:auto;padding:4px 14px 10px;scrollbar-width:none}#sktb .chips::-webkit-scrollbar{display:none}\
#sktb .chips button{flex:none;background:#131315;border:1px solid #2a2a2e;color:#D8D8DD;border-radius:999px;padding:8px 13px;font:600 13px Manrope,sans-serif;cursor:pointer;transition:.2s;animation:sktIn .3s both}#sktb .chips button:hover{border-color:#E21E34;color:#fff;background:#1d0d10}\
#sktb form{display:flex;gap:8px;padding:12px;border-top:1px solid #1d1d20;background:#0f0f11}\
#sktb form input{flex:1;min-width:0;background:#17171A;border:1px solid #2a2a2e;color:#fff;border-radius:14px;padding:12px 14px;font:16px Manrope,sans-serif;outline:none;transition:border-color .2s}#sktb form input:focus{border-color:#E21E34}\
#sktb form button{width:48px;border:0;border-radius:14px;background:#E21E34;color:#fff;cursor:pointer;display:grid;place-items:center;transition:.2s}#sktb form button:hover{background:#FF3D5E;transform:translateX(2px)}\
#sktb .ft{text-align:center;font-size:11px;color:#4f4f56;padding:0 0 8px;background:#0f0f11}\
.skt-cf{position:absolute;inset:0;pointer-events:none;overflow:hidden}.skt-cf i{position:absolute;top:-10px;width:7px;height:11px;border-radius:2px;animation:sktFall 1.6s ease-in forwards}\
@keyframes sktIn{from{opacity:0;transform:translateY(8px)}}@keyframes sktDot{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}\
@keyframes sktFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes sktRing{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.55);opacity:0}}\
@keyframes sktBlink{0%,44%,48%,100%{transform:scaleY(1)}46%{transform:scaleY(.1)}}@keyframes sktLook{0%,30%,100%{transform:translateX(0)}38%,52%{transform:translateX(-2.5px)}60%,72%{transform:translateX(2.5px)}}\
@keyframes sktBulb{0%,100%{opacity:1}50%{opacity:.45}}@keyframes sktAnt{0%,100%{transform:rotate(0)}25%{transform:rotate(-10deg)}75%{transform:rotate(10deg)}}\
@keyframes sktFall{to{transform:translateY(620px) rotate(540deg);opacity:0}}\
@media(max-width:520px){#sktb{right:0;bottom:0;width:100vw;max-width:none;height:100%;max-height:none;border-radius:0;border:0}#sktl.open{display:none}#sktl{right:16px;bottom:16px}#sktl .teaser{max-width:200px}}\
@media(prefers-reduced-motion:reduce){#sktl *,#sktb *,#sktl .fab,#sktb{animation:none!important;transition:none!important}}";

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var L = document.createElement("div"); L.id = "sktl";
  L.innerHTML = '<div class="teaser" role="button" tabindex="0"><b>👋 Hi! Planning a website?</b>I can show you work, prices and more.<button aria-label="Dismiss">×</button></div>' +
    '<button class="fab" aria-label="Open chat with Sandeep\'s assistant" aria-expanded="false"><span class="ring"></span><span class="ring r2"></span>' + BOT_SVG +
    '<svg class="x" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="badge">1</span></button>';

  var B = document.createElement("div"); B.id = "sktb"; B.setAttribute("role", "dialog"); B.setAttribute("aria-label", "Chat with SKT Assistant");
  B.innerHTML = '<div class="hd"><div class="av">' + BOT_SVG + '<i></i></div><div><b>SKT Assistant</b><small class="stt"></small></div><div class="act">' +
    '<button class="rs" title="Start over" aria-label="Start over"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>' +
    '<button class="cl" title="Close" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>' +
    '<div class="ms" data-lenis-prevent aria-live="polite"></div><div class="chips"></div>' +
    '<form><input aria-label="Message" autocomplete="off" maxlength="600"><button type="submit" aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '<div class="ft">SKT Assistant · replies within 1 day from Sandeep</div>';

  function mount() { document.body.appendChild(L); document.body.appendChild(B); start(); }

  var ms, chipsEl, input, log = [];
  var PH = "Ask about services, projects, pricing…";

  function save() { try { sessionStorage.setItem("skt_chat", JSON.stringify({ log: log.slice(-60), flow: flow })); } catch (e) {} }
  function row(html, who, anim) {
    var r = document.createElement("div"); r.className = "skt-row " + who; if (!anim) r.style.animation = "none";
    r.innerHTML = (who === "bot" ? '<span class="mini">' + BOT_SVG + "</span>" : "") + '<div class="skt-m">' + html + "</div>";
    ms.appendChild(r); ms.scrollTop = ms.scrollHeight;
  }
  function chips(list) {
    chipsEl.innerHTML = "";
    (list || []).forEach(function (c, i) { var b = document.createElement("button"); b.type = "button"; b.textContent = c; b.style.animationDelay = i * 40 + "ms"; b.onclick = function () { send(c); }; chipsEl.appendChild(b); });
  }
  function bot(html, next, ph) {
    var t = document.createElement("div"); t.className = "skt-row bot skt-typing"; t.innerHTML = '<span class="mini">' + BOT_SVG + '</span><div class="skt-m"><i></i><i></i><i></i></div>';
    ms.appendChild(t); ms.scrollTop = ms.scrollHeight; chips([]);
    setTimeout(function () {
      t.remove(); row(html, "bot", true); log.push({ w: "bot", h: html }); chips(next || DEFAULT_CHIPS); input.placeholder = ph || PH; save();
      if (!B.classList.contains("open")) L.classList.add("unread");
    }, Math.min(1100, 380 + html.length * 0.6));
  }

  var counted = false;
  function send(text) {
    text = (text || "").trim(); if (!text) return;
    row(esc(text), "me", true); log.push({ w: "me", h: esc(text) }); input.value = "";
    if (!counted) { counted = true; track("chat_msg"); }
    if (flow) return flowTake(text);
    var low = text.toLowerCase();
    if (/^(start a project|get a quote|start brief|hire)/.test(low) || /\b(start|begin) (a |my )?project\b|need a website|want a website|build my website/.test(low)) { flow = { i: 0, d: {} }; save(); return flowAsk(); }
    if (low === "copy email") { try { navigator.clipboard.writeText(KB.email); } catch (e) {} return bot("📋 Copied: <b>" + KB.email + "</b>", ["Start a project", "See projects"]); }
    if (low === "cookie settings") { if (window.SKTConsent) { toggle(false); window.SKTConsent.open(); } return bot("Opened your cookie settings 👍", DEFAULT_CHIPS); }
    if (low === "see all projects" || low === "see e-commerce work") text = low === "see all projects" ? "projects" : "e-commerce projects";
    var r = answer(text); bot(r.html, r.n);
  }

  function greet() {
    var h = +new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false }).format(new Date());
    var g = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    var onWork = /\/work\/([^\/.]+)/.exec(location.pathname), p = onWork && projects().find(function (x) { return x.slug === onWork[1]; });
    var html = g + "! 👋 I'm <b>Sandeep's assistant</b>." + (p ? " Liking the <b>" + esc(p.title) + "</b> project? I can tell you how Sandeep could build something similar for you." : " I can show you his work, explain services and prices, or send him your project brief.");
    bot(html, p ? ["Start a project", "See similar projects", "Pricing"] : DEFAULT_CHIPS);
  }

  function setStatus() { var on = status(); B.querySelector(".stt").textContent = on ? "Online · Sandeep replies fast" : "Away · replies within 1 day"; B.querySelector(".av i").className = on ? "" : "away"; }

  function toggle(open) {
    B.classList.toggle("open", open); L.classList.toggle("open", open); L.classList.remove("tease");
    L.querySelector(".fab").setAttribute("aria-expanded", open);
    if (open) {
      L.classList.remove("unread"); setStatus(); try { sessionStorage.setItem("skt_teased", "1"); } catch (e) {}
      if (!log.length) greet();
      if (!window.__sktOpened) { window.__sktOpened = true; track("chat_open"); }
      if (innerWidth > 520) setTimeout(function () { input.focus(); }, 250);
      ms.scrollTop = ms.scrollHeight;
    }
    try { sessionStorage.setItem("skt_open", open ? "1" : "0"); } catch (e) {}
  }

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = document.createElement("div"); c.className = "skt-cf"; var col = ["#E21E34", "#FF3D5E", "#FFD166", "#fff", "#7038E2"];
    for (var i = 0; i < 40; i++) { var p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = col[i % 5]; p.style.animationDelay = Math.random() * 0.4 + "s"; p.style.animationDuration = 1.2 + Math.random() + "s"; c.appendChild(p); }
    B.appendChild(c); setTimeout(function () { c.remove(); }, 2800);
  }

  function start() {
    ms = B.querySelector(".ms"); chipsEl = B.querySelector(".chips"); input = B.querySelector("input"); input.placeholder = PH;
    try { var s = JSON.parse(sessionStorage.getItem("skt_chat") || "null"); if (s) { log = s.log || []; flow = s.flow || null; log.forEach(function (m) { row(m.h, m.w, false); }); } } catch (e) {}
    if (log.length) { if (flow) { var f = FLOW[flow.i]; chips((f.opts || []).concat(["Cancel"])); input.placeholder = f.input || PH; } else chips(DEFAULT_CHIPS); }
    L.querySelector(".fab").onclick = function () { toggle(!B.classList.contains("open")); };
    L.querySelector(".teaser").onclick = function (e) { if (e.target.tagName === "BUTTON") { L.classList.remove("tease"); try { sessionStorage.setItem("skt_teased", "1"); } catch (x) {} e.stopPropagation(); return; } toggle(true); };
    B.querySelector(".cl").onclick = function () { toggle(false); };
    B.querySelector(".rs").onclick = function () { log = []; flow = null; ms.innerHTML = ""; save(); greet(); };
    B.querySelector("form").onsubmit = function (e) { e.preventDefault(); send(input.value); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && B.classList.contains("open")) toggle(false); });
    var teased = false; try { teased = sessionStorage.getItem("skt_teased") === "1"; if (sessionStorage.getItem("skt_open") === "1" && innerWidth > 520) toggle(true); } catch (e) {}
    if (!teased) (window.SKTWhenReady || function (f) { f(); })(function () { setTimeout(function () { if (!B.classList.contains("open")) { L.classList.add("tease", "unread"); } }, 6000); });
  }

  /* "See similar projects" chip on case-study pages */
  var _answer = answer;
  answer = function (text) {
    if (/see similar projects/i.test(text)) {
      var m = /\/work\/([^\/.]+)/.exec(location.pathname), p = m && projects().find(function (x) { return x.slug === m[1]; });
      if (p) { var key = p.industry.split(/[ ·&]/)[0]; var list = projects().filter(function (x) { return x.slug !== p.slug && x.industry.indexOf(key) > -1; }); if (!list.length) list = projects().filter(function (x) { return x.slug !== p.slug; }).slice(0, 6); return { html: "More like " + esc(p.title) + ":" + cards(list), n: ["Start a project", "See all projects"] }; }
    }
    return _answer(text);
  };
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
