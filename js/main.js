/* Manjunath Muthineni portfolio: shared behaviour for every page */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "Menu";
        menuBtn.focus();
      }
    });
  }

  /* ---------- Mark the current page in the nav ---------- */
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll('.nav a[data-nav="' + page + '"]').forEach(function (a) {
      a.setAttribute("aria-current", "page");
    });
  }

  /* ---------- Highlighter sweep and animated bars when they come into view ---------- */
  var reveal = document.querySelectorAll(".marker.sweep, .bars");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveal.forEach(function (el) { el.classList.add("is-on"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-on");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    reveal.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Project filter (projects page) ---------- */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".cards [data-tags]");
  var count = document.querySelector(".filter-count");
  function applyFilter(tag) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = tag === "all" || card.getAttribute("data-tags").split(" ").indexOf(tag) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });
    filters.forEach(function (f) { f.setAttribute("aria-pressed", f.getAttribute("data-filter") === tag ? "true" : "false"); });
    if (count) count.textContent = "Showing " + shown + (shown === 1 ? " project" : " projects");
  }
  filters.forEach(function (f) {
    f.addEventListener("click", function () { applyFilter(f.getAttribute("data-filter")); });
  });
  if (filters.length) applyFilter("all");

  /* ---------- Image viewer tabs (case studies) ---------- */
  document.querySelectorAll("[data-viewer]").forEach(function (viewer) {
    var tabs = Array.prototype.slice.call(viewer.querySelectorAll('[role="tab"]'));
    var img = viewer.querySelector("img");
    var cap = viewer.querySelector("figcaption");
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      img.src = tabs[i].getAttribute("data-src");
      img.alt = tabs[i].getAttribute("data-alt");
      if (cap) cap.textContent = tabs[i].getAttribute("data-caption");
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length;
        if (e.key === "ArrowRight") { e.preventDefault(); select((i + 1) % n, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select((i - 1 + n) % n, true); }
      });
    });
  });

  /* ---------- Copy email (about page) ---------- */
  var copyBtn = document.querySelector("[data-copy]");
  var toast = document.querySelector(".toast");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy");
      var done = function () { if (toast) toast.textContent = "Email address copied."; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { if (toast) toast.textContent = "Copy didn't work. The address is " + text + "."; });
      } else if (toast) {
        toast.textContent = "Copy isn't available here. The address is " + text + ".";
      }
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
