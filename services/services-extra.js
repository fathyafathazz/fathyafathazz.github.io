/* services-extra.js — lapisan "wow" yang ringan.
   Dimuat setelah services.js. Kalau gagal, halaman tetap normal. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover)").matches;

  // 1. Hitung naik untuk angka di hero ------------------------------
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (reduce) { el.textContent = target; return; }
    var start = null, dur = 1100;
    el.textContent = "0";
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var co = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  if (reduce) return; // sisanya hanya animasi

  // 2. Scroll reveal dengan jeda bertahap ---------------------------
  var sel = ".price-card, .case-card, .why-item, .faq-item, .summary-item";
  var items = document.querySelectorAll(sel);
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      var batch = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--fx-delay", Math.min(batch * 70, 280) + "ms");
        e.target.classList.add("is-in");
        ro.unobserve(e.target);
        batch++;
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) {
      el.classList.add("fx-reveal");
      ro.observe(el);
    });
  }

  // 3. Spotlight mengikuti kursor (hanya desktop) -------------------
  if (canHover) {
    document.querySelectorAll(".price-card, .case-card").forEach(function (card) {
      card.classList.add("fx-spot");
      card.addEventListener("pointermove", function (ev) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ev.clientX - r.left + "px");
        card.style.setProperty("--my", ev.clientY - r.top + "px");
      });
    });
  }

  // 4. Progress bar scroll ------------------------------------------
  var bar = document.querySelector(".scroll-progress");
  if (bar) {
    var ticking = false;
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();
