/* Skills dialog: renders the tech list and handles open/close/focus. */
(function () {
  "use strict";

  const { $, $$, escapeHtml } = window.Portfolio;
  const SITE = window.SITE;

  function init() {
    const dialog = $("#skillsDialog");
    const grid = $("#skillsGrid");
    const count = $("#skillsCount");
    const trigger = $("#skillsTrigger");
    if (!dialog || !grid) return;

    const skills = Array.isArray(SITE.tech)
      ? Array.from(new Set(SITE.tech.map((skill) => String(skill).trim()).filter(Boolean)))
      : [];

    if (!skills.length) {
      if (trigger) trigger.hidden = true;
      return;
    }

    let lastFocused = null;

    const cleanup = () => {
      document.body.classList.remove("skills-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
    };

    grid.innerHTML = skills
      .map(
        (skill, index) => `
        <div class="skill">
          <span class="skill__index">${String(index + 1).padStart(2, "0")}</span>
          <span class="skill__name">${escapeHtml(skill)}</span>
        </div>`
      )
      .join("");

    if (count) count.textContent = `${skills.length} skills`;

    const open = () => {
      lastFocused = trigger || document.activeElement;
      if (typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      document.body.classList.add("skills-open");

      const closeButton = $(".skills-dialog__close", dialog);
      if (closeButton) closeButton.focus();
    };

    const close = () => {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
      window.setTimeout(cleanup, 0);
    };

    if (trigger) trigger.addEventListener("click", open);

    dialog.addEventListener("close", cleanup);
    dialog.addEventListener("cancel", () => window.setTimeout(cleanup, 0));

    dialog.addEventListener("click", (event) => {
      if (event.detail === 0) return;
      const rect = dialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientY < rect.top ||
        event.clientX > rect.right ||
        event.clientY > rect.bottom;
      if (outside) close();
    });

    $$("[data-skills-close]", dialog).forEach((element) => {
      element.addEventListener("click", close);
    });
  }

  window.Portfolio.skills = { init };
})();