/* PPPNS: shared scroll reveal for the homepage and all ten chapters.
   Uses one IntersectionObserver, no scroll listeners, and leaves all controls,
   zoom/pan geometry, heading anchors and existing hover transitions intact. */
(() => {
  "use strict";
  const boot = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window) ||
        !("animate" in HTMLElement.prototype)) return;

    const all = new Map();
    const running = new Map();
    const root = document.documentElement;
    const mapSelector = ".chapter2-map-wrap,.chapter2-map,.profile-map,.m3-panel,.m3-mapbox,.live-map,.live-map-layout,#peta,#peta-negeri,canvas";
    const exclusion = "header,.chapter-toc,dialog,[hidden],.hero-video,.scrollcue,.backtop";
    const supported = "h2,h3,h4,p,div,section,article,figure,ul,ol,table,details,aside,blockquote,a,li";
    const gridClass = /(?:^| )(?:(?:b\d+[a-z]*|detail|objective|nature|policy|service|svc|live|district|profile)(?:-[\w]+)*-grid|detail-metrics)(?: |$)/;
    const snapshot = (el) => el.getBoundingClientRect();

    function add(el, kind = "rise", group = null) {
      if (!(el instanceof HTMLElement) || el.closest(exclusion) || all.has(el)) return;
      for (let parent = el.parentElement; parent; parent = parent.parentElement) {
        if (all.has(parent)) return;
      }
      // Do not move any map or table wrapper (map coordinates must stay stable).
      if (el.matches(mapSelector + ",table") || el.querySelector(mapSelector + ",table")) kind = "fade";
      all.set(el, { kind, group, state: "new", opacity: 1 });
    }
    function each(selector, kind, group) {
      document.querySelectorAll(selector).forEach(el => add(el, kind, group));
    }
    function topicPart(el) {
      if (!el.matches(supported) || el.matches("script,style") || el.closest(exclusion)) return;
      const isGrid = gridClass.test(el.className || "") || el.matches(".objective-grid,.detail-metrics");
      const children = Array.from(el.children);
      // Reveal visual cards individually where there is a genuine card grid;
      // forms, tab strips and maps are animated as one stable block instead.
      if (isGrid && children.length > 1 && children.length <= 16 &&
          !el.querySelector(mapSelector + ",table,form,input,select,textarea") &&
          children.every(child => child.matches("div,li,article,figure,a,button"))) {
        children.forEach(child => add(child, "rise", el));
      } else {
        add(el, el.matches("p.source-line") ? "fade" : "rise");
      }
    }

    // Main page: title lines, intro, statistical cards, chapter directory.
    each(".hero h1 .hero-title-line,.hero h1 .hero-title-signature", "rise", "hero");
    each(".hero-content > p", "rise", "hero");
    each("#ringkasan > .stat", "rise", "stats");
    each(".intro-home .intro-copy,.intro:not(.intro-home) > div,.section-heading", "rise");
    each("#cards > .chapter-card", "rise", "directory");
    each(".directory .card-note", "fade");

    // Chapter pages, including sections rebuilt by the chapter-specific scripts.
    each(".chapter-hero .breadcrumb", "fade");
    each(".chapter-hero-grid > div:first-child > h1,.chapter-hero-grid > div:first-child > p,.chapter-hero-grid > div:first-child > .eyebrow,.chapter-hero-grid > div:first-child > .hero-meta", "rise", "chapter-hero");
    each(".chapter-hero-grid > .chapter-photo", "rise");
    each(".chapter2-map-wrap", "fade");
    document.querySelectorAll(".chapter-content .detail-topic").forEach(topic => {
      Array.from(topic.children).forEach(topicPart);
    });
    // A few maps are outside their source topic after the chapter enhancement.
    each("main #peta-negeri", "fade");
    each(".chapter-nav-bottom > a", "rise", "chapter-nav");
    each(".conclusion .wrap > *", "rise", "conclusion");
    each("footer > .wrap", "fade");

    function hashTarget() {
      if (!location.hash) return null;
      try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); }
      catch (_) { return null; }
    }

    let observer;
    function finish(el) {
      const record = all.get(el);
      if (!record) return;
      record.state = "done";
      el.dataset.scrollReveal = "done";
      if (observer) observer.unobserve(el);
      const animation = running.get(el);
      if (animation) {
        running.delete(el);
        animation.cancel();
      }
    }
    function reveal(el, delay = 0) {
      const record = all.get(el);
      if (!record || record.state === "done" || record.state === "running") return;
      if (observer) observer.unobserve(el);
      if (!el.isConnected || reduced.matches) { finish(el); return; }
      record.state = "running";
      el.dataset.scrollReveal = "running";
      try {
        const rise = record.kind === "rise";
        const frames = rise
          ? [{ opacity: Math.max(0, record.opacity * .08), translate: "0 18px" },
             { opacity: record.opacity, translate: "0 0" }]
          : [{ opacity: Math.max(0, record.opacity * .16) }, { opacity: record.opacity }];
        const animation = el.animate(frames, {
          duration: rise ? 620 : 520,
          delay: Math.min(delay, 150),
          easing: "cubic-bezier(.22,.75,.24,1)",
          fill: "backwards"
        });
        running.set(el, animation);
        animation.onfinish = () => {
          if (running.get(el) !== animation) return;
          running.delete(el);
          record.state = "done";
          el.dataset.scrollReveal = "done";
        };
        animation.oncancel = () => {
          if (running.get(el) !== animation) return;
          running.delete(el);
          record.state = "done";
          el.dataset.scrollReveal = "done";
        };
      } catch (_) { finish(el); }
    }
    function revealBatch(elements) {
      const groupCounts = new Map();
      // Reading order for a gentle and capped stagger, even on large grids.
      elements.sort((a,b) => {
        const ra = snapshot(a), rb = snapshot(b);
        return ra.top-rb.top || ra.left-rb.left;
      });
      elements.forEach(el => {
        const group = all.get(el)?.group;
        const index = group ? (groupCounts.get(group) || 0) : 0;
        if (group) groupCounts.set(group, index+1);
        reveal(el, Math.min(index * 45,150));
      });
    }
    function unlockHash() {
      const target = hashTarget();
      if (!target) return;
      const y = snapshot(target).top;
      all.forEach((record,el) => {
        if (el === target || el.contains(target) ||
            (target.contains(el) && snapshot(el).top - y < innerHeight * .9)) finish(el);
      });
    }
    function unlockControl(event) {
      const target = event.target instanceof Element ? event.target.closest("[data-scroll-reveal]") : null;
      if (target && all.has(target)) finish(target);
    }
    function disable() {
      if (observer) observer.disconnect();
      root.classList.remove("scroll-motion-active");
      all.forEach((_,el) => finish(el));
    }

    try {
      observer = new IntersectionObserver(entries => {
        revealBatch(entries.filter(e => e.isIntersecting).map(e => e.target));
      }, { threshold: 0, rootMargin: "0px 0px -14px 0px" });

      // Read geometry before assigning pending state to avoid layout thrashing.
      const height = window.innerHeight;
      const target = hashTarget();
      const anchorTop = target ? snapshot(target).top : 0;
      const measurements = [];
      all.forEach((record,el) => {
        const rect = snapshot(el), style = getComputedStyle(el);
        const opacity = Number.parseFloat(style.opacity);
        record.opacity = Number.isFinite(opacity) ? opacity : 1;
        if (rect.height > height * 1.45) record.kind = "fade";
        const anchorSafe = target && (el.contains(target) ||
          (target.contains(el) && rect.top - anchorTop < height * .9));
        measurements.push({ el, rect, skip: !rect.width || !rect.height ||
          style.visibility === "hidden" || style.display === "none" ||
          rect.bottom <= 0 || anchorSafe });
      });

      root.classList.add("scroll-motion-active");
      const initial = [];
      measurements.forEach(({el,rect,skip}) => {
        const record = all.get(el);
        if (skip) { finish(el); return; }
        record.state = "pending";
        el.dataset.scrollReveal = "pending";
        if (rect.top < height - 14 && rect.bottom > 0) initial.push(el);
        else observer.observe(el);
      });
      revealBatch(initial);
      // Direct section links, keyboard focus, pointer input, print, and system
      // motion preferences must always take priority over animation.
      addEventListener("hashchange", unlockHash);
      document.addEventListener("focusin", unlockControl, true);
      document.addEventListener("pointerdown", unlockControl, true);
      addEventListener("beforeprint", disable);
      reduced.addEventListener?.("change", event => { if (event.matches) disable(); });
      // On back/forward navigation, the previously visible content is restored.
      addEventListener("pageshow", event => {
        if (!event.persisted) return;
        all.forEach((record,el) => {
          const r = snapshot(el);
          if (r.top < innerHeight && r.bottom > 0) finish(el);
        });
      });
    } catch (_) { disable(); }
  };
  // The chapter-specific custom scripts finish rendering before DOMContentLoaded.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
