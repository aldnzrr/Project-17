/* ==========================================================
   RUMA BUAH — perilaku & animasi mengikuti referensi
   GSAP + ScrollTrigger + Lenis + Matter.js + three.js (jar.js)
   ========================================================== */
(function () {
  "use strict";
  const P = window.PRODUCTS, C = window.CATEGORIES, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  if (!window.gsap) { root.classList.remove("is-booting", "is-text-reveal-enabled"); return; }
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  [["pagein", ".645,.045,.355,1"], ["linedraw", ".65,.05,.36,1"], ["textveil", ".165,1,.32,1"], ["headermark", ".22,1,.36,1"]]
    .forEach(([n, v]) => CustomEase.create(n, v));

  const ms = (name, fb) => {
    const v = getComputedStyle(root).getPropertyValue(name).trim(), n = parseFloat(v);
    return Number.isFinite(n) ? (v.endsWith("ms") ? n : n * 1000) : fb;
  };
  const setAppHeight = () => root.style.setProperty("--app-height", `${Math.round(window.visualViewport?.height ?? innerHeight)}px`);
  setAppHeight(); addEventListener("resize", setAppHeight);

  /* ---------------------------------------------------------- */
  /* LOGO                                                        */
  /* ---------------------------------------------------------- */
  const ICON = `<g class="logo-icon"><circle cx="75.5" cy="29" r="26" fill="none" stroke="currentColor" stroke-width="3.2"/><circle cx="75.5" cy="29" r="19" fill="none" stroke="currentColor" stroke-width="2"/>${Array.from({length:8},(_,i)=>{const a=i*45*Math.PI/180;return `<line x1="${75.5+5*Math.cos(a)}" y1="${29+5*Math.sin(a)}" x2="${75.5+19*Math.cos(a)}" y2="${29+19*Math.sin(a)}" stroke="currentColor" stroke-width="2"/>`}).join("")}<rect x="71" y="24.5" width="9" height="9" rx="1.2" transform="rotate(45 75.5 29)" fill="currentColor"/><path d="M75.5 3c4-6 12-6 15-2-5 3-11 3-15 2z" fill="currentColor"/></g>`;
  const LOGO = `<svg viewBox="0 0 151 130" aria-hidden="true">${ICON}
    <g class="logo-word"><text x="75.5" y="90" text-anchor="middle" font-family="'Playfair Display', serif" font-size="23.5" letter-spacing="0" fill="currentColor">RUMA BUAH</text></g>
    <g class="logo-sub"><text x="75.5" y="117" text-anchor="middle" font-family="'Playfair Display', serif" font-style="italic" font-size="20" fill="currentColor">jus alami</text></g></svg>`;
  const MARK = `<svg viewBox="22 0 107 58" aria-hidden="true">${ICON.replace('class="logo-icon"', "")}</svg>`;
  const WORDMARK = `<svg viewBox="0 0 1000 250" aria-hidden="true"><text x="500" y="150" text-anchor="middle" font-family="'Playfair Display', serif" font-size="150" textLength="990" lengthAdjust="spacingAndGlyphs" fill="currentColor">RUMA BUAH</text><text x="985" y="238" text-anchor="end" font-family="'Playfair Display', serif" font-style="italic" font-size="74" fill="#e94e1b">jus alami</text></svg>`;

  const roll = (t) => `<span class="roll">${[...t].map((c, i) => `<span class="roll__char" style="--i:${i}"><span class="roll__top">${c === " " ? "&nbsp;" : esc(c)}</span><span class="roll__bot">${c === " " ? "&nbsp;" : esc(c)}</span></span>`).join("")}</span>`;

  /* ---------------------------------------------------------- */
  /* SHELL                                                       */
  /* ---------------------------------------------------------- */
  const NAV_PRIMARY = [
    { label: "Beranda", url: "index.html", match: "home" },
    { label: "Varian", url: "index.html#cold-pressed", match: "product" },
    { label: "Cerita", url: "index.html#cerita" },
    { label: "Kontak", url: "#kontak" }
  ];
  const NAV_SECONDARY = [
    { label: "Instagram", url: "https://instagram.com", ext: true },
    { label: "Email", url: "mailto:halo@rumabuah.id", ext: true },
    { label: "Pesan", url: "https://wa.me/", ext: true }
  ];

  function buildShell() {
    const last = NAV_PRIMARY.length - 1;
    document.body.insertAdjacentHTML("afterbegin", `
<header class="site-header is-initial" id="siteHeader" data-header-theme="dark">
  <div class="site-header__bar">
    <div class="site-header__side site-header__side--start">
      <nav class="site-lang-switcher" aria-label="Pilihan bahasa">
        <a href="${location.pathname.split("/").pop() || "index.html"}${location.search}" class="site-lang-switcher__item is-active" aria-current="true">ID</a>
        <a href="#" class="site-lang-switcher__item" data-lang-soon aria-label="English (segera)">EN</a>
      </nav>
    </div>
    <div class="site-header__center">
      <div class="site-header__brand" id="headerBrand">
        <a href="index.html" aria-label="Ruma Buah"><span class="site-header__brand-track"><span class="site-logo">${LOGO}</span></span></a>
      </div>
    </div>
    <div class="site-header__side site-header__side--end">
      <button class="site-menu-toggle" id="menuToggle" type="button" aria-controls="site-full-page-nav" aria-expanded="false" aria-label="menu">
        <span class="site-menu-toggle__pill"><span class="site-menu-toggle__pill-track" aria-hidden="true">
          <span class="site-menu-toggle__label site-menu-toggle__label--menu">${roll("menu")}</span>
          <span class="site-menu-toggle__label site-menu-toggle__label--close">${roll("tutup")}</span>
        </span></span>
        <span class="site-menu-toggle__disc" aria-hidden="true"><span class="site-menu-toggle__symbol-track"><span class="site-menu-toggle__diamond"></span><svg class="site-menu-toggle__close-icon" viewBox="0 0 12 12"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></span></span>
      </button>
    </div>
  </div>
</header>`);

    const fpItem = (it, i) => {
      const active = it.match === page;
      return `<li class="fp-nav__item${active ? " is-active" : ""}${i === last ? " is-last" : ""}" style="--i:${i};--fp-marker-delay:${(0.45 + i * 0.08).toFixed(2)}s">
        <div class="fp-nav__row">
          <a href="${it.url}" class="fp-nav__link"${active ? ' aria-current="page"' : ""}>
            <span class="fp-nav__roll">
              <span class="fp-nav__reveal" data-text-reveal data-text-reveal-nav data-text-reveal-mode="chars" data-text-reveal-delay="${(0.45 + i * 0.08).toFixed(2)}">${esc(it.label)}</span>
              <span class="fp-nav__roll-clone" aria-hidden="true">${[...it.label].map((c, k) => `<span class="fp-nav__roll-char" style="--i:${k}"><span class="fp-nav__char-bot">${c === " " ? "&nbsp;" : esc(c)}</span></span>`).join("")}</span>
            </span>
            <span class="fp-nav__marker-mask" aria-hidden="true"><span class="fp-nav__marker"></span></span>
          </a>
          ${i === last ? `<ul class="fp-nav__secondary">${NAV_SECONDARY.map((s, k) => `<li class="fp-nav__secondary-item" style="--fp-marker-delay:${(0.77 + k * 0.08).toFixed(2)}s"><a href="${s.url}" class="fp-nav__secondary-link" ${s.ext ? 'target="_blank" rel="noopener"' : ""}><span class="fp-nav__roll"><span class="fp-nav__reveal" data-text-reveal data-text-reveal-nav data-text-reveal-mode="chars" data-text-reveal-delay="${(0.77 + k * 0.08).toFixed(2)}">${s.label}</span><span class="fp-nav__roll-clone" aria-hidden="true">${[...s.label].map((c, j) => `<span class="fp-nav__roll-char" style="--i:${j}"><span class="fp-nav__char-bot">${esc(c)}</span></span>`).join("")}</span></span><span class="fp-nav__arrow-mask" aria-hidden="true"><svg class="fp-nav__arrow" viewBox="0 0 11 11"><path d="M2 9L9 2M3.5 2H9v5.5" stroke="currentColor" stroke-width="1.3" fill="none"/></svg></span></a></li>`).join("")}</ul>` : ""}
        </div>
      </li>`;
    };
    document.body.insertAdjacentHTML("beforeend", `
<div class="site-nav-overlay" id="navOverlay" tabindex="-1">
  <div class="site-full-page-nav" id="site-full-page-nav" aria-hidden="true">
    <div class="site-full-page-nav__inner">
      <nav class="fp-nav__primary" aria-label="Navigasi utama">
        <ul class="fp-nav__list" style="--fp-nav-last:${last}">${NAV_PRIMARY.map(fpItem).join("")}</ul>
      </nav>
    </div>
  </div>
</div>
<div class="cursor-label" id="cursorLabel" aria-hidden="true"><div class="cursor-label__pill"><span class="cursor-label__diamond"></span><span class="cursor-label__text"></span></div></div>
<div class="site-app-overlay" aria-hidden="true" style="position:fixed;inset:0;pointer-events:none;z-index:9999">
  <div class="page-transition" id="pageTransition"><div class="page-transition__panel"></div><div class="page-transition__line"></div></div>
</div>`);

    $(".site-shell").insertAdjacentHTML("beforeend", `
<footer class="site-footer" id="kontak" data-header-light>
  <div class="container site-footer__inner">
    <div class="grid-12 site-footer__logo-row"><div class="site-footer__logo">${WORDMARK}</div></div>
    <div class="grid-12 site-footer__grid">
      <div class="site-footer__brand">
        <div class="site-footer__mark">${MARK}</div>
        <div class="site-footer__copyright">
          <p class="site-footer__copyright-strong" data-text-reveal data-text-reveal-mode="lines">©2026 | Ruma Buah</p>
          <p data-text-reveal data-text-reveal-mode="lines">CV Ruma Buah Nusantara</p>
          <p class="site-footer__vat" data-text-reveal data-text-reveal-mode="lines">NIB 1234567890123</p>
        </div>
      </div>
      <nav class="site-footer__nav" aria-label="Footer">
        <ul class="site-footer__links">
          <li><a href="index.html" class="site-footer__link${page === "home" ? " is-active" : ""}" data-text-reveal data-text-reveal-mode="lines">Beranda</a></li>
          ${C.map(c => `<li><a href="index.html#${c.id}" class="site-footer__link" data-text-reveal data-text-reveal-mode="lines">${c.name}</a></li>`).join("")}
          <li><a href="index.html#cerita" class="site-footer__link" data-text-reveal data-text-reveal-mode="lines">Cerita</a></li>
        </ul>
        <ul class="site-footer__links site-footer__links--secondary">
          <li><a href="#kontak" class="site-footer__link" data-text-reveal data-text-reveal-mode="lines">Kontak</a></li>
          <li><a href="https://wa.me/" target="_blank" rel="noopener" class="site-footer__link" data-text-reveal data-text-reveal-mode="lines">Pesan</a></li>
        </ul>
      </nav>
      <div class="site-footer__sedi">
        <div class="site-footer__block">
          <p class="site-footer__label" data-text-reveal data-text-reveal-mode="lines">Kantor</p>
          <div class="site-footer__text" data-default-text-reveal-mode="lines"><p>Jl. Raya Ubud No. 12</p><p>80571 - Gianyar, Bali</p></div>
        </div>
        <div class="site-footer__block">
          <p class="site-footer__label" data-text-reveal data-text-reveal-mode="lines">Dapur produksi</p>
          <div class="site-footer__text" data-default-text-reveal-mode="lines"><p>Jl. Subak Sok Wayah No. 3</p><p>80571 - Tegallalang, Bali</p></div>
        </div>
      </div>
      <div class="site-footer__contact">
        <div class="site-footer__block">
          <p class="site-footer__label" data-text-reveal data-text-reveal-mode="lines">Ikuti kami</p>
          <ul class="site-footer__social"><li><a href="https://instagram.com" target="_blank" rel="noopener" class="site-footer__link" data-text-reveal data-text-reveal-mode="lines">@instagram</a></li></ul>
        </div>
        <div class="site-footer__mail">
          <div class="site-footer__message" data-default-text-reveal-mode="lines"><p>Punya pertanyaan, ingin memesan untuk acara, atau sekadar ingin tahu lebih banyak tentang kami? Kirim pesan, kami senang bercerita tentang Ruma Buah.</p></div>
          <a href="mailto:halo@rumabuah.id" class="site-footer__email" data-text-reveal data-text-reveal-mode="lines">halo@rumabuah.id</a>
        </div>
      </div>
    </div>
    <div class="site-footer__bottom">
      <div class="site-legal"><a href="#" class="site-legal__link">Privasi &amp; Cookie</a></div>
      <span class="site-footer__credit">Contoh merek fiktif</span>
    </div>
  </div>
</footer>`);
  }

  /* ---------------------------------------------------------- */
  /* LENIS                                                       */
  /* ---------------------------------------------------------- */
  let lenis = null;
  function initLenis() {
    if (reduce || !window.Lenis) return;
    lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, syncTouch: true, syncTouchLerp: 0.085 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollY_ = () => Math.max(0, lenis ? lenis.scroll : scrollY);
  const scrollToEl = (el, opts = {}) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { force: true, ...opts });
    else el.scrollIntoView(opts.immediate ? undefined : { behavior: "smooth" });
  };

  /* ---------------------------------------------------------- */
  /* TEXT REVEAL (rvl-ink)                                       */
  /* ---------------------------------------------------------- */
  const CFG = { lines: { duration: 0.55, stagger: 0.08, distance: 112 }, chars: { duration: 0.95, stagger: 0.02, distance: 108 } };
  function wrapWords(el) {
    const words = [];
    const walk = (node, style) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "rvl-ink__word"; w.textContent = part;
            if (style) w.style.cssText = style;
            words.push(w); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          const t = n.tagName;
          const st = (style || "") + (t === "STRONG" || t === "B" ? "font-weight:600;" : "") + (t === "EM" || t === "I" ? "font-style:italic;" : "");
          walk(n, st);
        }
      });
    };
    walk(el, "");
    return words;
  }
  class Reveal {
    constructor(el, opts = {}) {
      this.el = el; this.opts = opts; this.html = el.innerHTML; this.played = false;
      const mode = el.dataset.textRevealMode === "chars" ? "chars" : "lines";
      const d = el.dataset;
      this.cfg = {
        mode,
        start: d.textRevealStart || "top 91%",
        duration: parseFloat(d.textRevealDuration) || CFG[mode].duration,
        stagger: parseFloat(d.textRevealStagger) || CFG[mode].stagger,
        distance: parseFloat(d.textRevealDistance) || CFG[mode].distance,
        delay: parseFloat(d.textRevealDelay) || 0,
        trigger: d.textRevealTrigger || "scroll"
      };
      if (!el.hasAttribute("aria-label")) { el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim()); this.managedLabel = true; }
      this.lastW = Math.round(el.getBoundingClientRect().width);
      this.prepare();
    }
    split() {
      const el = this.el;
      el.classList.add("rvl-ink", this.cfg.mode === "chars" ? "rvl-ink--chars" : "rvl-ink--lines");
      const words = wrapWords(el);
      if (this.cfg.mode === "chars") {
        const units = [];
        words.forEach((w) => {
          const chars = [...w.textContent]; w.textContent = "";
          chars.forEach((c) => {
            const m = document.createElement("span"); m.className = "rvl-ink__mask"; m.setAttribute("aria-hidden", "true");
            const u = document.createElement("span"); u.className = "rvl-ink__unit rvl-ink__char"; u.textContent = c;
            m.appendChild(u); w.appendChild(m); units.push(u);
          });
          w.setAttribute("aria-hidden", "true");
        });
        return units;
      }
      // baris: kelompokkan kata berdasarkan posisi vertikal
      const lines = []; let top = null;
      words.forEach((w) => {
        const t = w.offsetTop;
        if (top === null || Math.abs(t - top) > 3) { lines.push([]); top = t; }
        lines[lines.length - 1].push(w);
      });
      el.innerHTML = "";
      return lines.map((ws) => {
        const m = document.createElement("span"); m.className = "rvl-ink__mask"; m.setAttribute("aria-hidden", "true");
        const u = document.createElement("span"); u.className = "rvl-ink__unit rvl-ink__line";
        ws.forEach((w, i) => { if (i) u.appendChild(document.createTextNode(" ")); u.appendChild(w); });
        m.appendChild(u); el.appendChild(m); return u;
      });
    }
    prepare() {
      this.targets = this.split();
      gsap.set(this.targets, { yPercent: this.cfg.distance, force3D: true });
      this.tl = gsap.timeline({ paused: true, defaults: { ease: this.opts.ease || "textveil" } })
        .to(this.targets, { yPercent: 0, duration: this.cfg.duration, delay: this.cfg.delay, stagger: { each: this.cfg.stagger, from: "start" } });
      this.el.classList.add("is-text-reveal-ready");
      if (this.opts.manual) return;
      if (this.cfg.trigger === "load") { requestAnimationFrame(() => this.play()); return; }
      this.st = ScrollTrigger.create({ trigger: this.el, start: this.cfg.start, once: true, onEnter: () => this.play() });
    }
    play() { if (this.played && !this.opts.manual) return; this.played = true; this.tl.timeScale(1).play(0); }
    reverse(ts = 1) { this.tl.timeScale(ts).reverse(); }
    rebuild() {
      const done = this.played;
      this.st?.kill(); this.tl?.kill();
      this.el.innerHTML = this.html; this.el.classList.remove("rvl-ink", "rvl-ink--lines", "rvl-ink--chars");
      this.prepare();
      if (done) { this.tl.progress(1).pause(); this.played = true; }
    }
  }
  const reveals = [];
  function applyDefaultReveal(scope = document) {
    $$("[data-default-text-reveal-mode]", scope).forEach((wrap) => {
      Array.from(wrap.children).forEach((c) => {
        if (c.tagName === "P" && !c.hasAttribute("data-text-reveal")) { c.setAttribute("data-text-reveal", ""); c.dataset.textRevealMode = wrap.dataset.defaultTextRevealMode; }
      });
    });
  }
  function initReveals(scope = document) {
    applyDefaultReveal(scope);
    $$("[data-text-reveal]:not([data-text-reveal-nav]):not([data-text-reveal-manual])", scope).forEach((el) => {
      if (el.classList.contains("is-text-reveal-ready")) return;
      reveals.push(new Reveal(el));
    });
    ScrollTrigger.refresh();
  }
  let rvTimer = 0;
  addEventListener("resize", () => {
    clearTimeout(rvTimer);
    rvTimer = setTimeout(() => {
      let changed = false;
      reveals.forEach((r) => {
        if (r.cfg.mode !== "lines") return;
        const w = Math.round(r.el.getBoundingClientRect().width);
        if (w !== r.lastW) { r.lastW = w; r.rebuild(); changed = true; }
      });
      changed && ScrollTrigger.refresh();
    }, 160);
  });

  /* ---------------------------------------------------------- */
  /* HEADER                                                      */
  /* ---------------------------------------------------------- */
  const header = { compact: false, hidden: false, accent: false, navOpen: false };
  function initHeader() {
    const h = $("#siteHeader"), brand = $("#headerBrand");
    let last = 0, acc = 0, first = true;
    const small = () => matchMedia("(max-width: 480px)").matches;
    const apply = () => {
      h.classList.toggle("is-header-compact", header.compact && !header.navOpen);
      h.classList.toggle("is-header-hidden", header.hidden && !header.navOpen);
      h.classList.toggle("is-nav-open", header.navOpen);
    };
    const update = () => {
      const y = scrollY_();
      header.compact = y > 33;
      const threshold = small() ? 100 : 200;
      if (first) { header.hidden = false; last = y; acc = 0; first = false; apply(); return; }
      const max = lenis?.limit ?? document.documentElement.scrollHeight - innerHeight;
      if (y <= Math.min(threshold, max / 2)) { header.hidden = false; acc = 0; }
      else {
        const d = y - last;
        if (d !== 0) acc = Math.sign(d) === Math.sign(acc) ? acc + d : d;
        if (acc <= -4) { header.hidden = false; acc = 0; } else if (acc >= 4) { header.hidden = true; acc = 0; }
      }
      last = y; apply();
    };
    header.apply = apply;
    if (lenis) lenis.on("scroll", update); else addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
    // tema terang di atas bagian gelap
    let io = null; const on = new Set();
    const theme = () => {
      io?.disconnect(); on.clear();
      const els = $$("[data-header-light]");
      const bottom = Math.max(0, innerHeight - 60 - 1);
      io = new IntersectionObserver((ents) => {
        ents.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
        h.dataset.headerTheme = on.size ? "light" : "dark";
      }, { rootMargin: `-60px 0px -${bottom}px 0px` });
      els.forEach((e) => io.observe(e));
    };
    theme(); addEventListener("resize", theme);
    requestAnimationFrame(() => requestAnimationFrame(() => h.classList.remove("is-initial")));
    header.reveal = () => brand.classList.add("is-revealed");
  }

  /* ---------------------------------------------------------- */
  /* MENU LAYAR PENUH                                            */
  /* ---------------------------------------------------------- */
  const nav = { open: false };
  function initNav() {
    const btn = $("#menuToggle"), overlay = $("#navOverlay"), panel = $("#site-full-page-nav");
    let items = [], t1 = 0, t2 = 0;
    const build = () => {
      items.forEach((r) => r.tl.kill());
      items = $$(".fp-nav__reveal", panel).map((el) => {
        if (!el.dataset.src) el.dataset.src = el.innerHTML; else { el.innerHTML = el.dataset.src; el.classList.remove("rvl-ink", "rvl-ink--chars"); }
        const r = new Reveal(el, { manual: true });
        $$(".rvl-ink__mask", el).forEach((m, i) => m.style.setProperty("--fp-char-index", i));
        return r;
      });
    };
    const open = () => {
      clearTimeout(t1); clearTimeout(t2);
      nav.open = true; header.navOpen = true; header.apply();
      btn.setAttribute("aria-expanded", "true"); btn.setAttribute("aria-label", "tutup");
      overlay.classList.add("is-open"); panel.classList.remove("is-closing"); panel.classList.add("is-open"); panel.setAttribute("aria-hidden", "false");
      lenis?.stop(); cursor.hide();
      build(); items.forEach((r) => r.play());
    };
    const close = (instant) => {
      if (!nav.open) return;
      nav.open = false;
      btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "menu");
      panel.setAttribute("aria-hidden", "true"); overlay.classList.remove("is-open");
      if (instant) { panel.classList.remove("is-open", "is-closing"); header.navOpen = false; header.apply(); return; }
      panel.classList.add("is-closing");
      items.forEach((r) => r.reverse(2.1));
      lenis?.start();
      t1 = setTimeout(() => { panel.classList.remove("is-open", "is-closing"); }, 975);
      t2 = setTimeout(() => { header.navOpen = false; header.apply(); }, 975 + 300);
      header.navOpen = true;
    };
    btn.addEventListener("click", () => (nav.open ? close() : open()));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.open) close(); });
    // efek roll saat hover (setelah teks muncul)
    $$(".fp-nav__link, .fp-nav__secondary-link", panel).forEach((a) => {
      a.addEventListener("pointerenter", () => a.classList.add("is-roll-hover"));
      a.addEventListener("pointerleave", () => a.classList.remove("is-roll-hover"));
    });
    nav.close = close;
    $$("[data-lang-soon]").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  }

  /* ---------------------------------------------------------- */
  /* CURSOR LABEL                                                */
  /* ---------------------------------------------------------- */
  const cursor = { show() {}, hide() {} };
  function initCursor() {
    const el = $("#cursorLabel"), pill = $(".cursor-label__pill", el), text = $(".cursor-label__text", el);
    if (!fine()) return;
    let tx = 0, ty = 0, x = 0, y = 0, seen = false, raf = 0, hideT = 0, visible = false;
    const apply = () => (el.style.transform = `translate3d(${x}px, ${y}px, 0)`);
    const tick = () => { const k = reduce ? 1 : 0.12; x += (tx - x) * k; y += (ty - y) * k; apply(); raf = requestAnimationFrame(tick); };
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; if (!seen) { seen = true; x = tx; y = ty; apply(); } }, { passive: true });
    cursor.show = (t) => {
      if (transitioning) return;
      text.textContent = t;
      clearTimeout(hideT); hideT = 0;
      if (!visible && Math.hypot(tx - x, ty - y) > 80) { x = tx; y = ty; apply(); }
      visible = true; pill.classList.add("is-visible");
      if (!raf) raf = requestAnimationFrame(tick);
    };
    cursor.hide = () => {
      pill.classList.remove("is-visible");
      if (!hideT) hideT = setTimeout(() => { hideT = 0; visible = false; cancelAnimationFrame(raf); raf = 0; }, 90);
    };
  }

  /* ---------------------------------------------------------- */
  /* FISIKA BUAH (Matter.js)                                     */
  /* ---------------------------------------------------------- */
  function dropFruits(stage, opts = {}) {
    const els = $$("[data-fruit]", stage);
    if (!els.length || !window.Matter) return null;
    if (reduce) {
      els.forEach((el, i) => {
        const a = (i / els.length) * Math.PI * 2, r = Math.min(stage.clientWidth, stage.clientHeight) * 0.42;
        el.style.transform = `translate(${stage.clientWidth / 2 + Math.cos(a) * r}px, ${stage.clientHeight / 2 + Math.sin(a) * r}px) translate(-50%, -50%)`;
      });
      stage.dataset.fruitLoaderReady = "true"; opts.onSettled?.();
      return { destroy() {} };
    }
    const { Engine, Runner, Composite, Bodies, Body, Events, Sleeping } = Matter;
    const engine = Engine.create(); engine.enableSleeping = true; engine.gravity.y = opts.gravity ?? 1;
    let W = stage.clientWidth, H = stage.clientHeight; const T = 240;
    const wall = { isStatic: true, restitution: 0.2, friction: 0.6 };
    const floor = Bodies.rectangle(W / 2, H + T / 2, W * 3, T, wall);
    const left = Bodies.rectangle(-T / 2, H / 2, T, H * 3, wall);
    const right = Bodies.rectangle(W + T / 2, H / 2, T, H * 3, wall);
    const phys = { restitution: 0.03, friction: 0.82, frictionAir: 0.03, sleepThreshold: 18 };
    const items = els.map((el, i) => {
      const r = el.getBoundingClientRect(), w = r.width || 120, h = r.height || 120;
      const x = Math.max(T / 4, w * 0.15 + Math.random() * Math.max(1, W - w * 1.3));
      const y = -(h + 140) - i * 90 - Math.random() * 110;
      const body = Bodies.circle(x, y, Math.min(w, h) * 0.45, { ...phys, angle: (Math.random() - 0.5) * 0.24 });
      el.style.transformOrigin = `${w / 2}px ${h / 2}px`;
      return { el, body, ox: w / 2, oy: h / 2 };
    });
    Composite.add(engine.world, [floor, left, right, ...items.map((i) => i.body)]);
    const draw = () => items.forEach((i) => { i.el.style.transform = `translate(${i.body.position.x - i.ox}px, ${i.body.position.y - i.oy}px) rotate(${i.body.angle}rad)`; });
    const need = Math.max(1, Math.ceil(items.length * Math.min(1, opts.settledRatio ?? 1)));
    let settled = false, count = 0, running = false;
    const runner = Runner.create();
    const start = () => { if (!running) { running = true; Runner.run(runner, engine); } };
    const stop = () => { if (running) { running = false; Runner.stop(runner); } };
    const after = () => {
      draw();
      items.forEach((i) => { if (i.body.isSleeping && i.body.position.y - i.oy < 0) Sleeping.set(i.body, false); });
      const all = items.every((i) => i.body.isSleeping);
      if (!settled && opts.onSettled) {
        const n = items.reduce((a, i) => (i.body.isSleeping || (i.body.speed < 0.18 && Math.abs(i.body.angularSpeed) < 0.015) ? a + 1 : a), 0);
        count = n >= need ? count + 1 : 0;
        if (count >= 10 || all) { settled = true; opts.onSettled(); }
      }
      if (all && (settled || !opts.onSettled)) stop();
    };
    Events.on(engine, "afterUpdate", after);
    draw(); stage.dataset.fruitLoaderReady = "true";
    const raf = requestAnimationFrame(start);
    const onResize = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      Body.setPosition(floor, { x: W / 2, y: H + T / 2 }); Body.setPosition(left, { x: -T / 2, y: H / 2 }); Body.setPosition(right, { x: W + T / 2, y: H / 2 });
      items.forEach((i) => Sleeping.set(i.body, false)); start();
    };
    addEventListener("resize", onResize);
    return {
      destroy() {
        Events.off(engine, "afterUpdate", after); removeEventListener("resize", onResize);
        cancelAnimationFrame(raf); stop(); Composite.clear(engine.world, false); Engine.clear(engine);
        stage.dataset.fruitLoaderReady = "false";
      }
    };
  }

  /* ---------------------------------------------------------- */
  /* BOTOL + LABEL 3D                                            */
  /* ---------------------------------------------------------- */
  const jarLib = new Promise((res) => {
    if (window.createProductJar) return res(window.createProductJar);
    addEventListener("jar-lib-ready", () => res(window.createProductJar), { once: true });
    setTimeout(() => res(null), 6000);
  });
  function mountJar(el, p, onReady) {
    // mulai dengan label statis; ganti ke label 3D begitu siap
    el.innerHTML = `${A.bottle(p)}<canvas class="jar__label" data-jar-canvas aria-hidden="true"></canvas>`;
    const api = { inst: null, spin: 0, setSpin(v) { this.spin = v; this.inst?.setSpin(v); }, destroy() { this.inst?.destroy(); } };
    const fallback = () => { $("canvas", el)?.remove(); onReady && onReady(); };
    const ready = () => {
      const svg = $("svg", el);
      if (svg) svg.outerHTML = A.bottle(p, { label: false });
      onReady && onReady();
    };
    jarLib.then(async (make) => {
      if (!make) return fallback();
      if (document.fonts) await document.fonts.ready;
      try {
        api.inst = make(el, { texture: A.drawLabelTexture(p), onReady: ready });
        if (!api.inst) fallback(); else api.inst.setSpin(api.spin);
      } catch (e) { fallback(); }
    });
    return api;
  }

  /* ---------------------------------------------------------- */
  /* KARTU PRODUK + SLIDER                                       */
  /* ---------------------------------------------------------- */
  function slideHTML(p) {
    return `<article class="product-slide" style="--slide-bg:${p.bg}" aria-label="${esc(p.name)}" data-slug="${p.slug}">
      <div class="product-slide__stage" data-fruit-loader-ready="false" aria-hidden="true"></div>
      <figure class="product-slide__jar"><div class="jar">${A.bottle(p)}</div></figure>
      <a href="produk.html?p=${p.slug}" class="product-slide__link" aria-label="${esc(p.name)}" data-jar-link></a>
    </article>`;
  }
  function initSlide(slide, sliderState) {
    const p = P.find((x) => x.slug === slide.dataset.slug);
    const stage = $(".product-slide__stage", slide);
    let phys = null, t = 0, active = false;
    const clear = () => { clearTimeout(t); t = 0; };
    const reset = () => { clear(); phys?.destroy(); phys = null; stage.innerHTML = ""; };
    slide.addEventListener("mouseenter", async () => {
      if (sliderState.dragging || !fine()) return;
      clear(); active = true; slide.classList.add("is-active"); cursor.show("Lihat produk");
      stage.innerHTML = Array.from({ length: 9 }, () => `<div class="product-slide__decor" data-fruit style="width:35.64%">${A.fruit(p.fruit, p.fruitColor)}</div>`).join("");
      await new Promise(requestAnimationFrame);
      if (!active) return;
      phys?.destroy(); phys = dropFruits(stage, { gravity: 3.5 });
    });
    slide.addEventListener("mouseleave", () => {
      active = false; slide.classList.remove("is-active"); cursor.hide(); clear();
      if (!phys) { stage.innerHTML = ""; return; }
      phys.destroy(); phys = null;
      t = setTimeout(() => { stage.innerHTML = ""; t = 0; }, 400);
    });
    slide._reset = () => { active = false; slide.classList.remove("is-active"); reset(); cursor.hide(); };
  }
  function productSlider(container, products) {
    const scroll = products.length >= 5;
    container.innerHTML = `<div class="product-slider"><div class="product-slider__track${scroll ? " is-scroll" : ""}">${products.map(slideHTML).join("")}</div></div>`;
    const track = $(".product-slider__track", container);
    const st = { dragging: false };
    $$(".product-slide", track).forEach((s) => initSlide(s, st));
    const e = { id: -1, sx: 0, sy: 0, ss: 0, lx: 0, lt: 0, dist: 0, vel: 0, mom: 0, cur: 0, tgt: 0, tick: 0, anim: false, axis: "" };
    let block = false;
    const max = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const clamp = (v) => Math.max(0, Math.min(max(), v));
    const step = () => {
      e.tick = 0;
      if (!st.dragging && Math.abs(e.mom) > 0.05) {
        const n = clamp(e.tgt + e.mom);
        if (Math.abs(n - e.tgt) < 0.05) e.mom = 0; else { e.tgt = n; e.mom *= 0.92; if (Math.abs(e.mom) < 0.05) e.mom = 0; }
      }
      e.cur += (e.tgt - e.cur) * 0.075;
      if (Math.abs(e.tgt - e.cur) < 0.5) e.cur = e.tgt;
      track.scrollLeft = e.cur;
      if (st.dragging || Math.abs(e.tgt - e.cur) >= 0.5 || Math.abs(e.mom) > 0.05) { e.tick = requestAnimationFrame(step); return; }
      e.anim = false;
    };
    const run = () => { if (!e.tick) { e.anim = true; e.tick = requestAnimationFrame(step); } };
    track.addEventListener("pointerdown", (ev) => {
      if (!scroll || ev.pointerType !== "mouse" || ev.button !== 0) return;
      Object.assign(e, { id: ev.pointerId, sx: ev.clientX, sy: ev.clientY, ss: track.scrollLeft, lx: ev.clientX, lt: ev.timeStamp, dist: 0, vel: 0, mom: 0, cur: track.scrollLeft, tgt: track.scrollLeft, axis: "" });
    });
    track.addEventListener("pointermove", (ev) => {
      if (e.id === -1 || ev.pointerId !== e.id) return;
      if (!e.axis) {
        const dx = Math.abs(ev.clientX - e.sx), dy = Math.abs(ev.clientY - e.sy);
        if (dx <= 8 && dy <= 8) return;
        if (dy > dx) { e.axis = "y"; e.id = -1; return; }
        e.axis = "x"; st.dragging = true; track.classList.add("is-dragging"); track.setPointerCapture(ev.pointerId);
        $$(".product-slide", track).forEach((s) => s._reset && s._reset());
      }
      const d = ev.clientX - e.sx, dt = Math.max(1, ev.timeStamp - e.lt), v = (ev.clientX - e.lx) / dt;
      e.vel = e.vel * 0.76 + v * 0.24; e.lx = ev.clientX; e.lt = ev.timeStamp; e.dist = Math.max(e.dist, Math.abs(d));
      e.tgt = clamp(e.ss - d); run();
    });
    const up = (ev) => {
      if (e.id === -1 || ev.pointerId !== e.id) return;
      const x = e.axis === "x";
      st.dragging = false; track.classList.remove("is-dragging");
      if (x) { track.releasePointerCapture?.(ev.pointerId); e.mom = -e.vel * 18; run(); if (e.dist > 8) { block = true; setTimeout(() => (block = false), 0); } }
      e.id = -1; e.axis = "";
    };
    track.addEventListener("pointerup", up); track.addEventListener("pointercancel", up);
    track.addEventListener("scroll", () => { if (!st.dragging && !e.anim) { e.cur = e.tgt = track.scrollLeft; } });
    track.addEventListener("click", (ev) => { if (block) { ev.preventDefault(); ev.stopPropagation(); } }, true);
    track.addEventListener("dragstart", (ev) => ev.preventDefault());
  }

  /* ---------------------------------------------------------- */
  /* PHOTO SLIDER (tak berujung, inersia, parallax gambar)       */
  /* ---------------------------------------------------------- */
  function photoSlider(section, scenes) {
    const track = $(".photo-slider__track", section);
    const L = { slideW: 0, step: 0, total: 0, half: 0, cw: 0 };
    const e = { id: -1, sx: 0, ss: 0, lx: 0, lt: 0, dist: 0, vel: 0, mom: 0, cur: 0, tgt: 0, raf: 0 };
    let slides = [], imgs = [], bleed = [], dragging = false, block = false, copies = 1;
    const render = (pos) => {
      if (!L.total) return;
      const base = L.cw / 2 - L.slideW / 2;
      slides.forEach((s, i) => {
        let u = i * L.step - pos;
        u = ((u % L.total) + L.total) % L.total; if (u > L.half) u -= L.total;
        s.style.transform = `translate3d(${base + u}px, 0, 0)`;
        if (!reduce) {
          const T = ((L.cw + L.slideW) / 2) * 0.78;
          const a = T ? Math.max(-1, Math.min(1, -u / T)) : 0;
          const z = (a === 0 ? 0 : Math.sign(a) * Math.pow(Math.abs(a), 0.84)) * (bleed[i] || 0);
          imgs[i].style.transform = `translate3d(calc(-50% + ${z}px), 0, 0)`;
        }
      });
    };
    const loop = () => {
      e.raf = 0;
      if (!dragging && Math.abs(e.mom) > 0.05) { e.tgt += e.mom; e.mom *= 0.93; if (Math.abs(e.mom) < 0.05) e.mom = 0; }
      e.cur += (e.tgt - e.cur) * 0.05;
      if (Math.abs(e.tgt - e.cur) < 0.4 && !e.mom) e.cur = e.tgt;
      render(e.cur);
      if (dragging || Math.abs(e.tgt - e.cur) >= 0.4 || e.mom) e.raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!e.raf) e.raf = requestAnimationFrame(loop); };
    const build = () => {
      const probeW = track.clientWidth;
      const gap = parseFloat(getComputedStyle(section).getPropertyValue("--photo-slide-gap")) || 40;
      const slideW = parseFloat(getComputedStyle(section).getPropertyValue("--photo-slide-w")) / 100 * innerWidth;
      const need = Math.ceil((probeW * 2) / (slideW + gap)) + 2;
      const c = Math.max(1, Math.ceil(need / scenes.length));
      if (c !== copies || !slides.length) {
        copies = c;
        track.innerHTML = Array.from({ length: copies }, () => scenes).flat().map((s) => `<figure class="photo-slider__slide"><div class="photo-slider__img">${s}</div></figure>`).join("");
      }
      slides = $$(".photo-slider__slide", track); imgs = slides.map((s) => $(".photo-slider__img", s));
      L.cw = track.clientWidth; L.slideW = slides[0].offsetWidth; L.step = L.slideW + gap;
      bleed = imgs.map((im) => Math.max(0, (im.offsetWidth - L.slideW) / 2));
      L.total = slides.length * L.step; L.half = L.total / 2;
      render(e.cur); section.classList.add("is-ready");
    };
    build(); new ResizeObserver(build).observe(track);
    track.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0) return;
      dragging = true; section.classList.add("is-dragging");
      Object.assign(e, { id: ev.pointerId, sx: ev.clientX, ss: e.tgt, lx: ev.clientX, lt: ev.timeStamp, dist: 0, vel: 0, mom: 0 });
      track.setPointerCapture(ev.pointerId);
    });
    track.addEventListener("pointermove", (ev) => {
      if (!dragging || ev.pointerId !== e.id) return;
      const d = ev.clientX - e.sx, dt = Math.max(1, ev.timeStamp - e.lt), v = (ev.clientX - e.lx) / dt;
      e.vel = e.vel * 0.76 + v * 0.24; e.lx = ev.clientX; e.lt = ev.timeStamp; e.dist = Math.max(e.dist, Math.abs(d));
      e.tgt = e.ss - d; kick();
    });
    const up = (ev) => {
      if (!dragging || (e.id !== -1 && ev.pointerId !== e.id)) return;
      dragging = false; section.classList.remove("is-dragging");
      track.releasePointerCapture?.(ev.pointerId); e.id = -1; e.mom = -e.vel * 16; kick();
      if (e.dist > 8) { block = true; setTimeout(() => (block = false), 0); }
    };
    track.addEventListener("pointerup", up); track.addEventListener("pointercancel", up);
    track.addEventListener("click", (ev) => { if (block) { ev.preventDefault(); ev.stopPropagation(); } }, true);
    track.addEventListener("dragstart", (ev) => ev.preventDefault());
    track.addEventListener("keydown", (ev) => {
      const d = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
      if (d) { ev.preventDefault(); e.mom = 0; e.tgt += d * L.step; kick(); }
    });
    track.addEventListener("mouseenter", () => fine() && cursor.show("Geser"));
    track.addEventListener("mouseleave", () => cursor.hide());
  }

  /* ---------------------------------------------------------- */
  /* HALAMAN: BERANDA                                            */
  /* ---------------------------------------------------------- */
  function home() {
    $("#heroCover").innerHTML = A.heroScene(P);
    $("#outroCover").innerHTML = A.scene(P[5], 1);
    const wrap = $("#sections");
    wrap.innerHTML = C.map((c, i) => {
      const sp = P.find((p) => p.slug === c.scene) || P[0];
      return `<section class="product-section" id="${c.id}">
        <div class="container">
          <div class="grid-12"><h2 class="product-section__title" data-text-reveal data-text-reveal-mode="chars">${esc(c.title)}</h2></div>
          <div class="grid-12 product-section__body">
            <div class="product-section__media"><figure class="product-section__cover"><div class="product-section__cover-media" data-parallax>${A.scene(sp, i % 3 === 1 ? 2 : 0)}</div></figure></div>
            <div class="product-section__aside">
              <div class="product-section__text" data-default-text-reveal-mode="lines"><p>${esc(c.desc)}</p></div>
              <div>
                <p class="product-section__weights-label" data-text-reveal data-text-reveal-mode="lines">Ukuran tersedia</p>
                <ul class="product-section__weights-list">${c.sizes.map((s) => `<li class="product-section__weight">${s}</li>`).join("")}</ul>
              </div>
            </div>
          </div>
        </div>
        <div data-slider="${c.id}"></div>
      </section>`;
    }).join("");
    C.forEach((c) => productSlider($(`[data-slider="${c.id}"]`), P.filter((p) => p.catId === c.id)));

    // hero sampul: inset melebar + parallax + judul sampul
    const hero = $(".page-hero"), cover = $("[data-page-hero-cover]"), media = $("[data-page-hero-media]");
    const coverTitle = new Reveal($(".page-hero__cover-title"), { manual: true });
    if (!reduce) {
      gsap.fromTo(cover, { "--cover-inset": 1 }, { "--cover-inset": 0, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "+=100", scrub: true } });
      gsap.fromTo(media, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      if (!matchMedia("(max-width: 480px)").matches) {
        ScrollTrigger.create({ trigger: cover, start: "top top", onEnter: () => coverTitle.play(), onLeaveBack: () => coverTitle.reverse() });
      }
    }
    const outro = $("[data-outro-cover]");
    if (!reduce) {
      gsap.fromTo(outro, { "--cover-inset": 1 }, { "--cover-inset": 0, ease: "none", scrollTrigger: { trigger: outro, start: "top 85%", end: "top 35%", scrub: true } });
      gsap.fromTo("[data-outro-media]", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: outro, start: "top bottom", end: "bottom top", scrub: true } });
    }
    ScrollTrigger.create({ trigger: outro, start: "top 80%", once: true, onEnter: () => outro.classList.add("is-revealed") });
    $$("[data-parallax]").forEach((m) => gsap.fromTo(m, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: m.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

    // navigasi kategori melayang
    const navEl = $("#productNav"), list = $("#productNavList"), pill = $("#productNavPill");
    list.innerHTML = C.map((c) => `<li class="product-nav__item"><button class="product-nav__link" type="button" data-id="${c.id}">${c.name}</button></li>`).join("");
    const links = $$(".product-nav__link", list);
    let activeId = C[0].id;
    const movePill = () => {
      const a = links.find((l) => l.classList.contains("is-active"));
      if (!a) { pill.style.opacity = "0"; return; }
      Object.assign(pill.style, { opacity: "1", width: a.offsetWidth + "px", height: a.offsetHeight + "px", transform: `translate(${a.offsetLeft}px, ${a.offsetTop}px)` });
    };
    const check = () => {
      const half = innerHeight * 0.5; let id = C[0].id;
      C.forEach((c) => { const el = document.getElementById(c.id); if (el && el.getBoundingClientRect().top <= half) id = c.id; });
      const firstIn = document.getElementById(C[0].id).getBoundingClientRect().top <= half;
      const foot = $(".site-footer"); const nearFoot = foot ? foot.getBoundingClientRect().top <= innerHeight + 120 : false;
      navEl.classList.toggle("is-visible", firstIn && !nearFoot);
      if (id !== activeId || !links.some((l) => l.classList.contains("is-active"))) {
        activeId = id; links.forEach((l) => l.classList.toggle("is-active", l.dataset.id === id)); requestAnimationFrame(movePill);
      }
    };
    links.forEach((l) => l.addEventListener("click", () => scrollToEl(document.getElementById(l.dataset.id))));
    if (lenis) lenis.on("scroll", () => requestAnimationFrame(check)); else addEventListener("scroll", () => requestAnimationFrame(check), { passive: true });
    addEventListener("resize", () => requestAnimationFrame(() => { check(); movePill(); }));
    check();

    return {
      onReveal() {
        requestAnimationFrame(() => requestAnimationFrame(() => cover.classList.add("is-revealed")));
        if (scrollY_() > 0 && cover.getBoundingClientRect().top <= 0) coverTitle.play();
        if (reduce || matchMedia("(max-width: 480px)").matches) coverTitle.play();
      }
    };
  }

  /* ---------------------------------------------------------- */
  /* HALAMAN: PRODUK                                             */
  /* ---------------------------------------------------------- */
  function product(flight) {
    const slug = new URLSearchParams(location.search).get("p");
    const p = P.find((x) => x.slug === slug) || P[0];
    const cat = C.find((c) => c.id === p.catId);
    document.title = `${p.name} | Ruma Buah`;
    const stage = $("#phStage"), title = $("#phTitle"), meta = $("#phMeta"), jarEl = $("#phJar");
    title.textContent = p.name; title.setAttribute("aria-label", p.name);
    const catLink = $("#phCat"); catLink.textContent = cat.name; catLink.href = `index.html#${cat.id}`;
    $("#pIntro").innerHTML = `<p>${esc(p.desc)}</p><p>Komposisi: ${esc(p.ingredients)}</p>`;
    $("#pTips").textContent = p.tips;
    $("#pShelf").textContent = p.shelf;
    $("#pSizes").innerHTML = p.sizes.map((s) => `<li class="product-meta__weight">${s}</li>`).join("");
    if (flight) jarEl.classList.add("is-flight-pending");
    const jar = mountJar(jarEl, p, () => {});

    // tata letak judul relatif terhadap botol (dari referensi)
    const layout = () => {
      meta.style.top = ""; stage.style.removeProperty("--ph-title-rest-y"); stage.style.removeProperty("--ph-title-fit");
      const mobile = matchMedia("(max-width: 1024px)").matches;
      const cs = getComputedStyle(stage), rcs = getComputedStyle(root);
      const jarTop = jarEl.offsetTop;
      const J = parseFloat(cs.getPropertyValue("--ph-jar-scale-from")) || 1;
      const safe = (parseFloat(rcs.getPropertyValue("--header-pad-y")) || 30) + (parseFloat(rcs.getPropertyValue("--header-brand-width")) || 135) * 130 / 151;
      const w = safe + 16 + (mobile ? meta.offsetHeight + 16 : 0);
      const k = jarTop - (jarEl.offsetHeight * (J - 1)) / 2;
      const M = title.offsetHeight;
      if (M > k - w) stage.style.setProperty("--ph-title-fit", `${(k - w) / M}`);
      const s = title.offsetHeight;
      const f = (B) => Math.max(w + s / 2, Math.min(B, k - s / 2));
      if (mobile) {
        const B = f(title.offsetTop);
        stage.style.setProperty("--ph-title-rest-y", `${B}px`); stage.style.setProperty("--ph-title-fall", "0px"); stage.style.setProperty("--ph-meta-shift", "0px");
        meta.style.top = `${B - s / 2 - 16 - meta.offsetHeight}px`;
        return;
      }
      const d = cs.getPropertyValue("--ph-jar-rise").trim();
      const rise = d.endsWith("vh") ? (parseFloat(d) * innerHeight) / 100 : parseFloat(d) || 0;
      const H = jarEl.offsetTop + jarEl.offsetHeight / 2 + rise;
      const y = stage.clientHeight, N = 56 + s / 2, Wm = jarTop - 24 - s / 2;
      const X = Math.max(0, Math.min(1, (980 - y) / 220)), ee = 0.5 + 0.1 * X;
      const te = Math.max(N, Math.min(Wm, N + (Wm - N) * ee));
      const G = f(Math.min(te, y * 0.52));
      stage.style.setProperty("--ph-title-rest-y", `${G}px`);
      stage.style.setProperty("--ph-title-fall", `${H - G}px`);
      stage.style.setProperty("--ph-meta-shift", `${H + s / 2 + 60 - meta.offsetTop}px`);
    };
    if (!reduce) {
      ScrollTrigger.create({
        trigger: "#productHero", start: "top top", end: () => `+=${innerHeight * 0.4}`, scrub: true, invalidateOnRefresh: true,
        onUpdate: (st) => { stage.style.setProperty("--ph", `${st.progress}`); jar.setSpin(st.progress); }
      });
      ScrollTrigger.addEventListener("refresh", layout);
    }
    requestAnimationFrame(layout);
    document.fonts?.ready.then(layout);

    photoSlider($("#photoSlider"), [0, 1, 2].map((v) => A.scene(p, v)));
    const others = P.filter((x) => x !== p);
    productSlider($("#otherSlider"), [...others.filter((x) => x.catId === p.catId), ...others.filter((x) => x.catId !== p.catId)]);
    return { p, jarEl, jar, layout, onReveal() {} };
  }

  /* ---------------------------------------------------------- */
  /* LOADER INTRO (buah jatuh + persen)                          */
  /* ---------------------------------------------------------- */
  function runIntroLoader(onRevealing) {
    return new Promise((done) => {
      const types = [["citrus", "#f39200"], ["berry", "#d8323f"], ["watermelon", "#f0566a"], ["mango", "#f6a821"], ["pineapple", "#e9b81f"], ["dragon", "#d6237a"], ["apple", "#7cb83b"], ["passion", "#6b2c6e"], ["leaf", null], ["citrus", "#e8c81f"], ["berry", "#a3214f"]];
      const fruits = [0, 1].flatMap((k) => types.map(([t, c]) => ({ t, c, scale: 1.2 * 0.8 * (0.9 + ((k * 7) % 5) * 0.05) * (t === "leaf" ? 0.88 : 1) })));
      document.body.insertAdjacentHTML("beforeend", `
        <div class="fruit-loader" id="fruitLoader" aria-hidden="true">
          <div class="fruit-loader__content">
            <div class="fruit-loader__mark"><span id="flNum">0</span>%&nbsp;</div>
            <div class="fruit-loader__stage" data-fruit-loader-ready="false">${fruits.map((f) => `<div class="fruit-loader__fruit" data-fruit style="width:calc(var(--fruit-base) * ${f.scale.toFixed(3)});aspect-ratio:1/1">${A.fruit(f.t, f.c)}</div>`).join("")}</div>
          </div>
          <div class="fruit-loader__sweep"><div class="fruit-loader__sweep-panel"></div><div class="fruit-loader__sweep-line"></div></div>
        </div>`);
      const el = $("#fruitLoader"), num = $("#flNum"), stageEl = $(".fruit-loader__stage", el);
      lenis?.stop();
      let settled = false, progressed = false, closing = false, raf = 0;
      const closeDelay = 1800;
      const close = () => {
        if (closing) return; closing = true;
        el.classList.add("is-closing");
        setTimeout(() => root.classList.remove("is-booting"), Math.round(closeDelay * 0.46));
        setTimeout(onRevealing, Math.round(closeDelay * 0.62));
        setTimeout(() => { cancelAnimationFrame(raf); phys?.destroy(); el.remove(); lenis?.start(); done(); }, closeDelay);
      };
      const maybe = () => { if (settled && progressed) close(); };
      const phys = dropFruits(stageEl, { gravity: 3.35, settledRatio: 0.8, onSettled: () => { settled = true; maybe(); } });
      if (!phys) settled = true;
      setTimeout(() => {
        let t0 = 0;
        const step = (t) => {
          t0 = t0 || t;
          const x = Math.min(1, (t - t0) / 1700);
          num.textContent = Math.round((1 - Math.pow(1 - x, 3)) * 100);
          if (x < 1) { raf = requestAnimationFrame(step); return; }
          progressed = true; maybe();
        };
        raf = requestAnimationFrame(step);
      }, 300);
      setTimeout(close, matchMedia("(max-width: 480px)").matches ? 2500 : 2000);
    });
  }

  /* ---------------------------------------------------------- */
  /* TRANSISI HALAMAN                                            */
  /* ---------------------------------------------------------- */
  let transitioning = false;
  const pt = () => $("#pageTransition");
  function leaveWithPanel(href) {
    transitioning = true; cursor.hide();
    document.body.classList.add("is-transitioning");
    lenis?.stop();
    if (nav.open) nav.close(true);
    const el = pt(); el.classList.remove("is-lifting", "is-covered"); void el.offsetWidth; el.classList.add("is-covering");
    const go = () => { sessionStorage.setItem("rb-tr", "panel"); location.href = href; };
    setTimeout(go, ms("--page-cover-duration", 900) + 180);
  }
  function leaveWithJar(href, link) {
    const slide = link.closest(".product-slide"), jarBox = $(".jar", slide);
    const r = jarBox.getBoundingClientRect();
    // rotasi total kartu (2deg) + botol (4deg) bila aktif
    const rot = slide.classList.contains("is-active") ? 6 : 0;
    const sc = slide.classList.contains("is-active") ? 0.96 * 1.1 : 1;
    const from = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, height: jarBox.offsetHeight * sc, rotation: rot };
    const clone = document.createElement("div");
    clone.className = "jar-flight";
    const p = P.find((x) => x.slug === slide.dataset.slug);
    clone.innerHTML = A.bottle(p);
    Object.assign(clone.style, { left: `${from.cx - jarBox.offsetWidth / 2}px`, top: `${from.cy - jarBox.offsetHeight / 2}px`, width: `${jarBox.offsetWidth}px`, height: `${jarBox.offsetHeight}px`, transform: `rotate(${rot}deg) scale(${sc})` });
    document.body.appendChild(clone);
    slide.style.visibility = "hidden";
    transitioning = true; cursor.hide();
    document.body.classList.add("is-transitioning", "is-jar-fade");
    lenis?.stop();
    sessionStorage.setItem("rb-tr", "jar");
    sessionStorage.setItem("rb-jar", JSON.stringify({ from, t: performance.now() }));
    setTimeout(() => (location.href = href), ms("--page-jar-exit-duration", 420) + 30);
  }
  function initLinks() {
    const norm = (p) => p.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const raw = a.getAttribute("href");
      if (/^(mailto|tel):/.test(raw) || raw === "#") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const same = norm(url.pathname) === norm(location.pathname) && url.search === location.search;
      e.preventDefault();
      if (same) {
        const target = url.hash ? document.querySelector(url.hash) : document.body;
        const go = () => scrollToEl(target === document.body ? 0 : target);
        if (nav.open) { nav.close(); setTimeout(go, 300); } else go();
        return;
      }
      if (transitioning) return;
      if (a.hasAttribute("data-jar-link") && fine() && !reduce && !nav.open && url.pathname.endsWith("produk.html")) leaveWithJar(url.href, a);
      else leaveWithPanel(url.href);
    });
    addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      transitioning = false;
      document.body.classList.remove("is-transitioning", "is-jar-fade");
      pt().classList.remove("is-covering", "is-covered", "is-lifting");
      $$(".jar-flight").forEach((c) => c.remove());
      $$(".product-slide").forEach((s) => (s.style.visibility = ""));
      lenis?.start();
    });
  }

  // botol terbang dari kartu ke hero produk
  function flyJar(data, ctx) {
    const { p, jarEl } = ctx;
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100dvh;visibility:hidden;pointer-events:none;";
    const inner = document.createElement("div");
    inner.style.cssText = "position:absolute;left:50%;bottom:var(--ph-jar-bottom);width:var(--ph-jar-w);aspect-ratio:630 / 1013;transform:translateX(-50%) scale(var(--ph-jar-scale-from));";
    probe.append(inner); document.body.append(probe);
    const r = inner.getBoundingClientRect();
    const to = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, width: inner.offsetWidth, height: inner.offsetHeight, scale: parseFloat(getComputedStyle(root).getPropertyValue("--ph-jar-scale-from")) || 1.25 };
    probe.remove();
    const from = data.from;
    const clone = document.createElement("div");
    clone.className = "jar-flight";
    Object.assign(clone.style, { left: `${from.cx - to.width / 2}px`, top: `${from.cy - to.height / 2}px`, width: `${to.width}px`, height: `${to.height}px` });
    document.body.appendChild(clone);
    const api = mountJar(clone, p);
    const s0 = { cx: from.cx, cy: from.cy, scale: from.height / to.height, rot: from.rotation };
    const s1 = { cx: to.cx, cy: to.cy, scale: to.scale, rot: 0 };
    const ease = CustomEase.create("jarfly", ".22,1,.36,1");
    const spinEase = (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2);
    const set = (k) => {
      const c = { cx: s0.cx + (s1.cx - s0.cx) * k, cy: s0.cy + (s1.cy - s0.cy) * k, scale: s0.scale + (s1.scale - s0.scale) * k, rot: s0.rot + (s1.rot - s0.rot) * k };
      clone.style.transform = `translate3d(${c.cx - s0.cx}px, ${c.cy - s0.cy}px, 0) rotate(${c.rot}deg) scale(${c.scale})`;
    };
    set(0);
    const state = { t: 0 };
    gsap.to(state, {
      t: 1, duration: 2, ease: "none",
      onUpdate: () => { set(ease(state.t)); api.setSpin(spinEase(state.t)); },
      onComplete: () => {
        jarEl.classList.remove("is-flight-pending");
        clone.classList.add("is-landed");
        setTimeout(() => { api.destroy(); clone.remove(); }, 180);
      }
    });
  }

  /* ---------------------------------------------------------- */
  /* MULAI                                                       */
  /* ---------------------------------------------------------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const arrival = sessionStorage.getItem("rb-tr");
  sessionStorage.removeItem("rb-tr");
  const jarData = arrival === "jar" ? JSON.parse(sessionStorage.getItem("rb-jar") || "null") : null;
  sessionStorage.removeItem("rb-jar");

  buildShell();
  initLenis();
  initHeader();
  initNav();
  initCursor();
  initLinks();
  const ctx = page === "home" ? home() : product(!!(jarData && !reduce));
  if (!location.hash) { scrollTo(0, 0); lenis?.scrollTo(0, { immediate: true, force: true }); }

  let revealed = false;
  const reveal = () => {
    if (revealed) return; revealed = true;
    header.reveal();
    initReveals();
    ctx.onReveal?.();
    if (location.hash) { const t = document.querySelector(location.hash); if (t) { ScrollTrigger.refresh(); scrollToEl(t, { immediate: true }); } }
  };

  if (arrival === "panel" && !reduce) {
    const el = pt(); el.classList.add("is-covered");
    root.classList.remove("is-booting", "tr-in");
    document.body.classList.add("is-transitioning");
    lenis?.stop();
    const lift = () => {
      el.classList.remove("is-covered"); el.classList.add("is-lifting");
      reveal();
      setTimeout(() => { el.classList.remove("is-lifting"); document.body.classList.remove("is-transitioning"); lenis?.start(); }, ms("--page-lift-duration", 975) + 120);
    };
    (document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]) : Promise.resolve()).then(() => requestAnimationFrame(lift));
  } else if (arrival === "jar" && jarData && page === "product" && !reduce) {
    root.classList.remove("is-booting");
    document.body.classList.add("is-jar-in");
    reveal();
    flyJar(jarData, ctx);
    setTimeout(() => document.body.classList.remove("is-jar-in"), 400);
  } else if (arrival || reduce) {
    root.classList.remove("is-booting", "tr-in");
    reveal();
  } else {
    runIntroLoader(reveal);
  }
  addEventListener("load", () => ScrollTrigger.refresh());
})();
