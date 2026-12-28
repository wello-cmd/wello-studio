// Compact Awwwards Lab Navigator — Prev / Current Study Picker / Next + Searchable Grouped Drawer (31 studies)
(function () {
  const nav = document.getElementById("labNav");
  if (!nav) return;

  const GROUPS = [
    {
      label: "Featured 3D",
      items: [
        ["builder-3d.html", "Builder 3D"],
        ["element-monk.html", "Element Monk"],
        ["rubber-gear.html", "Rubber Gear"],
        ["aero-tunnel.html", "Aero Tunnel"],
        ["drift-circuit.html", "Drift Circuit"],
        ["web-swing.html", "Web Swing"],
        ["arc-hud.html", "Arc HUD"],
        ["log-pose.html", "Log Pose"]
      ]
    },
    {
      label: "Tactile UI",
      items: [
        ["vinyl-bots.html", "3D Bots"],
        ["cloth-poster.html", "Cloth Poster"],
        ["rotary-dial.html", "Rotary Dial"],
        ["flip-card.html", "Foil Card"],
        ["liquid-rotor.html", "Liquid Rotor"],
        ["impossible-toggle.html", "Impossible Toggle"],
        ["pluck-strings.html", "Pluck Strings"],
        ["tactile-keys.html", "Tactile Keys"],
        ["gooey-mascot.html", "Companion Toys"]
      ]
    },
    {
      label: "Shaders & Optical",
      items: [
        ["bust-3d.html", "Nebula Orb"],
        ["brickify-studio.html", "Brickify Studio"],
        ["prompt-to-design.html", "Poster Studio"],
        ["spatial-glass.html", "Spatial Glass"],
        ["particle-morph.html", "Morph 3D"],
        ["shader-caustics.html", "Caustics"],
        ["rag-constellation.html", "RAG Graph"],
        ["shader-nebula.html", "Shader Nebula"]
      ]
    },
    {
      label: "Physics & Play",
      items: [
        ["heritage-lattice.html", "Lattice"],
        ["physics-pucks.html", "Physics Pucks"],
        ["arcade-runner.html", "Arcade Runner"],
        ["liquid-arch.html", "Liquid Arch"],
        ["thermal-smoke.html", "Thermal Plasma"],
        ["kinetic-type.html", "Kinetic Type"]
      ]
    }
  ];

  const ITEMS = [];
  GROUPS.forEach(g => g.items.forEach(([href, title]) => ITEMS.push({ href, title, group: g.label, idx: ITEMS.length })));
  const curRaw = location.pathname.split("/").pop() || "builder-3d.html";
  const cur = curRaw.endsWith(".html") ? curRaw : `${curRaw}.html`;
  // Keep address bar crisp & clean without .html (GitHub Pages serves extensionless routes natively)
  if (location.hostname !== "localhost" && location.hostname !== "127.0.0.1" && location.pathname.endsWith(".html")) {
    try { history.replaceState(null, "", location.pathname.slice(0, -5) + location.search + location.hash); } catch (e) {}
  }
  const curIdx = Math.max(0, ITEMS.findIndex(it => it.href === cur));
  const curItem = ITEMS[curIdx];
  const prevItem = ITEMS[(curIdx - 1 + ITEMS.length) % ITEMS.length];
  const nextItem = ITEMS[(curIdx + 1) % ITEMS.length];
  const pad2 = n => String(n).padStart(2, "0");

  nav.classList.add("lab-switcher");
  nav.setAttribute("aria-label", "Lab study navigator");
  nav.innerHTML = `
    <a class="lsw-step" href="${prevItem.href}" title="Previous: ${prevItem.title} ([)" aria-label="Previous study: ${prevItem.title}">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8l4.5 4.5"/></svg>
    </a>
    <button type="button" class="lsw-trigger" id="lswTrigger" aria-expanded="false" aria-controls="lswPanel">
      <span class="lsw-dot" aria-hidden="true"></span>
      <span class="lsw-count">${pad2(curIdx + 1)}/${ITEMS.length}</span>
      <span class="lsw-sep" aria-hidden="true">·</span>
      <span class="lsw-cur">${curItem.title}</span>
      <svg class="lsw-chev" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>
    </button>
    <a class="lsw-step" href="${nextItem.href}" title="Next: ${nextItem.title} (])" aria-label="Next study: ${nextItem.title}">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>
    </a>
  `;

  const panel = document.createElement("aside");
  panel.className = "lsw-panel";
  panel.id = "lswPanel";
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="lsw-head">
      <input type="search" class="lsw-search" id="lswSearch" placeholder="Search ${ITEMS.length} studies…" autocomplete="off" />
      <span class="lsw-hint">Esc</span>
    </div>
    <div class="lsw-body" id="lswBody"></div>
  `;
  document.body.appendChild(panel);

  const trigger = nav.querySelector("#lswTrigger");
  const search = panel.querySelector("#lswSearch");
  const body = panel.querySelector("#lswBody");
  let open = false;
  let hudOpen = false;
  let ctrlOpen = false;
  let hudEl = null;
  let hudBtn = null;
  let ctrlFab = null;

  function setHudOpen(next) {
    if (!hudEl || !hudBtn) return;
    hudOpen = next;
    hudEl.classList.toggle("hud-open", hudOpen);
    hudEl.classList.toggle("hud-collapsed", !hudOpen);
    hudBtn.classList.toggle("open", hudOpen);
    hudBtn.setAttribute("aria-expanded", String(hudOpen));
    if (hudOpen) {
      if (open) setOpen(false);
      if (ctrlOpen) setCtrlOpen(false);
    }
  }

  function setCtrlOpen(next) {
    if (!ctrlFab) return;
    ctrlOpen = next;
    document.documentElement.classList.toggle("ctrl-sheet-open", ctrlOpen);
    ctrlFab.classList.toggle("open", ctrlOpen);
    ctrlFab.setAttribute("aria-expanded", String(ctrlOpen));
    if (ctrlOpen) {
      if (open) setOpen(false);
      if (hudOpen) setHudOpen(false);
    }
  }

  // Sleek responsive back label + HUD info toggle inside left .lab-pill
  const leftPill = document.querySelector(".lab-topbar .lab-pill:not(.studies)");
  if (leftPill) {
    const backLink = leftPill.querySelector(".lab-back");
    if (backLink && /Portfolio/i.test(backLink.textContent || "")) {
      backLink.setAttribute("aria-label", "Back to portfolio");
      backLink.innerHTML = `<span class="lab-back-arrow" aria-hidden="true">&larr;</span><span class="lab-back-full"> Portfolio</span><span class="lab-back-short"> Back</span>`;
    }
  }

  // Collapse .hud-title behind a sleek 'i' button inside the top-left pill
  hudEl = document.querySelector(".hud-title");
  if (hudEl && leftPill) {
    if (!hudEl.id) hudEl.id = "labHudInfo";
    hudEl.classList.add("hud-collapsed");
    document.documentElement.classList.add("has-hud-toggle");
    const sep = document.createElement("span");
    sep.className = "lab-pill-sep";
    sep.setAttribute("aria-hidden", "true");
    hudBtn = document.createElement("button");
    hudBtn.type = "button";
    hudBtn.className = "hud-info-btn";
    hudBtn.setAttribute("aria-label", "About this study");
    hudBtn.setAttribute("title", "About this study");
    hudBtn.setAttribute("aria-expanded", "false");
    hudBtn.setAttribute("aria-controls", hudEl.id);
    hudBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.25v4"/><circle cx="8" cy="4.75" r="0.65" fill="currentColor" stroke="none"/></svg>`;
    leftPill.appendChild(sep);
    leftPill.appendChild(hudBtn);
    hudBtn.addEventListener("click", e => {
      e.stopPropagation();
      setHudOpen(!hudOpen);
    });
  }

  // Sleek mobile bottom-sheet toggle button for .controls (hidden on desktop)
  const controlsEl = document.querySelector(".controls");
  if (controlsEl) {
    if (!controlsEl.id) controlsEl.id = "labControls";
    document.documentElement.classList.add("has-ctrl-sheet");
    ctrlFab = document.createElement("button");
    ctrlFab.type = "button";
    ctrlFab.className = "ctrl-fab";
    ctrlFab.id = "ctrlFab";
    ctrlFab.setAttribute("aria-label", "Toggle controls");
    ctrlFab.setAttribute("aria-expanded", "false");
    ctrlFab.setAttribute("aria-controls", controlsEl.id);
    ctrlFab.innerHTML = `
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/><circle cx="6" cy="4.5" r="1.4" fill="var(--bg)"/><circle cx="10.5" cy="8" r="1.4" fill="var(--bg)"/><circle cx="5.5" cy="11.5" r="1.4" fill="var(--bg)"/></svg>
      <span>Controls</span>
      <svg class="cf-chev" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10l4-4 4 4"/></svg>
    `;
    document.body.appendChild(ctrlFab);
    ctrlFab.addEventListener("click", e => {
      e.stopPropagation();
      setCtrlOpen(!ctrlOpen);
    });
  }

  function renderList(filter = "") {
    const q = filter.trim().toLowerCase();
    let html = "";
    let count = 0;
    GROUPS.forEach(g => {
      const matches = g.items
        .map(([href, title]) => ITEMS.find(it => it.href === href))
        .filter(it => !q || it.title.toLowerCase().includes(q) || g.label.toLowerCase().includes(q));
      if (!matches.length) return;
      count += matches.length;
      html += `<div class="lsw-group">
        <div class="lsw-glabel"><span>${g.label}</span><b>${matches.length}</b></div>
        <div class="lsw-grid">${matches.map(it => {
          const isCur = it.href === cur;
          return `<a class="lsw-item${isCur ? " active" : ""}" href="${it.href}">
            <span class="n">${pad2(it.idx + 1)}</span>
            <span class="t">${it.title}</span>
          </a>`;
        }).join("")}</div>
      </div>`;
    });
    body.innerHTML = count ? html : `<div class="lsw-empty">No study matches “${filter.replace(/[<>&"]/g, "")}”</div>`;
  }

  function setOpen(next) {
    open = next;
    panel.classList.toggle("open", open);
    panel.setAttribute("aria-hidden", String(!open));
    trigger.setAttribute("aria-expanded", String(open));
    trigger.classList.toggle("open", open);
    if (open) {
      if (hudOpen) setHudOpen(false);
      if (ctrlOpen) setCtrlOpen(false);
      search.value = "";
      renderList("");
      setTimeout(() => search.focus({ preventScroll: true }), 60);
    }
  }

  trigger.addEventListener("click", e => {
    e.stopPropagation();
    setOpen(!open);
  });
  search.addEventListener("input", () => renderList(search.value));
  document.addEventListener("click", e => {
    if (open && !panel.contains(e.target) && !nav.contains(e.target)) setOpen(false);
    if (hudOpen && hudEl && hudBtn && !hudEl.contains(e.target) && !hudBtn.contains(e.target)) setHudOpen(false);
  });
  document.addEventListener("keydown", e => {
    const tag = e.target && e.target.tagName;
    if (e.key === "Escape") {
      if (open) { setOpen(false); return; }
      if (hudOpen) { setHudOpen(false); return; }
      if (ctrlOpen) { setCtrlOpen(false); return; }
    }
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "/" && !open) { e.preventDefault(); setOpen(true); }
    else if (e.key === "[") location.href = prevItem.href;
    else if (e.key === "]") location.href = nextItem.href;
  });

  renderList("");
})();
