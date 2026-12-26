/* Motion effects: role rotator, code status, reveals, counters, pointer spotlights. */
(function () {
  "use strict";

  const { $, $$ } = window.Portfolio;
  const SITE = window.SITE;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  function initRoleRotator() {
    const roleRotator = $("#roleRotator");
    if (!roleRotator || !Array.isArray(SITE.roles) || SITE.roles.length <= 1 || reduced) return;

    let index = 0;
    window.setInterval(() => {
      roleRotator.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(6px)" }
        ],
        { duration: 220, easing: "ease" }
      );

      window.setTimeout(() => {
        index = (index + 1) % SITE.roles.length;
        roleRotator.textContent = SITE.roles[index];
        roleRotator.animate(
          [
            { opacity: 0, transform: "translateY(-6px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 260, easing: "ease" }
        );
      }, 220);
    }, 3400);
  }

  function initCodeStatus() {
    const codeStatus = $("#codeStatus");
    const codeTime = $("#codeTime");
    if (!codeStatus || !codeTime || reduced) return;

    const statuses = [
      { text: "build passing", time: "0.4s" },
      { text: "128 tests passing", time: "1.2s" },
      { text: "deployed to production", time: "18.6s" }
    ];

    let statusIndex = 0;
    window.setInterval(() => {
      [codeStatus, codeTime].forEach((element) => {
        element.animate(
          [
            { opacity: 1, transform: "translateY(0)" },
            { opacity: 0, transform: "translateY(5px)" }
          ],
          { duration: 180, easing: "ease" }
        );
      });

      window.setTimeout(() => {
        statusIndex = (statusIndex + 1) % statuses.length;
        codeStatus.textContent = statuses[statusIndex].text;
        codeTime.textContent = statuses[statusIndex].time;
        [codeStatus, codeTime].forEach((element) => {
          element.animate(
            [
              { opacity: 0, transform: "translateY(-5px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 260, easing: "ease" }
          );
        });
      }, 180);
    }, 3400);
  }

  function initReveals() {
    const revealElements = $$("[data-reveal]");
    const timelineElement = $("#timeline");

    if (reduced || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      if (timelineElement) timelineElement.classList.add("is-visible");
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
    if (timelineElement) revealObserver.observe(timelineElement);
  }

  function initCounters() {
    const counters = $$("[data-count]");

    const setCounterFinal = (element) => {
      element.textContent = `${Number(element.dataset.count) || 0}${element.dataset.suffix || ""}`;
    };

    const animateCounter = (element) => {
      const target = Number(element.dataset.count) || 0;
      const suffix = element.dataset.suffix || "";
      const duration = 1500;
      const started = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) window.requestAnimationFrame(tick);
      };

      window.requestAnimationFrame(tick);
    };

    if (reduced || !("IntersectionObserver" in window)) {
      counters.forEach(setCounterFinal);
      return;
    }

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((element) => counterObserver.observe(element));
  }

  function initPointerEffects() {
    if (!finePointer || reduced) return;

    $$("[data-magnetic]").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.setProperty("--mx", `${x * 5}px`);
        element.style.setProperty("--my", `${y * 5}px`);
      });

      const reset = () => {
        element.style.setProperty("--mx", "0px");
        element.style.setProperty("--my", "0px");
      };

      element.addEventListener("pointerleave", reset);
      element.addEventListener("pointercancel", reset);
    });

    $$(".project-media").forEach((media) => {
      media.addEventListener("pointermove", (event) => {
        const rect = media.getBoundingClientRect();
        media.style.setProperty(
          "--mx",
          `${((event.clientX - rect.left) / rect.width) * 100}%`
        );
        media.style.setProperty(
          "--my",
          `${((event.clientY - rect.top) / rect.height) * 100}%`
        );
      });
    });
  }

  function init() {
    initRoleRotator();
    initCodeStatus();
    initReveals();
    initCounters();
    initPointerEffects();
  }

  window.Portfolio.motion = { init };
})();