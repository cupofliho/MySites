(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const SITE = window.SITE || {};
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const year = new Date().getFullYear();

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));

  const safeUrl = (value) => {
    const url = String(value || "").trim();
    if (!url) return "#";
    if (/^(mailto:|tel:)/i.test(url) || /^https?:\/\//i.test(url)) return url;
    if (/^\/(?!\/)|^\.{1,2}\//.test(url) || url.startsWith("data:")) return url;
    return "#";
  };

  const arrow = () => '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // -------------------------------------------------------------------------
  // Static shell / text
  // -------------------------------------------------------------------------
  document.title = SITE.title || `${SITE.name || "Portfolio"} — Portfolio`;

  const description = $('meta[name="description"]');
  if (description && SITE.description) description.content = SITE.description;

  $$("[data-site-name]").forEach((element) => {
    if (SITE.name) element.textContent = SITE.name;
  });

  const initials = SITE.initials || "LH";
  $$("[data-initials]").forEach((element) => {
    element.textContent = initials;
  });
  const portraitInitials = $(".portrait-initials");
  if (portraitInitials) portraitInitials.textContent = initials;

  const heroLines = $$(".hero-title .line > span");
  if (Array.isArray(SITE.headline)) {
    SITE.headline.forEach((line, index) => {
      if (heroLines[index]) heroLines[index].textContent = line;
    });
  }

  const lede = $("[data-lede]");
  if (lede && SITE.lede) lede.textContent = SITE.lede;

  const roleRotator = $("#roleRotator");
  if (roleRotator) {
    roleRotator.textContent = (SITE.roles && SITE.roles[0]) || SITE.role || "";
  }

  const heroMeta = $("#heroMeta");
  if (heroMeta) {
    const metaEntries = (SITE.meta || []).map((entry) => Array.isArray(entry)
      ? { label: entry[0], value: entry[1] }
      : entry);
    heroMeta.innerHTML = metaEntries
      .map((entry) => `<div><dt>${escapeHTML(entry.label)}</dt><dd>${escapeHTML(entry.value)}</dd></div>`)
      .join("");
  }

  const heroGreeting = String(SITE.heroGreeting || "hi im li heng").trim();
  const heroGreetingWords = heroGreeting.split(/\s+/);
  const heroTriggerWord = heroGreetingWords.shift() || "hi";
  const heroTrigger = $("#heroTriggerWord");
  if (heroTrigger) heroTrigger.textContent = heroTriggerWord;
  const heroRest = $("#heroGreetingRest");
  if (heroRest) heroRest.textContent = heroGreetingWords.join(" ");
  const heroHintWord = $("#heroHintWord");
  if (heroHintWord) heroHintWord.textContent = heroTriggerWord;

  const heroCurrently = $("#heroCurrently");
  if (heroCurrently) {
    const raw = String(SITE.heroCurrently || "Currently — Information and communication technology student @ SIT, majoring in Software development");
    const text = raw.replace(/^\s*Currently\s*[—–-]\s*/, "");
    heroCurrently.innerHTML = `<span class="currently-label">Currently</span><span class="currently-mark">—</span> ${escapeHTML(text)}`;
  }

  const heroNote = $("[data-hero-note]");
  if (heroNote && SITE.heroNote) heroNote.textContent = SITE.heroNote;

  $("#year").textContent = String(year);

  const emailLink = $("[data-email]");
  const emailText = $("[data-email-text]");
  if (emailLink && emailText) {
    const email = SITE.email || emailText.textContent;
    emailText.textContent = email;
    emailLink.href = `mailto:${email}`;
  }

  const availability = $("[data-availability-short]");
  if (availability) availability.textContent = SITE.availabilityShort || availability.textContent;

  // -------------------------------------------------------------------------
  // About
  // -------------------------------------------------------------------------
  const about = SITE.about || {};

  const aboutTitle = $("#aboutTitle");
  if (aboutTitle) {
    aboutTitle.innerHTML = (about.titleLines || []).map((line) => escapeHTML(line)).join("<br>");
  }

  const aboutLead = $("#aboutLead");
  if (aboutLead && about.lead) aboutLead.textContent = about.lead;

  const aboutBody = $("#aboutBody");
  if (aboutBody) {
    aboutBody.innerHTML = (about.paragraphs || [])
      .map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`)
      .join("");
  }

  const stats = $("#stats");
  if (stats) {
    stats.innerHTML = (SITE.stats || about.stats || [])
      .map((stat) => `<div class="stat"><div class="stat-value">${escapeHTML(stat.value)}</div><div class="stat-label">${escapeHTML(stat.label)}</div></div>`)
      .join("");
  }

  const values = $("#values");
  if (values) {
    values.innerHTML = (about.values || [])
      .map((value) => `<li><span class="values-index">${escapeHTML(value.index)}</span><div class="values-copy"><h3>${escapeHTML(value.title)}</h3><p>${escapeHTML(value.text)}</p></div></li>`)
      .join("");
  }

  const aboutSubhead = $("#aboutSubhead");
  if (aboutSubhead) {
    aboutSubhead.hidden = !(about.values && about.values.length > 0);
  }

  const aboutFocus = $("#aboutFocus");
  if (aboutFocus) {
    aboutFocus.innerHTML = (about.focus || [])
      .map((item) => `<li>${escapeHTML(item)}</li>`)
      .join("");
  }

  const aboutClosing = $("#aboutClosing");
  if (aboutClosing && about.closing) aboutClosing.textContent = about.closing;

  // -------------------------------------------------------------------------
  // Experience
  // -------------------------------------------------------------------------
  const timeline = $("#timeline");
  if (timeline) {
    timeline.innerHTML = (SITE.experience || [])
      .map((item, index) => {
        const tags = (item.tags || [])
          .map((tag) => `<li>${escapeHTML(tag)}</li>`)
          .join("");
        return `<li class="timeline-item">
          <div class="timeline-year">
            <span class="timeline-period">${escapeHTML(item.period)}</span>
            <span class="timeline-index">0${index + 1}</span>
          </div>
          <div class="timeline-content">
            <div class="timeline-role">${escapeHTML(item.role)}</div>
            <div class="timeline-company">${escapeHTML(item.company)}${item.location ? ` · ${escapeHTML(item.location)}` : ""}</div>
            <p class="timeline-summary">${escapeHTML(item.summary)}</p>
            ${tags ? `<ul class="tags">${tags}</ul>` : ""}
          </div>
        </li>`;
      })
      .join("");
  }

  const timelineItems = $$(".timeline-item");
  const updateTimelineReveals = () => {
    const viewportHeight = window.innerHeight;
    timelineItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < viewportHeight;
      item.classList.toggle("is-revealed", visible);
    });
  };
  window.addEventListener("scroll", updateTimelineReveals, { passive: true });
  window.addEventListener("resize", updateTimelineReveals);
  updateTimelineReveals();

  // -------------------------------------------------------------------------
  // Socials
  // -------------------------------------------------------------------------
  const socials = $("#socials");
  if (socials) {
    socials.innerHTML = (SITE.socials || [])
      .map((social) => `<li><a href="${escapeHTML(safeUrl(social.href))}" target="_blank" rel="noopener noreferrer">${escapeHTML(social.label)}</a></li>`)
      .join("");
  }

  // -------------------------------------------------------------------------
  // Skills list + skills dialog
  // -------------------------------------------------------------------------
  const tech = [...new Set(SITE.tech || [])];

  const skillsGrid = $("#skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = tech.map((value) => `<li>${escapeHTML(value)}</li>`).join("");
  }

  const skillsCount = $("#skillsCount");
  if (skillsCount) {
    skillsCount.textContent = `${tech.length} tools · practical familiarity, not just résumé lines.`;
  }

  // -------------------------------------------------------------------------
  // Skills 3D bowl
  // -------------------------------------------------------------------------
  const bowlShell = $("#skillsBowl");
  const bowlSection = $("#stack");
  const bowlCanvas = $("#skillsBowlCanvas");
  const bowlLabels = $("#skillsBowlLabels");
  const bowlLeaders = $("#skillsBowlLeaders");
  const bowlTooltip = $("#skillsBowlTooltip");
  const bowlFallback = $("#skillsBowlFallback");
  const bowlCount = $("#skillsBowlCount");
  const bowlReload = $("#skillsBowlReload");

  if (bowlCount) {
    bowlCount.textContent = `${tech.length} skills · pour, turn, and click a ball`;
  }

  const showBowlFallback = () => {
    if (bowlCanvas) bowlCanvas.style.display = "none";
    if (bowlLabels) bowlLabels.innerHTML = "";
    if (bowlTooltip) bowlTooltip.classList.remove("is-visible");
    if (bowlFallback) {
      bowlFallback.hidden = false;
      bowlFallback.innerHTML = `<strong>3D bowl unavailable in this browser.</strong><ul>${tech.map((skill) => `<li>${escapeHTML(skill)}</li>`).join("")}</ul>`;
    }
  };

  if (bowlShell && bowlCanvas && bowlLabels && window.THREE) {

    const shellWidth = () => Math.max(1, bowlShell.clientWidth);
    const shellHeight = () => Math.max(1, bowlShell.clientHeight);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 820;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: bowlCanvas, antialias: !isMobile, alpha: true });
    } catch (error) {
      renderer = null;
    }

    if (!renderer) {
      showBowlFallback();
    } else {
      if (bowlReload) bowlReload.hidden = false;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, shellWidth() / shellHeight(), 0.1, 100);
      camera.position.set(0, 0.55, 5.1);
      camera.lookAt(0, 0, 0);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2));
      renderer.setSize(shellWidth(), shellHeight(), false);
      renderer.setClearAlpha(0);
      renderer.shadowMap.enabled = !isMobile;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const bowlGroup = new THREE.Group();
      scene.add(bowlGroup);

      // MeshPhysicalMaterial's clearcoat/ior passes are costly on phones.
      // Lambert keeps the glass colours/transparency with far less shading.
      const surfaceMaterial = (params) => isMobile
        ? new THREE.MeshLambertMaterial(params)
        : new THREE.MeshPhysicalMaterial(params);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.add(new THREE.Mesh(
        new THREE.CircleGeometry(6, 32),
        new THREE.MeshBasicMaterial({ color: 0x05060a, side: THREE.BackSide })
      ));
      const envKey = new THREE.Mesh(
        new THREE.PlaneGeometry(4, 2),
        new THREE.MeshBasicMaterial({ color: 0xbfe3ff, side: THREE.DoubleSide })
      );
      envKey.position.set(0, 2.5, 4);
      envScene.add(envKey);
      const envFill = new THREE.Mesh(
        new THREE.PlaneGeometry(3, 2),
        new THREE.MeshBasicMaterial({ color: 0x2f6bff, side: THREE.DoubleSide })
      );
      envFill.position.set(-3, -1, 2);
      envScene.add(envFill);
      const envRim = new THREE.Mesh(
        new THREE.PlaneGeometry(3, 2),
        new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
      );
      envRim.position.set(3, 1.5, -3);
      envScene.add(envRim);
      scene.environment = pmrem.fromScene(envScene, 0.04).texture;
      pmrem.dispose();

      const floorMaterial = isMobile
        ? new THREE.MeshLambertMaterial({ color: 0x07080d })
        : new THREE.MeshStandardMaterial({ color: 0x07080d, roughness: 0.18, metalness: 0.45, envMapIntensity: 1.5 });
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(5, isMobile ? 32 : 64),
        floorMaterial
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.18;
      floor.receiveShadow = true;
      scene.add(floor);

      const bowlMaterial = surfaceMaterial({
        color: 0xcfe8ff,
        transparent: true,
        opacity: 0.16,
        roughness: 0.02,
        metalness: 0,
        ior: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const bowlPoints = [
        new THREE.Vector2(0.0, -1.0),
        new THREE.Vector2(0.42, -1.0),
        new THREE.Vector2(0.78, -0.82),
        new THREE.Vector2(0.96, -0.45),
        new THREE.Vector2(1.0, -0.02),
        new THREE.Vector2(1.0, 0.48),
        new THREE.Vector2(0.94, 0.72),
      ];
      const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPoints, isMobile ? 48 : 64), bowlMaterial);
      bowlGroup.add(bowl);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1.0, 0.035, isMobile ? 12 : 16, isMobile ? 64 : 96),
        surfaceMaterial({
          color: 0xe8f4ff,
          transparent: true,
          opacity: 0.48,
          roughness: 0.02,
          metalness: 0,
          clearcoat: 1,
          clearcoatRoughness: 0.01,
          envMapIntensity: 2.4,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.72;
      bowlGroup.add(rim);

      const bowlOuterMaterial = surfaceMaterial({
        color: 0xcfe8ff,
        transparent: true,
        opacity: 0.07,
        roughness: 0.02,
        metalness: 0,
        ior: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.2,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const bowlOuter = new THREE.Mesh(
        new THREE.LatheGeometry(bowlPoints.map((point) => new THREE.Vector2(point.x + 0.022, point.y)), isMobile ? 48 : 64),
        bowlOuterMaterial
      );
      bowlGroup.add(bowlOuter);

      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.48, 0.075, 64),
        surfaceMaterial({
          color: 0xdcefff,
          transparent: true,
          opacity: 0.22,
          roughness: 0.03,
          metalness: 0,
          clearcoat: 1,
          clearcoatRoughness: 0.02,
          envMapIntensity: 2,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      foot.position.y = -1.035;
      bowlGroup.add(foot);

      const glassProfile = [
        { y: -1.0, r: 0.42 },
        { y: -0.82, r: 0.78 },
        { y: -0.45, r: 0.96 },
        { y: -0.02, r: 1.0 },
        { y: 0.48, r: 1.0 },
        { y: 0.72, r: 0.94 },
      ];
      const glassRadiusAt = (y) => {
        if (y <= -1.0) return 0.42;
        if (y >= 0.72) return 0.94;
        for (let i = 0; i < glassProfile.length - 1; i += 1) {
          const a = glassProfile[i];
          const b = glassProfile[i + 1];
          if (y >= a.y && y <= b.y) {
            const t = (y - a.y) / (b.y - a.y || 1);
            return a.r + (b.r - a.r) * t;
          }
        }
        return 0.94;
      };

      const makeBallTexture = () => {
        const size = 512;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const gradient = ctx.createLinearGradient(0, 0, size, size);
        gradient.addColorStop(0, "#9cc9ff");
        gradient.addColorStop(0.42, "#2f6bff");
        gradient.addColorStop(1, "#08206b");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);

        for (let i = 0; i < 9000; i += 1) {
          const x = Math.random() * size;
          const y = Math.random() * size;
          const radius = 0.25 + Math.random() * 1.7;
          ctx.fillStyle = Math.random() > 0.5
            ? `rgba(190, 225, 255, ${0.08 + Math.random() * 0.2})`
            : `rgba(0, 10, 50, ${0.1 + Math.random() * 0.22})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = 0; i < 45; i += 1) {
          const x = Math.random() * size;
          const y = Math.random() * size;
          const radius = 30 + Math.random() * 130;
          const mottle = ctx.createRadialGradient(x, y, 0, x, y, radius);
          mottle.addColorStop(0, `rgba(130, 185, 255, ${0.05 + Math.random() * 0.09})`);
          mottle.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = mottle;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        return texture;
      };

      const ballTexture = makeBallTexture();
      const palette = [0x2f6bff, 0x1b4bd8, 0x4d8bff, 0x1a3fa8, 0x6aa4ff, 0x0f2f8a];
      const randomBowlPosition = (radius) => {
        const y = -0.72 + Math.random() * 1.12;
        const maxRadius = Math.max(0.18, 0.9 - Math.abs(y) * 0.18 - radius);
        const theta = Math.random() * Math.PI * 2;
        const distance = Math.sqrt(Math.random()) * maxRadius;
        return new THREE.Vector3(Math.cos(theta) * distance, y, Math.sin(theta) * distance);
      };

      const balls = tech.map((skill, index) => {
        const radius = 0.365 * 0.7;
        const material = isMobile
          ? new THREE.MeshLambertMaterial({
              map: ballTexture,
              color: 0xffffff,
              emissive: new THREE.Color(palette[index % palette.length]),
              emissiveIntensity: 0.12,
            })
          : new THREE.MeshPhysicalMaterial({
              map: ballTexture,
              bumpMap: ballTexture,
              bumpScale: 0.035,
              color: 0xffffff,
              roughness: 0.22,
              metalness: 0.35,
              clearcoat: 1,
              clearcoatRoughness: 0.05,
              envMapIntensity: 1.6,
              emissive: new THREE.Color(palette[index % palette.length]),
              emissiveIntensity: 0.12,
            });
        const ball = new THREE.Mesh(new THREE.SphereGeometry(radius, isMobile ? 16 : 64, isMobile ? 12 : 48), material);
        ball.castShadow = true;
        ball.receiveShadow = true;
        const target = randomBowlPosition(radius);
        const start = new THREE.Vector3(
          (Math.random() - 0.5) * 2.8,
          1.6 + Math.random() * 1.4,
          (Math.random() - 0.5) * 2.8
        );
        ball.userData.skill = skill;
        ball.userData.target = target;
        ball.userData.start = start;
        ball.userData.radius = radius;
        ball.userData.velocity = new THREE.Vector3();
        ball.userData.locked = false;
        ball.userData.sleeping = false;
        ball.position.copy(start);
        bowlGroup.add(ball);
        return ball;
      });

      scene.add(new THREE.AmbientLight(0xffffff, isMobile ? 0.55 : 0.4));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
      keyLight.position.set(4, 6, 5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      scene.add(keyLight);
      if (!isMobile) {
        const rimLight = new THREE.PointLight(0x7fe7ff, 120, 18, 2);
        rimLight.position.set(-3, 2, 2);
        scene.add(rimLight);
        const fillLight = new THREE.PointLight(0x2f6bff, 100, 18, 2);
        fillLight.position.set(2, -2, -2);
        scene.add(fillLight);
      }

      const labelItems = tech.map((skill, index) => {
        const el = document.createElement("span");
        el.className = "skill-ball-label";
        el.textContent = skill;
        bowlLabels.appendChild(el);
        return { ball: balls[index], el, width: 0, height: 0 };
      });
      const leaderNS = "http://www.w3.org/2000/svg";
      const leaderLines = tech.map(() => {
        if (!bowlLeaders) return null;
        const line = document.createElementNS(leaderNS, "line");
        line.setAttribute("stroke", "rgba(176, 155, 255, 0.28)");
        line.setAttribute("stroke-width", "1");
        line.setAttribute("stroke-linecap", "round");
        bowlLeaders.appendChild(line);
        return line;
      });
      const labelVector = new THREE.Vector3();

      // Measure the labels once. The old code read every label's size on
      // every frame, which forced synchronous layout 16 times per frame.
      const labelMetrics = { width: 0, height: 0, radius: 0 };
      const measureLabels = () => {
        let maxWidth = 0;
        let maxHeight = 0;
        labelItems.forEach((item) => {
          item.width = item.el.offsetWidth;
          item.height = item.el.offsetHeight;
          if (item.width > maxWidth) maxWidth = item.width;
          if (item.height > maxHeight) maxHeight = item.height;
        });
        labelMetrics.width = maxWidth;
        labelMetrics.height = maxHeight;
        labelMetrics.radius = Math.max(60, Math.min(shellWidth() / 2 - (maxWidth / 2 + 10), shellHeight() / 2 - (maxHeight / 2 + 10)));
      };
      measureLabels();

      let pouring = false;
      let poured = false;
      let pourStart = 0;
      let bowlVisible = false;
      let last = performance.now();
      const FIXED_STEP = 1 / 60;
      const physicsSubsteps = isMobile ? 3 : 6;
      const MAX_CATCHUP_STEPS = isMobile ? 8 : 15;
      let accumulator = 0;
      let pourSimTime = 0;
      let forcePour = false;

      const playPour = (force) => {
        forcePour = !!force;
        accumulator = 0;
        pourSimTime = 0;
        balls.forEach((ball) => {
          ball.position.copy(ball.userData.start);
          ball.userData.velocity.set(0, 0, 0);
          ball.userData.locked = false;
          ball.userData.sleeping = false;
        });
        if (reduceMotion && !force) {
          balls.forEach((ball) => {
            ball.position.copy(ball.userData.target);
            ball.userData.sleeping = true;
          });
          pouring = false;
          poured = true;
          // The settle check would otherwise skip the first frame and the
          // labels would never be shown in reduced-motion mode.
          updateLabels();
          needsRender = true;
          return;
        }
        poured = false;
        pouring = true;
        pourStart = performance.now();
      };

      const updateLabels = () => {
        const width = shellWidth();
        const height = shellHeight();
        if (bowlLeaders) {
          const viewBox = `0 0 ${width} ${height}`;
          if (bowlLeaders.getAttribute("viewBox") !== viewBox) bowlLeaders.setAttribute("viewBox", viewBox);
        }
        const cx = width / 2;
        const cy = height / 2;
        const ringRadius = labelMetrics.radius;
        let labelOffset = 0;
        labelItems.forEach(({ ball, el, width: labelWidth }, index) => {
          if (!poured) {
            el.classList.remove("is-visible");
            if (leaderLines[index]) {
              leaderLines[index].setAttribute("x2", "0");
              leaderLines[index].setAttribute("y2", "0");
            }
            return;
          }
          const angle = -Math.PI / 2 + (labelOffset + labelWidth / 2) / ringRadius;
          const labelX = cx + Math.cos(angle) * ringRadius;
          const labelY = cy + Math.sin(angle) * ringRadius;
          el.style.left = `${labelX}px`;
          el.style.top = `${labelY}px`;
          el.classList.add("is-visible");
          ball.getWorldPosition(labelVector).project(camera);
          const ballX = (labelVector.x * 0.5 + 0.5) * width;
          const ballY = (-labelVector.y * 0.5 + 0.5) * height;
          if (leaderLines[index]) {
            leaderLines[index].setAttribute("x1", `${ballX}`);
            leaderLines[index].setAttribute("y1", `${ballY}`);
            leaderLines[index].setAttribute("x2", `${labelX}`);
            leaderLines[index].setAttribute("y2", `${labelY}`);
          }
          labelOffset += labelWidth + 4;
        });
      };

      const updateTooltipPosition = () => {
        if (!bowlTooltip || !selected) return;
        selected.getWorldPosition(labelVector).project(camera);
        bowlTooltip.style.left = `${(labelVector.x * 0.5 + 0.5) * bowlShell.clientWidth}px`;
        bowlTooltip.style.top = `${(-labelVector.y * 0.5 + 0.5) * bowlShell.clientHeight}px`;
      };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const dragState = {
        pointerId: null,
        ball: null,
        x: 0,
        y: 0,
        moved: 0,
        offset: new THREE.Vector3(),
      };
      const dragPlane = new THREE.Plane();
      const dragPoint = new THREE.Vector3();
      const dragWorld = new THREE.Vector3();
      const dragLocal = new THREE.Vector3();
      const cameraDirection = new THREE.Vector3();
      let hovered = null;
      let selected = null;
      let needsRender = true;

      const gravity = new THREE.Vector3(0, -40, 0);
      const restitution = 0.05;
      const isStaticBall = (ball) => ball.userData.locked || ball === dragState.ball || ball.userData.sleeping;

      const constrainBallToBowl = (ball) => {
        const radius = ball.userData.radius;
        const floorY = -1.0 + radius;
        if (ball.position.y < floorY) {
          ball.position.y = floorY;
          if (!isStaticBall(ball) && ball.userData.velocity.y < 0) {
            ball.userData.velocity.y = -ball.userData.velocity.y * restitution;
          }
        }
        const floorRadial = glassRadiusAt(-1.0);
        const wallRadial = glassRadiusAt(ball.position.y) - radius;
        const maxRadius = Math.min(wallRadial, ball.position.y <= floorY + 0.001 ? floorRadial : Infinity);
        const distance = Math.hypot(ball.position.x, ball.position.z);
        if (distance > maxRadius) {
          const scale = maxRadius / distance;
          ball.position.x *= scale;
          ball.position.z *= scale;
          if (!isStaticBall(ball) && distance > 0) {
            const nx = ball.position.x / distance;
            const nz = ball.position.z / distance;
            const radial = ball.userData.velocity.x * nx + ball.userData.velocity.z * nz;
            if (radial > 0) {
              ball.userData.velocity.x -= (1 + restitution) * radial * nx;
              ball.userData.velocity.z -= (1 + restitution) * radial * nz;
            }
          }
        }
        if (poured && ball.position.y > 0.72 - radius) {
          ball.position.y = 0.72 - radius;
          if (!isStaticBall(ball) && ball.userData.velocity.y > 0) {
            ball.userData.velocity.y = 0;
          }
        }
      };

      const collisionDelta = new THREE.Vector3();

      const resolveBallCollisions = () => {
        for (let i = 0; i < balls.length; i += 1) {
          for (let j = i + 1; j < balls.length; j += 1) {
            const a = balls[i];
            const b = balls[j];
            const aStatic = isStaticBall(a);
            const bStatic = isStaticBall(b);
            if (aStatic && bStatic) continue;

            const delta = collisionDelta.subVectors(b.position, a.position);
            const distance = delta.length();
            const minDistance = a.userData.radius + b.userData.radius;
            if (distance === 0 || distance >= minDistance) continue;

            const normal = delta.divideScalar(distance);
            const overlap = minDistance - distance;
            if (aStatic) {
              b.position.addScaledVector(normal, overlap);
              const relative = b.userData.velocity.dot(normal);
              if (relative < 0) b.userData.velocity.addScaledVector(normal, -(1 + restitution) * relative);
            } else if (bStatic) {
              a.position.addScaledVector(normal, -overlap);
              const relative = a.userData.velocity.dot(normal);
              if (relative > 0) a.userData.velocity.addScaledVector(normal, -(1 + restitution) * relative);
            } else {
              a.position.addScaledVector(normal, -overlap / 2);
              b.position.addScaledVector(normal, overlap / 2);
              const relativeA = a.userData.velocity.dot(normal);
              const relativeB = b.userData.velocity.dot(normal);
              const impulse = (1 + restitution) * (relativeB - relativeA) / 2;
              a.userData.velocity.addScaledVector(normal, -impulse);
              b.userData.velocity.addScaledVector(normal, impulse);
            }
          }
        }
      };

      const physicsStep = (dt) => {
        const steps = physicsSubsteps;
        const step = dt / steps;
        for (let s = 0; s < steps; s += 1) {
          balls.forEach((ball) => {
            if (isStaticBall(ball)) return;
            ball.userData.velocity.addScaledVector(gravity, step);
            ball.userData.velocity.multiplyScalar(0.98);
            ball.position.addScaledVector(ball.userData.velocity, step);
            const speed = ball.userData.velocity.length();
            if (speed > 22) ball.userData.velocity.multiplyScalar(22 / speed);
            if (speed < 0.08) ball.userData.velocity.set(0, 0, 0);
          });
          balls.forEach((ball) => {
            if (!isStaticBall(ball)) constrainBallToBowl(ball);
          });
          resolveBallCollisions();
          balls.forEach((ball) => {
            if (!isStaticBall(ball)) constrainBallToBowl(ball);
          });
          balls.forEach((ball) => {
            if (!isStaticBall(ball)) {
              const speed = ball.userData.velocity.length();
              if (speed > 22) ball.userData.velocity.multiplyScalar(22 / speed);
            }
          });
        }
      };

      const setPointer = (event) => {
        const rect = bowlCanvas.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      };

      const pickBall = (event) => {
        setPointer(event);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(balls, false);
        return hits.length ? hits[0].object : null;
      };

      const clearHighlights = () => {
        balls.forEach((ball) => {
          ball.material.emissiveIntensity = 0.08;
          ball.scale.setScalar(1);
        });
      };

      const selectBall = (ball) => {
        selected = ball && ball !== selected ? ball : null;
        clearHighlights();
        if (selected) {
          selected.material.emissiveIntensity = 0.5;
          selected.scale.setScalar(1.15);
          if (bowlTooltip) {
            bowlTooltip.textContent = selected.userData.skill;
            bowlTooltip.classList.add("is-visible");
            updateTooltipPosition();
          }
        } else if (bowlTooltip) {
          bowlTooltip.classList.remove("is-visible");
        }
        needsRender = true;
      };

      // One entry point for replaying the bowl, so scroll return and the button match.
      const replayBowl = (force) => {
        clearHighlights();
        selectBall(null);
        playPour(force);
        last = performance.now();
        needsRender = true;
      };

      if (bowlReload) {
        bowlReload.addEventListener("click", () => {
          replayBowl(true);
          bowlReload.classList.remove("is-spinning");
          void bowlReload.offsetWidth;
          bowlReload.classList.add("is-spinning");
          window.setTimeout(() => bowlReload.classList.remove("is-spinning"), 650);
        });
      }

      const clampBallToBowl = (ball, local) => {
        const radius = ball.geometry.parameters.radius || 0.1;
        const floorY = -1.0 + radius;
        local.y = THREE.MathUtils.clamp(local.y, floorY, 0.72 - radius);
        const wallRadial = glassRadiusAt(local.y) - radius;
        const floorRadial = glassRadiusAt(-1.0);
        const maxRadius = Math.min(wallRadial, local.y <= floorY + 0.001 ? floorRadial : Infinity);
        const distance = Math.hypot(local.x, local.z);
        if (distance > maxRadius) {
          const scale = maxRadius / distance;
          local.x *= scale;
          local.z *= scale;
        }
        ball.position.copy(local);
      };

      const updateDragPlane = (ball) => {
        bowlGroup.updateMatrixWorld(true);
        ball.getWorldPosition(dragWorld);
        camera.getWorldDirection(cameraDirection);
        dragPlane.setFromNormalAndCoplanarPoint(cameraDirection, dragWorld);
      };

      const setHovered = (ball) => {
        if (hovered === ball) return;
        clearHighlights();
        hovered = ball;
        if (hovered) {
          hovered.material.emissiveIntensity = 0.28;
          bowlCanvas.style.cursor = "grab";
        } else {
          bowlCanvas.style.cursor = "default";
        }
        needsRender = true;
      };

      bowlCanvas.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        const ball = pickBall(event);
        if (!ball) {
          setHovered(null);
          bowlCanvas.style.cursor = "default";
          return;
        }
        dragState.pointerId = event.pointerId;
        dragState.ball = ball;
        ball.userData.sleeping = false;
        dragState.x = event.clientX;
        dragState.y = event.clientY;
        dragState.moved = 0;
        updateDragPlane(ball);
        const hit = raycaster.intersectObject(ball, false)[0];
        if (hit) {
          dragState.offset.copy(ball.getWorldPosition(new THREE.Vector3())).sub(hit.point);
        }
        bowlCanvas.setPointerCapture(event.pointerId);
        bowlCanvas.classList.add("is-dragging");
        bowlCanvas.style.cursor = "grabbing";
      });

      bowlCanvas.addEventListener("pointermove", (event) => {
        if (dragState.pointerId === event.pointerId && dragState.ball) {
          const dx = event.clientX - dragState.x;
          const dy = event.clientY - dragState.y;
          dragState.moved += Math.abs(dx) + Math.abs(dy);
          dragState.x = event.clientX;
          dragState.y = event.clientY;
          setPointer(event);
          raycaster.setFromCamera(pointer, camera);
          if (raycaster.ray.intersectPlane(dragPlane, dragPoint)) {
            dragWorld.copy(dragPoint).sub(dragState.offset);
            bowlGroup.worldToLocal(dragLocal.copy(dragWorld));
            clampBallToBowl(dragState.ball, dragLocal);
            dragState.ball.rotation.x += dy * 0.004;
            dragState.ball.rotation.y += dx * 0.01;
          }
          return;
        }
        setHovered(pickBall(event));
      });

      const endDrag = (event) => {
        if (!dragState.ball || event.pointerId !== dragState.pointerId) return;
        const ball = dragState.ball;
        bowlCanvas.releasePointerCapture(event.pointerId);
        bowlCanvas.classList.remove("is-dragging");
        ball.userData.locked = true;
        ball.userData.velocity.set(0, 0, 0);
        dragState.ball = null;
        dragState.pointerId = null;
        selectBall(ball);
        bowlCanvas.style.cursor = hovered ? "grab" : "default";
      };

      bowlCanvas.addEventListener("pointerup", endDrag);
      bowlCanvas.addEventListener("pointercancel", endDrag);
      bowlCanvas.addEventListener("pointerleave", () => {
        if (!dragState.ball) {
          setHovered(null);
          bowlCanvas.style.cursor = "default";
        }
      });

      const resizeBowl = () => {
        const width = shellWidth();
        const height = shellHeight();
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2));
        renderer.setSize(width, height, false);
        measureLabels();
        updateLabels();
        needsRender = true;
      };
      window.addEventListener("resize", resizeBowl);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          measureLabels();
          needsRender = true;
        }).catch(() => {});
      }

      const bowlObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!bowlVisible) replayBowl();
            bowlVisible = true;
          } else {
            bowlVisible = false;
          }
        });
      }, { threshold: 0.1 });

      // Watch the whole section so the pour starts as you scroll to What I know,
      // not only once the bowl itself is 25% visible.
      bowlObserver.observe(bowlSection);

      // If the bowl is on screen and the pour somehow never starts, start
      // it. The reload button explicitly bypasses reduced motion.
      setInterval(() => {
        if (reduceMotion) return;
        const rect = bowlSection.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
        if (!poured && !pouring && !dragState.ball) replayBowl();
      }, 2000);

      const areBallsSettled = () => poured && !pouring && !dragState.ball && balls.every((ball) => ball.userData.sleeping);
      let frameCount = 0;

      const animate = (now) => {
        requestAnimationFrame(animate);
        if (!bowlVisible) {
          accumulator = 0;
          last = now;
          return;
        }
        const frameDt = Math.min(isMobile ? 0.1 : 0.25, Math.max(0, (now - last) / 1000));
        last = now;

        if (areBallsSettled()) {
          if (needsRender) {
            renderer.render(scene, camera);
            needsRender = false;
          }
          return;
        }

        if (!reduceMotion || forcePour) {
          accumulator += frameDt;
          let steps = 0;
          while (accumulator >= FIXED_STEP && steps < MAX_CATCHUP_STEPS) {
            physicsStep(FIXED_STEP);
            pourSimTime += FIXED_STEP;
            accumulator -= FIXED_STEP;
            steps += 1;
          }
          if (steps === MAX_CATCHUP_STEPS) accumulator = 0;
        }
        if (pouring && pourSimTime > 1.8) {
          pouring = false;
          poured = true;
        }
        if (poured && pourSimTime > 3.5) {
          balls.forEach((ball) => {
            if (ball.userData.locked || ball === dragState.ball || ball.userData.sleeping) return;
            ball.userData.velocity.set(0, 0, 0);
            ball.userData.sleeping = true;
          });
          // One final label pass so the leaders match the settled balls
          // before the loop stops rendering.
          updateLabels();
          needsRender = true;
        }
        // Labels are DOM layout; at 30 fps on mobile they still track the
        // pour closely, but they no longer force a layout read every frame.
        if (!isMobile || dragState.ball || frameCount % 2 === 0) updateLabels();
        updateTooltipPosition();
        renderer.render(scene, camera);
        needsRender = false;
        frameCount += 1;
      };
      requestAnimationFrame(animate);
    }
  } else if (bowlShell) {
    showBowlFallback();
  }

  // -------------------------------------------------------------------------
  // Projects
  // -------------------------------------------------------------------------
  const mediaElement = (project, tag) => {
    const hoverSource = project.hoverVideo || (project.videoOnClick ? "" : project.video) || "";
    const poster = project.image || "";
    const inner = hoverSource
      ? `<video src="${escapeHTML(hoverSource)}" poster="${escapeHTML(poster)}" preload="metadata" loop playsinline muted aria-label="${escapeHTML(project.title)} — preview"></video>`
      : poster
        ? `<img src="${escapeHTML(poster)}" alt="${escapeHTML(project.title)} preview" loading="lazy">`
        : `<div class="media-placeholder">${escapeHTML(project.title)}</div>`;

    const attributes = tag === "a"
      ? `href="${escapeHTML(safeUrl(project.url))}" aria-label="Open ${escapeHTML(project.title)} project"`
      : tag === "button"
        ? `type="button" data-video-sources="${escapeHTML((project.videoOnClick ? [project.video, project.videoFallback].filter(Boolean).join("|") : ""))}" data-video-title="${escapeHTML(project.title)} — full demo" aria-label="Play demo for ${escapeHTML(project.title)}"`
        : "";

    return `<${tag} class="project-media" ${attributes}>${inner}<span class="project-arrow" aria-hidden="true">${arrow()}</span></${tag}>`;
  };

  const renderProject = (project, index) => {
    const classes = ["project"];
    if (index === 0) classes.push("project--feature");
    if (index === 1) classes.push("project--side");
    if (project.videoOnClick || project.wide) classes.push("project--wide");

    const tag = project.url ? "a" : project.videoOnClick ? "button" : "div";
    const cta = project.videoOnClick
      ? `<button class="btn-link" type="button" data-video-sources="${escapeHTML((project.videoOnClick ? [project.video, project.videoFallback].filter(Boolean).join("|") : ""))}" data-video-title="${escapeHTML(project.title)} — full demo">${escapeHTML(project.cta || "View demo")} ${arrow()}</button>`
      : project.url
        ? `<a class="btn-link" href="${escapeHTML(safeUrl(project.url))}">${escapeHTML(project.cta || "View project")} ${arrow()}</a>`
        : `<span class="btn-link btn-link--muted">Case study ${arrow()}</span>`;

    const result = project.result
      ? `<strong>${escapeHTML(project.result.value)}</strong><span>${escapeHTML(project.result.label)}</span>`
      : "";

    return `<article class="${classes.join(" ")}">
      ${mediaElement(project, tag)}
      <span class="project-label" aria-hidden="true">${escapeHTML(project.index)} / ${escapeHTML(project.type)}</span>
      <div class="project-body">
        <div class="project-meta"><span>${escapeHTML(project.index)}</span><span>${escapeHTML(project.type)}</span></div>
        <h3 class="project-title"><span class="project-title-main">${escapeHTML(project.title)}</span>${project.subtitle ? `<span class="project-title-sub">${escapeHTML(project.subtitle)}</span>` : ""}</h3>
        <p class="project-desc">${escapeHTML(project.description)}</p>
        ${(project.tags || []).length ? `<ul class="tags">${project.tags.map((tagName) => `<li>${escapeHTML(tagName)}</li>`).join("")}</ul>` : ""}
        <div class="project-foot">
          <span class="result">${result}</span>
          ${cta}
        </div>
      </div>
    </article>`;
  };

  const projectGrid = $("#projectGrid");
  if (projectGrid) {
    projectGrid.innerHTML = (SITE.projects || []).map(renderProject).join("");

    const note = document.createElement("div");
    note.className = "project-note";
    note.setAttribute("data-reveal", "");
    note.innerHTML = `
      <p class="project-note-kicker">Currently</p>
      <h3>Building software, studying @ SIT, and exploring AI.</h3>
      <ul class="project-note-list">
        <li>Studying Software Engineering @ SIT</li>
        <li>Building tools for daily tasks</li>
        <li>Open to research, collaboration &amp; opportunities</li>
      </ul>
      <a class="text-link" href="#contact">Say hello ${arrow()}</a>
    `;
    projectGrid.appendChild(note);
  }

  // -------------------------------------------------------------------------
  // Video modal
  // -------------------------------------------------------------------------
  const modal = $("#videoModal");
  const player = $("#videoModalPlayer");
  const modalCaption = $("#videoModalCaption");
  let lastFocused = null;

  const closeVideo = () => {
    if (!modal) return;
    modal.hidden = true;
    if (player) {
      player.pause();
      player.innerHTML = "";
    }
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  const openVideo = (sources, title) => {
    if (!modal) return;
    const list = String(sources || "").split("|").filter(Boolean);
    if (!list.length) return;

    lastFocused = document.activeElement;
    if (player) {
      player.innerHTML = "";
      list.forEach((source) => {
        const node = document.createElement("source");
        node.src = source;
        node.type = /\.webm($|\?)/i.test(source) ? "video/webm" : "video/mp4";
        player.appendChild(node);
      });
      player.load();
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalCaption) modalCaption.textContent = title || "Project video";

    if (player) {
      player.muted = true;
      player.play().catch(() => {
        // Browsers may require a user gesture; the controls remain available.
      });
    }
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-video-sources]");
    if (trigger) {
      openVideo(trigger.getAttribute("data-video-sources"), trigger.getAttribute("data-video-title"));
      return;
    }
    if (event.target.closest("[data-video-close]")) closeVideo();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) closeVideo();
  });

  // Pause previews when the modal opens or the grid loses pointer focus.
  if (projectGrid) {
    const previewVideos = () => $$(".project-media video", projectGrid);

    const playPreview = (project) => {
      const video = project.querySelector(".project-media video");
      if (!video) return;
      previewVideos().forEach((node) => {
        if (node !== video) node.pause();
      });
      video.muted = true;
      video.play().catch(() => {});
    };

    projectGrid.addEventListener("mouseover", (event) => {
      const project = event.target.closest(".project");
      if (project) playPreview(project);
    });
    projectGrid.addEventListener("focusin", (event) => {
      const project = event.target.closest(".project");
      if (project) playPreview(project);
    });
    projectGrid.addEventListener("mouseleave", () => {
      previewVideos().forEach((node) => node.pause());
    });
  }

  // -------------------------------------------------------------------------
  // Skills dialog
  // -------------------------------------------------------------------------
  const skillsDialog = $("#skillsDialog");
  const skillsTrigger = $("#skillsTrigger") || $("#skillsPopupTrigger");

  if (skillsDialog && skillsTrigger) {
    skillsTrigger.addEventListener("click", () => {
      if (typeof skillsDialog.showModal === "function") {
        skillsDialog.showModal();
      } else {
        skillsDialog.setAttribute("open", "");
      }
    });

    $$("[data-skills-close]", skillsDialog).forEach((button) => {
      button.addEventListener("click", () => skillsDialog.close());
    });

    skillsDialog.addEventListener("click", (event) => {
      if (event.target === skillsDialog) skillsDialog.close();
    });
  }

  // -------------------------------------------------------------------------
  // Mobile menu / header / reveal
  // -------------------------------------------------------------------------
  const menu = $("#mobileMenu");
  const menuToggle = $("#menuToggle");

  const setMenu = (open) => {
    if (!menu || !menuToggle) return;
    menu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  };

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => setMenu(menu.hidden));
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) setMenu(false);
    });
  }

  const header = $("#siteHeader");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section currently in view.
  const navSections = ["about", "work", "experience", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$(".desktop-nav a, .mobile-nav a");
  let navFrame = 0;

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const active = Boolean(id) && link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const updateNav = () => {
    navFrame = 0;
    if (!navSections.length) return;
    const marker = window.scrollY + Math.min(360, window.innerHeight * 0.35);
    const tolerance = window.innerHeight * 0.6;
    let current = null;
    let bestDistance = Infinity;
    navSections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const distance = Math.abs(top - marker);
      if (distance < bestDistance) {
        bestDistance = distance;
        current = section;
      }
    });
    setActiveNav(current && bestDistance <= tolerance ? current.id : "");
  };

  const scheduleNavUpdate = () => {
    if (navFrame) return;
    navFrame = requestAnimationFrame(updateNav);
  };

  window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
  window.addEventListener("resize", scheduleNavUpdate);
  updateNav();

  const revealElements = $$("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, entryObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entryObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  // -------------------------------------------------------------------------
  // Work: always-on horizontal marquee
  // -------------------------------------------------------------------------
  const railViewport = $("#railViewport");
  const railTrack = $("#projectGrid");
  const railCode = $("#railCode");
  const railShell = $("#railShell");

  if (railViewport && railTrack) {
    const railCards = $$(".project", railTrack);
    const total = railCards.length;
    let railPos = 0;
    let lastFrame = performance.now();
    const railSpeed = 72; // px per second, constant
    const railNote = railTrack.querySelector(".project-note");
    const railClones = [];
    let railCodeText = "";
    let railCandidate = false;
    let railDragging = false;
    let railPointerId = null;
    let railStartX = 0;
    let railStartY = 0;
    let railStartPos = 0;
    let railMoved = false;
    let railSuppressClick = false;
    let railHoldUntil = 0; // touch only: stay put after a swipe

    const addRailClones = () => {
      railClones.forEach((clone) => clone.remove());
      railCards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("inert", "");
        clone.classList.add("is-visible");
        if (railNote) railTrack.insertBefore(clone, railNote);
        else railTrack.appendChild(clone);
        railClones.push(clone);
      });
    };

    const railLoopWidth = () => {
      const firstClone = railClones[0];
      return firstClone ? firstClone.offsetLeft : 0;
    };

    const setRailCode = (text) => {
      if (railCodeText === text) return;
      railCodeText = text;
      if (railCode) railCode.textContent = text;
    };

    const currentCardIndex = () => {
      const loopWidth = railLoopWidth() || railTrack.scrollWidth;
      const position = ((railPos % loopWidth) + loopWidth) % loopWidth;
      const center = railViewport.clientWidth / 2 + position;
      let index = 0;
      railCards.forEach((card, i) => {
        const left = card.offsetLeft;
        const right = left + card.offsetWidth;
        if (center >= left && center < right) index = i;
      });
      return index;
    };

    const updateRail = () => {
      if (!railLoopWidth()) return;
      railTrack.style.transform = `translate3d(${-railPos}px,0,0)`;
      const title = railCards[currentCardIndex()]?.querySelector(".project-title-main")?.textContent || "Selected work";
      setRailCode(title);
    };

    const beginRailDrag = (event) => {
      railDragging = true;
      railCandidate = false;
      railMoved = true;
      railPointerId = event.pointerId;
      railViewport.classList.add("is-dragging");
      if (railShell) railShell.classList.add("is-dragging");
      try {
        railViewport.setPointerCapture(event.pointerId);
      } catch (error) {
        // Pointer capture is an enhancement; the drag still works while the pointer is over the strip.
      }
      lastFrame = performance.now();
    };

    const endRailDrag = (event) => {
      if (!railDragging) return;
      if (event && event.pointerId != null && event.pointerId !== railPointerId) return;
      railDragging = false;
      railPointerId = null;
      if (event && event.pointerType === "touch") railHoldUntil = performance.now() + 6000;
      railViewport.classList.remove("is-dragging");
      if (railShell) railShell.classList.remove("is-dragging");
      if (railMoved) railSuppressClick = true;
      railMoved = false;
      lastFrame = performance.now();
      if (event && event.pointerId != null) {
        try {
          if (railViewport.hasPointerCapture(event.pointerId)) {
            railViewport.releasePointerCapture(event.pointerId);
          }
        } catch (error) {
          // The pointer may already have been released.
        }
      }
    };

    const cancelRailCandidate = (event) => {
      if (!railCandidate) return;
      if (event && event.pointerId != null && event.pointerId !== railPointerId) return;
      railCandidate = false;
      railPointerId = null;
      railMoved = false;
    };

    const startRailCandidate = (event) => {
      if (railDragging || railCandidate) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      railCandidate = true;
      railPointerId = event.pointerId;
      railStartX = event.clientX;
      railStartY = event.clientY;
      railStartPos = railPos;
      railMoved = false;
      railSuppressClick = false;
    };

    const moveRail = (event) => {
      if (railPointerId == null || event.pointerId !== railPointerId) return;

      if (railDragging) {
        const dx = event.clientX - railStartX;
        const loopWidth = railLoopWidth();
        if (loopWidth > 0) {
          railPos = event.pointerType === "touch"
            ? (((railStartPos - dx) % loopWidth) + loopWidth) % loopWidth
            : Math.min(Math.max(railStartPos - dx, 0), loopWidth);
        }
        updateRail();
        if (event.cancelable) event.preventDefault();
        return;
      }

      if (!railCandidate) return;
      const dx = event.clientX - railStartX;
      const dy = event.clientY - railStartY;
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;

      if (Math.abs(dx) > Math.abs(dy)) {
        beginRailDrag(event);
        const loopWidth = railLoopWidth();
        if (loopWidth > 0) {
          railPos = event.pointerType === "touch"
            ? (((railStartPos - dx) % loopWidth) + loopWidth) % loopWidth
            : Math.min(Math.max(railStartPos - dx, 0), loopWidth);
        }
        updateRail();
        if (event.cancelable) event.preventDefault();
      } else {
        // Vertical movement belongs to the page (especially on touch).
        if (event.pointerType === "mouse") railSuppressClick = true;
        cancelRailCandidate(event);
      }
    };

    const endRailPointer = (event) => {
      if (railPointerId == null || (event.pointerId != null && event.pointerId !== railPointerId)) return;
      if (railDragging) {
        endRailDrag(event);
      } else if (railCandidate) {
        // A click without movement should still open the project.
        cancelRailCandidate(event);
      }
    };

    const cancelRailPointer = (event) => {
      if (railPointerId == null || (event.pointerId != null && event.pointerId !== railPointerId)) return;
      if (railDragging) {
        endRailDrag(event);
      } else {
        cancelRailCandidate(event);
      }
    };

    const suppressRailClick = (event) => {
      if (!railSuppressClick) return;
      railSuppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    };

    if ("IntersectionObserver" in window) {
      const railObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            railObserver.unobserve(entry.target);
          }
        });
      }, { root: railViewport, threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
      railCards.forEach((card) => railObserver.observe(card));
    } else {
      railCards.forEach((card) => card.classList.add("is-visible"));
    }

    addRailClones();
    updateRail();
    setRailCode(railCards[0]?.querySelector(".project-title-main")?.textContent || "Selected work");

    const animateRail = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
      lastFrame = now;
      if (!railDragging && now >= railHoldUntil) {
        const loopWidth = railLoopWidth();
        if (loopWidth > 0) {
          railPos += railSpeed * dt;
          const wraps = Math.floor(railPos / loopWidth);
          if (wraps > 0) railPos -= wraps * loopWidth;
        }
      }
      updateRail();
      requestAnimationFrame(animateRail);
    };

    // The whole rail shell is the drag surface, including the label bar, so
    // a grab can start anywhere above the strip instead of only on the track.
    const railHitArea = railShell || railViewport;
    railHitArea.addEventListener("pointerdown", startRailCandidate);
    railHitArea.addEventListener("pointermove", moveRail, { passive: false });
    railHitArea.addEventListener("pointerup", endRailPointer);
    railHitArea.addEventListener("pointercancel", cancelRailPointer);
    railHitArea.addEventListener("lostpointercapture", (event) => {
      // On touch, the pressed child loses its implicit capture as the drag starts.
      // Only the viewport losing capture means the drag is over.
      if (railDragging && event.target === railViewport) endRailDrag(event);
      else if (railCandidate) cancelRailCandidate(event);
    });
    railHitArea.addEventListener("dragstart", (event) => event.preventDefault());
    railHitArea.addEventListener("click", suppressRailClick, true);

    requestAnimationFrame(animateRail);
  }

  // -------------------------------------------------------------------------
  // Sections: a small downward scroll advances to the next section
  // -------------------------------------------------------------------------
  const sectionAdvance = () => {
    const sections = [...document.querySelectorAll("main > section")];
    if (sections.length < 2) return;
    let current = 0;
    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].offsetTop <= window.scrollY + 1) current = i;
      else break;
    }
    const next = sections[current + 1];
    if (!next) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: next.offsetTop, behavior: reduce ? "auto" : "smooth" });
  };

  let sectionWheelAccum = 0;
  let sectionLock = 0;
  window.addEventListener("wheel", (event) => {
    if (event.ctrlKey || event.metaKey) return;
    if (event.deltaY <= 0) {
      sectionWheelAccum = 0;
      return;
    }
    if (performance.now() < sectionLock) return;
    const sections = [...document.querySelectorAll("main > section")];
    if (sections.length < 2) return;
    let current = 0;
    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].offsetTop <= window.scrollY + 1) current = i;
      else break;
    }
    if (!sections[current + 1]) return;
    sectionWheelAccum += Math.abs(event.deltaY);
    if (sectionWheelAccum < 80) return;
    event.preventDefault();
    sectionWheelAccum = 0;
    sectionLock = performance.now() + 1200;
    sectionAdvance();
  }, { passive: false });

  // -------------------------------------------------------------------------
  // About: the hero "hi" jumps to the about section below
  // -------------------------------------------------------------------------
  const aboutTrigger = $("#aboutTrigger");
  const aboutSection = $("#about");

  if (aboutTrigger && aboutSection) {
    aboutTrigger.addEventListener("click", () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      aboutSection.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      aboutSection.focus({ preventScroll: true });
    });
  }
})();