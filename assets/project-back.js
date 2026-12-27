/* Add a top-left return-to-portfolio link to project pages. */
(function () {
  "use strict";

  if (document.getElementById("project-back")) return;

  var nested = /\/projects\/anatomy-atlas\//.test(window.location.pathname);
  var href = nested ? "../../index.html" : "../index.html";
  var selectors = [".topbar", ".hud-left", ".brand"];
  var inserted = false;

  function makeLink() {
    var link = document.createElement("a");
    link.id = "project-back";
    link.href = href;
    link.className = "project-back";
    link.setAttribute("aria-label", "Return to portfolio");
    link.innerHTML = '<span aria-hidden="true">&larr;</span> Portfolio';
    return link;
  }

  function tryInsert() {
    if (inserted) return;
    for (var i = 0; i < selectors.length; i += 1) {
      var container = document.querySelector(selectors[i]);
      if (!container) continue;
      container.insertBefore(makeLink(), container.firstChild);
      inserted = true;
      return;
    }
  }

  tryInsert();

  if (!inserted && "MutationObserver" in window) {
    var observer = new MutationObserver(function () {
      tryInsert();
      if (inserted) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.setTimeout(function () {
      if (!inserted) observer.disconnect();
    }, 5000);
  }
})();
