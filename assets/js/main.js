/* Boots the portfolio: render first, then wire interactions. */
(function () {
  "use strict";

  const SITE = window.SITE;
  if (!SITE) {
    console.error("Portfolio: missing window.SITE. Check assets/config.js.");
    return;
  }

  document.documentElement.classList.add("js");

  window.Portfolio.render.renderAll();
  window.Portfolio.nav.init();
  window.Portfolio.motion.init();
  window.Portfolio.skills.init();
})();