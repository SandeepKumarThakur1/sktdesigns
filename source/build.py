"""Generate the SKT portfolio site.
usage: python3 build.py <out_dir>
Content: data/projects.json (all 17 projects) + copy below (from sktdesign.netlify.app).
"""
import json, shutil, sys, html
from pathlib import Path

HERE = Path(__file__).parent
OUT = Path(sys.argv[1])
P = json.loads((HERE / "data/projects.json").read_text())
E = html.escape

EMAIL = "sktdesignsofficial@gmail.com"
PHONE = "+91 83602 01942"
TEL = "+918360201942"
WA = "https://wa.me/918360201942"
SOCIAL = [("LinkedIn", "https://www.linkedin.com/in/sandeepkumarthakur1"), ("Behance", "https://www.behance.net/sktdesigns"),
          ("GitHub", "https://github.com/SandeepKumarThakur1"), ("Pinterest", "https://in.pinterest.com/sktdesignsofficial/")]
RESUME = "Sandeep-Kumar-Web-Designer-Resume.pdf"
YEAR = 2026

CATS = [("all", "All"), ("realestate", "Real Estate"), ("ecommerce", "E-commerce"), ("business", "Business & Services"), ("tech", "Tech & SaaS")]
CAT_NAME = dict(CATS)
INDUSTRIES = sorted({p["industry"] for p in P})
COUNTRIES = sorted({p["country"] for p in P if p["country"] != "Global"})
LIGHT = {"#F5F0E8"}

ARROW = '<svg class="arrow" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6"/></svg>'
ARROW_L = '<svg width="20" height="20" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6"/></svg>'

SERVICES = [
    ("UI/UX Design", "Research-led interfaces", "Interfaces that feel effortless. I start with your users, map clear journeys, then polish every screen until it looks and feels premium.",
     ["User research", "User flows", "Wireframes", "High-fidelity UI", "Clickable prototypes", "Mobile app design", "Design systems"],
     "Startups shaping a product, brands planning a new website, apps that confuse users.",
     "Figma files, a clickable prototype and a reusable component library.", "Figma · FigJam · Adobe XD · Photoshop"),
    ("Web Development", "Fast, responsive builds", "Fast, responsive, SEO-friendly websites built with clean code and smooth, purposeful animation, so they're pixel-true to the design and easy to grow.",
     ["HTML, CSS & JavaScript", "React / Next.js", "WordPress & Elementor", "Webflow", "Custom animation (GSAP)", "Speed optimisation", "SEO-ready build"],
     "Businesses that need a professional site, agencies needing a reliable dev partner.",
     "A live, tested website with analytics, basic SEO and a handover walkthrough.", "VS Code · React · WordPress · Webflow · GSAP"),
    ("E-commerce & Landing Pages", "Pages built to convert", "Stores and campaign pages designed to convert, with clear messaging, strong calls to action, trust signals and a smooth checkout.",
     ["Landing pages", "Online stores", "Product pages", "Checkout UX", "Lead forms & CRM", "Analytics & GTM setup"],
     "Brands selling online, ad campaigns that need a high-converting page, lead-gen businesses.",
     "A store or landing page with tracking set up, ready for ads and launch.", "Shopify · WooCommerce · GA4 · GTM"),
    ("Redesign & Support", "Refresh & keep it running", "Give an outdated website a fresh, modern look, then keep it fast, secure and up to date after launch.",
     ["UX audit", "Visual redesign", "Mobile fixes", "Accessibility fixes", "Content updates", "Ongoing maintenance"],
     "Sites that look dated, load slowly, break on mobile or don't bring enquiries.",
     "An audit report, a redesigned site and an optional monthly care plan.", "Lighthouse · Hotjar · Figma · WordPress"),
]
PROCESS = [("Discover", "We talk about your goals, audience and ideas. I research your market and agree what success looks like."),
           ("Design", "Wireframes first, then polished UI and a clickable prototype — refined together until it feels right."),
           ("Develop", "I turn the approved design into a fast, responsive, SEO-friendly website that's pixel-perfect on every screen."),
           ("Launch & support", "Testing, launch and handover. I stay around after go-live for updates, support and improvements.")]
SKILLS = ["UI/UX Design", "Web Design", "Figma", "Prototyping", "Design Systems", "Wireframes", "User Research", "Mobile Apps"]
TECH = ["HTML", "CSS", "JavaScript", "React", "Next.js", "WordPress", "Webflow", "Shopify", "Tailwind", "GSAP", "Responsive", "SEO"]
TOOLKIT = ["Figma", "Adobe XD", "Photoshop", "Illustrator", "HTML5", "CSS3 / SASS", "Tailwind CSS", "JavaScript", "React", "Next.js", "WordPress", "Webflow", "Shopify", "GSAP", "Git & GitHub", "Responsive design"]
TRACKING = {"Google Tag Manager", "Meta Pixel", "LinkedIn Insight Tag", "PixelYourSite"}
BOOKING = {"Hudle booking", "Playtomic booking"}
HOSTING = {"Netlify", "Vercel"}


LOGO_BODY = ('<circle cx="256" cy="256" r="256" fill="#E21E34"/><path d="M256 256H512A256 256 0 0 1 256 512Z" fill="#7038E2"/>'
             '<path d="M104 104L408 408M408 104L104 408" stroke="#F8D9A6" stroke-width="13" stroke-linecap="round"/>'
             '<path d="M256 112C264 214 298 248 400 256C298 264 264 298 256 400C248 298 214 264 112 256C214 248 248 214 256 112Z" fill="#F3EFE7"/><circle cx="256" cy="256" r="23" fill="#E21E34"/>')
LOGO_FILE = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{LOGO_BODY}</svg>'


def logo(cls=""):
    """The original SKT mark (red #E21E34), animated like the live site: disc pops, violet quarter sweeps in and
    keeps turning, X rays draw and pulse, star spins in and breathes, dot pops. Navbar only (+ favicon file)."""
    return (f'<svg class="skt-logo lm {cls}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">'
            '<circle class="lm-disc" cx="32" cy="32" r="32" fill="#E21E34"/>'
            '<path class="lm-q" d="M32 32H64A32 32 0 0 1 32 64Z" fill="#7038E2"/>'
            '<path class="lm-x" d="M13 13L51 51M51 13L13 51" stroke="#F8D9A6" stroke-width="1.6" stroke-linecap="round"/>'
            '<path class="lm-star" d="M32 14C33.2 26.5 37.5 30.8 50 32C37.5 33.2 33.2 37.5 32 50C30.8 37.5 26.5 33.2 14 32C26.5 30.8 30.8 26.5 32 14Z" fill="#F5F0E8"/>'
            '<circle class="lm-dot" cx="32" cy="32" r="3" fill="#E21E34"/></svg>')


def photos(p):
    """Up to three cover photos for a project: assets/img/work/<slug>-1..3.webp."""
    return [f"assets/img/work/{p['slug']}-{n}.webp" for n in (1, 2, 3) if (HERE / f"src/assets/img/work/{p['slug']}-{n}.webp").exists()]


def photo(p):
    ph = photos(p)
    return ph[0] if ph else None


def domain(u):
    return u.split("//", 1)[-1].rstrip("/")


def accent(p):
    c = p["c2"]
    if c in LIGHT or c == p["c1"]:
        return "#0B0B0C" if p["c1"] in ("#E21E34", "#FF3D5E") else "#E21E34"
    return c


def cover(p, extra="", big=False):
    """Image-only cover: 2–3 photos that slide (no text on top, nothing cropped by a mock frame)."""
    if p.get("shot"):
        imgs = [p["shot"]]
    else:
        imgs = photos(p)
    if not imgs:
        return f'<div class="cover {extra}" style="--c1:{p["c1"]}"></div>'
    pics = "".join(f'<img src="{{R}}{E(src)}" alt="{E(p["title"])} — photo {n+1}"{" class=on" if n == 0 else ""} loading="lazy" decoding="async">' for n, src in enumerate(imgs))
    dots = f'<span class="cv-dots" aria-hidden="true">{"".join("<i></i>" for _ in imgs)}</span>' if len(imgs) > 1 else ""
    arrows = ('<span class="cv-nav"><button type="button" class="cv-prev" aria-label="Previous photo"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2L4 7l5 5"/></svg></button>'
              '<button type="button" class="cv-next" aria-label="Next photo"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 2l5 5-5 5"/></svg></button></span>') if big and len(imgs) > 1 else ""
    return f'<div class="cover {extra}" style="--c1:{p["c1"]}" data-cover data-reveal><div class="cv-imgs">{pics}</div>{dots}{arrows}</div>'


def head(title, desc, R, search=None):
    s = f'<meta name="claude:search" content="{E(search)}">\n' if search else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
{s}<meta name="description" content="{E(desc)}">
<meta name="theme-color" content="#0B0B0C">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<link rel="icon" href="{R}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{R}assets/apple-touch-icon.png">
<link rel="preload" href="{R}assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add("nx-js")</script>
<link rel="stylesheet" href="{R}assets/site.css">
<link rel="stylesheet" href="{R}assets/motion.css">
<script src="{R}assets/data.js" defer></script>
<script src="{R}assets/lenis.min.js" defer></script>
<script src="{R}assets/skt.js" defer></script>
</head>
"""


def header(R, active):
    links = [("work.html", "Work"), ("services.html", "Services"), ("about.html", "About"), ("contact.html", "Contact")]
    nl = "".join(f'<a href="{R}{h}"{" aria-current=\"page\"" if t == active else ""}>{t}</a>' for h, t in links)
    return f"""<a class="skip" href="#main">Skip to content</a>
<header class="site"><nav aria-label="Main">
  <a class="brand" href="{R}index.html" aria-label="SKT — home">{logo("brand-logo")}<span>SKT<b>.</b></span><small>Sandeep K. Thakur</small></a>
  <div class="navlinks">{nl}</div>
  <a class="btn btn-white btn-sm nav-cv" href="{RESUME}" target="_blank" rel="noopener" data-mag><span class="ic"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 2v8M3.5 6.5L7 10l3.5-3.5M2 12.5h10"/></svg></span>Resume</a>
</nav></header>
"""


def footer(R):
    needs = ["UI/UX Design", "Website", "E-commerce", "Landing page", "Redesign", "Support"]
    cases = "".join(f'<a href="{R}work/{p["slug"]}.html">{E(p["title"])}</a>' for p in P[:6])
    soc = "".join(f'<a href="{u}" target="_blank" rel="noopener">{n} ↗</a>' for n, u in SOCIAL)
    return f"""<footer class="site" id="footer"><div class="wrap">
  <div class="f-top">
    <div data-fade><div class="label">( Start something )</div><h2 class="f-big">Have an idea?<br><span class="dim">Let’s build it.</span></h2></div>
    <div class="brief" data-fade>
      <div style="display:flex;justify-content:space-between;gap:12px"><span class="label">What do you need?</span><span class="label red">Pick any</span></div>
      <div class="brief-chips" role="group" aria-label="What do you need?">{''.join(f'<button type="button" class="need" aria-pressed="false">+ {n}</button>' for n in needs)}</div>
      <a class="brief-send" href="mailto:{EMAIL}"><span>Just say hello</span><span class="sq">{ARROW}</span></a>
      <p class="label" style="margin-top:12px;text-transform:none;letter-spacing:0;font-size:13px">Opens your email to {EMAIL} with your brief filled in.</p>
    </div>
  </div>
  <div class="f-info" data-stagger>
    <nav class="f-col big" aria-label="Footer"><span class="label">Pages</span><a href="{R}index.html">Home</a><a href="{R}work.html">Work</a><a href="{R}services.html">Services</a><a href="{R}about.html">About</a><a href="{R}contact.html">Contact</a></nav>
    <nav class="f-col" aria-label="Case studies"><span class="label">Case studies</span>{cases}<a href="{R}work.html">All {len(P)} projects →</a></nav>
    <div class="f-col"><span class="label">Contact</span><a href="mailto:{EMAIL}">{EMAIL}</a><a href="tel:{TEL}">{PHONE}</a><a href="{WA}" target="_blank" rel="noopener">WhatsApp ↗</a>{soc}<a href="{RESUME}" target="_blank" rel="noopener">Resume / CV ↗</a></div>
    <div class="clock-card"><span class="label" style="display:flex;align-items:center;gap:8px"><span class="pulse"></span>Live from India</span><span><span class="clk" data-clock>--:--</span><span class="label" style="display:block;margin-top:8px;text-transform:none;letter-spacing:0" data-clock="day">IST</span></span><span style="font-size:14px;color:var(--g-300)" data-mood>Usually replies within one business day.</span></div>
  </div>
  <div class="f-word" aria-hidden="true">SKT.</div>
  <div class="f-bottom label"><span>© {YEAR} Sandeep Kumar Thakur. All rights reserved.</span><span>Design. Build. Launch.</span><a href="#main">Back to top ↑</a></div>
</div></footer>
"""


def page(path, title, desc, active, main, R="", search=None):
    doc = head(title, desc, R, search) + f'<body data-root="{R}">\n' + header(R, active) + f'<main id="main">\n{main}\n</main>\n' + footer(R) + "</body>\n</html>\n"
    doc = doc.replace("{R}", R)
    (OUT / path).parent.mkdir(parents=True, exist_ok=True)
    (OUT / path).write_text(doc, encoding="utf-8")
    print("wrote", path)


def svc_cards(R):
    out = []
    for i, (t, sub, d, inc, *_r) in enumerate(SERVICES):
        red = " red" if i == 3 else ""
        out.append(f"""<a class="svc{red}" href="{R}services.html#svc-{i+1}" data-cursor="Explore">
  <div><span class="num">0{i+1}</span><div class="svc-title" data-split>{E(t)}<span class="red">.</span></div><p class="svc-desc">{E(d)}</p></div>
  <div class="svc-side"><div class="chips">{''.join(f'<span class="chip">{E(c)}</span>' for c in inc)}</div><span class="svc-arrow" data-mag>{ARROW_L}</span></div>
</a>""")
    return "\n".join(out)


def proc_row(extra=""):
    names = ["Think", "Shape", "Build", "Grow"]
    return f"""<section class="proc-row {extra}"><div class="proc-grid" data-stagger>{''.join(f'<div class="proc"><div class="label">0{i+1} — {names[i]}</div><h3>{E(t)}.</h3><p>{E(d)}</p></div>' for i, (t, d) in enumerate(PROCESS))}</div></section>"""


def cta_pair(R):
    return f"""<section class="sec" style="padding-top:0"><div class="wrap">
  <p class="h-m" style="margin-bottom:32px;color:var(--g-400)" data-fade>{len(P)} projects and counting. <span style="color:#fff">Let’s make yours next?</span></p>
  <div class="cta-pair" data-stagger>
    <a class="cta-card cta-white" href="{R}work.html" data-cursor="All work"><span class="t">See every<br>case study.</span><span class="circ" data-mag>{ARROW_L}</span></a>
    <a class="cta-card cta-glow" href="{R}contact.html" data-cursor="Say hi"><span class="t">Ready to<br>talk?</span><span style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;position:relative"><span>{EMAIL}</span><span class="circ" data-mag>{ARROW_L}</span></span></a>
  </div>
</div></section>"""


# ------------------------------------------------------------------ HOME
def build_home():
    R = ""
    feat = P[:6]
    themes = ["t-paper", "t-ink", "t-red", "t-paper", "t-ink", "t-paper"]
    cards = []
    for i, p in enumerate(feat):
        body = f"""<div class="case-body">
  <div><div class="case-meta label" style="color:inherit;opacity:.75"><span>{E(p['industry'])}</span><span>{i+1:02d} / {len(feat):02d}</span></div>
  <h3>{E(p['title'])}</h3><p>{E(p['summary'])}</p></div>
  <div class="facts"><div><b>{E(p['type'])}</b><span>Project</span></div><div><b>{E(p['location'])}</b><span>Location</span></div><div><b>{E(', '.join(p['tech'][:2]) or 'Custom build')}</b><span>Built with</span></div></div>
  <a class="readmore" href="work/{p['slug']}.html">Read the case study {ARROW}</a>
</div>"""
        cv = cover(p)
        inner = cv + body if i % 2 == 0 else body + cv
        cards.append(f'<article class="case-card {themes[i]}" style="--i:{i}" data-href="work/{p["slug"]}.html" data-cursor="View case">{inner}</article>')
    hs_items = P[:6]
    hs_media = "".join(f'<a class="hs-slide{" is-on" if k == 0 else ""}" href="work/{q["slug"]}.html" data-cursor="View case" tabindex="-1" aria-hidden="{"false" if k == 0 else "true"}"><img src="{photo(q)}" alt="{E(q["title"])}"{"" if k == 0 else " loading=lazy"}></a>' for k, q in enumerate(hs_items))
    hs_titles = "".join(f'<a class="hs-t{" is-on" if k == 0 else ""}" href="work/{q["slug"]}.html"{"" if k == 0 else " tabindex=-1 aria-hidden=true"}><span class="label">{E(q["industry"])} · {E(q["location"])}</span><b>{E(q["title"])}</b><span class="hs-type">{E(q["type"])} <span aria-hidden="true">→</span></span></a>' for k, q in enumerate(hs_items))
    hero_pill = "".join(f'<img src="{photo(q)}" alt=""{" class=on" if k == 0 else ""}>' for k, q in enumerate(P[6:12]))
    tape1 = " ● ".join(SKILLS + TECH) + " ● "
    tape2 = " ✦ ".join(["DESIGN", "BUILD", "LAUNCH", "UI/UX", "WEB DEVELOPMENT", "E-COMMERCE", "LANDING PAGES", "REDESIGN"]) + " ✦ "
    brands = "".join(f'<a href="work/{p["slug"]}.html">{E(p["title"])}</a>' for p in P[:9])
    style = [("Colour", "Bold, few, intentional. One hero colour, a supporting accent and plenty of space. A small palette is easier to remember."),
             ("Typography", "Type that leads the eye. Big, confident headlines and calm, readable body text. Visitors get the message in about five seconds."),
             ("Motion", "Motion with meaning. Animations guide attention and give feedback — never decoration for its own sake."),
             ("Layout", "Grids that adapt, from 4K to phone. Bento-style layouts rearrange themselves so content always feels deliberate."),
             ("Detail", "Details people feel. Grain, depth, micro-interactions and a little sparkle make a site feel premium instead of plain.")]
    promises = [("One person, zero hand-offs", "You talk to the person who designs it and the person who codes it, because that’s the same person. Nothing gets lost."),
                ("Speed is a feature", "Light pages, optimised images and clean code from day one. Fast sites rank better and convert better."),
                ("Mobile-first, always", "Most of your visitors are on a phone, so I design for the small screen first and scale up."),
                ("Built to convert", "Every section has a job: inform, reassure or move the visitor one step closer to contacting you."),
                ("You see it as it grows", "Figma previews and a live staging link let you give feedback early, not just at the end.")]
    main = f"""
<section class="hero"><div class="hero-glow" aria-hidden="true"></div><div class="wrap">
  <div class="hero-meta label" data-intro><span>Sandeep K. Thakur — Portfolio {YEAR}</span><span class="hide-sm">Web developer &amp; UI/UX designer</span><span>India · <span data-clock>--:--</span> IST</span></div>
  <div class="hero-grid">
    <div class="hero-main">
      <span class="avail" data-intro style="transition-delay:.15s"><span class="pulse"></span>Available for new projects</span>
      <h1 class="hero-title"><span class="ht-line"><span class="ht-in">I design <span class="ht-pill" aria-hidden="true">{hero_pill}</span> &amp;</span></span><span class="ht-line"><span class="ht-in">build websites</span></span><span class="ht-line"><span class="ht-in">people <span class="reel"><span><span>love.</span><span>trust.</span><span>remember.</span><span>buy from.</span><span>love.</span></span></span></span></span></h1>
      <div class="hero-act" data-intro style="transition-delay:.7s">
        <p>Independent web developer &amp; UI/UX designer. From first sketch to a fast, live website — designed and coded by one person.</p>
        <div class="btn-row"><a class="btn btn-red" href="contact.html" data-mag><span class="ic">{ARROW}</span>Start a project</a><a class="btn btn-ghost" href="work.html">See my work</a></div>
      </div>
    </div>
    <div class="hero-slider" data-hs data-intro style="transition-delay:.5s">
      <div class="hs-media">{hs_media}<a class="hs-badge" href="#work" aria-label="Scroll to case studies"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="hs-c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#hs-c">SELECTED WORK ✦ CASE STUDIES ✦ {YEAR} ✦ </textPath></text></svg><span>{ARROW}</span></a></div>
      <div class="hs-info">
        <div class="hs-top label"><span><span class="pulse" style="background:var(--red)"></span>Featured case study</span><span class="hs-count"><b>01</b> / {len(hs_items):02d}</span></div>
        <div class="hs-titles">{hs_titles}</div>
        <div class="hs-ctrl"><div class="hs-bars">{''.join('<i><b></b></i>' for _ in hs_items)}</div><button type="button" class="hs-btn hs-prev" aria-label="Previous case study"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2L4 7l5 5"/></svg></button><button type="button" class="hs-btn hs-next" aria-label="Next case study"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 2l5 5-5 5"/></svg></button></div>
      </div>
    </div>
  </div>
  <div class="hero-stats" data-stagger>
    <div><b><span data-count="{len(P)}">{len(P)}</span><i>+</i></b><span>Projects shipped</span></div>
    <div><b data-count="{len(COUNTRIES)}">{len(COUNTRIES)}</b><span>Countries</span></div>
    <div><b data-count="{len(INDUSTRIES)}">{len(INDUSTRIES)}</b><span>Industries</span></div>
    <div><b>1<i>day</i></b><span>Reply time</span></div>
  </div>
</div>
<div class="tapes" aria-hidden="true">
  <div class="tape tape-white"><div class="marq rev" data-dur="46"><span>{E(tape1)}</span><span>{E(tape1)}</span></div></div>
  <div class="tape tape-red"><div class="marq" data-dur="38"><span>{E(tape2)}</span><span>{E(tape2)}</span></div></div>
</div></section>

<section class="sec paper intro" id="about"><div class="wrap">
  <p class="label">( About SKT )</p>
  <p class="statement" data-split>I turn ideas into beautiful, fast websites and digital products <span class="red">that help businesses grow online</span> <span class="dim">— designed and developed by one person.</span></p>
  <p class="lead" style="margin-top:28px" data-fade>I’m Sandeep — a web developer and UI/UX designer from India. No templates and no copy-paste layouts: every website starts from your audience, your goals and your story, then gets a look nobody else has.</p>
  <div class="bento" data-stagger>
    <div class="tile tile-ink"><span class="icbox">{ARROW}</span><div><div class="stat"><span data-count="{len(P)}">{len(P)}</span><span class="red">+</span></div><small>Projects shipped across {len(INDUSTRIES)} industries</small></div></div>
    <div class="tile tile-glow"><span class="label" style="color:#fff">Clients in</span><div><div class="stat"><span data-count="{len(COUNTRIES)}">{len(COUNTRIES)}</span><span class="stat-unit">countries</span></div><small>{E(', '.join(COUNTRIES))} — and global SaaS brands</small></div></div>
    <div class="tile-split"><div><span class="label">Design → code</span><div class="stat">1 person</div></div><div><span class="label">Replies within</span><div class="stat">1 day</div></div></div>
    <div class="tile tile-white"><span class="label">Based in</span><div><div class="h-m">India,<br>working worldwide</div><a href="mailto:{EMAIL}" style="display:inline-flex;align-items:center;min-height:44px;margin-top:12px;border-bottom:1px solid currentColor;font-size:15px;word-break:break-all">{EMAIL}</a></div></div>
  </div>
  <div class="brands" data-fade><span class="label">Built for</span>{brands}</div>
</div></section>

<section class="sec" id="work" style="padding-bottom:40px">
  <div class="big-marq" aria-hidden="true">
    <div class="marq" data-dur="50"><span>Selected work <span class="red">✦</span> <span class="outline">Selected work</span> <span class="red">✦</span></span><span>Selected work <span class="red">✦</span> <span class="outline">Selected work</span> <span class="red">✦</span></span></div>
    <div class="marq rev" data-dur="60"><span><span class="outline">Case studies</span> <span class="red">✦</span> Case studies <span class="red">✦</span></span><span><span class="outline">Case studies</span> <span class="red">✦</span> Case studies <span class="red">✦</span></span></div>
  </div>
  <div class="wrap">
    <div class="head" style="margin-top:32px"><h2 class="lead" style="font:500 18px/1.5 var(--f-body);letter-spacing:0">Real client work from India, the UAE, Malaysia and the USA — the brief, what I built, and the live site. Six highlights below; {len(P)} in total.</h2><span class="label">Scroll — cases stack ↓</span></div>
    <div class="stack">{''.join(cards)}</div>
    <div style="display:flex;justify-content:center;margin-top:-40px"><a class="btn btn-white" href="work.html" data-mag><span class="ic">{ARROW}</span>View all {len(P)} projects</a></div>
  </div>
</section>

<section class="sec" id="services"><div class="wrap">
  <div class="head"><h2 class="d-xl" data-split>What I can<br><span class="dim">do for you.</span></h2><p class="lead" data-fade>Strategy, design, development and launch — everything you need for a website or product your customers will love.</p></div>
  <div class="svc-list">{svc_cards(R)}</div>
</div></section>

{proc_row()}

<section class="sec paper"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>My style,<br><span class="dim">decoded.</span></h2><p class="lead" data-fade>Every project is different, but the way I think about design stays the same.</p></div>
  <div class="values" data-stagger style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">{''.join(f'<div class="value value-paper"><span class="num">0{i+1}</span><div><h3>{E(t)}.</h3><p style="color:var(--copy)">{E(d)}</p></div></div>' for i, (t, d) in enumerate(style))}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>What you can<br><span class="red">count on.</span></h2><p class="lead" data-fade>Design and development under one roof, with a direct line to me from start to finish.</p></div>
  <div class="values" data-stagger style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">{''.join(f'<div class="value"><span class="label red">✦</span><div><h3>{E(t)}</h3><p>{E(d)}</p></div></div>' for t, d in promises)}</div>
  <div class="cs-two" style="margin-top:96px">
    <h2 class="h-l" data-split>Industries I’ve<br>designed for. <span class="red">One standard.</span></h2>
    <div class="chips dark-chips" data-fade>{''.join(f'<a class="chip" href="work.html">{E(i)}</a>' for i in INDUSTRIES)}</div>
  </div>
</div></section>

{cta_pair(R)}
"""
    page("index.html", "Sandeep Kumar Thakur (SKT) — Web developer & UI/UX designer",
         "Sandeep Kumar Thakur (SKT) designs and builds fast, responsive websites people love — 17 projects across real estate, healthcare, e-commerce and SaaS in India, the UAE, Malaysia and the USA.",
         "Home", main, R,
         search="Portfolio website for Sandeep Kumar Thakur (SKT), a web developer and UI/UX designer in India. A dark editorial site with a big red SKT wordmark, stacked case-study cards, services, process and a brief builder, plus 17 case-study pages. Visitors browse projects, read case studies and send a project enquiry.")


# ------------------------------------------------------------------ WORK
def build_work():
    R = ""
    counts = {k: (len(P) if k == "all" else sum(k in p["cats"] for p in P)) for k, _ in CATS}
    filt = "".join(f'<button type="button" class="filter" data-f="{k}" aria-pressed="{str(k == "all").lower()}">{n}<sup>{counts[k]}</sup></button>' for k, n in CATS)
    cards = "".join(f"""<a class="wcard" href="work/{p['slug']}.html" data-cats="{' '.join(p['cats'])}" data-cursor="View case">
  {cover(p)}
  <div class="wcard-body"><div class="wcard-top label"><span>{i+1:02d} · {E(p['industry'])}</span><span class="badge {'live' if p['status']=='Live' else 'wip'}">{E(p['status'])}</span></div>
  <h3>{E(p['title'])}</h3><p>{E(p['tagline'])} — {E(p['location'])}</p></div>
</a>""" for i, p in enumerate(P))
    main = f"""
<section class="page-hero"><div class="wrap">
  <div class="crumbs label"><a href="index.html">Home</a><span>/</span><span class="pill red">Work</span></div>
  <h1 class="d-xxl" data-split>Case<br><span class="dim">studies.</span></h1>
  <div class="head" style="margin-top:32px"><p class="lead" data-fade>Real client work for brands in real estate, healthcare, e-commerce, hospitality and SaaS. Each case study covers the brief, what I built, how it works — and a link to the live site.</p>
  <div style="display:flex;gap:40px" data-stagger><div><div class="stat" data-count="{len(P)}">{len(P)}</div><span class="label">Projects</span></div><div><div class="stat" data-count="{len(INDUSTRIES)}">{len(INDUSTRIES)}</div><span class="label">Industries</span></div><div><div class="stat" data-count="{len(COUNTRIES)}">{len(COUNTRIES)}</div><span class="label">Countries</span></div></div></div>
  <div class="filters" role="group" aria-label="Filter projects">{filt}</div>
  <p class="label" style="margin-top:16px" aria-live="polite"><span data-shown>{len(P)}</span> shown</p>
  <div class="grid-work" data-stagger>{cards}</div>
  <p class="disclaimer">Covers pair each client’s brand colours with stock photography (Unsplash). Open a case study for the live site.</p>
</div></section>
{cta_pair(R)}
"""
    page("work.html", "Work — case studies · SKT", f"{len(P)} case studies: websites, stores and landing pages designed and built by Sandeep Kumar Thakur.", "Work", main, R)


# ------------------------------------------------------------------ CASE STUDIES
def tech_groups(p):
    t = p["tech"]
    g = [("Platform", [x for x in t if x not in TRACKING | BOOKING | HOSTING]),
         ("Booking", [x for x in t if x in BOOKING]),
         ("Tracking & analytics", [x for x in t if x in TRACKING]),
         ("Hosting", [x for x in t if x in HOSTING])]
    return [(k, v) for k, v in g if v]


def build_case(i, p):
    R = "../"
    n = len(P)
    nxt = P[(i + 1) % n]
    cats = " · ".join(CAT_NAME[c] for c in p["cats"])
    live = p["status"] == "Live"
    feats = "".join(f'<div class="feat"><span class="num">{j+1:02d}</span><h3>{E(f)}</h3></div>' for j, f in enumerate(p["features"]))
    groups = tech_groups(p)
    if groups:
        stack = "".join(f'<div style="margin-top:28px"><span class="label">{k}</span><div class="stack-row" style="margin-top:12px">{"".join(f"<span class=chip>{E(x)}</span>" for x in v)}</div></div>' for k, v in groups)
        stack_p = f"Built on {E(groups[0][1][0])}" + (f", with {E(', '.join(sum([v for k, v in groups[1:]], [])))} wired in" if len(groups) > 1 else "") + ". Responsive from phone to wide screen, and set up so the team can keep content fresh."
    else:
        stack = ""
        stack_p = "Stack details for this project are available on request."
    article = "an" if p["type"][0].lower() in "aeiou" else "a"
    brief = (f"{E(p['title'])} needed {article} {E(p['type'].lower())} for its {E(p['industry'].lower())} business in {E(p['location'])}. "
             f"The goal in one line: <strong>{E(p['tagline'].rstrip('.'))}.</strong>")
    main = f"""
<section class="cs-hero"><div class="wrap">
  <div class="crumbs label"><a href="../work.html">Work</a><span>/</span><span class="pill red">Case {i+1:02d}</span><span class="pill">{E(p['industry'])}</span><span class="badge {'live' if live else 'wip'}" style="color:#fff">{E(p['status'])}</span></div>
  <h1 class="cs-title" data-split>{E(p['title'])}<span class="red">.</span></h1>
  <p class="cs-sub" data-fade>{E(p['tagline'])}.</p>
  <div class="cs-meta" data-stagger>
    <div><span class="label">Client</span><b>{E(p['title'])}</b></div>
    <div><span class="label">Project</span><b>{E(p['type'])}</b></div>
    <div><span class="label">Location</span><b>{E(p['location'])}</b></div>
    <div><span class="label">Category</span><b>{E(cats)}</b></div>
    <div><span class="label">Live site</span><b><a href="{E(p['url'])}" target="_blank" rel="noopener">{E(domain(p['url']))} ↗</a></b></div>
  </div>
  {cover(p, 'cs-cover', big=True)}
</div></section>

<section class="sec paper" style="margin-top:96px"><div class="wrap cs-two">
  <div><span class="label">( Overview )</span><h2 class="h-l" data-split style="margin-top:16px">The brief.</h2></div>
  <div class="cs-body" data-fade><p style="font:500 clamp(24px,2.4vw,34px)/1.2 var(--f-display);letter-spacing:-.025em;color:var(--ink)">{brief}</p><p>{E(p['summary'])}</p>
  <div class="chips" style="margin-top:28px">{''.join(f'<span class="chip">{E(t)}</span>' for t in [p['industry'], p['type'], p['location']])}</div></div>
</div></section>

<section class="sec paper" style="padding-top:0"><div class="wrap">
  <div class="head"><div><span class="label">( Scope )</span><h2 class="d-l" data-split style="margin-top:16px">What I built<span class="red">.</span></h2></div><p class="lead" data-fade>{len(p['features'])} parts of the site, each with one job: inform, reassure, or move the visitor a step closer to {('booking' if any('book' in f.lower() for f in p['features']) else 'buying' if 'ecommerce' in p['cats'] else 'getting in touch')}.</p></div>
  <div class="feat-grid" data-stagger>{feats}</div>
</div></section>

<section class="sec"><div class="wrap cs-two">
  <div><span class="label">( Under the hood )</span><h2 class="h-l" data-split style="margin-top:16px">How it works.</h2><p class="lead" style="margin-top:20px" data-fade>{stack_p}</p></div>
  <div data-fade>{stack or '<p class="lead">Ask me about the build — happy to walk you through it.</p>'}</div>
</div></section>

{proc_row()}

<section class="sec"><div class="wrap">
  <a class="live-cta" href="{E(p['url'])}" target="_blank" rel="noopener" data-cursor="Open ↗" data-fade>
    <span><span class="label" style="color:#fff">{'Live now' if live else 'Work in progress'} · {E(domain(p['url']))}</span><span class="t" style="display:block;margin-top:14px">{'See it live' if live else 'Take a peek'}<span style="color:var(--ink)">.</span></span></span>
    <span class="circ" data-mag>{ARROW_L}</span>
  </a>
  <p class="disclaimer">Photos above are stock photography (Unsplash), not screenshots — the live site is the real thing.</p>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <a class="next-case" href="{nxt['slug']}.html" data-cursor="Next case">
    {cover(nxt)}
    <span class="next-body"><span class="label" style="display:flex;justify-content:space-between;gap:12px"><span>Next case · {(i+1)%n+1:02d}</span><span>{E(nxt['industry'])}</span></span>
    <span style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap"><span class="t">{E(nxt['title'])}</span><span class="circ" data-mag>{ARROW_L}</span></span></span>
  </a>
</div></section>
"""
    page(f"work/{p['slug']}.html", f"{p['title']} — case study · SKT", f"{p['summary']} Case study by Sandeep Kumar Thakur.", "Work", main, R)


# ------------------------------------------------------------------ ABOUT
def build_about():
    R = ""
    chapters = [("?", "The spark", "It started with a question.", "Every website that felt good to use made me ask: why does this feel so right? I couldn’t stop pulling pages apart to find out.", "I look at your site the way your customers do."),
                ("Aa", "Learning to see", "Design taught me to notice.", "Spacing, type, colour, motion. Good design isn’t decoration — it’s how people understand what to do next. Figma became my sketchbook.", "Layouts that guide visitors to act."),
                ("</>", "Learning to build", "Code made it real.", "Beautiful screens weren’t enough. I wanted them alive in the browser, so I learned HTML, CSS, JavaScript and React and built fast, responsive sites.", "Designs that actually work on every device."),
                ("⇄", "Closing the gap", "Then I stopped handing off.", "I design and develop, so nothing gets lost in translation. The design you approve is what goes live, down to the last pixel.", "One contact, no hand-off surprises."),
                ("✦", "Today", "Now I help brands tell their story.", "From India, working with clients worldwide, I build websites that turn visitors into clients. The next chapter could be yours.", "Your project, done properly.")]
    values = [("User-first", "Every decision starts with the people who’ll use it — clear journeys, no confusion."),
              ("Pixel-perfect", "Spacing, type and motion matter. Small details make your brand feel premium."),
              ("Built to perform", "Fast, SEO-friendly, accessible code that works on every phone and screen."),
              ("Clear communication", "Regular updates, honest timelines and a direct line to me, start to finish.")]
    steps = ["Brief", "Wireframe", "Design", "Build", "Review", "Launch"]
    main = f"""
<section class="page-hero"><div class="wrap">
  <div class="crumbs label"><a href="index.html">Home</a><span>/</span><span class="pill red">About</span></div>
  <div class="cs-two" style="align-items:end;margin-top:12px">
    <div><h1 class="d-xl" data-split>Designer by eye.<br><span class="red">Developer</span> <span class="dim">by heart.</span></h1>
    <p class="lead" data-fade>I’m Sandeep Kumar Thakur — known as SKT. I help businesses and startups launch websites and digital products people love to use.</p>
    <div class="facts-list" data-stagger><div><span class="label">Role</span><span>Web developer + UI/UX designer</span></div><div><span class="label">Based in</span><span>India · <span data-clock>--:--</span> IST</span></div><div><span class="label">Status</span><span style="color:#2BD46A">Available for freelance projects</span></div><div><span class="label">Works with</span><span>Startups, brands &amp; businesses worldwide</span></div></div></div>
    <div class="portrait" data-fade><span class="mono" aria-hidden="true">SKT</span><img src="assets/img/skt-portrait.jpg" alt="Portrait of Sandeep Kumar Thakur" onerror="this.remove()"><div class="tag"><span>Sandeep K. Thakur</span><span style="display:flex;align-items:center;gap:8px"><span class="pulse"></span>Open to work</span></div></div>
  </div>
</div></section>

<section class="sec paper"><div class="wrap">
  <div class="cs-two"><div><span class="label">( 01 · My story )</span><h2 class="d-l" data-split style="margin-top:16px">Where clean design meets <span class="red">clean code.</span></h2></div>
  <div class="cs-body" data-fade><p>I’m a web developer and UI/UX designer from India, working with clients locally and around the world. I love the whole journey — understanding a problem, shaping it into a beautiful interface, and then building it into a fast, responsive website that actually works.</p><p>Because I both design and develop, nothing gets lost in translation. The design you approve is exactly what goes live — with smooth animations, solid performance and attention to every detail.</p></div></div>
  <div class="chapters">{''.join(f'<div class="chapter" data-fade><span class="sym">{E(s)}</span><div><span class="label">Chapter {j+1:02d} · {E(k)}</span><h3>{E(h)}</h3></div><div><p>{E(t)}</p><p class="foryou" style="margin-top:12px"><b>For you →</b> {E(y)}</p></div></div>' for j, (s, k, h, t, y) in enumerate(chapters))}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>What I <span class="red">believe.</span></h2><p class="lead" data-fade>Four values that shape every project, from the first call to launch day.</p></div>
  <div class="values" data-stagger>{''.join(f'<div class="value"><span class="num">0{j+1}</span><div><h3>{E(t)}</h3><p>{E(d)}</p></div></div>' for j, (t, d) in enumerate(values))}</div>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>Half designer.<br><span class="dim">Half developer.</span></h2><p class="lead" data-fade>Most projects need two people who don’t always speak the same language. You get both in one.</p></div>
  <div class="flip-row" data-stagger>
    <div class="side-card" style="background:var(--paper);color:var(--ink)"><div><span class="label">Side A</span><div class="t" style="margin-top:10px">Designer<span class="red">.</span></div></div><ul><li>Starts with your users &amp; goals</li><li>Thinks in journeys, not pages</li><li>Obsesses over type &amp; spacing</li><li>Builds design systems in Figma</li></ul></div>
    <div class="side-card" style="background:var(--red)"><div><span class="label" style="color:#fff">Side B</span><div class="t" style="margin-top:10px">&lt;Developer/&gt;</div></div><ul><li>Writes clean, lean code</li><li>Builds mobile-first &amp; responsive</li><li>Cares about speed &amp; SEO</li><li>Brings designs alive with motion</li></ul></div>
  </div>
</div></section>

<section class="sec paper"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>Tools I <span class="red">love</span> using.</h2><p class="lead" data-fade>From the first sketch to final deployment — the tools I use to design, prototype and build.</p></div>
  <div class="tools" data-fade>{''.join(f'<span class="chip" style="border-color:var(--paper-line)">{E(t)}</span>' for t in TOOLKIT)}</div>
  <div class="bento" data-stagger style="margin-top:72px">
    <div class="tile tile-ink" style="min-height:220px"><span class="label">Projects shipped</span><div class="stat"><span data-count="{len(P)}">{len(P)}</span><span class="red">+</span></div></div>
    <div class="tile tile-white" style="min-height:220px"><span class="label">Industries</span><div class="stat" data-count="{len(INDUSTRIES)}">{len(INDUSTRIES)}</div></div>
    <div class="tile tile-white" style="min-height:220px"><span class="label">Countries served</span><div class="stat" data-count="{len(COUNTRIES)}">{len(COUNTRIES)}</div></div>
    <div class="tile tile-red" style="min-height:220px"><span class="label" style="color:#fff">Person, design → code</span><div class="stat">1</div></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>How I’ll work<br><span class="dim">with you.</span></h2><p class="lead" data-fade>Six simple steps, from your first message to go-live — with support after launch.</p></div>
  <div class="next-steps" data-stagger style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">{''.join(f'<div><span class="label red">Step {j+1:02d}</span><h3>{E(s)}</h3></div>' for j, s in enumerate(steps))}</div>
</div></section>

{cta_pair(R)}
"""
    page("about.html", "About — Sandeep Kumar Thakur · SKT", "Designer by eye, developer by heart. Sandeep Kumar Thakur (SKT) designs and builds websites and digital products for brands worldwide.", "About", main, R)


# ------------------------------------------------------------------ SERVICES
def build_services():
    R = ""
    details = "".join(f"""<div class="svc-detail" id="svc-{j+1}">
  <div><span class="num">0{j+1}</span><span class="label" style="margin-left:12px">{E(sub)}</span><h2 data-split>{E(t)}<span class="red">.</span></h2><p class="lead" style="margin-top:20px" data-fade>{E(d)}</p>
  <a class="btn btn-red" href="contact.html" style="margin-top:28px" data-mag><span class="ic">{ARROW}</span>Discuss {E(t)}</a></div>
  <div class="kv" data-fade>
    <div><span class="label">What’s included</span><ul class="ticks">{''.join(f'<li>{E(x)}</li>' for x in inc)}</ul></div>
    <div><span class="label">Ideal for</span><p>{E(ideal)}</p></div>
    <div><span class="label">You receive</span><p>{E(recv)}</p></div>
    <div><span class="label">Tools</span><p>{E(tools)}</p></div>
  </div>
</div>""" for j, (t, sub, d, inc, ideal, recv, tools) in enumerate(SERVICES))
    situ = [("I’m starting from scratch.", "UI/UX Design + Web Development", "Strategy, design and a complete build, from a blank page to a live site."),
            ("I want to sell or get leads online.", "E-commerce & Landing Pages", "Focused pages built around one goal: more orders or more enquiries."),
            ("My site exists but isn’t working.", "Redesign & Support", "An audit to find what’s wrong, a fresh design and care after launch.")]
    plans = [("Most popular", "Full project", "Design + development with a fixed scope, timeline and price agreed before we start.", ["Discovery & sitemap", "Design in Figma", "Build, test & launch", "30 days of support"], True),
             ("Just one half", "Design-only or dev-only", "Need screens for your developers, or have a design that needs building? I slot into your team.", ["Figma UI & prototypes", "Figma-to-code builds", "Agency white-label work"], False),
             ("After launch", "Monthly care", "Updates, backups, fixes and small improvements so your site stays fast and secure.", ["Updates & backups", "Content changes", "Speed & uptime checks"], False)]
    inc = [("Responsive on every device", "Looks and works great on phones, tablets, laptops and big screens."),
           ("SEO-ready structure", "Clean markup, fast pages and proper meta tags so Google can find you."),
           ("Fast loading", "Optimised images, lean code and smart loading for quick pages."),
           ("Accessible", "Readable contrast, keyboard-friendly and screen-reader aware."),
           ("Clean, reliable code", "Well-structured code that’s easy to update and grow."),
           ("Support after launch", "Help with updates, fixes and improvements once you’re live.")]
    faq = [("How long does a project take?", "It depends on the scope — a landing page is much quicker than a multi-page website or a full app design. After our first call I’ll share a clear timeline with milestones."),
           ("How much does a website cost?", "Every project is different, so I quote based on your goals, number of pages and features. Send me a few details and I’ll come back with a clear, fixed proposal."),
           ("Will my website work on mobile?", "Yes. Every website I build is fully responsive and tested on phones, tablets, laptops and large screens — mobile is designed first, not as an afterthought."),
           ("Can you design and also develop?", "Yes — that’s my specialty. I handle both UI/UX design and front-end development, so your project goes from idea to live website with one point of contact."),
           ("Do you work with clients outside India?", "Yes. I work with clients in India and internationally — including the UAE, Malaysia and the USA — over email, WhatsApp and video calls across time zones."),
           ("What do you need from me to start?", "A short brief about your business and goals, plus any content or brand assets you already have. Don’t worry if you don’t have everything — I’ll guide you.")]
    main = f"""
<section class="page-hero"><div class="wrap">
  <div class="crumbs label"><a href="index.html">Home</a><span>/</span><span class="pill red">Services</span></div>
  <h1 class="d-xl" data-split>Services that help<br>your brand <span class="red">stand out.</span></h1>
  <div class="head" style="margin-top:28px"><p class="lead" data-fade>From strategy and design to development and launch — everything you need for a website or product your customers will love.</p>
  <div class="btn-row" data-fade style="margin:0"><a class="btn btn-red" href="contact.html" data-mag><span class="ic">{ARROW}</span>Get a quote</a><button class="btn btn-ghost" type="button" data-copy="{EMAIL}">Copy email</button></div></div>
</div></section>
<section style="padding-bottom:var(--sec)"><div class="wrap">{details}</div></section>

<section class="sec paper"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>Not sure where<br>to start? <span class="red">Pick yours.</span></h2><p class="lead" data-fade>Tell me where you are today and I’ll suggest the right mix of services.</p></div>
  <div class="situ" data-stagger>{''.join(f'<a href="contact.html" data-cursor="Let’s talk"><q>{E(q)}</q><div><b>{E(s)}</b><p style="color:var(--copy-2);margin-top:8px">{E(d)}</p></div></a>' for q, s, d in situ)}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>Ways to work<br><span class="dim">together.</span></h2><p class="lead" data-fade>Flexible engagement — a whole project, one half of it, or care after launch.</p></div>
  <div class="plans" data-stagger>{''.join(f'<div class="plan{" hot" if hot else ""}"><span class="label">{E(k)}</span><h3>{E(t)}</h3><p>{E(d)}</p><ul>{"".join(f"<li>✦ {E(x)}</li>" for x in li)}</ul></div>' for k, t, d, li, hot in plans)}</div>
</div></section>

<section class="sec paper"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>Every website<br><span class="red">comes with.</span></h2><p class="lead" data-fade>Included in every project, whatever the size.</p></div>
  <div class="inc" data-stagger>{''.join(f'<div><h3>{E(t)}</h3><p>{E(d)}</p></div>' for t, d in inc)}</div>
</div></section>

{proc_row()}

<section class="sec"><div class="wrap cs-two">
  <div><span class="label">( FAQ )</span><h2 class="d-l" data-split style="margin-top:16px">Questions, <span class="red">answered.</span></h2><p class="lead" style="margin-top:20px" data-fade>Can’t find what you need? <a href="contact.html" style="border-bottom:1px solid currentColor">Ask me directly</a> — I’m happy to help.</p></div>
  <div class="faq" style="margin-top:0" data-fade>{''.join(f'<details><summary>{E(q)}<i aria-hidden="true">+</i></summary><p>{E(a)}</p></details>' for q, a in faq)}</div>
</div></section>

{cta_pair(R)}
"""
    page("services.html", "Services — UI/UX, web development, e-commerce · SKT", "UI/UX design, web development, e-commerce & landing pages, and redesign & support by Sandeep Kumar Thakur.", "Services", main, R)


# ------------------------------------------------------------------ CONTACT
def build_contact():
    R = ""
    picks = ["UI/UX Design", "Website", "E-commerce", "Landing page", "Redesign", "Other"]
    main = f"""
<section class="page-hero"><div class="wrap">
  <div class="crumbs label"><a href="index.html">Home</a><span>/</span><span class="pill red">Contact</span></div>
  <h1 class="d-xl" data-split>Let’s build something<br><span class="red">great</span> <span class="dim">together.</span></h1>
  <p class="lead" data-fade>Have a project, an idea or a question? Tell me about it — I usually reply within one business day.</p>
  <span class="avail" style="margin-top:24px" data-fade><span class="pulse"></span>Available · <span data-clock>--:--</span> IST</span>
</div></section>
<section style="padding-bottom:var(--sec)"><div class="wrap contact-grid">
  <div class="ways" data-stagger>
    <a class="way wa" href="{WA}" target="_blank" rel="noopener"><span><span class="label">Fastest reply</span><b>Chat on WhatsApp</b></span><span class="circ" data-mag>{ARROW_L}</span></a>
    <a class="way" href="mailto:{EMAIL}"><span><span class="label">Email</span><b>{EMAIL}</b></span><span class="circ" data-mag>{ARROW_L}</span></a>
    <a class="way" href="tel:{TEL}"><span><span class="label">Phone</span><b>{PHONE}</b></span><span class="circ" data-mag>{ARROW_L}</span></a>
    <div class="way"><span><span class="label">Location</span><b>India · working worldwide</b></span><span style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end">{''.join(f'<a class="chip" style="border-color:var(--line-2)" href="{u}" target="_blank" rel="noopener">{n} ↗</a>' for n, u in SOCIAL)}</span></div>
  </div>
  <form class="form" name="contact" method="POST" action="https://formsubmit.co/{EMAIL}" data-ajax="https://formsubmit.co/ajax/{EMAIL}" data-fade>
    <input type="hidden" name="_subject" value="New project enquiry — sktdesign portfolio">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_captcha" value="false">
    <input type="hidden" name="_next" value="https://sktdesign.netlify.app/contact.html#sent">
    <p hidden><label>Don’t fill this out: <input name="_honey" tabindex="-1" autocomplete="off"></label></p>
    <div><span class="label">( Project enquiry )</span><h2 class="h-l" style="margin-top:10px">Tell me about your project.</h2></div>
    <div><label for="f-name">Your name *</label><input id="f-name" name="name" required autocomplete="name"></div>
    <div><label for="f-email">Email address *</label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
    <div class="form-row"><div><label for="f-phone">Phone / WhatsApp</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div><div><label for="f-budget">Budget</label><select id="f-budget" name="budget"><option value="">Choose…</option><option>Under ₹25k / $300</option><option>₹25k–75k / $300–900</option><option>₹75k–2L / $900–2.5k</option><option>₹2L+ / $2.5k+</option><option>Not sure yet</option></select></div></div>
    <div><span style="font-size:14px;font-weight:600;display:block;margin-bottom:8px">I’m interested in</span><div class="chips" role="group" aria-label="I'm interested in">{''.join(f'<button type="button" aria-pressed="false">{E(x)}</button>' for x in picks)}</div><input type="hidden" name="interest"></div>
    <div><label for="f-details">Project details *</label><textarea id="f-details" name="details" required placeholder="What are you building, who is it for, and when do you need it?"></textarea></div>
    <button class="btn btn-red send" type="submit"><span class="send-lbl">Send message</span><span class="ic">{ARROW}</span></button>
    <p class="note">Goes straight to my inbox — no spam, ever.</p>
    <p class="ok" role="status"></p>
  </form>
</div></section>
<section class="sec paper"><div class="wrap">
  <div class="head"><h2 class="d-l" data-split>What happens <span class="red">next.</span></h2></div>
  <div class="next-steps" data-stagger>
    <div><span class="label">01</span><h3>I reply</h3><p style="color:var(--copy-2)">Usually within one business day.</p></div>
    <div><span class="label">02</span><h3>Quick call</h3><p style="color:var(--copy-2)">We talk through your goals and ideas.</p></div>
    <div><span class="label">03</span><h3>Clear proposal</h3><p style="color:var(--copy-2)">Scope, timeline and price — no surprises.</p></div>
  </div>
</div></section>
"""
    page("contact.html", "Contact — start a project · SKT", "Start a project with Sandeep Kumar Thakur — WhatsApp, email or the project form. Replies within one business day.", "Contact", main, R)


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "assets").mkdir(parents=True)
    shutil.rmtree(OUT / "assets"); shutil.copytree(HERE / "src/assets", OUT / "assets")
    data = {"projects": [{**{k: p[k] for k in ("slug", "title", "industry", "c1", "c2")}, "img": photo(p) or ""} for p in P], "loader": [photo(p) for p in P[:9] if photo(p)]}
    (OUT / "assets/data.js").write_text("window.SKT_DATA = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")
    (OUT / "assets/favicon.svg").write_text(LOGO_FILE)
    (OUT / "assets/logo.svg").write_text(LOGO_FILE)
    build_home(); build_work(); build_about(); build_services(); build_contact()
    for i, p in enumerate(P):
        build_case(i, p)
    (OUT / "netlify.toml").write_text('[build]\n  publish = "."\n\n[[redirects]]\n  from = "/project-details.html"\n  to = "/work/:p.html"\n  query = {p = ":p"}\n  status = 301\n\n[[redirects]]\n  from = "/project-details.html"\n  to = "/work.html"\n  status = 301\n\n[[redirects]]\n  from = "/projects"\n  to = "/work.html"\n  status = 301\n')


main()
