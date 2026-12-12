/* =========================================================
   Asaf Zini — Portfolio interactions (vanilla JS, no deps)
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header: scrolled state ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", links).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Active nav link on scroll ---------- */
  const navAnchors = $$('.nav-links a[href^="#"]');
  const sections = navAnchors.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navAnchors.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Project filter ---------- */
  const chips = $$(".chip");
  const cards = $$(".project-card");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        const show = f === "all" || card.dataset.category === f;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    })
  );

  /* ---------- Card spotlight border (follows cursor) ---------- */
  cards.forEach((card) =>
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    })
  );

  /* ---------- Image fallback (missing screenshots) ---------- */
  const applyImgFallback = (img) => {
    const swap = () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = "1";
      const ph = document.createElement("div");
      ph.className = "img-fallback";
      ph.setAttribute("role", "img");
      ph.setAttribute("aria-label", img.alt + " (image coming soon)");
      const label = document.createElement("span");
      label.textContent = img.getAttribute("src").replace("./", "");
      ph.appendChild(label);
      img.replaceWith(ph);
    };
    img.addEventListener("error", swap, { once: true });
    if (img.complete && img.naturalWidth === 0) swap();
  };

  /* ---------- Lightbox ---------- */
  const openLightbox = (src, alt) => {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-label", alt || "Image preview");
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    lb.appendChild(img);
    const close = () => {
      lb.remove();
      document.removeEventListener("keydown", onKey, true);
    };
    const onKey = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); close(); }
    };
    lb.addEventListener("click", close);
    document.addEventListener("keydown", onKey, true);
    (modal.open ? modal : document.body).appendChild(lb);
  };

  /* ---------- Case-study modal ---------- */
  const modal = $("#case-modal");
  const modalBody = $("#modal-body");
  const modalTitle = $("#modal-title");
  const modalKind = $("#modal-kind");
  let lastFocus = null;

  const openCase = (id, { updateHash = true } = {}) => {
    const tpl = $("#tpl-" + id);
    const card = $(`.project-card[data-project="${id}"]`);
    if (!tpl || !card) return;
    lastFocus = document.activeElement;
    modalTitle.textContent = $(".card-title", card).textContent;
    modalKind.textContent = $(".card-kind", card).textContent;
    modalBody.replaceChildren(tpl.content.cloneNode(true));
    $$("img", modalBody).forEach((img) => {
      applyImgFallback(img);
      img.addEventListener("click", () => openLightbox(img.src, img.alt));
    });
    modalBody.scrollTop = 0;
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    document.body.classList.add("modal-open");
    if (updateHash) history.replaceState(null, "", "#project-" + id);
  };

  const closeCase = () => {
    if (modal.open) {
      if (typeof modal.close === "function") modal.close();
      else modal.removeAttribute("open");
    }
  };

  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname + location.search + "#projects");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
  });
  $(".modal-close", modal).addEventListener("click", closeCase);
  // click on backdrop closes
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCase(); });

  $$("[data-open]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCase(btn.dataset.open);
    })
  );
  cards.forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", $(".card-title", card).textContent + " — open case study");
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      openCase(card.dataset.project);
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === card) {
        e.preventDefault();
        openCase(card.dataset.project);
      }
    });
  });

  // Deep-link: /#project-riscv opens that case study
  const fromHash = () => {
    const m = location.hash.match(/^#project-([\w-]+)$/);
    if (m) openCase(m[1], { updateHash: false });
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------- Copy email + toast ---------- */
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };
  $$(".copy-email").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast("✓ Copied " + email);
      } catch {
        showToast(email);
      }
    })
  );

})();
