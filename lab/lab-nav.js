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
  });
  document.addEventListener("keydown", e => {
    const tag = e.target && e.target.tagName;
    if (e.key === "Escape" && open) { setOpen(false); return; }
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "/" && !open) { e.preventDefault(); setOpen(true); }
    else if (e.key === "[") location.href = prevItem.href;
    else if (e.key === "]") location.href = nextItem.href;
  });

  renderList("");
})();
