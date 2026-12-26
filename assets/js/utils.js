/* Shared DOM and safety helpers. */
(function () {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => {
      const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return entities[character];
    });

  const safeHref = (value) => {
    const raw = String(value ?? "").trim();
    const characters = [];
    for (const character of raw) {
      const code = character.charCodeAt(0);
      if (code > 0x1f && code !== 0x7f) characters.push(character);
    }
    const href = characters.join("").split(String.fromCharCode(92)).join("/");
    if (!href) return "#";
    const lower = href.toLowerCase();
    if (
      lower.startsWith("#") ||
      lower.startsWith("mailto:") ||
      lower.startsWith("http://") ||
      lower.startsWith("https://")
    ) {
      return href;
    }
    if (href.startsWith("/") && !href.startsWith("//")) return href;
    if (href.startsWith("./") || href.startsWith("../")) return href;
    return "#";
  };

  const arrowSvg = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  window.Portfolio = window.Portfolio || {};
  Object.assign(window.Portfolio, { $, $$, escapeHtml, safeHref, arrowSvg });
})();