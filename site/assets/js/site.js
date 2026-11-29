(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    const closeMenu = () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.setAttribute("aria-label", "Open navigation"); };
    menuButton.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuButton.setAttribute("aria-expanded", String(open)); menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation"); });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menuButton.focus(); } });
    document.addEventListener("click", event => { if (nav.classList.contains("open") && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 650) closeMenu(); });
  }
  // Make the community easy to find from every page that loads this script.
  const discordUrl = "https://discord.gg/5fCt8RN3kM";
  const header = document.querySelector(".site-header");
  if (header && !header.querySelector(".discord-header-link")) {
    const link = document.createElement("a");
    link.className = "discord-header-link";
    link.href = discordUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Join Discord ↗";
    header.insertBefore(link, header.querySelector(".nav-cta") || null);
  }
  const footer = document.querySelector(".footer-inner");
  if (footer && !footer.querySelector(".discord-footer-link")) {
    const link = document.createElement("a");
    link.className = "discord-footer-link";
    link.href = discordUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Join the Discord ↗";
    const meta = footer.querySelector(".footer-meta");
    if (meta) meta.insertBefore(link, meta.firstChild);
    else footer.appendChild(link);
  }
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
  const search = document.querySelector("#project-search"), cards = [...document.querySelectorAll(".project-card")], chips = [...document.querySelectorAll(".filter-chip")], noResults = document.querySelector("#no-results"), count = document.querySelector("#project-count");
  let activeFilter = "all";
  function filterProjects() {
    const term = (search?.value || "").trim().toLocaleLowerCase(); let visible = 0;
    cards.forEach(card => { const words = ((card.dataset.search || "") + " " + card.textContent).toLocaleLowerCase(); const show = (activeFilter === "all" || (card.dataset.category || "") === activeFilter) && (!term || words.includes(term)); card.hidden = !show; if (show) visible++; });
    if (noResults) noResults.hidden = visible !== 0;
    if (count) count.textContent = String(visible).padStart(2, "0") + " PROJECT" + (visible === 1 ? "" : "S");
  }
  chips.forEach(chip => chip.addEventListener("click", () => { activeFilter = chip.dataset.filter || "all"; chips.forEach(item => { const selected = item === chip; item.classList.toggle("selected", selected); item.setAttribute("aria-pressed", String(selected)); }); filterProjects(); }));
  if (search) search.addEventListener("input", filterProjects);
  filterProjects();

  const GA_ID = "G-49C5FVLMWH", CONSENT_KEY = "elarumi-analytics-consent";
  let analyticsLoaded = false;
  function choice() { try { return localStorage.getItem(CONSENT_KEY); } catch (_) { return null; } }
  function track(name, params = {}) { if (choice() === "accepted" && analyticsLoaded && typeof window.gtag === "function") window.gtag("event", name, params); }
  function enableAnalytics() {
    if (analyticsLoaded) { window.gtag("consent", "update", { analytics_storage: "granted" }); return; }
    analyticsLoaded = true; window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("consent", "update", { analytics_storage: "granted" }); window.gtag("js", new Date()); window.gtag("config", GA_ID);
    const tag = document.createElement("script"); tag.async = true; tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID); tag.onerror = () => console.warn("Elarumi analytics could not be loaded."); document.head.appendChild(tag);
  }
  function disableAnalytics() {
    if (analyticsLoaded && typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    document.cookie.split(";").forEach(cookie => { const name = cookie.trim().split("=")[0]; if (name === "_ga" || name.startsWith("_ga_")) document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax"; });
  }
  function privacyUrl() { return location.pathname.includes("/projects/") ? "../privacy.html" : "privacy.html"; }
  function saveChoice(value) { try { localStorage.setItem(CONSENT_KEY, value); } catch (_) {} if (value === "accepted") enableAnalytics(); else disableAnalytics(); renderConsent(); }
  function openSettings() {
    document.querySelector(".analytics-settings-panel")?.remove();
    const current = choice();
    const panel = document.createElement("section"); panel.className = "analytics-settings-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "analytics-settings-title");
    panel.innerHTML = '<div class="analytics-settings-card"><button type="button" class="analytics-settings-close" aria-label="Close privacy settings">×</button><h2 id="analytics-settings-title">Privacy settings</h2><p>Optional Google Analytics helps understand which pages are useful. It is off unless you choose to allow it. You can change your choice at any time.</p><p class="analytics-current-choice">Current choice: <strong>' + (current === "accepted" ? "Analytics allowed" : current === "rejected" ? "Analytics rejected" : "No choice saved") + '</strong></p><p><a href="' + privacyUrl() + '">Read the privacy and analytics notice</a></p><div class="analytics-consent-actions"><button type="button" class="analytics-consent-reject">Reject analytics</button><button type="button" class="analytics-consent-accept">Allow analytics</button></div></div>';
    panel.querySelector(".analytics-settings-close").addEventListener("click", () => panel.remove());
    panel.addEventListener("click", event => { if (event.target === panel) panel.remove(); });
    panel.querySelector(".analytics-consent-accept").addEventListener("click", () => saveChoice("accepted"));
    panel.querySelector(".analytics-consent-reject").addEventListener("click", () => saveChoice("rejected"));
    document.body.appendChild(panel); panel.querySelector(".analytics-settings-close").focus();
  }
  function renderConsent() {
    document.querySelector(".analytics-consent")?.remove(); document.querySelector(".analytics-settings-trigger")?.remove();
    const settings = document.createElement("button"); settings.type = "button"; settings.className = "analytics-settings-trigger"; settings.textContent = "Privacy settings"; settings.setAttribute("aria-label", "Open analytics privacy settings"); settings.addEventListener("click", openSettings); document.body.appendChild(settings);
    const saved = choice(); if (saved === "accepted") { enableAnalytics(); return; } if (saved === "rejected") return;
    const banner = document.createElement("section"); banner.className = "analytics-consent"; banner.setAttribute("aria-label", "Analytics cookie preferences");
    banner.innerHTML = '<div class="analytics-consent-copy"><strong>Help improve Elarumi</strong><p>With your permission, Google Analytics measures visits and page activity. Optional analytics stays off unless you accept. Read the <a href="' + privacyUrl() + '">privacy and analytics notice</a>.</p></div><div class="analytics-consent-actions"><button type="button" class="analytics-consent-reject">Reject</button><button type="button" class="analytics-consent-accept">Accept analytics</button></div>';
    banner.querySelector(".analytics-consent-accept").addEventListener("click", () => saveChoice("accepted")); banner.querySelector(".analytics-consent-reject").addEventListener("click", () => saveChoice("rejected")); document.body.appendChild(banner);
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]"); if (!link) return;
    const href = link.getAttribute("href") || ""; if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    let destination; try { destination = new URL(href, location.href); } catch (_) { return; }
    const external = destination.origin !== location.origin, text = (link.innerText || link.getAttribute("aria-label") || "").trim().slice(0, 100), safeUrl = destination.origin + destination.pathname, card = link.closest(".project-card");
    if (card) { const name = (card.querySelector("h3")?.innerText || card.dataset.search || "unknown").replace(/\s+/g, " ").trim().slice(0, 100); track("project_open", { project_name: name, link_url: safeUrl, link_text: text }); }
    if (external) track("outbound_link_click", { link_url: safeUrl, link_domain: destination.hostname, link_text: text, link_type: /github\.com$/.test(destination.hostname) ? "github" : /youtube\.com$|youtu\.be$/.test(destination.hostname) ? "youtube" : "external" });
    if (/contact|mailto:|github\.com\/ItsElarumi/i.test(href) || link.closest("#contact")) track("contact_link_click", { link_url: safeUrl, link_text: text });
  }, true);

  const milestones = [25, 50, 75, 90], sent = new Set(); let queued = false;
  window.addEventListener("scroll", () => {
    if (queued) return; queued = true;
    window.requestAnimationFrame(() => { queued = false; const max = document.documentElement.scrollHeight - window.innerHeight; if (max <= 0) return; const percent = Math.round(window.scrollY / max * 100); milestones.forEach(mark => { if (percent >= mark && !sent.has(mark)) { sent.add(mark); track("scroll_depth", { percent_scrolled: mark }); } }); });
  }, { passive: true });

  renderConsent();
  const BUILD_ID = "__BUILD_ID__";
  if ("serviceWorker" in navigator && window.isSecureContext) {
    const scriptUrl = document.currentScript && document.currentScript.src;
    if (scriptUrl) { const root = new URL("../../", scriptUrl), worker = new URL("service-worker.js", root); worker.searchParams.set("build", BUILD_ID); navigator.serviceWorker.register(worker.href, { scope: root.pathname, updateViaCache: "none" }).then(registration => { registration.update().catch(() => {}); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") registration.update().catch(() => {}); }); }).catch(error => console.warn("Elarumi cache updater could not be registered:", error)); }
  }
})();