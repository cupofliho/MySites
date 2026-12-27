/* When the portfolio is opened from disk, stop the 3D link from
   navigating to a page ES modules cannot load. Explain why instead. */
(function () {
  "use strict";
  if (window.location.protocol !== "file:") return;

  var dialog = document.getElementById("fileWarning");
  if (!dialog) return;

  function openWarning(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var link = target.closest('a[href*="anatomy-atlas/index.html"]');
    if (!link) return;
    openWarning(event);
  }, true);

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    if (!target.closest("[data-file-warning-close]")) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  });
})();
