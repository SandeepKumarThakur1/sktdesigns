/* =========================================================
   SKT — motion & interaction layer
   Loader · page wipe · smooth scroll · cursor · menu ·
   reveals · parallax · velocity marquees · magnetic ·
   counters · live IST clock · brief builder · work filters ·
   contact form.  Needs: lenis.min.js (optional), data.js
   ========================================================= */
(() => {
  const d = document, html = d.documentElement, body = d.body;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ROOT = body.dataset.root || '';
  const DATA = window.SKT_DATA || { projects: [] };
  const EMAIL = 'sktdesignsofficial@gmail.com';
  const ssGet = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const ssSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const el = (tag, cls, h) => { const n = d.createElement(tag); if (cls) n.className = cls; if (h != null) n.innerHTML = h; return n; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const RESUME = 'assets/Sandeep-Kumar-Web-Designer-Resume.pdf';
  const ARROW = '<svg class="arrow" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6"/></svg>';

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!RM && FINE && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const scrollToEl = (t, now) => {
    if (!t) return;
    if (lenis) lenis.scrollTo(t, { offset: -90, immediate: !!now, duration: now ? 0 : 1.3 });
    else t.scrollIntoView({ behavior: RM || now ? 'auto' : 'smooth' });
  };

  /* ---------- Page wipe ---------- */
  const wipe = el('div', 'nx-wipe', '<span>SKT<b style="color:var(--ink)">.</b></span>');
  wipe.setAttribute('aria-hidden', 'true');
  body.appendChild(wipe);
  const cameByWipe = ssGet('skt-wipe') === '1';
  ssSet('skt-wipe', '0');
  const isPage = a => {
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
    const h = a.getAttribute('href') || '';
    if (!h || h.startsWith('#') || /^(mailto|tel|javascript|https?:)/i.test(h)) return false;
    let u; try { u = new URL(a.href, location.href); } catch (e) { return false; }
    if (u.origin !== location.origin || u.pathname === location.pathname) return false;
    return /\.html?$|\/$/.test(u.pathname);
  };
  const go = href => {
    if (RM) { location.href = href; return; }
    ssSet('skt-wipe', '1');
    wipe.className = 'nx-wipe'; void wipe.offsetWidth; wipe.classList.add('leave');
    setTimeout(() => { location.href = href; }, 650);
  };
  d.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a'); if (!a) return;
    const h = a.getAttribute('href') || '';
    if (h.startsWith('#') && h.length > 1) {
      const t = d.getElementById(h.slice(1));
      if (t) { e.preventDefault(); const was = menuOpen; closeMenu(true); setTimeout(() => scrollToEl(t), was ? 550 : 0); }
      return;
    }
    if (isPage(a)) { e.preventDefault(); closeMenu(true); go(a.href); }
  });
  addEventListener('pageshow', e => { if (e.persisted) wipe.className = 'nx-wipe'; });

  /* ---------- Loader / ready ---------- */
  const first = ssGet('skt-seen') !== '1';
  ssSet('skt-seen', '1');
  const ready = () => {
    html.classList.add('nx-ready');
    observe();
    if (location.hash) { const t = d.getElementById(location.hash.slice(1)); if (t) setTimeout(() => scrollToEl(t, true), 60); }
  };
  if (first && !RM && !cameByWipe) {
    const pics = (DATA.loader || []).map(src => ROOT + src), names = DATA.projects.slice(0, pics.length).map(p => p.title);
    const L = el('div', 'nx-loader',
      '<div class="nx-loader-cols">' + '<i></i>'.repeat(5) + '</div><div class="nx-loader-ui">' +
      '<div class="nx-loader-top"><span style="font:800 22px/1 var(--f-display);letter-spacing:-.04em;color:#fff">SKT<b style="color:var(--red)">.</b></span><span>Web developer &amp; UI/UX designer</span></div>' +
      `<div class="nx-loader-mid"><div class="nx-loader-frame">${pics.map(src => `<img src="${esc(src)}" alt="">`).join('')}<span class="nx-loader-name"></span></div><div class="nx-loader-words"><span><span>Design<b>.</b></span><span>Build<b>.</b></span><span>Launch<b>.</b></span></span></div></div>` +
      '<div class="nx-loader-bot"><span class="nx-loader-num">0<b>%</b></span><span>Sandeep K. Thakur<br>Portfolio ' + new Date().getFullYear() + '</span></div></div><div class="nx-loader-bar"></div>');
    L.setAttribute('aria-hidden', 'true'); body.appendChild(L);
    [...L.querySelectorAll('.nx-loader-cols i')].forEach((c, i) => { c.style.transitionDelay = (i * .07) + 's'; });
    lenis && lenis.stop();
    const num = L.querySelector('.nx-loader-num'), bar = L.querySelector('.nx-loader-bar');
    const frames = [...L.querySelectorAll('.nx-loader-frame img')], nm = L.querySelector('.nx-loader-name');
    let fi = -1; const flip = () => { if (!frames.length) return; frames.forEach(f => f.classList.remove('on')); fi = (fi + 1) % frames.length; frames[fi].classList.add('on'); nm.textContent = names[fi] || ''; };
    flip(); const fiT = setInterval(flip, 230);
    const t0 = performance.now(); let loaded = d.readyState === 'complete';
    addEventListener('load', () => { loaded = true; });
    const DUR = 2200;
    const tick = now => {
      const p = clamp((now - t0) / DUR, 0, 1), e = 1 - Math.pow(1 - p, 3);
      const v = Math.round((loaded || now - t0 > 4500 ? e : Math.min(e, .9)) * 100);
      num.innerHTML = v + '<b>%</b>'; bar.style.width = v + '%';
      if (v >= 100) { clearInterval(fiT); setTimeout(() => { L.classList.add('out'); lenis && lenis.start(); setTimeout(ready, 350); setTimeout(() => L.remove(), 1500); }, 250); }
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else if (cameByWipe && !RM) {
    wipe.style.transition = 'none'; wipe.classList.add('leave');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      wipe.style.transition = ''; wipe.classList.remove('leave'); wipe.classList.add('enter');
      setTimeout(ready, 250); setTimeout(() => { wipe.className = 'nx-wipe'; }, 1000);
    }));
  } else requestAnimationFrame(ready);

  /* ---------- Progress ---------- */
  const prog = el('div', 'nx-progress'); prog.setAttribute('aria-hidden', 'true'); body.appendChild(prog);

  /* ---------- Menu ---------- */
  const header = d.querySelector('header.site');
  const nav = header && header.querySelector('nav');
  let menuOpen = false, menu = null, menuBtn = null;
  function closeMenu(instant) {
    if (!menuOpen) return; menuOpen = false;
    html.classList.remove('nx-menu-open');
    menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.querySelector('.nx-menu-lbl').textContent = 'Menu';
    menu.setAttribute('aria-hidden', 'true'); menu.inert = true; lenis && lenis.start();
    if (!instant) menuBtn.focus({ preventScroll: true });
  }
  function openMenu() {
    menuOpen = true; html.classList.add('nx-menu-open'); header.classList.remove('nx-hide');
    menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.querySelector('.nx-menu-lbl').textContent = 'Close';
    menu.setAttribute('aria-hidden', 'false'); menu.inert = false; lenis && lenis.stop();
    const f = menu.querySelector('a'); f && setTimeout(() => f.focus({ preventScroll: true }), 300);
  }
  if (nav) {
    const cta = nav.lastElementChild;
    const right = el('div', 'nx-nav-right');
    menuBtn = el('button', 'nx-menu-btn', '<span class="nx-menu-lbl">Menu</span><span class="nx-burger" aria-hidden="true"><i></i><i></i></span>');
    menuBtn.type = 'button'; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-controls', 'nx-menu'); menuBtn.setAttribute('aria-label', 'Menu');
    nav.insertBefore(right, cta); right.append(cta, menuBtn);
    const main = [['index.html', 'Home'], ['work.html', 'Work'], ['services.html', 'Services'], ['about.html', 'About'], ['contact.html', 'Contact']];
    const feat = DATA.projects.slice(0, 7);
    menu = el('div', 'nx-menu');
    menu.id = 'nx-menu'; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', 'Site menu'); menu.setAttribute('aria-hidden', 'true'); menu.inert = true; menu.setAttribute('data-lenis-prevent', '');
    menu.innerHTML =
      '<div class="nx-menu-inner"><div><div class="nx-menu-label">( Navigate )</div><ul class="nx-menu-main">' +
      main.map(([h, t], i) => `<li><a href="${ROOT}${h}" style="transition-delay:${.15 + i * .06}s"><span>${t}<span class="nx-dot">.</span></span><sup>0${i + 1}</sup></a></li>`).join('') +
      '</ul></div><div><div class="nx-menu-label">( Case studies )</div><ul class="nx-menu-cases">' +
      feat.map((p, i) => `<li style="transition-delay:${.3 + i * .05}s"><a href="${ROOT}work/${p.slug}.html" data-c1="${esc(p.c1)}" data-c2="${esc(p.c2)}" data-t="${esc(p.title)}" data-img="${p.img ? ROOT + esc(p.img) : ''}"><span>${esc(p.title)}</span><span>${esc(p.industry)}</span></a></li>`).join('') +
      `<li style="transition-delay:.7s"><a href="${ROOT}work.html"><span>All ${DATA.projects.length} projects →</span><span></span></a></li>` +
      '</ul></div><div class="nx-menu-foot">' +
      `<a href="mailto:${EMAIL}">${EMAIL}</a><span>India · <span data-clock="short">--:--</span> IST</span><a href="https://wa.me/918360201942" target="_blank" rel="noopener">WhatsApp ↗</a><a href="${ROOT}${RESUME}" target="_blank" rel="noopener" style="color:var(--red)">Download resume ↓</a>` +
      '<span><a href="https://www.linkedin.com/in/sandeepkumarthakur1" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://www.behance.net/sktdesigns" target="_blank" rel="noopener">Behance</a> · <a href="https://github.com/SandeepKumarThakur1" target="_blank" rel="noopener">GitHub</a></span></div></div>';
    header.after(menu);
    menuBtn.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) closeMenu(); });
    if (FINE) {
      const pv = el('div', 'nx-menu-preview', '<div style="position:absolute;inset:0;display:grid;place-items:center;font:800 34px/1 var(--f-display);letter-spacing:-.04em;color:#fff;text-align:center;padding:20px"></div>');
      body.appendChild(pv);
      const pt = pv.firstElementChild; let px = 0, py = 0, tx = 0, ty = 0;
      menu.querySelectorAll('.nx-menu-cases a[data-t]').forEach(a => {
        a.addEventListener('mouseenter', () => { pv.style.background = (a.dataset.img ? `linear-gradient(0deg, rgba(0,0,0,.65), rgba(0,0,0,.1)), url("${a.dataset.img}") center/cover, ` : '') + `radial-gradient(80% 80% at 20% 10%, ${a.dataset.c2}, ${a.dataset.c1} 70%)`; pt.textContent = a.dataset.t; pv.classList.add('on'); });
        a.addEventListener('mouseleave', () => pv.classList.remove('on'));
      });
      const list = menu.querySelector('.nx-menu-cases');
      menu.addEventListener('mousemove', e => { tx = list.getBoundingClientRect().left - 360; ty = e.clientY - 120; });
      pv.style.transition = 'opacity .35s';
      const loop = () => { px = lerp(px, tx, .14); py = lerp(py, ty, .14); pv.style.transform = `translate(${px}px,${py}px)`; requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }

  /* ---------- Hero word follows the mouse ---------- */
  const hw = d.querySelector('.hero-word .fill');
  if (hw && FINE && !RM) d.querySelector('.hero').addEventListener('mousemove', e => { hw.style.setProperty('--hx', (10 + 70 * e.clientX / innerWidth) + '%'); });

  /* ---------- Word reel ---------- */
  d.querySelectorAll('.reel').forEach(box => {
    const col = box.firstElementChild; if (!col || RM) return;
    const n = col.children.length - 1; let i = 0;
    setInterval(() => {
      i++; col.style.transition = ''; col.style.transform = `translateY(${-i * 1.04}em)`;
      if (i === n) setTimeout(() => { col.style.transition = 'none'; col.style.transform = 'none'; i = 0; }, 850);
    }, 2400);
  });

  /* ---------- IST clock ---------- */
  const clocks = () => {
    const now = new Date();
    const t = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(now).toUpperCase();
    const day = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long' }).format(now);
    const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }).format(now);
    d.querySelectorAll('[data-clock]').forEach(c => { c.textContent = c.dataset.clock === 'day' ? `${day} · IST (UTC+5:30)` : t; });
    d.querySelectorAll('[data-mood]').forEach(c => {
      c.textContent = h >= 9 && h < 13 ? 'Morning. Deep in Figma, coffee in hand.' : h >= 13 && h < 19 ? 'Afternoon. Writing code, shipping pages.' : h >= 19 && h < 23 ? 'Evening. Still replying — say hello.' : 'Probably asleep. I reply first thing in the morning.';
    });
  };
  clocks(); setInterval(clocks, 15000);

  /* ---------- Brief builder (footer) ---------- */
  d.querySelectorAll('.brief').forEach(b => {
    const chips = [...b.querySelectorAll('.need')], send = b.querySelector('.brief-send'), lbl = send && send.querySelector('span');
    const upd = () => {
      const p = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent.replace(/^\+\s*/, '').trim());
      const subj = p.length ? `Project enquiry — ${p.join(', ')}` : 'Hello Sandeep';
      const txt = p.length ? `Hi Sandeep,\n\nI'd like help with: ${p.join(', ')}.\n\nAbout my business:\nTimeline:\nBudget:\n` : 'Hi Sandeep,\n\n';
      send.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt)}`;
      if (lbl) lbl.textContent = p.length ? `Send the brief (${p.length})` : 'Just say hello';
    };
    chips.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); upd(); }));
    send && upd();
  });

  /* ---------- Work filters ---------- */
  const fbtns = [...d.querySelectorAll('.filter')];
  if (fbtns.length) {
    const cards = [...d.querySelectorAll('.wcard')], count = d.querySelector('[data-shown]');
    const apply = f => {
      fbtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
      let n = 0;
      cards.forEach(c => { const on = f === 'all' || c.dataset.cats.split(' ').includes(f); c.hidden = !on; if (on) { n++; c.classList.add('nx-in'); } });
      if (count) count.textContent = n;
      if (lenis) lenis.resize();
    };
    fbtns.forEach(b => b.addEventListener('click', () => { apply(b.dataset.f); history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname : '#' + b.dataset.f); }));
    const h = location.hash.slice(1); if (fbtns.some(b => b.dataset.f === h)) apply(h);
  }

  /* ---------- Contact form (FormSubmit) ---------- */
  const form = d.querySelector('form.form');
  if (form) {
    const picks = [...form.querySelectorAll('.chips button')];
    picks.forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true')));
    const ok = form.querySelector('.ok'), send = form.querySelector('.send'), lbl = send.querySelector('.send-lbl');
    const syncInterest = () => { form.elements.interest.value = picks.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent).join(', '); };
    if (location.hash === '#sent') { ok.textContent = 'Thanks — your message is in my inbox. I usually reply within one business day.'; form.classList.add('sent'); }
    form.addEventListener('submit', async e => {
      syncInterest();
      if (!window.fetch || !form.dataset.ajax) return; // plain POST to FormSubmit
      e.preventDefault();
      if (form.elements._honey && form.elements._honey.value) return;
      const fd = new FormData(form), payload = {};
      fd.forEach((v, k) => { if (k !== '_next' && k !== '_honey') payload[k] = v; });
      payload._replyto = payload.email;
      send.disabled = true; send.classList.add('is-loading'); lbl.textContent = 'Sending…'; ok.classList.remove('err'); form.classList.remove('sent');
      let sent = false;
      try {
        const r = await fetch(form.dataset.ajax, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        const j = await r.json().catch(() => ({}));
        sent = r.ok && String(j.success) !== 'false';
      } catch (err) {}
      send.disabled = false; send.classList.remove('is-loading'); lbl.textContent = 'Send message';
      if (sent) {
        ok.textContent = 'Thanks — your message is in my inbox. I usually reply within one business day.';
        form.classList.add('sent'); form.reset(); picks.forEach(b => b.setAttribute('aria-pressed', 'false'));
        return;
      }
      const subj = `Project enquiry from ${fd.get('name') || 'website'}`;
      const txt = `Name: ${fd.get('name')}\nEmail: ${fd.get('email')}\nPhone: ${fd.get('phone') || '—'}\nBudget: ${fd.get('budget') || '—'}\nInterested in: ${fd.get('interest') || '—'}\n\n${fd.get('details')}`;
      ok.classList.add('err');
      ok.innerHTML = `The form couldn’t send just now. <a href="mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt)}" style="color:var(--red);text-decoration:underline">Send it by email instead</a> — your message is filled in.`;
      form.classList.add('sent');
    });
  }
  d.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); const o = b.textContent; b.textContent = 'Copied ✓'; setTimeout(() => { b.textContent = o; }, 1600); } catch (e) {}
  }));

  /* ---------- Clickable case cards ---------- */
  d.querySelectorAll('[data-href]').forEach(c => c.addEventListener('click', e => {
    if (e.target.closest('a,button') || (getSelection() + '')) return; go(new URL(c.dataset.href, location.href).href);
  }));

  /* ---------- Split-word reveals ---------- */
  const splits = [...d.querySelectorAll('[data-split]')];
  const splitWords = root => {
    const w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(tn => {
      const parts = tn.textContent.split(/(\s+)/); if (parts.every(p => !p.trim())) return;
      const f = d.createDocumentFragment();
      parts.forEach(p => { if (!p) return; if (!p.trim()) { f.appendChild(d.createTextNode(p)); return; } const s = el('span', 'nx-w'), i = el('span', 'nx-wi'); i.textContent = p; s.appendChild(i); f.appendChild(s); });
      tn.replaceWith(f);
    });
  };
  if (!RM) splits.forEach(t => { splitWords(t); t.classList.add('nx-split'); });
  d.head.appendChild(el('style', null, '.nx-split .nx-w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em 0;margin:0 -.1em -.14em 0}.nx-split .nx-wi{display:inline-block;transform:translateY(112%);transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}.nx-split.nx-in .nx-wi{transform:none}'));
  const stagger = t => { let line = -1, last = null; t.querySelectorAll('.nx-wi').forEach(w => { const top = Math.round(w.parentElement.offsetTop); if (last === null || Math.abs(top - last) > 4) { line++; last = top; } w.style.transitionDelay = (line * .09 + .02) + 's'; }); };

  /* ---------- Fades ---------- */
  d.querySelectorAll('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => { c.setAttribute('data-nx-fade', ''); c.style.transitionDelay = (i % 4) * .08 + 's'; }));
  d.querySelectorAll('[data-fade]').forEach(n => n.setAttribute('data-nx-fade', ''));
  if (RM) d.querySelectorAll('[data-nx-fade]').forEach(n => n.removeAttribute('data-nx-fade'));

  /* ---------- Counters ---------- */
  const counters = [...d.querySelectorAll('[data-count]')].map(n => {
    const val = parseFloat(n.dataset.count), dec = (n.dataset.count.split('.')[1] || '').length;
    if (!RM) n.firstChild.textContent = (0).toFixed(dec);
    return { n, val, dec, done: RM };
  });
  const runCount = c => {
    if (c.done) return; c.done = true; const t0 = performance.now();
    const st = now => { const p = clamp((now - t0) / 1500, 0, 1), e = 1 - Math.pow(1 - p, 4); c.n.firstChild.textContent = (c.val * e).toFixed(c.dec); if (p < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st);
  };

  function observe() {
    if (RM || !('IntersectionObserver' in window)) { d.querySelectorAll('.nx-split,[data-nx-fade],[data-reveal]').forEach(n => n.classList.add('nx-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting && en.boundingClientRect.bottom > 0) return; const t = en.target; // also reveal anything already scrolled past
      if (t.classList.contains('nx-split')) stagger(t);
      t.classList.add('nx-in');
      if (t.hasAttribute('data-nx-fade') && t.style.transitionDelay) setTimeout(() => { t.style.transitionDelay = ''; }, 1600);
      io.unobserve(t);
    }), { rootMargin: '0px 0px -8% 0px', threshold: .01 });
    d.querySelectorAll('.nx-split,[data-nx-fade],[data-reveal]').forEach(n => io.observe(n));
    const cio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const c = counters.find(c => c.n === en.target); c && runCount(c); cio.unobserve(en.target); } }), { threshold: .4 });
    counters.forEach(c => cio.observe(c.n));
  }

  /* ---------- Marquees ---------- */
  const marqs = [...d.querySelectorAll('.marq')].map(m => {
    const r = { m, x: 0, dir: m.classList.contains('rev') ? 1 : -1, dur: parseFloat(m.dataset.dur) || 40, w: 0, hover: false };
    r.unit = [...m.children].slice(0, Math.max(1, m.children.length / 2));
    m.addEventListener('mouseenter', () => { r.hover = true; }); m.addEventListener('mouseleave', () => { r.hover = false; });
    return r;
  });
  const measure = () => marqs.forEach(r => {
    r.w = r.unit.reduce((s, c) => s + c.getBoundingClientRect().width, 0); if (!r.w) return;
    while (r.m.scrollWidth < innerWidth * 1.2 + r.w * 2) r.unit.forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); r.m.appendChild(k); });
    if (r.dir === 1 && r.x === 0) r.x = -r.w;
  });
  measure(); addEventListener('resize', measure); addEventListener('load', measure);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(measure);

  /* ---------- Main loop ---------- */
  const covers = [...d.querySelectorAll('.cover, .portrait img')];
  let lastY = scrollY, sv = 0, lastT = performance.now(), dir = 1;
  const loop = now => {
    const dt = Math.min(64, now - lastT) / 1000; lastT = now;
    const y = scrollY, dy = y - lastY; lastY = y;
    sv = lerp(sv, dt > 0 ? dy / dt : 0, .12);
    if (Math.abs(dy) > .5) dir = dy > 0 ? 1 : -1;
    const max = html.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
    if (header && !menuOpen) { if (y > 240 && dy > 3) header.classList.add('nx-hide'); else if (dy < -3 || y < 120) header.classList.remove('nx-hide'); }
    if (!RM) {
      const boost = 1 + clamp(Math.abs(sv) / 600, 0, 4), skew = clamp(sv / 180, -6, 6);
      marqs.forEach(r => {
        if (!r.w) return;
        r.x += (r.hover ? 0 : (r.w / r.dur) * boost * r.dir * dir) * dt;
        if (r.x <= -r.w) r.x += r.w; if (r.x > 0) r.x -= r.w;
        r.m.style.transform = `translate3d(${r.x.toFixed(1)}px,0,0) skewX(${(-skew * .6).toFixed(2)}deg)`;
      });
      const vh = innerHeight;
      covers.forEach(c => {
        const b = c.getBoundingClientRect(); if (b.bottom < -100 || b.top > vh + 100) return;
        const rel = clamp(((b.top + b.height / 2) - vh / 2) / (vh / 2 + b.height / 2), -1, 1);
        c.style.setProperty('--py', (-rel * b.height * .08).toFixed(1) + 'px');
        c.style.setProperty('--my', (rel * b.height * .05).toFixed(1) + 'px');
      });
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* ---------- Hero: case-study slider ---------- */
  const visible = (n, cb) => { if (!('IntersectionObserver' in window)) { cb(true); return; } new IntersectionObserver(es => es.forEach(en => cb(en.isIntersecting)), { threshold: .2 }).observe(n); };
  d.querySelectorAll('[data-hs]').forEach(hs => {
    const slides = [...hs.querySelectorAll('.hs-slide')], titles = [...hs.querySelectorAll('.hs-t')], bars = [...hs.querySelectorAll('.hs-bars i')];
    const count = hs.querySelector('.hs-count b'), DUR = 5000; let i = 0, timer = null, left = DUR, started = 0, inView = true, hover = false;
    hs.style.setProperty('--hs-dur', DUR + 'ms');
    const show = (n, back) => {
      const prev = i; i = (n + slides.length) % slides.length; if (prev === i) return;
      hs.classList.toggle('back', !!back);
      slides.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('was', k === prev); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      titles.forEach((t, k) => { const on = k === i; t.classList.toggle('is-on', on); on ? t.removeAttribute('tabindex') : t.setAttribute('tabindex', '-1'); t.setAttribute('aria-hidden', on ? 'false' : 'true'); });
      count.textContent = String(i + 1).padStart(2, '0');
      bars.forEach((b, k) => { b.classList.toggle('done', k < i); b.classList.remove('run'); }); void hs.offsetWidth; bars[i].classList.add('run');
      setTimeout(() => slides[prev].classList.remove('was'), 1200);
      restart();
    };
    const stop = () => { clearTimeout(timer); timer = null; };
    const restart = () => { stop(); left = DUR; schedule(); };
    const schedule = () => { if (RM || hover || !inView) return; started = performance.now(); timer = setTimeout(() => show(i + 1), left); };
    hs.querySelector('.hs-next').addEventListener('click', () => show(i + 1));
    hs.querySelector('.hs-prev').addEventListener('click', () => show(i - 1, true));
    bars.forEach((b, k) => b.addEventListener('click', () => show(k, k < i)));
    hs.addEventListener('mouseenter', () => { hover = true; if (timer) { left -= performance.now() - started; stop(); } });
    hs.addEventListener('mouseleave', () => { hover = false; schedule(); });
    visible(hs, v => { inView = v; hs.classList.toggle('paused', !v); if (v && !timer) schedule(); if (!v && timer) { left -= performance.now() - started; stop(); } });
    if (!RM) bars[0].classList.add('run'); else bars.forEach(b => b.classList.add('done'));
    let sx = null; hs.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    hs.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1, dx > 0); sx = null; });
  });

  /* ---------- Hero headline pill: photos cycle ---------- */
  d.querySelectorAll('.ht-pill').forEach(pill => {
    const im = [...pill.querySelectorAll('img')]; if (im.length < 2 || RM) return; let k = 0;
    setInterval(() => { const prev = k; k = (k + 1) % im.length; im.forEach(x => x.classList.remove('was')); im[prev].classList.replace('on', 'was'); im[k].classList.add('on'); }, 1900);
  });

  /* ---------- Cover photo sliders (2–3 photos, auto while visible) ---------- */
  d.querySelectorAll('[data-cover]').forEach((cv, n) => {
    const im = [...cv.querySelectorAll('.cv-imgs img')], dots = [...cv.querySelectorAll('.cv-dots i')]; if (im.length < 2) return;
    const DUR = 3600; let i = 0, timer = null, inView = false, hover = false;
    cv.style.setProperty('--cv-dur', DUR + 'ms');
    const show = (k, back) => {
      const prev = i; i = (k + im.length) % im.length; cv.classList.toggle('back', !!back);
      im.forEach((x, j) => { x.classList.toggle('on', j === i); x.classList.toggle('was', j === prev && prev !== i); x.loading = 'eager'; });
      dots.forEach((dt, j) => { dt.classList.remove('on'); dt.classList.toggle('done', j < i); }); void cv.offsetWidth; dots[i] && dots[i].classList.add('on');
      plan();
    };
    const plan = () => { clearTimeout(timer); timer = null; if (!RM && inView && !hover) timer = setTimeout(() => show(i + 1), DUR + (n % 3) * 250); };
    const nx = cv.querySelector('.cv-next'), pv = cv.querySelector('.cv-prev');
    nx && nx.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); show(i + 1); });
    pv && pv.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); show(i - 1, true); });
    const host = cv.closest('.case-card, .wcard, .next-case') || cv;
    if (!cv.querySelector('.cv-nav')) { host.addEventListener('mouseenter', () => { hover = true; clearTimeout(timer); }); host.addEventListener('mouseleave', () => { hover = false; plan(); }); }
    visible(cv, v => { inView = v; if (v) { dots[i] && dots[i].classList.add('on'); plan(); } else { clearTimeout(timer); timer = null; } });
  });

  /* ---------- Spotlight + tilt ---------- */
  if (FINE && !RM) {
    d.querySelectorAll('.tile, .value, .way, .brief, .plan, .clock-card, .svc, .situ a').forEach(c => {
      c.classList.add('spot');
      c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, { passive: true });
    });
    d.querySelectorAll('[data-tilt]').forEach(c => {
      c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 10).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 10).toFixed(2) + 'deg'); });
      c.addEventListener('mouseleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------- Cursor + magnetic ---------- */
  if (FINE && !RM) {
    html.classList.add('nx-has-cursor');
    const ring = el('div', 'nx-cursor is-hidden', '<span></span>'), dot = el('div', 'nx-cursor-dot is-hidden');
    ring.setAttribute('aria-hidden', 'true'); dot.setAttribute('aria-hidden', 'true'); body.append(ring, dot);
    const lbl = ring.firstChild; let mx = -100, my = -100, rx = -100, ry = -100;
    d.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY; ring.classList.remove('is-hidden'); dot.classList.remove('is-hidden');
      const t = e.target, lab = t.closest('[data-cursor]'), link = t.closest('a, button, summary, [role=button]'), field = t.closest('input, textarea');
      const isLab = !!lab && !(link && !link.matches('[data-cursor]') && lab.contains(link));
      ring.classList.toggle('is-label', isLab); if (lab) lbl.textContent = lab.dataset.cursor;
      ring.classList.toggle('is-link', !!link && !isLab); ring.classList.toggle('is-text', !!field);
      dot.classList.toggle('is-hidden', isLab || !!field);
    }, { passive: true });
    d.addEventListener('mouseleave', () => { ring.classList.add('is-hidden'); dot.classList.add('is-hidden'); });
    d.addEventListener('mousedown', () => ring.classList.add('is-down')); d.addEventListener('mouseup', () => ring.classList.remove('is-down'));
    const cl = () => { rx = lerp(rx, mx, .18); ry = lerp(ry, my, .18); ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; dot.style.transform = `translate3d(${mx}px,${my}px,0)`; requestAnimationFrame(cl); };
    requestAnimationFrame(cl);
    [...d.querySelectorAll('[data-mag], .nx-menu-btn')].forEach(m => {
      m.classList.add('nx-mag'); const host = m.closest('a, button') || m;
      host.addEventListener('mousemove', e => { const r = m.getBoundingClientRect(), k = m.offsetWidth < 80 ? .35 : .2; m.style.translate = `${((e.clientX - r.left - r.width / 2) * k).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * k).toFixed(1)}px`; });
      host.addEventListener('mouseleave', () => { m.style.translate = ''; });
    });
  }
})();
