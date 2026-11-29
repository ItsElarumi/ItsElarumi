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
