/* SKT cookie consent + visitor analytics
   - Shows a banner on the first visit: Accept all / Reject / Preferences.
   - Records every choice (accepted / rejected / custom) to /api/track.
   - Accepted: counts unique visitors with a first-party cookie (skt_vid), sessions, pages, time on page.
   - Rejected or not decided yet: counts an anonymous page view only (no cookie, no ID).
   Re-open the banner from anywhere with SKTConsent.open() */
(function () {
  if (window.SKTConsent) return;
  var BASE = location.hostname === "sktdesign.netlify.app" ? "" : "https://sktdesign.netlify.app"; /* other hosts (Vercel) report to the Netlify backend */
  var API = BASE + "/api/track", KEY = "skt_consent", DAYS = 180;

  function getCookie(n) { var m = document.cookie.match("(?:^|; )" + n + "=([^;]*)"); return m ? decodeURIComponent(m[1]) : null; }
  function setCookie(n, v, days) { document.cookie = n + "=" + encodeURIComponent(v) + "; max-age=" + days * 86400 + "; path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : ""); }
  function delCookie(n) { document.cookie = n + "=; max-age=0; path=/"; }
  function uid() { return (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && Date.now() - s.ts < DAYS * 864e5) return s; } catch (e) {} var c = getCookie(KEY); return c ? { analytics: c === "accepted", ts: Date.now() } : null; }

  var state = load();
  var isBot = /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent);

  function device() { var w = innerWidth; return w < 640 ? "Mobile" : w < 1024 ? "Tablet" : "Desktop"; }
  function browser() { var u = navigator.userAgent; return /Edg\//.test(u) ? "Edge" : /OPR\//.test(u) ? "Opera" : /SamsungBrowser/.test(u) ? "Samsung" : /Chrome\//.test(u) ? "Chrome" : /Firefox\//.test(u) ? "Firefox" : /Safari\//.test(u) ? "Safari" : "Other"; }
  function refHost() { try { var h = new URL(document.referrer).hostname; return h && h !== location.hostname ? h.replace(/^www\./, "") : ""; } catch (e) { return ""; } }
  function utm() { var p = new URLSearchParams(location.search), o = {}; ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) { if (p.get(k)) o[k.slice(4)] = p.get(k).slice(0, 60); }); return o; }

  function send(payload, beacon) {
    if (isBot || location.protocol === "file:") return;
    var body = JSON.stringify(payload);
    try {
      if (beacon && navigator.sendBeacon) { navigator.sendBeacon(API, new Blob([body], { type: "text/plain" })); return; }
      fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  }

  function allowed() { return !!(state && state.analytics); }

  function ids() {
    var newVisitor = false, vid = getCookie("skt_vid");
    if (!vid) { vid = uid(); newVisitor = true; }
    setCookie("skt_vid", vid, 365);
    var sid = null; try { sid = sessionStorage.getItem("skt_sid"); if (!sid) { sid = uid(); sessionStorage.setItem("skt_sid", sid); } } catch (e) {}
    return { vid: vid, sid: sid, nv: newVisitor };
  }

  function base(t) {
    var o = { t: t, page: location.pathname.replace(/index\.html$/, "") || "/", consent: state ? (state.analytics ? "accepted" : "rejected") : "none" };
    if (allowed()) { var i = ids(); o.vid = i.vid; o.sid = i.sid; o.nv = i.nv; }
    return o;
  }

  /* Public tracker other scripts (the chatbot) can use */
  function track(t, data) { var o = base(t); for (var k in data || {}) o[k] = data[k]; send(o, t === "leave"); }

  var started = Date.now(), pvSent = false;
  function pageview(upgrade) {
    if (pvSent) return; pvSent = true;
    var o = base("pageview"); if (upgrade) o.upgrade = true;
    o.host = location.hostname; o.ref = refHost(); o.device = device(); o.browser = browser();
    if (allowed()) { o.title = document.title.slice(0, 90); o.lang = navigator.language; o.utm = utm(); }
    send(o);
  }
  addEventListener("pagehide", function () { if (allowed()) track("leave", { sec: Math.min(1800, Math.round((Date.now() - started) / 1000)) }); });

  /* ---------- Banner UI ---------- */
  var css = "\
.skc{position:fixed;left:20px;bottom:20px;z-index:99997;width:400px;max-width:calc(100vw - 24px);background:#131315;color:#ECECEE;border:1px solid #2a2a2e;border-radius:20px;padding:20px;font:14px/1.55 Manrope,system-ui,sans-serif;box-shadow:0 30px 70px rgba(0,0,0,.55);transform:translateY(20px);opacity:0;transition:.35s cubic-bezier(.2,.8,.2,1)}\
.skc.on{transform:none;opacity:1}\
.skc h4{margin:0 0 6px;font:700 17px/1.2 'Bricolage Grotesque',Manrope,sans-serif;display:flex;align-items:center;gap:9px;letter-spacing:-.01em}\
.skc h4 svg{flex:none}\
.skc p{margin:0 0 14px;color:#B9B9C0}.skc p a{color:#FF3D5E}\
.skc .row{display:flex;gap:8px;flex-wrap:wrap}\
.skc button{font:600 13.5px Manrope,system-ui,sans-serif;border-radius:999px;padding:10px 16px;cursor:pointer;border:1px solid #34343A;background:transparent;color:#ECECEE;min-height:42px;transition:.2s}\
.skc button:hover{border-color:#9B9BA3}\
.skc .acc{background:#E21E34;border-color:#E21E34;color:#fff;flex:1}.skc .acc:hover{background:#FF3D5E;border-color:#FF3D5E}\
.skc .prefs{display:none;margin:0 0 14px;border-top:1px solid #242428;padding-top:12px}.skc.open-p .prefs{display:block}\
.skc .opt{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0}\
.skc .opt b{display:block;font-size:13.5px}.skc .opt small{color:#9B9BA3;font-size:12.5px}\
.skc .sw{position:relative;width:44px;height:26px;flex:none}.skc .sw input{opacity:0;width:0;height:0}\
.skc .sw i{position:absolute;inset:0;background:#34343A;border-radius:99px;transition:.2s;cursor:pointer}.skc .sw i:before{content:'';position:absolute;width:20px;height:20px;left:3px;top:3px;border-radius:50%;background:#fff;transition:.2s}\
.skc .sw input:checked+i{background:#E21E34}.skc .sw input:checked+i:before{transform:translateX(18px)}.skc .sw input:disabled+i{opacity:.55;cursor:not-allowed}\
.skc .sw input:focus-visible+i{outline:2px solid #FF3D5E;outline-offset:2px}\
@media(max-width:520px){.skc{left:12px;right:12px;bottom:12px;width:auto}}\
@media(prefers-reduced-motion:reduce){.skc{transition:none}}";

  var el;
  function build() {
    if (el) return el;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    el = document.createElement("div"); el.className = "skc"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Cookie preferences");
    el.innerHTML =
      '<h4><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5z" fill="#E21E34"/><circle cx="8.5" cy="10.5" r="1.4" fill="#131315"/><circle cx="14" cy="15" r="1.4" fill="#131315"/><circle cx="9" cy="16" r="1" fill="#131315"/></svg>Cookies, your choice</h4>' +
      '<p>I use cookies to see how visitors find and use this site, so I can make it better. No ads, no selling data. <a href="/privacy.html">Privacy policy</a></p>' +
      '<div class="prefs"><label class="opt"><span><b>Essential</b><small>Remembers your cookie choice and chat.</small></span><span class="sw"><input type="checkbox" checked disabled><i></i></span></label>' +
      '<label class="opt"><span><b>Analytics</b><small>Counts visits, pages viewed and time on site.</small></span><span class="sw"><input type="checkbox" id="skc-an"><i></i></span></label></div>' +
      '<div class="row"><button class="acc" data-a="accept">Accept all</button><button data-a="reject">Reject</button><button data-a="prefs">Preferences</button></div>';
    document.body.appendChild(el);
    el.addEventListener("click", function (e) {
      var a = e.target.closest("button") && e.target.closest("button").dataset.a; if (!a) return;
      if (a === "accept") choose(true, "accepted");
      else if (a === "reject") choose(false, "rejected");
      else if (a === "prefs") { if (el.classList.contains("open-p")) choose(el.querySelector("#skc-an").checked, "custom"); else { el.classList.add("open-p"); e.target.textContent = "Save choices"; el.querySelector("#skc-an").checked = allowed(); } }
    });
    return el;
  }
  function show() { build(); document.documentElement.classList.add("skc-on"); requestAnimationFrame(function () { el.classList.add("on"); }); }
  function hide() { document.documentElement.classList.remove("skc-on"); if (!el) return; el.classList.remove("on"); setTimeout(function () { if (el) { el.remove(); el = null; } }, 400); }

  function choose(analytics, label) {
    var had = state;
    state = { analytics: analytics, ts: Date.now(), v: 1 };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    setCookie(KEY, analytics ? "accepted" : "rejected", DAYS);
    if (!analytics) { delCookie("skt_vid"); try { sessionStorage.removeItem("skt_sid"); } catch (e) {} }
    send({ t: "consent", choice: label === "custom" ? (analytics ? "accepted" : "rejected") : label, custom: label === "custom", page: location.pathname, changed: !!had });
    if (analytics && !had) { pvSent = false; pageview(true); } /* upgrade the first page view now that we may count it */
    hide();
    document.dispatchEvent(new CustomEvent("skt:consent", { detail: state }));
  }

  window.SKTConsent = { open: function () { hide(); setTimeout(show, el ? 420 : 0); }, get: function () { return state; } };
  window.SKTTrack = track;

  /* wait until the site's intro loader has finished (html.nx-ready), max 7s */
  function whenReady(fn) {
    var h = document.documentElement, done = false;
    function go() { if (!done) { done = true; mo.disconnect(); fn(); } }
    var mo = new MutationObserver(function () { if (h.classList.contains("nx-ready")) go(); });
    if (h.classList.contains("nx-ready") || !h.classList.contains("nx-js")) return go();
    mo.observe(h, { attributes: true, attributeFilter: ["class"] }); setTimeout(go, 7000);
  }
  window.SKTWhenReady = whenReady;

  function init() {
    if (state) pageview();
    else { whenReady(function () { setTimeout(show, 700); }); /* undecided: count an anonymous view; if they accept, it upgrades */ pageview(); pvSent = true; }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
