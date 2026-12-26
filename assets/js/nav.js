/* Header scroll state, active section, and the mobile menu. */
(function () {
  "use strict";

  const { $, $$ } = window.Portfolio;

  function initScroll() {
    const header = $("#siteHeader");
    const progressBar = $(".scroll-progress");
    const navLinks = $$(".nav a");
    let scrollQueued = false;

    const onScroll = () => {
      if (scrollQueued) return;
      scrollQueued = true;

      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;

        if (header) header.classList.toggle("is-scrolled", scrollTop > 24);
        if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

        let current = "";
        ["work", "about", "experience", "contact"].forEach((id) => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
            current = id;
          }
        });

        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${current}`) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });

        scrollQueued = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  function initMobileMenu() {
    const menuToggle = $("#menuToggle");
    const mobileMenu = $("#mobileMenu");

    if (!menuToggle || !mobileMenu) return;

    const setMenu = (open, restoreFocus = true) => {
      mobileMenu.hidden = !open;
      mobileMenu.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);

      if (open) {
        const firstLink = $(".mobile-nav a", mobileMenu);
        if (firstLink) window.setTimeout(() => firstLink.focus({ preventScroll: true }), 140);
      } else if (restoreFocus) {
        menuToggle.focus({ preventScroll: true });
      }
    };

    menuToggle.addEventListener("click", () => {
      setMenu(!menuToggle.getAttribute("aria-expanded") || menuToggle.getAttribute("aria-expanded") === "false");
    });

    $$("a", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
        setMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && mobileMenu.classList.contains("open")) {
        setMenu(false, false);
      }
    });
  }

  function init() {
    initScroll();
    initMobileMenu();
  }

  window.Portfolio.nav = { init };
})();