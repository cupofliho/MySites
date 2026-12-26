/* Renders every piece of content from window.SITE into the static markup. */
(function () {
  "use strict";

  const { $, $$, escapeHtml, safeHref, arrowSvg } = window.Portfolio;
  const { artwork } = window.Portfolio;
  const SITE = window.SITE;

  /* ---------------------------------------------------------------------- */
  /* Static text, brand, and profile                                         */
  /* ---------------------------------------------------------------------- */
  function renderStatic() {
    document.title = SITE.title || `${SITE.name} — ${SITE.role}`;

    const description = document.querySelector('meta[name="description"]');
    if (description && SITE.description) {
      description.setAttribute("content", SITE.description);
    }

    const siteName = SITE.name || "Portfolio";
    const initials =
      SITE.initials ||
      siteName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("") || "LH";

    $$("[data-site-name]").forEach((element) => {
      element.textContent = siteName;
    });

    const brandMark = $(".brand-mark");
    if (brandMark) brandMark.textContent = initials;

    const portraitInitials = $(".portrait-initials");
    if (portraitInitials) portraitInitials.textContent = initials;

    const profileInitials = $(".profile-initials");
    if (profileInitials) profileInitials.textContent = initials;

    const profileName = $("#profileName");
    if (profileName) profileName.textContent = siteName;

    const profileRole = $("#profileRole");
    if (profileRole) profileRole.textContent = SITE.role || "";

    const profileBio = $("#profileBio");
    if (profileBio) profileBio.textContent = SITE.shortBio || SITE.description || "";

    const profileAvatar = $("#profileAvatar");
    if (profileAvatar && SITE.profile) {
      const image = document.createElement("img");
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.addEventListener("load", () => profileAvatar.classList.add("has-image"));
      image.addEventListener("error", () => {
        profileAvatar.classList.remove("has-image");
        image.remove();
      });
      image.src = SITE.profile;
      profileAvatar.insertBefore(image, profileAvatar.firstChild);
    }

    $$("[data-availability]").forEach((element) => {
      element.textContent = SITE.availability || SITE.availabilityShort || "Available for work";
    });

    $$("[data-availability-short]").forEach((element) => {
      element.textContent = SITE.availabilityShort || SITE.availability || "Available for work";
    });

    $$("[data-location]").forEach((element) => {
      element.textContent = SITE.location || "Remote";
    });

    const footerNote = $("[data-footer-note]");
    if (footerNote && SITE.footerNote) footerNote.textContent = SITE.footerNote;

    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    const lede = $("[data-lede]");
    if (lede && SITE.lede) lede.textContent = SITE.lede;
  }

  /* ---------------------------------------------------------------------- */
  /* Hero: meta, rotating role, code card                                    */
  /* ---------------------------------------------------------------------- */
  function renderHero() {
    const heroMeta = $("#heroMeta");
    if (heroMeta && Array.isArray(SITE.meta)) {
      heroMeta.innerHTML = SITE.meta
        .map(
          (item) => `
          <div>
            <dt>${escapeHtml(item.label)}</dt>
            <dd>${escapeHtml(item.value)}</dd>
          </div>`
        )
        .join("");
    }

    const roleRotator = $("#roleRotator");
    if (roleRotator) {
      roleRotator.textContent = SITE.roles?.[0] || SITE.role || "";
    }
  }

  function renderCodeCard() {
    const codeName = $("[data-code-name]");
    if (codeName) codeName.textContent = `"${SITE.name}"`;

    const codeRole = $("[data-code-role]");
    if (codeRole) codeRole.textContent = `"${SITE.role}"`;

    const codeLocation = $("[data-code-location]");
    if (codeLocation) codeLocation.textContent = `"${SITE.location || "Remote"}"`;

    const codeStack = $("[data-code-stack]");
    if (codeStack) {
      const stackLine = codeStack.closest(".code-line");
      if (stackLine && Array.isArray(SITE.tech) && SITE.tech.length) {
        const stack = SITE.tech
          .slice(0, 3)
          .map((tech) => `<span class="c-str">"${escapeHtml(tech)}"</span>`)
          .join('<span class="c-punc">,</span> ');
        stackLine.innerHTML = `  <span class="c-key">stack</span><span class="c-punc">:</span> <span class="c-punc">[</span>${stack}<span class="c-punc">]</span><span class="c-punc">,</span>`;
      }
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Tech marquee                                                            */
  /* ---------------------------------------------------------------------- */
  function renderMarquee() {
    const marqueeTrack = $("#marqueeTrack");
    if (!marqueeTrack || !Array.isArray(SITE.tech) || !SITE.tech.length) return;

    const buildGroup = (hidden) => `
      <div class="marquee-group"${hidden ? ' aria-hidden="true"' : ""}>
        ${SITE.tech
          .map(
            (tech) => `
              <span class="marquee-item">
                ${escapeHtml(tech)}
                <span class="marquee-diamond" aria-hidden="true">✦</span>
              </span>`
          )
          .join("")}
      </div>`;

    marqueeTrack.innerHTML = buildGroup(false) + buildGroup(true);
    const marquee = $(".marquee");
    if (marquee) marquee.setAttribute("aria-hidden", "true");
  }

  /* ---------------------------------------------------------------------- */
  /* Optional sections                                                       */
  /* ---------------------------------------------------------------------- */
  function renderSectionVisibility() {
    const hidden = {
      work: SITE.showWork === false,
      about: SITE.showAbout === false,
      experience: SITE.showExperience === false
    };

    document.body.classList.toggle("no-work", hidden.work);
    document.body.classList.toggle("no-about", hidden.about);
    document.body.classList.toggle("no-experience", hidden.experience);

    const note = $("[data-hero-note]");
    if (note) {
      note.textContent = hidden.work
        ? "Background & how to reach me."
        : "Selected work, background & how to reach me.";
    }

    const mobileNav = $(".mobile-nav");
    if (mobileNav) {
      $$(".mobile-nav a")
        .filter((link) => !hidden[(link.getAttribute("href") || "").slice(1)])
        .forEach((link, index) => {
          const number = $("span", link);
          if (number) number.textContent = String(index + 1).padStart(2, "0");
        });
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Projects                                                                */
  /* ---------------------------------------------------------------------- */
  function renderProjects() {
    const projectGrid = $("#projectGrid");
    if (!projectGrid || !Array.isArray(SITE.projects)) return;

    projectGrid.innerHTML = SITE.projects
      .map((project, index) => {
        const classes = ["project"];
        if (index === 0) classes.push("project--featured");
        if (index === 1) classes.push("project--side");
        if (project.wide) classes.push("project--wide");

        const article = document.createElement("article");
        article.className = classes.join(" ");
        article.dataset.reveal = "";
        if (index > 0) {
          article.style.setProperty("--delay", `${Math.min(index, 5) * 90}ms`);
        }

        const safeUrl = safeHref(project.url);
        const hasLink = safeUrl !== "#";
        const interactive = hasLink || Boolean(project.videoOnClick);
        const media = document.createElement(interactive ? (hasLink ? "a" : "button") : "div");
        media.className = "project-media";
        if (hasLink) {
          media.href = safeUrl;
          media.setAttribute("aria-label", `${project.title} ${project.subtitle} — ${project.cta || "view project"}`);
        } else if (project.videoOnClick) {
          media.type = "button";
          media.dataset.videoSources = [project.video, project.videoFallback].filter(Boolean).join("|");
          media.setAttribute("aria-label", `${project.title} ${project.subtitle} — play video`);
        }
        const mediaImage = project.image
          ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} — project preview" loading="lazy">`
          : "";
        const hoverSource = project.hoverVideo || (!project.videoOnClick ? project.video : "");
        const mediaVideo = hoverSource
          ? `<video src="${escapeHtml(hoverSource)}" poster="${project.image ? escapeHtml(project.image) : ""}" preload="metadata" loop playsinline aria-label="${escapeHtml(project.title)} — video"></video>`
          : "";
        const draw = artwork[project.visual] || artwork.atlas;
        media.innerHTML = (mediaVideo || mediaImage
          ? `${mediaVideo || mediaImage}<span class="project-arrow">${arrowSvg}</span>`
          : `${draw()}<span class="project-arrow">${arrowSvg}</span>`);
        if (project.videoOnClick) media.classList.add("project-media--button");

        const body = document.createElement("div");
        body.className = "project-body";
        body.innerHTML = `
          <div class="project-meta">
            <span class="project-index">${escapeHtml(project.index)}</span>
            <span>${escapeHtml(project.type)}</span>
          </div>
          <h3 class="project-title">
            <span class="project-title-main">${escapeHtml(project.title)}</span>
            <span class="project-title-sub">${escapeHtml(project.subtitle)}</span>
          </h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          <ul class="tag-list">
            ${(project.tags || []).map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}
          </ul>
          <div class="project-foot">
            <span class="project-result"><strong>${escapeHtml(project.result?.value || "")}</strong>${escapeHtml(project.result?.label || "")}</span>
            ${
              project.videoOnClick
                ? `<button class="project-link project-link--action" type="button" data-video-sources="${escapeHtml([project.video, project.videoFallback].filter(Boolean).join("|"))}">${escapeHtml(project.cta || "Watch demo")} ${arrowSvg}</button>`
                : hasLink
                  ? `<a class="project-link project-link--action" href="${escapeHtml(safeUrl)}">${escapeHtml(project.cta || "View case study")} ${arrowSvg}</a>`
                  : `<span class="project-link">Case study ${arrowSvg}</span>`
            }
          </div>
        `;

        article.append(media, body);
        return article.outerHTML;
      })
      .join("");
  }

  /* ---------------------------------------------------------------------- */
  /* About, stats, values, portrait                                          */
  /* ---------------------------------------------------------------------- */
  function renderAbout() {
    const about = SITE.about || {};

    const aboutTitle = $("#aboutTitle");
    if (aboutTitle) {
      aboutTitle.innerHTML = (about.titleLines || []).map((line) => escapeHtml(line)).join("<br>");
    }

    const aboutLead = $("#aboutLead");
    if (aboutLead && about.lead) aboutLead.textContent = about.lead;

    const aboutBody = $("#aboutBody");
    if (aboutBody) {
      aboutBody.innerHTML = (about.paragraphs || [])
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
    }

    const aboutFocus = $("#aboutFocus");
    if (aboutFocus && Array.isArray(about.focus)) {
      aboutFocus.innerHTML = about.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }

    const aboutClosing = $("#aboutClosing");
    if (aboutClosing && about.closing) aboutClosing.textContent = about.closing;

    const stats = $("#stats");
    if (stats && Array.isArray(SITE.stats)) {
      stats.innerHTML = SITE.stats
        .map((stat) => {
          const suffix = stat.suffix ? ` data-suffix="${escapeHtml(stat.suffix)}"` : "";
          return `
            <div class="stat">
              <span class="stat-value" data-count="${Number(stat.value) || 0}"${suffix}>0${escapeHtml(stat.suffix || "")}</span>
              <span class="stat-label">${escapeHtml(stat.label)}</span>
            </div>`;
        })
        .join("");
    }

    const values = $("#values");
    if (values && Array.isArray(about.values)) {
      values.innerHTML = about.values
        .map(
          (value) => `
          <li>
            <span class="values-index">${escapeHtml(value.index)}</span>
            <div class="value-body">
              <h3>${escapeHtml(value.title)}</h3>
              <p>${escapeHtml(value.text)}</p>
            </div>
          </li>`
        )
        .join("");
    }

    if (SITE.profile) {
      const portraitArt = $("#portraitArt");
      if (portraitArt) {
        const image = document.createElement("img");
        image.alt = `${SITE.name}, ${SITE.role}`;
        image.loading = "lazy";
        image.src = SITE.profile;
        portraitArt.classList.add("has-image");
        portraitArt.insertBefore(image, portraitArt.firstChild);
      }
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Experience                                                              */
  /* ---------------------------------------------------------------------- */
  function renderTimeline() {
    const timeline = $("#timeline");
    if (!timeline || !Array.isArray(SITE.experience)) return;

    timeline.innerHTML = SITE.experience
      .map(
        (item, index) => `
          <li class="timeline-item" data-reveal${index > 0 ? ` style="--delay:${index * 80}ms"` : ""}>
            <span class="timeline-year">${escapeHtml(item.period)}</span>
            <span class="timeline-dot${/present/i.test(item.period || "") ? " is-current" : ""}" aria-hidden="true"></span>
            <div class="timeline-body">
              <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
              <p class="timeline-company">${escapeHtml(item.company)}${
                item.location ? ` <span>${escapeHtml(item.location)}</span>` : ""
              }</p>
              <p class="timeline-summary">${escapeHtml(item.summary)}</p>
              <ul class="tag-list">
                ${(item.tags || []).map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}
              </ul>
            </div>
          </li>`
      )
      .join("");
  }

  /* ---------------------------------------------------------------------- */
  /* Socials + email                                                         */
  /* ---------------------------------------------------------------------- */
  function renderSocials() {
    const socials = $("#socials");
    if (socials) {
      if (Array.isArray(SITE.socials) && SITE.socials.length) {
        socials.innerHTML = SITE.socials
          .map((social) => {
            const socialHref = safeHref(social.href);
            return `
            <li>
              <a href="${escapeHtml(socialHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                social.label
              )}</a>
            </li>`;
          })
          .join("");
      } else {
        socials.remove();
      }
    }

    const email = SITE.email;
    $$("[data-email]").forEach((link) => {
      if (!email) return;
      link.href = `mailto:${email}`;
      const text = $("[data-email-text]", link);
      if (text) text.textContent = email;
    });
  }

  function bindProjectVideos() {
    const grid = $("#projectGrid");
    if (!grid || grid.dataset.videoBound) return;
    grid.dataset.videoBound = "true";

    const play = (event) => {
      const project = event.target.closest(".project");
      if (!project) return;
      const video = project.querySelector(".project-media video");
      if (!video) return;
      grid.querySelectorAll(".project-media video").forEach((other) => {
        if (other !== video) other.pause();
      });
      video.muted = true;
      video.play().catch(() => {});
    };

    grid.addEventListener("mouseover", play);
    grid.addEventListener("focusin", play);
  }

  function initVideoModal() {
    const modal = $("#videoModal");
    const player = $("#videoModalPlayer");
    if (!modal || !player || modal.dataset.bound === "true") return;
    modal.dataset.bound = "true";

    const close = () => {
      modal.hidden = true;
      player.pause();
      player.innerHTML = "";
      player.load();
    };

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-video-sources], [data-video-src]");
      if (trigger) {
        const sources = (trigger.getAttribute("data-video-sources") || "").split("|").filter(Boolean);
        player.innerHTML = "";
        sources.forEach((src) => {
          const source = document.createElement("source");
          source.src = src;
          source.type = src.split("?")[0].endsWith(".webm") ? "video/webm" : "video/mp4";
          player.appendChild(source);
        });
        player.muted = true;
        modal.hidden = false;
        const play = () => player.play().catch(() => {});
        play();
        player.addEventListener("canplay", play, { once: true });
        return;
      }
      if (event.target.closest("[data-video-close]")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) close();
    });
  }

  function renderAll() {
    renderSectionVisibility();
    renderStatic();
    renderHero();
    renderCodeCard();
    renderMarquee();
    renderProjects();
    bindProjectVideos();
    initVideoModal();
    renderAbout();
    renderTimeline();
    renderSocials();
  }

  window.Portfolio.render = { renderAll };
})();