/* Add a top-left return-to-portfolio link and remove the anatomy
   top-right "Publish to GitHub" button where present. */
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

  function removePublish() {
    var bar = document.querySelector(".topbar-actions");
    var candidates = [];

    if (bar) {
      candidates = Array.prototype.slice.call(bar.querySelectorAll("button, a"));
    } else {
      candidates = Array.prototype.slice.call(
        document.querySelectorAll("button, a")
      ).filter(function (el) {
        return !el.closest("dialog, [role='dialog']");
      });
    }

    candidates.forEach(function (el) {
      var label = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (/publish to github/i.test(label)) el.remove();
    });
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

  removePublish();
  tryInsert();

  if ("MutationObserver" in window) {
    var observer = new MutationObserver(function () {
      removePublish();
      tryInsert();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.setTimeout(function () {
      observer.disconnect();
    }, 5000);
  }
})();
