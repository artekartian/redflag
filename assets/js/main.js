(function () {
  "use strict";

  // Menu mobilne
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  function closeNav() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Otwórz menu"); toggle.textContent = "Menu"; }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu"); toggle.textContent = open ? "Zamknij" : "Menu";
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeNav); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1100) closeNav(); });

  // Rok w stopce
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  // Cookies: zgoda zapisana w localStorage na 12 miesięcy
  var KEY = "rf-consent";
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  var box = document.getElementById("cookie");
  var prefs = document.getElementById("cookie-prefs");
  var analytics = document.getElementById("consent-analytics");
  var saveBtn = box.querySelector('[data-cookie="save"]');
  var settingsBtn = box.querySelector('[data-cookie="settings"]');

  function read() {
    try { var c = JSON.parse(localStorage.getItem(KEY)); if (c && Date.now() - c.ts < MAX_AGE) return c; } catch (e) {}
    return null;
  }
  function apply(c) {
    // Miejsce na Google Consent Mode / analitykę po uzyskaniu zgody.
    // if (c.analytics) { ...załaduj skrypt analityczny... }
    document.documentElement.setAttribute("data-consent-analytics", c.analytics ? "granted" : "denied");
  }
  function save(isAnalytics) {
    var c = { analytics: !!isAnalytics, ts: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    apply(c);
    box.hidden = true;
  }
  function open() {
    var c = read();
    analytics.checked = c ? c.analytics : false;
    box.hidden = false;
  }

  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cookie]");
    if (!b) return;
    var act = b.getAttribute("data-cookie");
    if (act === "all") save(true);
    if (act === "necessary") save(false);
    if (act === "save") save(analytics.checked);
    if (act === "settings") {
      var show = prefs.hidden;
      prefs.hidden = !show;
      saveBtn.hidden = !show;
      settingsBtn.setAttribute("aria-expanded", show ? "true" : "false");
    }
  });
  document.querySelectorAll("[data-cookie-open]").forEach(function (b) { b.addEventListener("click", open); });

  var current = read();
  if (current) apply(current); else box.hidden = false;
})();
