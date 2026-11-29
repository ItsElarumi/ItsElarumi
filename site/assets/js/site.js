(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
      }
    });

    document.addEventListener("click", event => {
      if (nav.classList.contains("open") &&
          !nav.contains(event.target) &&
          !menuButton.contains(event.target)) closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 650) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const search = document.querySelector("#project-search");
  const cards = [...document.querySelectorAll(".project-card")];
  const chips = [...document.querySelectorAll(".filter-chip")];
  const noResults = document.querySelector("#no-results");
  const count = document.querySelector("#project-count");
  let activeFilter = "all";

  function filterProjects() {
    const term = (search?.value || "").trim().toLocaleLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const category = card.dataset.category || "";
      const words = ((card.dataset.search || "") + " " + card.textContent).toLocaleLowerCase();
      const matchesCategory = activeFilter === "all" || category === activeFilter;
      const matchesSearch = !term || words.includes(term);
      const show = matchesCategory && matchesSearch;

      card.hidden = !show;
      if (show) visible++;
    });

    if (noResults) noResults.hidden = visible !== 0;
    if (count) {
      count.textContent = String(visible).padStart(2, "0") +
        " PROJECT" + (visible === 1 ? "" : "S");
    }
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      chips.forEach(item => {
        const selected = item === chip;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      filterProjects();
    });
  });

  if (search) search.addEventListener("input", filterProjects);
  filterProjects();

  // Google Analytics 4: load only after the visitor opts in to analytics.
  const GA_MEASUREMENT_ID = "G-49C5FVLMWH";
  const ANALYTICS_CONSENT_KEY = "elarumi-analytics-consent";

  function enableAnalytics() {
    if (window.__elarumiAnalyticsLoaded) return;
    window.__elarumiAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);

    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(tag);
  }

  function showAnalyticsConsent() {
    let savedChoice = null;
    try { savedChoice = localStorage.getItem(ANALYTICS_CONSENT_KEY); } catch (_) {}
    if (savedChoice === "accepted") {
      enableAnalytics();
      return;
    }
    if (savedChoice === "rejected") return;

    const banner = document.createElement("section");
    banner.className = "analytics-consent";
    banner.setAttribute("aria-label", "Analytics cookie preferences");
    banner.innerHTML = `
      <div class="analytics-consent-copy">
        <strong>Help improve Elarumi</strong>
        <p>With your permission, Google Analytics uses analytics cookies to measure visits and understand which pages are useful. You can reject optional analytics and still use the website.</p>
      </div>
      <div class="analytics-consent-actions">
        <button type="button" class="analytics-consent-reject">Reject</button>
        <button type="button" class="analytics-consent-accept">Accept analytics</button>
      </div>
    `;

    const saveChoice = choice => {
      try { localStorage.setItem(ANALYTICS_CONSENT_KEY, choice); } catch (_) {}
      banner.remove();
      if (choice === "accepted") enableAnalytics();
    };
    banner.querySelector(".analytics-consent-accept").addEventListener("click", () => saveChoice("accepted"));
    banner.querySelector(".analytics-consent-reject").addEventListener("click", () => saveChoice("rejected"));
    document.body.appendChild(banner);
  }

  showAnalyticsConsent();

  // Register the site-wide updater. The deploy workflow replaces BUILD_ID
  // on every deployment so browsers install the newest worker immediately.
  const BUILD_ID = "__BUILD_ID__";
  if ("serviceWorker" in navigator && window.isSecureContext) {
    const scriptUrl = document.currentScript && document.currentScript.src;
    if (scriptUrl) {
      const siteRoot = new URL("../../", scriptUrl);
      const workerUrl = new URL("service-worker.js", siteRoot);
      workerUrl.searchParams.set("build", BUILD_ID);
      navigator.serviceWorker.register(workerUrl.href, {
        scope: siteRoot.pathname,
        updateViaCache: "none"
      }).then(registration => {
        registration.update().catch(() => {});
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") registration.update().catch(() => {});
        });
      }).catch(error => {
        console.warn("Elarumi cache updater could not be registered:", error);
      });
    }
  }
})();
