const FEATURED = [
  { id:"genta", wash:"rgba(255,40,0,0.18)", title:"Genta", summary:"Local-first AI orchestration platform with multi-model routing and RAG.", year:"2026", img:"assets/work-genta.webp", alt:"Genta AI orchestration display showing RAG document ingestion routing to four models", role:"Founder and lead developer", details:["Modular multi-model API routing, dynamic selection, and privacy-first BYOK hosting.","Integrated RAG pipelines, LLM chaining, and an ROI Mirror quantifying AI impact.","1st Place at GIU SharkTech (May 2026), pitched to VPs from e&, Orange Egypt, and Ibnsina Pharma."], live:null, lab:"lab/rag-constellation.html" },
  { id:"superpay", wash:"rgba(255,40,0,0.22)", title:"SuperPay by e&", summary:"Product internship plus a live scroll-driven 3D payment terminal showcase.", year:"2026", img:"assets/work-superpay.webp", alt:"Live screenshot of the SuperPay by e& 3D POS terminal web showcase", role:"Product development intern", details:["Selected by the VP of Products following a 1st-place pitch for the e& Fintech Accelerator.","Contributed to user research, feature scoping, and product decisions on a national payments platform.","Built the live public 3D showcase featuring a Draco-compressed GLB POS terminal, EN/AR switch, and dark/light modes."], live:"https://superpay-showcase.mohammedwaleedfatthy.chatgpt.site/" },
  { id:"mawareth", wash:"rgba(220,160,120,0.16)", title:"Mawareth", summary:"Legal-tech platform turning Egyptian inheritance law into executable workflows.", year:"2026", img:"assets/work-mawareth.webp", alt:"Tablet displaying estate division pie chart and inheritance tree beside house key and escrow shield", role:"Founder and product lead", details:["Structured legal rules into auditable, step-by-step decision workflows.","Modeled revenue tiers: 2.5% dual-side commission, buyer premium, lawyer take-rate, and B2B SaaS.","1st Place and Best Entrepreneur Project at GIU First Poster Conference; CBE FinYology 2026 submission."], live:null, lab:"lab/liquid-arch.html" },
  { id:"kiddo", wash:"rgba(255,140,80,0.16)", title:"Kiddo Arabia", summary:"Live bilingual FMCG storefront featuring 17 products, mascots, and mini-games.", year:"2025–2026", img:"assets/work-kiddo.webp", alt:"Live screenshot of kiddo-kid.com showing mascots Pops, King, and Loopy with all 17 breakfast products", role:"Web developer and marketing", details:["Launched EN/AR storefront for 17 breakfast products stocked at Carrefour, Spinneys, Talabat, and Breadfast.","Includes character worlds (Pops, King, Loopy), mini-games, coloring books, and recipes.","Paired with social media campaigns and AI-assisted promotional video production."], live:"https://kiddo-kid.com/" },
  { id:"s2c", wash:"rgba(132,158,128,0.18)", title:"S2C Food Group", summary:"Bilingual corporate site uniting Nouna, Kiddo, and 4U across MENA.", year:"2026", img:"assets/work-s2c.webp", alt:"Live screenshot of s2cfood.com displaying Nouna jam, 4U juice, and Kiddo cereal products", role:"Web developer", details:["Clean HTML, CSS, and JavaScript with tabbed brand exploration and self-hosted typography.","Implemented Schema.org JSON-LD (Organization, WebSite, FAQ) and hreflang EN/AR SEO.","Live over HTTPS with zero console errors."], live:"https://s2cfood.com/" },
  { id:"taskeen", wash:"rgba(210,214,222,0.14)", title:"Taskeen HR", summary:"Full-stack HR operations SaaS replacing manual commission and attendance sheets.", year:"2026", img:"assets/work-taskeen.webp", alt:"Taskeen HR laptop dashboard displaying attendance calendar, team roles, and commission chart", role:"Full-stack HR systems intern", details:["Owned end-to-end delivery from scoping and relational schema design to pre-deployment SaaS.","Automated commissions, attendance logs, and Admin/Agent role-based access control."], live:null }
];

const ARCHIVE = [
  { id:"mafflex", title:"MAF Flex", summary:"Winning internal digital banking concept (BNPL, cards, wallet) at Carrefour Egypt", year:"2025", role:"IT intern, Majid Al Futtaim", details:["Co-designed the winning internal innovation concept selected by senior leadership.","Built an internal e-signature web template editor and proposed Electronic Shelf Labels during store audits."] },
  { id:"usedcar", title:"Used Car Price Predictor", summary:"Gradient Boosting model (R² = 0.8446) on ~4,000 listings with depreciation chatbot", year:"2025", role:"AI coursework, Python and Scikit-learn", details:["Cleaned ~4,000 real listings in Pandas and engineered Car Age as the second strongest predictor.","Benchmarked Linear Regression (0.76), Random Forest, and Gradient Boosting (0.8446, MAE ~$16,600)."] },
  { id:"phishing", title:"Phishing Email Detection", summary:"Reproducible Apache Spark MLlib binary classification pipeline on NLP features", year:"2025", role:"Big data coursework, PySpark", details:["Processed NLP email features with PySpark DataFrames and VectorAssembler in a reproducible notebook.","Trained Logistic Regression evaluated via MulticlassClassificationEvaluator and confusion matrix."] }
];

// ================= BLUEPRINT HELMET VISUALIZATION INTRO =================
(function helmetIntro() {
  const el = document.getElementById("helmetIntro");
  const pctEl = document.getElementById("hiPct");
  if (!el) return;
  const finish = () => {
    if (el.classList.contains("done")) return;
    if (pctEl) pctEl.textContent = "100%";
    el.classList.add("done");
    setTimeout(() => { el.style.display = "none"; }, 740);
  };
  let v = 0;
  const t0 = performance.now();
  function tick(now) {
    if (el.classList.contains("done")) return;
    v = Math.min(1, (now - t0) / 1280);
    const eased = 1 - Math.pow(1 - v, 3);
    if (pctEl) pctEl.textContent = `${String(Math.round(eased * 100)).padStart(2, "0")}%`;
    if (v < 1) requestAnimationFrame(tick);
    else setTimeout(finish, 180);
  }
  requestAnimationFrame(tick);
  el.addEventListener("click", finish);
  addEventListener("wheel", finish, { once: true, passive: true });
})();

// ================= UNIFIED CONTINUOUS 80-FRAME HELMET MORPH -> PHONE REVEAL STAGE =================
(function unifiedCinema() {
  const sec = document.getElementById("home");
  const stage = document.getElementById("heroStage");
  const rig = document.getElementById("portraitRig");
  const canvas = document.getElementById("heroMorphCanvas");
  const ctx = canvas && canvas.getContext("2d");
  const crispBase = document.getElementById("heroCrispBase");
  const helmetWire = document.getElementById("heroHelmetWire");
  const wireCanvas = document.getElementById("helmetWireCanvas");
  const wvCtx = wireCanvas && wireCanvas.getContext("2d");
  const maskImg = document.getElementById("portraitXray");
  const maskCanvas = document.getElementById("helmetMaskCanvas");
  const mCtx = maskCanvas && maskCanvas.getContext("2d");
  const heroUi = document.getElementById("heroUiLayer");
  const heroAmb = document.querySelector(".hero-ambient");
  const morphCap = document.getElementById("morphCaption");
  const phoneLayer = document.getElementById("cinemaPhoneLayer");
  const scr = document.getElementById("phoneScreen");
  const wipeCanvas = document.getElementById("halftoneWipe");
  const wCtx = wipeCanvas && wipeCanvas.getContext("2d");
  const tabs = [...document.querySelectorAll(".ptab")];
  const floatChips = [...document.querySelectorAll(".float-chip")];
  const glow = document.querySelector(".hero-red-glow");
  const helmetBtn = document.getElementById("lightToggle");
  if (!sec || !canvas || !ctx) return;

  // Progressive batched loader for all 80 WebP clamshell helmet morph frames!
  // Frame 0 loads immediately; frames 1..79 stream gently in batches of 4 once idle or on first scroll.
  const TOTAL = 80;
  const frames = new Array(TOTAL).fill(null);
  const started = new Uint8Array(TOTAL);
  let loaded = 0;
  let inFlight = 0;
  let queueStarted = false;

  function loadFrame(i, onDone) {
    if (i < 0 || i >= TOTAL || started[i]) { if (onDone) onDone(); return; }
    started[i] = 1;
    inFlight++;
    const im = new Image();
    im.decoding = "async";
    im.src = `assets/morph-frames/f_${String(i + 1).padStart(3, "0")}.webp`;
    const finish = () => {
      inFlight--;
      loaded++;
      if (i === 0 || Math.abs(i - curFrame) <= 2) drawFrame(curFrame);
      if (onDone) onDone();
      pumpQueue();
    };
    im.onload = finish;
    im.onerror = finish;
    frames[i] = im;
  }

  function pumpQueue() {
    if (!queueStarted) return;
    while (inFlight < 4) {
      let next = -1;
      // Prioritize frames closest to the user's current scroll position so scrubbing never stalls
      const pivot = Math.max(0, Math.min(TOTAL - 1, Math.round(curFrame)));
      for (let d = 0; d < TOTAL; d++) {
        if (pivot + d < TOTAL && !started[pivot + d]) { next = pivot + d; break; }
        if (pivot - d >= 0 && !started[pivot - d]) { next = pivot - d; break; }
      }
      if (next === -1) break;
      loadFrame(next);
    }
  }

  function startFrameStreaming() {
    if (queueStarted) return;
    queueStarted = true;
    pumpQueue();
  }

  loadFrame(0, () => drawFrame(0));
  addEventListener("scroll", () => { if (scrollY > 12) startFrameStreaming(); }, { passive: true });
  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => setTimeout(startFrameStreaming, 900), { timeout: 2200 });
  } else {
    setTimeout(startFrameStreaming, 1400);
  }

  let lastDrawn = -1;
  function drawFrame(idx) {
    const k = Math.max(0, Math.min(TOTAL - 1, Math.round(idx)));
    const im = frames[k];
    if (!im || !im.complete || !im.naturalWidth) return;
    if (k === lastDrawn) return;
    lastDrawn = k;
    // Keep canvas locked to native 1920x1080 so CSS object-fit:cover + object-position:50% 18%
    // matches the <img> layers pixel-for-pixel across every viewport ratio (zero horizontal shift!).
    ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
  }
  function resizeCanvas() {
    if (canvas.width !== 1920 || canvas.height !== 1080) {
      canvas.width = 1920;
      canvas.height = 1080;
    }
    lastDrawn = -1;
    drawFrame(curFrame);
  }
  addEventListener("resize", resizeCanvas);

  // Full-screen interactive App List inside the tilted titanium phone (ALL 4 live builds clearly visible!)
  const APPS = [
    { tag:"WebGL POS", title:"SuperPay 3D", img:"assets/work-superpay.webp", url:"https://superpay-showcase.mohammedwaleedfatthy.chatgpt.site/" },
    { tag:"1st Place AI", title:"Genta AI", img:"assets/work-genta.webp", id:"genta" },
    { tag:"17 Products", title:"Kiddo Arabia", img:"assets/work-kiddo.webp", url:"https://kiddo-kid.com/" },
    { tag:"MENA Web", title:"S2C Food", img:"assets/work-s2c.webp", url:"https://s2cfood.com/" }
  ];
  const orbitWrap = document.getElementById("orbitCards");
  const ocards = [...document.querySelectorAll(".ocard")];
  let curApp = -1;
  function renderPhoneList() {
    if (!scr) return;
    scr.innerHTML = `
      <div class="ps-status"><span>9:41</span><span>5G</span></div>
      <div class="ps-notch"></div>
      <div class="ps-app-wrap">
        <div class="ps-app-head">
          <small>Shipped Live</small>
          <h4>Selected Builds</h4>
        </div>
        <div class="ps-app-list">
          ${APPS.map((a, idx) => a.url
            ? `<a class="ps-item${idx===0?" active":""}" data-p="${idx}" href="${a.url}" target="_blank" rel="noopener"><img src="${a.img}" alt="${a.title}" loading="lazy" decoding="async" /><div class="ps-item-txt"><strong>${a.title}</strong><span>${a.tag}</span></div><em>&#8599;</em></a>`
            : `<button type="button" class="ps-item" data-p="${idx}" data-phone-open="${a.id}"><img src="${a.img}" alt="${a.title}" loading="lazy" decoding="async" /><div class="ps-item-txt"><strong>${a.title}</strong><span>${a.tag}</span></div><em>&#8594;</em></button>`
          ).join("")}
        </div>
        <a class="ps-cta" href="#work">Open portfolio</a>
      </div>`;
    const btn = scr.querySelector("[data-phone-open]");
    if (btn) btn.onclick = () => openModal(btn.dataset.phoneOpen);
    scr.querySelectorAll(".ps-item").forEach(el => {
      el.addEventListener("mouseenter", () => showApp(+el.dataset.p));
    });
  }
  function showApp(i) {
    if (i === curApp || !scr) return;
    curApp = i;
    tabs.forEach((b, k) => {
      b.classList.toggle("active", k === i);
      b.setAttribute("aria-selected", String(k === i));
    });
    floatChips.forEach(c => c.classList.toggle("active", +c.dataset.p === i));
    scr.querySelectorAll(".ps-item").forEach((el, k) => el.classList.toggle("active", k === i));
  }
  renderPhoneList();
  showApp(0);
  tabs.forEach(b => b.onclick = () => { userLockedApp = true; showApp(+b.dataset.p); });
  floatChips.forEach(c => c.onclick = () => { userLockedApp = true; showApp(+c.dataset.p); });

  let fullHelmet = false, userMoved = false, userLockedApp = false;
  if (helmetBtn && maskImg) {
    helmetBtn.addEventListener("click", () => {
      fullHelmet = !fullHelmet;
      helmetBtn.setAttribute("aria-pressed", String(fullHelmet));
      maskImg.classList.remove("idle-peek");
      maskImg.classList.toggle("full-helmet", fullHelmet);
    });
  }

  let tx = 50, ty = 34, x1 = 50, y1 = 34, x2 = 47, y2 = 40, x3 = 53, y3 = 28;
  let mx = 0, my = 0, smx = 0, smy = 0, lastMoveAt = -999;
  let rawProg = 0, curProg = 0, curFrame = 0;

  // Lightweight ambient drifting motes (crisp on both Dark & Light modes!)
  const moteC = document.getElementById("heroMotes");
  const moteX = moteC && moteC.getContext("2d");
  const motes = Array.from({ length: 34 }, (_, i) => ({
    x: Math.random(), y: Math.random(),
    r: 1.0 + Math.random() * 1.9,
    vy: 0.00018 + Math.random() * 0.00028,
    vx: (Math.random() - 0.5) * 0.00014,
    ph: i * 1.7,
    red: i % 4 === 0
  }));

  // Live Geislingen CET clock inside telemetry card
  const clockEl = document.getElementById("heroClock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const s = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }).format(new Date());
      clockEl.textContent = `GEISLINGEN, DE • ${s} CET • FEB 2027`;
    } catch (e) {}
  }
  updateClock(); setInterval(updateClock, 30000);

  // Smooth tapered ribbon history for painting open the helmet across the hero portrait (no cheap static circle!)
  const heroTrail = [];
  const scrollCue = document.getElementById("heroScrollCue");

  stage.addEventListener("pointermove", e => {
    userMoved = true;
    const now = performance.now();
    lastMoveAt = now;
    const r = rig.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width) * 100;
    ty = ((e.clientY - r.top) / r.height) * 100;
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
    heroTrail.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, t: now });
    if (heroTrail.length > 26) heroTrail.shift();
    if (curProg < 0.14) maskImg && maskImg.classList.add("touched");
  }, { passive: true });
  stage.addEventListener("pointerleave", () => {
    lastMoveAt = -999;
    maskImg && maskImg.classList.remove("touched");
  });

  function readScroll() {
    const r = sec.getBoundingClientRect();
    const max = Math.max(1, sec.offsetHeight - innerHeight);
    rawProg = Math.max(0, Math.min(1, -r.top / max));
  }
  addEventListener("scroll", readScroll, { passive: true });
  resizeCanvas(); readScroll();

  let heroInView = true;
  let lastWireAt = 0;
  new IntersectionObserver(es => {
    heroInView = es.some(e => e.isIntersecting);
  }, { threshold: 0, rootMargin: "120px 0px" }).observe(sec);

  (function loop() {
    requestAnimationFrame(loop);
    if (document.hidden || !heroInView || document.documentElement.classList.contains("wt-under")) return;
    const nowPerf = performance.now();
    const t = nowPerf * 0.001;
    // Ultra-silky weighted Lenis-like scroll inertia!
    curProg += (rawProg - curProg) * 0.062;
    smx += (mx - smx) * 0.075;
    smy += (my - smy) * 0.075;

    // 0.00 -> 0.56 : Scrub 80 smooth video frames from Ferrari jacket -> carbon crimson helmet!
    const morphP = Math.max(0, Math.min(1, (curProg - 0.05) / 0.49));
    curFrame = morphP * (TOTAL - 1);
    drawFrame(curFrame);

    // Staggered DOM-before-transform exit (no blur halo so display type stays razor crisp!)
    const uiP = Math.max(0, Math.min(1, (curProg - 0.02) / 0.18));
    if (heroUi) {
      heroUi.style.opacity = (1 - uiP).toFixed(3);
      heroUi.style.filter = "none";
      heroUi.style.transform = uiP > 0.005 ? `translate3d(0, ${(-uiP * 56).toFixed(1)}px, 0)` : "none";
    }
    if (heroAmb) {
      heroAmb.style.opacity = Math.max(0, 1 - uiP * 1.15).toFixed(3);
    }

    // Reusable halftone dot-matrix sweep wiping Helmet -> Phone cleanly (0.49 -> 0.74)
    if (wCtx && wipeCanvas) {
      const ww = wipeCanvas.width, wh = wipeCanvas.height;
      wCtx.clearRect(0, 0, ww, wh);
      if (curProg > 0.49 && curProg < 0.74) {
        const wp = (curProg - 0.49) / 0.25;
        const env = Math.sin(wp * Math.PI);
        const step = 28;
        const waveX = wp * (ww + 420) - 210;
        for (let y = step * 0.5; y < wh; y += step) {
          for (let x = step * 0.5; x < ww; x += step) {
            const d = Math.abs(x - waveX + Math.sin(y * 0.012) * 85);
            const k = Math.max(0, 1 - d / 260) * env;
            if (k < 0.08) continue;
            const r = k * 10.5;
            wCtx.fillStyle = k > 0.55 ? `rgba(200,40,32,${(k * 0.75).toFixed(2)})` : `rgba(245,244,240,${(k * 0.42).toFixed(2)})`;
            wCtx.beginPath(); wCtx.arc(x, y, r, 0, Math.PI * 2); wCtx.fill();
          }
        }
      }
    }

    // Autonomous ambient floating motes behind portrait/helmet
    if (moteX && moteC && curProg < 0.25) {
      const mw = moteC.width, mh = moteC.height;
      moteX.clearRect(0, 0, mw, mh);
      const isL = document.documentElement.classList.contains("theme-light");
      for (const m of motes) {
        m.y -= m.vy; m.x += m.vx + Math.sin(t * 0.8 + m.ph) * 0.00008;
        if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
        if (m.x < -0.02) m.x = 1.02; if (m.x > 1.02) m.x = -0.02;
        const a = 0.22 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.6 + m.ph));
        moteX.fillStyle = m.red
          ? `rgba(200,40,32,${(a * 0.95).toFixed(2)})`
          : isL ? `rgba(17,17,16,${(a * 0.42).toFixed(2)})` : `rgba(245,244,240,${(a * 0.52).toFixed(2)})`;
        moteX.beginPath(); moteX.arc(m.x * mw, m.y * mh, m.r, 0, Math.PI * 2); moteX.fill();
      }
    }

    if (scrollCue) scrollCue.style.opacity = Math.max(0, 1 - curProg * 28).toFixed(3);

    // Crisp organic liquid-blob reveal of the 2.4K armored helmet along the cursor path (zero foggy blur, zero red trail!)
    if (mCtx && maskCanvas && maskImg && maskImg.complete && maskImg.naturalWidth) {
      const mw = maskCanvas.width, mh = maskCanvas.height;
      const nowMs = performance.now();
      while (heroTrail.length && nowMs - heroTrail[0].t > 1050) heroTrail.shift();
      const allowPeek = curProg < 0.08;
      if (!allowPeek && !fullHelmet) {
        mCtx.clearRect(0, 0, mw, mh);
        maskCanvas.style.opacity = "0";
      } else if (fullHelmet) {
        maskCanvas.style.opacity = "1";
        mCtx.globalCompositeOperation = "source-over";
        mCtx.clearRect(0, 0, mw, mh);
        mCtx.drawImage(maskImg, 0, 0, mw, mh);
      } else if (heroTrail.length >= 2) {
        // Compute exact object-fit:cover + object-position:50% 8% mapping so cursor aligns pixel-perfectly to the helmet!
        const r = rig.getBoundingClientRect();
        const vr = r.width / Math.max(1, r.height);
        const ir = mw / mh;
        let sx = 0, sy = 0, sw = r.width, sh = r.height;
        if (vr > ir) { sw = r.width; sh = r.width / ir; sx = 0; sy = (r.height - sh) * 0.08; }
        else { sh = r.height; sw = r.height * ir; sx = (r.width - sw) * 0.5; sy = 0; }
        const toCX = fx => ((fx * r.width - sx) / sw) * mw;
        const toCY = fy => ((fy * r.height - sy) / sh) * mh;

        maskCanvas.style.opacity = "1";
        mCtx.globalCompositeOperation = "source-over";
        mCtx.clearRect(0, 0, mw, mh);
        mCtx.fillStyle = "#fff";
        // Crisp fused metaball/organic blob trail along real pointer sweep (wobbling lobes, razor-clean liquid edge!)
        for (let i = 0; i < heroTrail.length; i++) {
          const p = heroTrail[i];
          const age = Math.min(1, (nowMs - p.t) / 1050);
          const life = 1 - age;
          const easeLife = life * life * (3 - 2 * life);
          const posT = i / Math.max(1, heroTrail.length - 1);
          const cx = toCX(p.x);
          const cy = toCY(p.y);
          const rad = (54 + posT * 112) * easeLife;
          if (rad < 6) continue;
          const wob = 1 + 0.14 * Math.sin(t * 3.8 + i * 0.9);
          mCtx.beginPath();
          mCtx.ellipse(cx, cy, rad * wob, rad * (0.86 + 0.14 * Math.cos(t * 3.2 + i * 0.7)), Math.sin(i * 0.5 + t * 0.8) * 0.45, 0, Math.PI * 2);
          mCtx.fill();
          if (i > 0) {
            const pr = heroTrail[i - 1];
            mCtx.strokeStyle = "#fff";
            mCtx.lineCap = "round";
            mCtx.lineWidth = rad * 1.48;
            mCtx.beginPath();
            mCtx.moveTo(toCX(pr.x), toCY(pr.y));
            mCtx.lineTo(cx, cy);
            mCtx.stroke();
          }
        }
        mCtx.globalCompositeOperation = "source-in";
        mCtx.drawImage(maskImg, 0, 0, mw, mh);
        mCtx.globalCompositeOperation = "source-over";
      } else {
        mCtx.clearRect(0, 0, mw, mh);
        maskCanvas.style.opacity = "0";
      }
    }

    // Razor-sharp 1:1 resting portrait (zero bilinear rotate blur!) with gentle parallax drift on hover & clean zoom on scroll
    const zoomOut = Math.max(0, (curProg - 0.52) / 0.22);
    const scale = 1.0 + morphP * 0.065 + zoomOut * 0.16;
    const driftX = (-smx * 9).toFixed(1);
    const driftY = (-smy * 6).toFixed(1);
    const tf = (Math.abs(smx) < 0.008 && Math.abs(smy) < 0.008 && scale < 1.002)
      ? "none"
      : `translate3d(${driftX}px, ${driftY}px, 0) scale(${scale.toFixed(3)})`;
    canvas.style.transform = tf;
    if (crispBase) {
      crispBase.style.transform = tf;
      // Show ONLY the razor-sharp 2.4K WebP while resting at top; zero double-exposure ghosting!
      const isLightNow = document.documentElement.classList.contains("theme-light");
      const fadeStart = isLightNow ? 0.025 : 0.03;
      const fadeSpan = isLightNow ? 0.09 : 0.04;
      const cOp = Math.max(0, Math.min(1, 1 - (curProg - fadeStart) / fadeSpan));
      crispBase.style.opacity = cOp.toFixed(3);
      canvas.style.opacity = (1 - cOp).toFixed(3);
      if (wireCanvas) {
        // Gentle autonomous living figure-8 float & breathe (moves independently — zero mouse required!)
        const ax = Math.sin(t * 0.85) * 9.0 + Math.sin(t * 1.55) * 2.5;
        const ay = Math.cos(t * 1.05) * 7.5 - 2.5;
        const arot = Math.sin(t * 0.68) * 1.35;
        const asc = scale * (1.0 + Math.sin(t * 1.35) * 0.022);
        wireCanvas.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) rotate(${arot.toFixed(2)}deg) scale(${asc.toFixed(3)})`;
        wireCanvas.style.opacity = fullHelmet ? "0" : cOp.toFixed(3);

        // Animated holographic scan-wave sweeps flaring the helmet contours alive continuously (capped ~28fps to keep GPU cool!)
        if (wvCtx && helmetWire && helmetWire.complete && helmetWire.naturalWidth && cOp > 0.02 && !fullHelmet && (nowPerf - lastWireAt >= 35)) {
          lastWireAt = nowPerf;
          const ww = wireCanvas.width, wh = wireCanvas.height;
          wvCtx.globalCompositeOperation = "source-over";
          wvCtx.clearRect(0, 0, ww, wh);
          wvCtx.drawImage(helmetWire, 0, 0, ww, wh);

          // Traveling vertical + diagonal luminance bands so the wireframe visibly breathes & sweeps on its own
          wvCtx.globalCompositeOperation = "source-in";
          const waveY = ((t * 0.30) % 1.0) * wh * 0.66;
          const waveX = (0.5 + 0.30 * Math.sin(t * 0.82)) * ww;
          const baseAlpha = isLightNow ? 0.34 : 0.30;
          wvCtx.fillStyle = isLightNow
            ? `rgba(27,30,36,${baseAlpha})`
            : `rgba(245,244,240,${baseAlpha})`;
          wvCtx.fillRect(0, 0, ww, wh);

          // Layer vivid glowing scan pulses ON TOP of existing wireframe alpha (source-atop keeps base lines alive!)
          wvCtx.globalCompositeOperation = "source-atop";
          const g1 = wvCtx.createLinearGradient(0, waveY - 165, 0, waveY + 165);
          g1.addColorStop(0, "rgba(200,40,32,0)");
          g1.addColorStop(0.38, isLightNow ? "rgba(200,40,32,0.94)" : "rgba(255,96,76,0.96)");
          g1.addColorStop(0.55, isLightNow ? "rgba(17,17,16,0.98)" : "rgba(255,255,255,1)");
          g1.addColorStop(1, "rgba(200,40,32,0)");
          wvCtx.fillStyle = g1;
          wvCtx.fillRect(0, 0, ww, wh);

          // Soft counter-sweeping radial energy glint
          const g2 = wvCtx.createRadialGradient(waveX, wh * 0.25, 16, waveX, wh * 0.25, 290);
          g2.addColorStop(0, isLightNow ? "rgba(215,38,30,0.92)" : "rgba(255,220,210,0.95)");
          g2.addColorStop(1, "rgba(200,40,32,0)");
          wvCtx.fillStyle = g2;
          wvCtx.fillRect(0, 0, ww, wh);
          wvCtx.globalCompositeOperation = "source-over";
        }
      }
    }
    if (maskCanvas) maskCanvas.style.transform = tf;
    rig.style.opacity = Math.max(0, 1 - zoomOut * 1.15).toFixed(3);

    if (glow) {
      glow.style.setProperty("--gx", `${(50 + smx * 16).toFixed(1)}%`);
      glow.style.setProperty("--gy", `${(45 + smy * 12).toFixed(1)}%`);
    }

    // Mid-scroll minimal transformation caption (peaks at ~34%)
    if (morphCap) {
      const capOp = curProg > 0.16 && curProg < 0.56 ? Math.sin(((curProg - 0.16) / 0.40) * Math.PI) : 0;
      morphCap.style.opacity = capOp.toFixed(3);
      morphCap.style.transform = `translate3d(-50%, ${((1 - capOp) * 24).toFixed(1)}px, 0)`;
    }

    // Calm flanking glass project cards (NO spinning orbit!) -> gently glide INTO the phone screen on scroll
    if (orbitWrap && ocards.length) {
      const enter = Math.max(0, Math.min(1, (curProg - 0.16) / 0.14));
      const flyIn = Math.max(0, Math.min(1, (curProg - 0.46) / 0.24));
      const flyEase = flyIn * flyIn * (3 - 2 * flyIn);
      const visOp = enter * (1 - Math.max(0, (flyIn - 0.70) / 0.30));
      orbitWrap.style.opacity = visOp.toFixed(3);
      if (visOp > 0.01) {
        const vw = innerWidth, vh = innerHeight;
        // Converge into tilted titanium phone screen center on right
        const dstX = vw * 0.134;
        const dstY = -vh * 0.035;
        // Fixed symmetrical flanking coordinates cleanly outside the helmet & armored shoulders (subtle breathing only!)
        const slots = [
          { px: -0.34, py: -0.17, r: -4 },
          { px:  0.34, py: -0.16, r:  4 },
          { px: -0.36, py:  0.14, r:  3 },
          { px:  0.36, py:  0.15, r: -3 }
        ];
        ocards.forEach((el, k) => {
          const sl = slots[k];
          const ox = vw * sl.px;
          const oy = vh * sl.py + Math.sin(t * 0.9 + k * 1.4) * 5;
          const x = ox + (dstX - ox) * flyEase;
          const y = oy + (dstY - oy) * flyEase;
          const sc = 1 - flyEase * 0.62;
          const rot = sl.r * (1 - flyEase) + 9.25 * flyEase;
          el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
        });
      }
    }

    // 0.56 -> 1.00 : Seamless phone lift out of pure black & app auto-cycling!
    if (phoneLayer) {
      const phP = Math.max(0, Math.min(1, (curProg - 0.55) / 0.18));
      phoneLayer.style.opacity = phP.toFixed(3);
      phoneLayer.style.transform = `translate3d(0, ${((1 - phP) * 72).toFixed(1)}px, 0) scale(${(0.94 + phP * 0.06).toFixed(3)})`;
      phoneLayer.classList.toggle("live", phP > 0.65);

      if (curProg > 0.66 && !userLockedApp) {
        const appP = Math.max(0, Math.min(0.999, (curProg - 0.66) / 0.34));
        showApp(Math.floor(appP * APPS.length));
      }
    }
  })();
})();

// ================= SCENE A: OPPOSING SIDE-PROFILE SHOWDOWN =================
(function showdownScroll() {
  const sec = document.getElementById("showdown");
  const left = document.getElementById("sdLeft");
  const right = document.getElementById("sdRight");
  const div = document.getElementById("sdDiv");
  if (!sec || !left || !right) return;
  function update() {
    const r = sec.getBoundingClientRect();
    const max = Math.max(1, sec.offsetHeight - innerHeight);
    const p = Math.max(0, Math.min(1, -r.top / max));
    const shift = (1 - p) * 24; // slides inward from ±24vw until nearly face-to-face!
    left.style.transform = `translate3d(${(-shift).toFixed(2)}vw, 0, 0) scale(${(0.96 + p * 0.08).toFixed(3)})`;
    right.style.transform = `translate3d(${shift.toFixed(2)}vw, 0, 0) scale(${(0.96 + p * 0.08).toFixed(3)})`;
    if (div) {
      div.style.opacity = Math.min(1, Math.max(0, (p - 0.35) * 1.8)).toFixed(2);
      div.style.transform = `translateX(-50%) scaleY(${(0.2 + p * 0.8).toFixed(2)})`;
    }
  }
  addEventListener("scroll", update, { passive: true });
  update();
})();

// ================= 50/50 FULLSCREEN MENU DRAWER =================
(function menuDrawer() {
  const btn = document.getElementById("menuToggle");
  const drawer = document.getElementById("menuDrawer");
  const tiles = [...document.querySelectorAll(".mtile")];
  const links = [...document.querySelectorAll(".mlink")];
  if (!btn || !drawer) return;

  function setOpen(open) {
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  }
  btn.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
  addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  links.forEach(a => {
    a.addEventListener("mouseenter", () => {
      const route = a.dataset.route;
      tiles.forEach(t => t.classList.toggle("active", t.dataset.tile === route));
    });
    a.addEventListener("click", () => {
      links.forEach(x => x.classList.toggle("active", x === a));
      setOpen(false);
    });
  });
})();

// ================= SELECTED WORK: ASYMMETRIC EDITORIAL PHOTO GALLERY =================
(function buildWorkEditorial() {
  const wrap = document.getElementById("workEditorial");
  if (!wrap) return;
  const PATTERN = ["wide", "narrow", "narrow", "wide", "wide", "narrow"];
  wrap.innerHTML = FEATURED.map((p, i) => `
    <article class="we-item ${PATTERN[i % PATTERN.length]}">
      <button type="button" class="we-media" data-open="${p.id}" aria-label="Open ${p.title} case study">
        <img src="${p.img}" alt="${p.alt}" loading="lazy" decoding="async" />
      </button>
      <div class="we-meta">
        <div class="we-title-wrap">
          <button type="button" class="we-title" data-open="${p.id}">${p.title}</button>
          <span class="we-sub">${p.role}</span>
        </div>
        <div class="we-right">
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="text-link">Live</a>` : ""}
          ${p.lab ? `<a href="${p.lab}" class="text-link">Lab</a>` : ""}
          <span class="we-year">${p.year}</span>
        </div>
      </div>
    </article>`).join("");
})();

document.getElementById("archiveList").innerHTML = ARCHIVE.map(p => `
  <button type="button" class="archive-row" data-open="${p.id}">
    <span class="archive-name">${p.title}</span><span class="archive-note">${p.summary}</span><span class="archive-year">${p.year}</span>
  </button>`).join("");

// Case study modal
const backdrop = document.getElementById("modalBackdrop"), modalMedia = document.getElementById("modalMedia"), modalBody = document.getElementById("modalBody");
const ALL = [...FEATURED, ...ARCHIVE];
function openModal(id) {
  const p = ALL.find(x => x.id === id); if (!p) return;
  backdrop.style.setProperty("--modal-wash", p.wash || "rgba(255,40,0,0.16)");
  modalMedia.hidden = !p.img;
  modalMedia.innerHTML = p.img ? `<img src="${p.img}" alt="${p.alt || p.title}" />` : "";
  modalBody.innerHTML = `
    <h3 id="modalTitle">${p.title}</h3><p class="modal-sub">${p.role} &bull; ${p.year}</p>
    <p>${p.summary}</p><ul>${p.details.map(d => `<li>${d}</li>`).join("")}</ul>
    <div class="modal-actions">
      ${p.live ? `<a class="pill-cta accent" href="${p.live}" target="_blank" rel="noopener">Visit live site</a>` : ""}
      ${p.lab ? `<a class="pill-cta ghost" href="${p.lab}">Open lab study</a>` : ""}
      <button type="button" class="pill-cta ghost" id="modalDone">Close</button>
    </div>`;
  backdrop.hidden = false;
  document.getElementById("modalDone").onclick = () => backdrop.hidden = true;
}
document.querySelectorAll("[data-open]").forEach(el => el.addEventListener("click", () => openModal(el.dataset.open)));
document.getElementById("modalClose").onclick = () => backdrop.hidden = true;
backdrop.onclick = e => { if (e.target === backdrop) backdrop.hidden = true; };
addEventListener("keydown", e => { if (e.key === "Escape") backdrop.hidden = true; });

// ================= THEME, RAIL, INLINE EMAIL & VCF =================
const themeBtn = document.getElementById("themeBtn");
const HERO_ASSETS = {
  dark:  { base: "assets/hero-ferrari.webp",       mask: "assets/hero-mask-armored-backup.webp", wire: "assets/hero-helmet-wire-dark.webp" },
  light: { base: "assets/hero-ferrari-light.webp", mask: "assets/hero-mask-armored-light.webp",  wire: "assets/hero-helmet-wire-light.webp" }
};
// Preload ONLY the alternate theme WebP pair once idle so initial paint stays tiny while theme toggle stays instant
const preloadOtherTheme = () => {
  const other = document.documentElement.classList.contains("theme-light") ? "dark" : "light";
  const i1 = new Image(); i1.src = HERO_ASSETS[other].base;
  const i2 = new Image(); i2.src = HERO_ASSETS[other].mask;
  const i3 = new Image(); i3.src = HERO_ASSETS[other].wire;
};
if ("requestIdleCallback" in window) requestIdleCallback(preloadOtherTheme, { timeout: 3000 });
else setTimeout(preloadOtherTheme, 2200);
function syncHeroThemeImages() {
  const mode = document.documentElement.classList.contains("theme-light") ? "light" : "dark";
  const b = document.getElementById("heroCrispBase");
  const m = document.getElementById("portraitXray");
  const w = document.getElementById("heroHelmetWire");
  if (b) b.src = HERO_ASSETS[mode].base;
  if (m) m.src = HERO_ASSETS[mode].mask;
  if (w) w.src = HERO_ASSETS[mode].wire;
}
try { if (localStorage.getItem("mw_theme_v2") === "light") document.documentElement.classList.add("theme-light"); } catch (e) {}
syncHeroThemeImages();
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("theme-light");
    try { localStorage.setItem("mw_theme_v2", isLight ? "light" : "dark"); } catch (e) {}
    syncHeroThemeImages();
  });
}
const railLinks = [...document.querySelectorAll(".scroll-rail a")];
const io = new IntersectionObserver(es => {
  es.forEach(en => {
    if (!en.isIntersecting) return;
    const id = en.target.id;
    railLinks.forEach(a => a.classList.toggle("active", a.dataset.sec === id));
    document.querySelectorAll(".mlink").forEach(a => a.classList.toggle("active", a.dataset.route === id));
  });
}, { rootMargin: "-42% 0px -48% 0px" });
["home","work","lab","contact"].forEach(id => { const el = document.getElementById(id); el && io.observe(el); });

const toastEl = document.getElementById("toast"); let tt;
function toast(m){ toastEl.textContent=m; toastEl.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>toastEl.classList.remove("show"),2200); }

// Inline Contact email swap (zero mailto surprise!)
const inlineBtn = document.getElementById("inlineEmailBtn");
if (inlineBtn) {
  inlineBtn.addEventListener("click", () => {
    inlineBtn.textContent = "mohammedwaleedfatthy@gmail.com";
    navigator.clipboard?.writeText("mohammedwaleedfatthy@gmail.com").catch(()=>{});
    toast("Email revealed & copied");
  });
}
document.getElementById("saveVcfBtn").onclick = () => {
  const vcf = ["BEGIN:VCARD","VERSION:3.0","N:Fatthy;Mohammed Waleed;;;","FN:Mohammed Waleed Fatthy","TITLE:Business Informatics | AI, Full-Stack & Creative Tech","TEL;TYPE=CELL:+4915206747922","EMAIL:mohammedwaleedfatthy@gmail.com","ADR;TYPE=HOME:;;Geislingen an der Steige;;;Germany","URL:https://www.linkedin.com/in/mohammed-waleed-657a60344/","URL:https://kiddo-kid.com/","URL:https://s2cfood.com/","URL:https://superpay-showcase.mohammedwaleedfatthy.chatgpt.site/","END:VCARD"].join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([vcf], { type:"text/vcard" })); a.download = "Mohammed_Waleed_Fatthy.vcf"; a.click(); toast("Saved contact card");
};

// ================= MICRO-CRAFT: PROGRESS, TILT, FILTERS & SPATIAL BOARD =================
(function microCraft() {
  const bar = document.getElementById("scrollProgress");
  if (bar) {
    const updBar = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max)).toFixed(4)})`;
    };
    addEventListener("scroll", updBar, { passive: true }); updBar();
  }

  // Category filters in Creative Lab (uniform 3-col when filtered, dynamic bento when showing all)
  const cards = [...document.querySelectorAll(".lab-card")];
  const labGridEl = document.getElementById("labGrid");
  const labCountEl = document.getElementById("labCount");
  const fltBtns = [...document.querySelectorAll(".flt-btn")];
  const labCatSelect = document.getElementById("labCatSelect");
  function applyLabFilter(cat) {
    fltBtns.forEach(x => x.classList.toggle("active", x.dataset.cat === cat));
    if (labCatSelect && labCatSelect.value !== cat) labCatSelect.value = cat;
    if (labGridEl) labGridEl.classList.toggle("filtered", cat !== "all");
    let vis = 0;
    cards.forEach(c => {
      const hide = cat !== "all" && c.dataset.cat !== cat;
      c.classList.toggle("hidden-cat", hide);
      if (!hide) vis++;
    });
    if (labCountEl) labCountEl.textContent = `${vis} ${vis === 1 ? "study" : "studies"}`;
  }
  fltBtns.forEach(b => b.addEventListener("click", () => applyLabFilter(b.dataset.cat)));
  if (labCatSelect) labCatSelect.addEventListener("change", () => applyLabFilter(labCatSelect.value));

  // Archive preview badge
  const ap = document.getElementById("archivePreview");
  const archList = document.getElementById("archiveList");
  const BADGES = {
    mafflex: ["Winning Concept", "Carrefour Egypt", "Digital banking, BNPL & e-signature suite"],
    usedcar: ["R² = 0.8446", "Gradient Boosting", "Benchmarked across ~4,000 real listings"],
    phishing: ["PySpark MLlib", "Big Data NLP", "Reproducible Spark classification pipeline"]
  };
  if (ap && archList) {
    let apX = -400, apY = -400, apTX = -400, apTY = -400, apOn = false, apRaf = 0;
    const tickAp = () => {
      apRaf = 0;
      if (!apOn) return;
      apX += (apTX - apX) * 0.18;
      apY += (apTY - apY) * 0.18;
      ap.style.transform = `translate3d(${apX.toFixed(1)}px, ${apY.toFixed(1)}px, 0) scale(1)`;
      apRaf = requestAnimationFrame(tickAp);
    };
    const show = (row, cx, cy) => {
      const d = BADGES[row.dataset.open]; if (!d) return;
      ap.innerHTML = `<small>${d[0]}</small><strong>${d[1]}</strong><span>${d[2]}</span>`;
      apTX = Math.min(innerWidth - 252, Math.max(12, cx));
      apTY = Math.min(innerHeight - 110, Math.max(12, cy));
      if (!apOn) { apX = apTX; apY = apTY; apOn = true; }
      ap.classList.add("show");
      if (!apRaf) apRaf = requestAnimationFrame(tickAp);
    };
    const hide = () => { apOn = false; ap.classList.remove("show"); };
    archList.querySelectorAll(".archive-row").forEach(row => {
      row.addEventListener("mouseenter", e => show(row, e.clientX + 20, e.clientY - 52));
      row.addEventListener("pointerenter", e => show(row, e.clientX + 20, e.clientY - 52));
      row.addEventListener("mousemove", e => show(row, e.clientX + 20, e.clientY - 52));
      row.addEventListener("mouseleave", hide);
      row.addEventListener("pointerleave", hide);
      row.addEventListener("focus", () => {
        const b = row.getBoundingClientRect();
        show(row, b.right - 252, b.top - 10);
      });
      row.addEventListener("blur", hide);
    });
  }

  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cur = document.getElementById("smartCursor");
    let cx = -120, cy = -120, tx = -120, ty = -120, prevCx = -120, label = "", curRaf = 0;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const tickCur = () => {
      curRaf = 0;
      if (!label) return;
      prevCx = cx;
      cx += (tx - cx) * 0.17; cy += (ty - cy) * 0.17;
      const tilt = Math.max(-7, Math.min(7, (cx - prevCx) * 0.65));
      if (cur) cur.style.transform = `translate3d(${(cx + 14).toFixed(1)}px, ${(cy + 14).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      curRaf = requestAnimationFrame(tickCur);
    };
    const setLabel = txt => {
      label = txt;
      if (!cur) return;
      if (txt) {
        cur.textContent = txt;
        cur.classList.add("show");
        if (!curRaf) { cx = tx; cy = ty; prevCx = cx; curRaf = requestAnimationFrame(tickCur); }
      } else {
        cur.classList.remove("show");
      }
    };
    document.querySelectorAll(".we-media").forEach(el => {
      el.addEventListener("mouseenter", () => setLabel("View"));
      el.addEventListener("mouseleave", () => setLabel(""));
    });
    document.querySelectorAll(".wg-item").forEach(el => {
      el.addEventListener("mouseenter", () => setLabel("Open"));
      el.addEventListener("mouseleave", () => setLabel(""));
    });
    cards.forEach(el => {
      el.addEventListener("mouseenter", () => setLabel("Open"));
      el.addEventListener("mouseleave", () => setLabel(""));
    });
    document.querySelectorAll(".work-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--wx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--wy", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 3.0).toFixed(2)}deg) rotateY(${((px - 0.5) * 3.0).toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  // Spatial draggable board toggle
  const wrap = document.getElementById("labStageWrap"), grid = document.getElementById("labGrid");
  const gBtn = document.getElementById("viewGridBtn"), cBtn = document.getElementById("viewCanvasBtn");
  const hint = document.getElementById("canvasHint"), rst = document.getElementById("resetBoardBtn");
  let spatial = false, panX = -60, panY = 0, drag = false, sx = 0, sy = 0;
  function applyPan() { grid.style.transform = spatial ? `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0)` : ""; }
  function setSpatial(on) {
    spatial = on; wrap.classList.toggle("spatial", on);
    gBtn.classList.toggle("active", !on); gBtn.setAttribute("aria-pressed", String(!on));
    cBtn.classList.toggle("active", on); cBtn.setAttribute("aria-pressed", String(on));
    hint.hidden = !on; if (on) { panX = -60; panY = 0; } applyPan();
  }
  if (gBtn && cBtn) {
    gBtn.onclick = () => setSpatial(false); cBtn.onclick = () => setSpatial(true);
    rst && (rst.onclick = () => { panX = -60; panY = 0; applyPan(); });
    wrap.addEventListener("pointerdown", e => { if (!spatial) return; drag = true; sx = e.clientX - panX; sy = e.clientY - panY; });
    addEventListener("pointermove", e => { if (!spatial || !drag) return; panX = Math.max(-920, Math.min(180, e.clientX - sx)); panY = Math.max(-720, Math.min(160, e.clientY - sy)); applyPan(); });
    addEventListener("pointerup", () => { drag = false; });
  }
})();

// ================= BEYOND THE CODE: CARD FAN, BLOCK-WIPE & SIGNATURE =================
(function worldsAndEditorial() {
  // Block-wipe headline reveals & animated handwritten signature draw on scroll
  const obs = new IntersectionObserver(es => {
    es.forEach(en => {
      if (!en.isIntersecting) return;
      if (en.target.classList.contains("wipe-head")) en.target.classList.add("in");
      if (en.target.classList.contains("sig-svg")) en.target.classList.add("drawn");
      obs.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".wipe-head, .sig-svg").forEach(el => obs.observe(el));

  // Live 3D Interactive Sidebar Menu Tiles (Work, Lab, Contact) — Home keeps Mohammed's portrait!
  const mtW = document.getElementById("mtWork"), mtL = document.getElementById("mtLab"), mtC = document.getElementById("mtContact");
  if (mtW && mtL && mtC) {
    const wx = mtW.getContext("2d"), lx = mtL.getContext("2d"), cx = mtC.getContext("2d");
    let mYaw = 0, mmx = 0, mmy = 0;
    addEventListener("pointermove", e => { mmx = (e.clientX / innerWidth - 0.5) * 2; mmy = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
    const rotP = (x, y, z, rx, ry) => {
      const cy = Math.cos(ry), sy = Math.sin(ry), x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const cxr = Math.cos(rx), sxr = Math.sin(rx), y2 = y * cxr - z1 * sxr, z2 = y * sxr + z1 * cxr;
      const s = 3.6 / (3.6 + z2 / 110); return [160 + x1 * s, 160 + y2 * s];
    };
    const CUBE_V = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const CUBE_E = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    let mtRaf = 0;
    const mtLoop = () => {
      mtRaf = 0;
      if (document.hidden || !document.body.classList.contains("menu-open")) return;
      mYaw += 0.015;
      const rx = 0.45 + mmy * 0.4, ry = mYaw + mmx * 0.7;
      // 1) WORK: Rotating 3D nested showcase cubes (silver + crimson)
      wx.fillStyle = "#0e0f13"; wx.fillRect(0, 0, 320, 320);
      [82, 46].forEach((sz, idx) => {
        wx.strokeStyle = idx ? "#c82820" : "rgba(245,244,240,0.72)";
        wx.lineWidth = idx ? 2.4 : 1.6;
        wx.beginPath();
        CUBE_E.forEach(([a, b]) => {
          const p0 = rotP(CUBE_V[a][0]*sz, CUBE_V[a][1]*sz, CUBE_V[a][2]*sz, rx * (idx ? -1.2 : 1), ry * (idx ? -1.3 : 1));
          const p1 = rotP(CUBE_V[b][0]*sz, CUBE_V[b][1]*sz, CUBE_V[b][2]*sz, rx * (idx ? -1.2 : 1), ry * (idx ? -1.3 : 1));
          wx.moveTo(p0[0], p0[1]); wx.lineTo(p1[0], p1[1]);
        });
        wx.stroke();
      });

      // 2) LAB: Mini 3D orbiting elemental rings + luminous core
      lx.fillStyle = "#090d14"; lx.fillRect(0, 0, 320, 320);
      const lg = lx.createRadialGradient(160, 160, 6, 160, 160, 86);
      lg.addColorStop(0, "rgba(125,224,255,0.52)"); lg.addColorStop(1, "rgba(0,0,0,0)");
      lx.fillStyle = lg; lx.beginPath(); lx.arc(160, 160, 86, 0, Math.PI * 2); lx.fill();
      lx.save(); lx.translate(160, 160);
      lx.strokeStyle = "rgba(225,242,255,0.28)"; lx.lineWidth = 1.4; lx.beginPath(); lx.arc(0, 0, 86, 0, Math.PI * 2); lx.stroke();
      lx.rotate(-0.4 + mmy * 0.25); lx.strokeStyle = "#3ac4ff"; lx.lineWidth = 5;
      lx.beginPath(); lx.ellipse(0, 0, 74, 24, 0, mYaw * 1.4, mYaw * 1.4 + Math.PI * 1.35); lx.stroke();
      lx.rotate(0.85); lx.strokeStyle = "#ff5c28"; lx.lineWidth = 5;
      lx.beginPath(); lx.ellipse(0, 0, 76, 22, 0, -mYaw * 1.8, -mYaw * 1.8 + Math.PI * 1.25); lx.stroke();
      lx.restore();
      lx.fillStyle = "#f4fdff"; lx.beginPath(); lx.arc(160, 160, 11, 0, Math.PI * 2); lx.fill();

      // 3) CONTACT: 3D latitude-longitude signal globe + pulsing crimson beacon
      cx.fillStyle = "#0e0f13"; cx.fillRect(0, 0, 320, 320);
      cx.save(); cx.translate(160, 160);
      cx.strokeStyle = "rgba(245,244,240,0.18)"; cx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI + mYaw * 0.5;
        cx.beginPath(); cx.ellipse(0, 0, Math.abs(Math.cos(a)) * 84 + 6, 84, 0, 0, Math.PI * 2); cx.stroke();
      }
      for (let j = -2; j <= 2; j++) {
        const yy = j * 28, rw = Math.sqrt(Math.max(0, 84 * 84 - yy * yy));
        cx.beginPath(); cx.ellipse(0, yy, rw, rw * 0.22, 0, 0, Math.PI * 2); cx.stroke();
      }
      const pr = 18 + ((mYaw * 24) % 72);
      cx.strokeStyle = `rgba(200,40,32,${Math.max(0, 1 - pr / 90).toFixed(2)})`; cx.lineWidth = 2.4;
      cx.beginPath(); cx.arc(mmx * 16, mmy * 12, pr, 0, Math.PI * 2); cx.stroke();
      cx.fillStyle = "#ff4d3d"; cx.beginPath(); cx.arc(mmx * 16, mmy * 12, 6, 0, Math.PI * 2); cx.fill();
      cx.restore();
      mtRaf = requestAnimationFrame(mtLoop);
    };
    const wakeMenuLoop = () => {
      if (document.body.classList.contains("menu-open") && !mtRaf) mtRaf = requestAnimationFrame(mtLoop);
    };
    new MutationObserver(wakeMenuLoop).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    wakeMenuLoop();
  }

  // Interactive 3D Off-the-Clock Interests Showcase (Boxing Glove, Basketball, Football, Motorsport, Game Core, Campus Constellation)
  const hsBtns = [...document.querySelectorAll("#hobbyStrip .hs-word")];
  const hsNote = document.getElementById("hsNote");
  const hsC = document.getElementById("hsCanvas");
  if (hsBtns.length && hsNote && hsC) {
    const hctx = hsC.getContext("2d");
    let mode = "boxing", ht = 0, yaw = 0.25, pitch = -0.15, drag = false, lx = 0, ly = 0;
    hsBtns.forEach(b => {
      const select = () => {
        hsBtns.forEach(x => { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
        b.classList.add("active"); b.setAttribute("aria-selected", "true");
        hsNote.textContent = b.dataset.note; mode = b.dataset.mode;
      };
      b.addEventListener("mouseenter", select);
      b.addEventListener("click", select);
    });
    hsC.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; ly = e.clientY; hsC.setPointerCapture(e.pointerId); });
    hsC.addEventListener("pointermove", e => { if (!drag) return; yaw += (e.clientX - lx) * 0.012; pitch = Math.max(-0.9, Math.min(0.9, pitch + (e.clientY - ly) * 0.01)); lx = e.clientX; ly = e.clientY; });
    addEventListener("pointerup", () => { drag = false; });

    const r3 = (x, y, z) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const cp = Math.cos(pitch), sp = Math.sin(pitch), y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const s = 420 / (420 + z2); return { x: 260 + x1 * s, y: 180 + y2 * s, z: z2, s };
    };
    const drawSphereSeam = (R, tiltA, tiltB, col, lw) => {
      hctx.strokeStyle = col; hctx.lineWidth = lw;
      hctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const x = Math.cos(a) * R, y = Math.sin(a) * Math.sin(tiltA) * R, z = Math.sin(a) * Math.cos(tiltA) * R;
        const rx = x * Math.cos(tiltB) - y * Math.sin(tiltB), ry = x * Math.sin(tiltB) + y * Math.cos(tiltB);
        const p = r3(rx, ry, z);
        if (p.z < 18) i ? hctx.lineTo(p.x, p.y) : hctx.moveTo(p.x, p.y);
        else hctx.moveTo(p.x, p.y);
      }
      hctx.stroke();
    };
    const cubePts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const cubeEdg = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const octPts = [[0,-1.25,0],[0,1.25,0],[-1,0,0],[1,0,0],[0,0,-1],[0,0,1]];
    const octEdg = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];
    const netNodes = Array.from({ length: 18 }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + 0.5) / 18), th = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.sin(phi) * Math.cos(th) * 96, Math.cos(phi) * 96, Math.sin(phi) * Math.sin(th) * 96];
    });

    let hsInView = false, hsRaf = 0;
    const drawHobby3D = () => {
      hsRaf = 0;
      if (document.hidden || !hsInView || document.documentElement.classList.contains("wt-under")) return;
      ht += 0.02; if (!drag) yaw += 0.012;
      const w = hsC.width, h = hsC.height;
      hctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.classList.contains("theme-light");
      const fgCol = isLight ? "#141416" : "#f5f4f0";

      // Soft studio floor contact shadow
      const sh = hctx.createRadialGradient(260, 294, 8, 260, 294, 118);
      sh.addColorStop(0, isLight ? "rgba(0,0,0,0.18)" : "rgba(0,0,0,0.52)"); sh.addColorStop(1, "rgba(0,0,0,0)");
      hctx.fillStyle = sh; hctx.beginPath(); hctx.ellipse(260, 294, 118, 20, 0, 0, Math.PI * 2); hctx.fill();

      if (mode === "boxing") {
        // 3D Sculpted Crimson Leather Boxing Glove + overlapping wrist cuff + impact rings!
        const jolt = Math.pow(Math.max(0, Math.sin(ht * 2.1)), 6) * 18;
        const gx = 264 + Math.sin(yaw) * 14 + jolt, gy = 178 + Math.cos(ht * 2.2) * 5;
        const rPulse = (ht * 48) % 130;
        hctx.strokeStyle = `rgba(200,40,32,${Math.max(0, 0.5 - rPulse / 260).toFixed(2)})`; hctx.lineWidth = 2;
        hctx.beginPath(); hctx.arc(gx + 18, gy, 56 + rPulse * 0.45, 0, Math.PI * 2); hctx.stroke();
        hctx.save(); hctx.translate(gx, gy); hctx.rotate(-0.2 + Math.sin(yaw) * 0.2);
        // Sculpted crimson wrist taper connecting seamlessly behind glove body
        hctx.fillStyle = "#8a1612"; hctx.beginPath(); hctx.roundRect(-62, -16, 48, 66, 16); hctx.fill();
        // Attached matte carbon wrist strap cuff (overlaps glove heel — zero gap!)
        hctx.fillStyle = "#16171c"; hctx.beginPath(); hctx.roundRect(-84, -8, 48, 56, 12); hctx.fill();
        hctx.fillStyle = "#f5f4f0"; hctx.beginPath(); hctx.roundRect(-72, 2, 10, 36, 4); hctx.fill();
        hctx.strokeStyle = "rgba(255,255,255,0.16)"; hctx.lineWidth = 1.4;
        hctx.beginPath(); hctx.moveTo(-54, -2); hctx.lineTo(-54, 42); hctx.stroke();
        // Sculpted crimson padded glove dome
        const glG = hctx.createRadialGradient(-2, -26, 8, 12, -2, 88);
        glG.addColorStop(0, "#ff6348"); glG.addColorStop(0.5, "#c82820"); glG.addColorStop(1, "#5c0e0a");
        hctx.fillStyle = glG;
        hctx.beginPath(); hctx.roundRect(-42, -56, 126, 106, 50); hctx.fill();
        // Padded thumb tucked tightly along lower front edge + seam stitch
        const thG = hctx.createLinearGradient(-22, 16, 42, 52);
        thG.addColorStop(0, "#d9352c"); thG.addColorStop(1, "#7d1410");
        hctx.fillStyle = thG; hctx.beginPath(); hctx.roundRect(-24, 14, 68, 36, 18); hctx.fill();
        hctx.strokeStyle = "rgba(40,6,6,0.45)"; hctx.lineWidth = 2; hctx.stroke();
        hctx.strokeStyle = "rgba(255,255,255,0.45)"; hctx.lineWidth = 5.5; hctx.lineCap = "round";
        hctx.beginPath(); hctx.arc(16, -14, 38, Math.PI * 1.15, Math.PI * 1.62); hctx.stroke();
        hctx.restore();
      } else if (mode === "basket") {
        // 3D Spinning Pebble-Orange Basketball with realistic curved seam arcs!
        const by = 176 + Math.sin(ht * 2.4) * 14, R = 94;
        const bg = hctx.createRadialGradient(228, by - 32, 10, 260, by, R);
        bg.addColorStop(0, "#ff9940"); bg.addColorStop(0.52, "#d86018"); bg.addColorStop(1, "#4e1b06");
        hctx.fillStyle = bg; hctx.beginPath(); hctx.arc(260, by, R, 0, Math.PI * 2); hctx.fill();
        hctx.save(); hctx.beginPath(); hctx.arc(260, by, R, 0, Math.PI * 2); hctx.clip();
        hctx.translate(0, by - 180);
        drawSphereSeam(R, 0, 0, "#1d100a", 3.2);
        // Classic crisp front-facing vertical + curved basketball panel ribs!
        const ryA = Math.sin(yaw) * R, ryB = Math.cos(yaw) * R;
        hctx.strokeStyle = "#1d100a"; hctx.lineWidth = 3.2;
        hctx.beginPath(); hctx.ellipse(260, 180, Math.abs(ryA), R, 0, 0, Math.PI * 2); hctx.stroke();
        hctx.beginPath(); hctx.ellipse(260, 180, Math.abs(ryB), R, 0, 0, Math.PI * 2); hctx.stroke();
        hctx.beginPath(); hctx.arc(260 - R * 0.72, 180, R * 0.62, -1.1, 1.1); hctx.stroke();
        hctx.beginPath(); hctx.arc(260 + R * 0.72, 180, R * 0.62, Math.PI - 1.1, Math.PI + 1.1); hctx.stroke();
        hctx.restore();
      } else if (mode === "football") {
        // 3D Spinning Match Football with stitched dark pentagon panels!
        const fy = 176 + Math.sin(ht * 2.1) * 10, R = 92;
        const fg = hctx.createRadialGradient(228, fy - 30, 8, 260, fy, R);
        fg.addColorStop(0, "#ffffff"); fg.addColorStop(0.6, "#dadad4"); fg.addColorStop(1, "#52524e");
        hctx.fillStyle = fg; hctx.beginPath(); hctx.arc(260, fy, R, 0, Math.PI * 2); hctx.fill();
        hctx.save(); hctx.beginPath(); hctx.arc(260, fy, R, 0, Math.PI * 2); hctx.clip();
        hctx.translate(0, fy - 180);
        const panels = [[0,0,R],[0,0,-R],[R,0,0],[-R,0,0],[0,R*0.9,0],[0,-R*0.9,0],[R*0.6,R*0.6,R*0.5],[-R*0.6,R*0.6,-R*0.5],[R*0.6,-R*0.6,-R*0.5],[-R*0.6,-R*0.6,R*0.5]];
        const vis = panels.map(([px,py,pz]) => r3(px, py, pz)).filter(p => p.z <= 28);
        // Faint stitched hexagonal seam web connecting visible pentagon panels
        hctx.strokeStyle = "rgba(40,40,38,0.28)"; hctx.lineWidth = 1.6;
        hctx.beginPath();
        for (let i = 0; i < vis.length; i++) {
          for (let j = i + 1; j < vis.length; j++) {
            const d = Math.hypot(vis[i].x - vis[j].x, vis[i].y - vis[j].y);
            if (d < R * 1.12) { hctx.moveTo(vis[i].x, vis[i].y); hctx.lineTo(vis[j].x, vis[j].y); }
          }
        }
        hctx.stroke();
        vis.forEach(p => {
          hctx.fillStyle = "#18191d";
          hctx.beginPath();
          for (let v = 0; v < 5; v++) {
            const a = (v / 5) * Math.PI * 2 + yaw * 0.4;
            const pr = 21 * p.s;
            v ? hctx.lineTo(p.x + Math.cos(a) * pr, p.y + Math.sin(a) * pr) : hctx.moveTo(p.x + Math.cos(a) * pr, p.y + Math.sin(a) * pr);
          }
          hctx.closePath(); hctx.fill();
        });
        hctx.restore();
      } else if (mode === "moto") {
        // 3D Carbon GP Aero Rim & Speed Wind Streaks
        const R = 82;
        for (let i = -3; i <= 3; i++) {
          const yy = 178 + i * 26, off = (ht * 240 + i * 52) % 480;
          hctx.strokeStyle = i === 0 ? "#c82820" : isLight ? "rgba(0,0,0,0.16)" : "rgba(255,255,255,0.22)";
          hctx.lineWidth = i === 0 ? 3 : 1.5;
          hctx.beginPath(); hctx.moveTo(480 - off, yy); hctx.lineTo(540 - off, yy); hctx.stroke();
        }
        hctx.strokeStyle = "#121318"; hctx.lineWidth = 24;
        hctx.beginPath(); hctx.ellipse(260, 178, R * (0.48 + 0.52 * Math.abs(Math.cos(yaw))), R, 0, 0, Math.PI * 2); hctx.stroke();
        hctx.strokeStyle = "#c82820"; hctx.lineWidth = 3.5;
        hctx.beginPath(); hctx.ellipse(260, 178, R * (0.48 + 0.52 * Math.abs(Math.cos(yaw))), R, 0, 0, Math.PI * 2); hctx.stroke();
        hctx.fillStyle = fgCol; hctx.beginPath(); hctx.arc(260, 178, 12, 0, Math.PI * 2); hctx.fill();
      } else if (mode === "games") {
        // 3D Rotating Glowing Game-Engine Core (nested octahedron + cube!)
        hctx.strokeStyle = isLight ? "rgba(20,20,22,0.34)" : "rgba(245,244,240,0.32)"; hctx.lineWidth = 1.6;
        hctx.beginPath();
        cubeEdg.forEach(([a,b]) => {
          const p0 = r3(cubePts[a][0]*72, cubePts[a][1]*72, cubePts[a][2]*72);
          const p1 = r3(cubePts[b][0]*72, cubePts[b][1]*72, cubePts[b][2]*72);
          hctx.moveTo(p0.x, p0.y); hctx.lineTo(p1.x, p1.y);
        });
        hctx.stroke();
        hctx.strokeStyle = "#c82820"; hctx.lineWidth = 2.6;
        hctx.beginPath();
        octEdg.forEach(([a,b]) => {
          const p0 = r3(octPts[a][0]*56, octPts[a][1]*56, octPts[a][2]*56);
          const p1 = r3(octPts[b][0]*56, octPts[b][1]*56, octPts[b][2]*56);
          hctx.moveTo(p0.x, p0.y); hctx.lineTo(p1.x, p1.y);
        });
        hctx.stroke();
      } else {
        // 3D Connected Campus Leadership Constellation Sphere
        const projN = netNodes.map(([nx,ny,nz]) => r3(nx, ny, nz));
        hctx.strokeStyle = "rgba(200,40,32,0.42)"; hctx.lineWidth = 1.2;
        hctx.beginPath();
        for (let i = 0; i < projN.length; i++) {
          for (let j = i + 1; j < projN.length; j++) {
            const d = Math.hypot(netNodes[i][0]-netNodes[j][0], netNodes[i][1]-netNodes[j][1], netNodes[i][2]-netNodes[j][2]);
            if (d < 88) { hctx.moveTo(projN[i].x, projN[i].y); hctx.lineTo(projN[j].x, projN[j].y); }
          }
        }
        hctx.stroke();
        projN.forEach(p => {
          hctx.fillStyle = p.z < 0 ? "#c82820" : fgCol;
          hctx.beginPath(); hctx.arc(p.x, p.y, 4.5 * p.s, 0, Math.PI * 2); hctx.fill();
        });
      }
      hsRaf = requestAnimationFrame(drawHobby3D);
    };
    const wakeHobby = () => { if (hsInView && !document.hidden && !hsRaf) hsRaf = requestAnimationFrame(drawHobby3D); };
    new IntersectionObserver(es => {
      hsInView = es.some(e => e.isIntersecting);
      wakeHobby();
    }, { rootMargin: "120px 0px" }).observe(hsC);
    document.addEventListener("visibilitychange", wakeHobby);
  }
})();

// ================= CREATIVE LAB LIVE PREVIEWS (30 — CRIMSON EDITION) =================
(function labThumbs() {
  const RED = "#c82820";
  const g = id => { const el = document.getElementById(id); return el ? el.getContext("2d") : null; };
  const bdX = g("thBuilder"), mkX = g("thMonk"), grX = g("thGear"), aeX = g("thAero"), drX = g("thDrift"), swX = g("thSwing"), huX = g("thHud"), coX = g("thCompass");
  const botX = g("thBots"), cardX = g("thCard"), rotX = g("thRotor"), clothX = g("thCloth"), dialX = g("thDial"), togX = g("thToggle"), strX = g("thStrings"), keyX = g("thKeys"), masX = g("thMascot"), buX = g("thBust"), brX = g("thBrick"), prX = g("thPrompt"), glX = g("thGlass"), moX = g("thMorph"), caX = g("thCaustics"), rX = g("thRag"), sX = g("thShader"), lX = g("thLattice"), kX = g("thPucks"), gaX = g("thGame"), liqX = g("thLiquid"), plX = g("thPlasma"), tyX = g("thType");
  const pucks = [{x:140,y:170,vx:1,vy:0.7,r:30,c:"#f5f4f0"},{x:255,y:140,vx:-0.9,vy:0.8,r:38,c:RED},{x:350,y:215,vx:-0.8,vy:-0.7,r:24,c:"#5a5a56"},{x:195,y:245,vx:0.7,vy:-0.8,r:26,c:"#8c8a82"}];
  // Live pointer state for EVERY Lab canvas card so all 31 studies react directly to cursor!
  const PTR = {};
  const watchIds = ["thBots","thCard","thRotor","thCloth","thDial","thToggle","thStrings","thKeys","thMascot","thBust","thBrick","thPrompt","thGlass","thMorph","thCaustics","thRag","thShader","thLattice","thPucks","thGame","thLiquid","thPlasma","thType"];
  watchIds.forEach(id => {
    PTR[id] = { hov: 0, mx: 0, my: 0, smx: 0, smy: 0 };
    const el = document.getElementById(id);
    const link = el && el.closest("a");
    if (!link) return;
    link.addEventListener("pointerenter", () => { PTR[id].hov = 1; });
    link.addEventListener("pointerleave", () => { PTR[id].hov = 0; PTR[id].mx = 0; PTR[id].my = 0; });
    link.addEventListener("pointermove", e => {
      const r = link.getBoundingClientRect();
      PTR[id].mx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      PTR[id].my = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    }, { passive: true });
  });
  const stepP = id => { const p = PTR[id]; p.smx += (p.mx - p.smx) * 0.14; p.smy += (p.my - p.smy) * 0.14; return p; };
  // Strict IntersectionObserver gating: ZERO lab canvas repaints when scrolled away or tab hidden!
  const visibleCanvases = new Set();
  const labSec = document.getElementById("lab");
  let labInView = false, labRaf = 0;
  const wakeLab = () => {
    if (labInView && visibleCanvases.size > 0 && !document.hidden && !labRaf) labRaf = requestAnimationFrame(render);
  };
  if (labSec) {
    new IntersectionObserver(es => {
      labInView = es.some(e => e.isIntersecting);
      wakeLab();
    }, { rootMargin: "140px 0px" }).observe(labSec);
  }
  const cardObs = new IntersectionObserver(es => {
    es.forEach(e => {
      const id = e.target.id;
      if (e.isIntersecting) visibleCanvases.add(id);
      else visibleCanvases.delete(id);
    });
    wakeLab();
  }, { rootMargin: "120px 0px" });
  watchIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) cardObs.observe(el);
  });
  document.addEventListener("visibilitychange", wakeLab);

  let t = 0, lastLabDraw = 0;

  function render(nowMs) {
    labRaf = 0;
    if (document.hidden || !labInView || !visibleCanvases.size || document.documentElement.classList.contains("wt-under")) return;
    // Smooth 30fps cap for background bento previews keeps GPU cool & quiet while staying lively
    if (nowMs && nowMs - lastLabDraw < 32) { labRaf = requestAnimationFrame(render); return; }
    lastLabDraw = nowMs || performance.now();
    t += 0.032;

    // Worlds cards render lazily in worlds-live.js; ONLY visible lab preview canvases repaint below!
    if (visibleCanvases.has("thBots") && botX) {
    // 3D Bots (matte graphite + eyes track cursor!)
    const pBot = stepP("thBots");
    botX.fillStyle = "#111113"; botX.fillRect(0,0,480,360);
    const bhG = botX.createRadialGradient(240 + pBot.smx*28,210 + pBot.smy*22,12,240,210,165); bhG.addColorStop(0,pBot.hov?"rgba(220,58,42,0.18)":"rgba(255,255,255,0.08)"); bhG.addColorStop(1,"rgba(17,17,19,0)");
    botX.fillStyle = bhG; botX.fillRect(0,0,480,360);
    const bob = Math.sin(t*(pBot.hov?3.8:2.1))*(pBot.hov?9:6);
    botX.fillStyle = "rgba(0,0,0,0.5)"; botX.beginPath(); botX.ellipse(240,290,68,12,0,0,Math.PI*2); botX.fill();
    botX.strokeStyle = "#8c8c90"; botX.lineWidth = 4; botX.beginPath(); botX.moveTo(240,108+bob); botX.lineTo(240+pBot.smx*10,80+bob); botX.stroke();
    botX.fillStyle = RED; botX.beginPath(); botX.arc(240+pBot.smx*10,78+bob,10,0,Math.PI*2); botX.fill();
    const hg = botX.createRadialGradient(212,124+bob,12,240,160+bob,92); hg.addColorStop(0,"#f5f4f0"); hg.addColorStop(0.55,"#b5b4b0"); hg.addColorStop(1,"#3a3a3d");
    botX.fillStyle = hg; botX.beginPath(); botX.roundRect(172,106+bob,136,104,34); botX.fill();
    botX.fillStyle = "#0b0b0e"; botX.beginPath(); botX.roundRect(188,124+bob,104,68,22); botX.fill();
    const lk = pBot.hov ? pBot.smx*20 : Math.sin(t*1.1)*9, ly = pBot.hov ? pBot.smy*10 : 0, bh = Math.sin(t*0.9)>0.96?3:20;
    botX.fillStyle = "#fff"; botX.beginPath(); botX.roundRect(210+lk,158+bob+ly-bh/2,13,bh,6); botX.roundRect(257+lk,158+bob+ly-bh/2,13,bh,6); botX.fill();
    botX.fillStyle = hg; botX.beginPath(); botX.roundRect(198,212+bob,84,60,24); botX.fill();
    }

    if (visibleCanvases.has("thCard") && cardX) {
    // Foil Card (tilts & sweeps sheen toward cursor!)
    const pCrd = stepP("thCard");
    cardX.fillStyle = "#111113"; cardX.fillRect(0,0,480,360);
    cardX.save(); cardX.translate(240+pCrd.smx*14,180+pCrd.smy*10); cardX.rotate(pCrd.hov ? pCrd.smx*0.20 : Math.sin(t*0.8)*0.08);
    const cg = cardX.createLinearGradient(-130,-80,130,80); cg.addColorStop(0,"#222226"); cg.addColorStop(0.5,"#111113"); cg.addColorStop(1,"#2a0a06");
    cardX.fillStyle = cg; cardX.beginPath(); cardX.roundRect(-130,-82,260,164,18); cardX.fill();
    cardX.strokeStyle = pCrd.hov ? "rgba(245,183,49,0.52)" : "rgba(255,255,255,0.2)"; cardX.lineWidth = 1.5; cardX.stroke();
    cardX.fillStyle = RED; cardX.beginPath(); cardX.moveTo(130,42); cardX.lineTo(130,82); cardX.lineTo(90,82); cardX.closePath(); cardX.fill();
    const sx = pCrd.hov ? pCrd.smx*140 : Math.sin(t*1.3)*110;
    const fg = cardX.createLinearGradient(sx-45,-82,sx+45,82); fg.addColorStop(0,"rgba(255,40,0,0)"); fg.addColorStop(0.5,pCrd.hov?"rgba(255,130,70,0.68)":"rgba(255,90,50,0.42)"); fg.addColorStop(1,"rgba(255,40,0,0)");
    cardX.fillStyle = fg; cardX.beginPath(); cardX.roundRect(-130,-82,260,164,18); cardX.fill();
    cardX.fillStyle = "#f5f4f0"; cardX.font = '800 32px "Barlow Condensed",sans-serif'; cardX.fillText("MW", -104, -36);
    cardX.fillStyle = RED; cardX.font = 'italic 700 22px "Playfair Display",serif'; cardX.fillText("Waleed", -104, 46);
    cardX.restore();
    }

    if (visibleCanvases.has("thRotor") && rotX) {
    // Liquid Rotor (turbo spin on hover!)
    const pRot = stepP("thRotor");
    rotX.fillStyle = "#101012"; rotX.fillRect(0,0,480,360);
    rotX.save(); rotX.translate(240,180); rotX.rotate(t*(pRot.hov?4.2:1.4)+pRot.smx*1.6);
    for (let i=0; i<6; i++) {
      rotX.rotate(Math.PI/3);
      const rg = rotX.createLinearGradient(0,0,96,36); rg.addColorStop(0,"#1c1c20"); rg.addColorStop(0.6,pRot.hov?"#d93829":"#9a241e"); rg.addColorStop(1,"#e6e8ed");
      rotX.fillStyle = rg; rotX.beginPath(); rotX.ellipse(54, 16, 56, 20, 0.35, 0, Math.PI*2); rotX.fill();
    }
    rotX.fillStyle = "#141416"; rotX.beginPath(); rotX.arc(0,0,28,0,Math.PI*2); rotX.fill();
    rotX.strokeStyle = "rgba(255,255,255,0.28)"; rotX.lineWidth = 2; rotX.stroke();
    rotX.restore();
    }

    if (visibleCanvases.has("thCloth") && clothX) {
    // Cloth Poster (ripples toward pointer!)
    const pCl = stepP("thCloth");
    clothX.fillStyle = "#111113"; clothX.fillRect(0,0,480,360);
    const clAmp = pCl.hov ? 20 : 9, clPh = t*(pCl.hov?4.2:2.4);
    const clg = clothX.createLinearGradient(112,66,368,286);
    clg.addColorStop(0,"#f5f4f0"); clg.addColorStop(0.35,"#cac8c2"); clg.addColorStop(0.65,"#f8f7f3"); clg.addColorStop(1,"#8f8d88");
    clothX.fillStyle = clg; clothX.beginPath(); clothX.moveTo(116,68); clothX.lineTo(364,68);
    for (let y=68; y<=286; y+=8) clothX.lineTo(364+Math.sin(y*0.03+clPh)*clAmp+pCl.smx*14, y);
    for (let x=364; x>=116; x-=8) clothX.lineTo(x, 286+Math.sin(x*0.035+clPh)*clAmp+pCl.smy*12);
    clothX.closePath(); clothX.fill();
    clothX.fillStyle = "#111113"; clothX.font = '800 72px "Barlow Condensed",sans-serif'; clothX.textAlign = "center"; clothX.textBaseline = "middle";
    clothX.fillText("MWF", 240+Math.sin(clPh)*5+pCl.smx*8, 174+pCl.smy*6);
    clothX.fillStyle = RED; clothX.beginPath(); clothX.arc(316+pCl.smx*6, 232+pCl.smy*6, 11, 0, Math.PI*2); clothX.fill();
    }

    if (visibleCanvases.has("thDial") && dialX) {
    // Rotary Dial (tracks cursor angle directly!)
    const pDl = stepP("thDial");
    dialX.fillStyle = "#101012"; dialX.fillRect(0,0,480,360);
    const da = pDl.hov ? Math.max(-1.85, Math.min(1.85, pDl.smx*2.1)) : Math.sin(t*0.9)*1.1;
    for (let i=0;i<=18;i++){ const a=(i/18)*4.5-3.82, on=a<=da-1.5; dialX.strokeStyle=on?RED:"rgba(255,255,255,0.16)"; dialX.lineWidth=on?2.8:1.6; dialX.beginPath(); dialX.moveTo(240+Math.cos(a)*102,180+Math.sin(a)*102); dialX.lineTo(240+Math.cos(a)*114,180+Math.sin(a)*114); dialX.stroke(); }
    const dg = dialX.createRadialGradient(220,160,8,240,180,88); dg.addColorStop(0,"#38383d"); dg.addColorStop(1,"#161618");
    dialX.fillStyle = dg; dialX.beginPath(); dialX.arc(240,180,84,0,Math.PI*2); dialX.fill();
    dialX.save(); dialX.translate(240,180); dialX.rotate(da); dialX.fillStyle = RED; dialX.beginPath(); dialX.roundRect(-3,-76,6,20,3); dialX.fill(); dialX.restore();
    }

    if (visibleCanvases.has("thToggle") && togX) {
    // Impossible Toggle (flips immediately on hover!)
    const pTg = stepP("thToggle");
    togX.fillStyle = "#111113"; togX.fillRect(0,0,480,360);
    const on = pTg.hov ? pTg.smx >= -0.1 : Math.sin(t*1.1)>0.2, peek = on?26:-14;
    togX.fillStyle = "#d4d3cf"; togX.beginPath(); togX.roundRect(272,108-peek,56,56,26); togX.fill();
    togX.fillStyle = "#111"; togX.beginPath(); togX.arc(290,126-peek,3.5,0,Math.PI*2); togX.arc(310,126-peek,3.5,0,Math.PI*2); togX.fill();
    togX.fillStyle = on?RED:"#242428"; togX.beginPath(); togX.roundRect(130,134,220,92,46); togX.fill();
    togX.fillStyle = "#f5f4f0"; togX.beginPath(); togX.arc(on?304:176,180,35,0,Math.PI*2); togX.fill();
    }

    if (visibleCanvases.has("thStrings") && strX) {
    // Pluck Strings (strums straight toward pointer!)
    const pSt = stepP("thStrings");
    strX.fillStyle = "#111113"; strX.fillRect(0,0,480,360);
    for (let i=0;i<6;i++){
      const sy=80+i*40;
      const dist = Math.abs((sy/360 - 0.5)*2 - pSt.smy);
      const pull = pSt.hov ? Math.max(0, 1 - dist*1.8) * 38 : 0;
      const bend = Math.sin(t*(pSt.hov?9:2.6)+i*0.9)*(14+pull)*(i%2?1:-0.75) + (pSt.hov ? pSt.smy*18*(1-dist*0.5) : 0);
      strX.strokeStyle=i===2||pull>10?RED:"rgba(244,243,239,0.28)"; strX.lineWidth=i===2||pull>10?2.8:1.5;
      strX.beginPath(); strX.moveTo(60,sy); strX.quadraticCurveTo(240+pSt.smx*80,sy+bend,420,sy); strX.stroke();
    }
    }

    if (visibleCanvases.has("thKeys") && keyX) {
    // Tactile Keys (cursor highlights & presses matching key!)
    const pKy = stepP("thKeys");
    keyX.fillStyle = "#111113"; keyX.fillRect(0,0,480,360);
    const hovIdx = pKy.hov ? Math.min(2,Math.max(0,Math.floor((pKy.smy+1)*1.5)))*3 + Math.min(2,Math.max(0,Math.floor((pKy.smx+1)*1.5))) : Math.floor(t*1.4)%9;
    for (let i=0;i<9;i++){ const kx=128+(i%3)*78, ky=72+Math.floor(i/3)*74, down=i===hovIdx?6:0; keyX.fillStyle="#0a0a0b"; keyX.beginPath(); keyX.roundRect(kx,ky+8,66,62,13); keyX.fill(); keyX.fillStyle=i===hovIdx?RED:"#2a2a2e"; keyX.beginPath(); keyX.roundRect(kx,ky+down,66,60,13); keyX.fill(); }
    }

    if (visibleCanvases.has("thMascot") && masX) {
    // Companion Toys (all 5 toys track pointer!)
    const pMs = stepP("thMascot");
    masX.fillStyle = "#111113"; masX.fillRect(0,0,480,360);
    [[118,125,"#f4f3ef"],[240,120,"#e8a855"],[362,125,"#9b7df2"],[178,242,"#52c496"],[302,242,"#ef7b45"]].forEach(([x,y,c],i)=>{ const by=y+Math.sin(t*(pMs.hov?3.6:1.7)+i*1.1)*(pMs.hov?12:7); masX.fillStyle=c; masX.beginPath(); masX.ellipse(x,by,40,38,0,0,Math.PI*2); masX.fill(); const ex=pMs.hov?pMs.smx*11:Math.sin(t)*4, ey=pMs.hov?pMs.smy*7:0; masX.fillStyle="#111"; masX.beginPath(); masX.roundRect(x-12+ex,by-8+ey,7,15,3.5); masX.roundRect(x+5+ex,by-8+ey,7,15,3.5); masX.fill(); });
    }

    if (visibleCanvases.has("thBust") && buX) {
    // Nebula Orb (glow follows pointer!)
    const pOb = stepP("thBust");
    buX.fillStyle = "#101012"; buX.fillRect(0,0,480,360);
    const orbG = buX.createRadialGradient(215+(pOb.hov?pOb.smx*58:Math.sin(t)*18),145+(pOb.hov?pOb.smy*48:Math.cos(t)*10),12,240,180,108); orbG.addColorStop(0,"rgba(255,248,242,0.95)"); orbG.addColorStop(0.38,"rgba(218,74,62,0.58)"); orbG.addColorStop(0.75,"rgba(62,62,74,0.62)"); orbG.addColorStop(1,"rgba(16,16,18,0)");
    buX.fillStyle = orbG; buX.beginPath(); buX.arc(240,180,108+(pOb.hov?8:0),0,Math.PI*2); buX.fill();
    buX.strokeStyle = pOb.hov?"rgba(245,183,49,0.45)":"rgba(255,255,255,0.22)"; buX.lineWidth = 1.6; buX.beginPath(); buX.arc(240,180,96,0,Math.PI*2); buX.stroke();
    }

    if (visibleCanvases.has("thBrick") && brX) {
    // Brickify (ripple centered on pointer!)
    const pBr = stepP("thBrick");
    brX.fillStyle = "#111113"; brX.fillRect(0,0,480,360);
    for (let y=0;y<12;y++) for (let x=0;x<16;x++){ const d=pBr.hov?Math.hypot((x/15-0.5)*2-pBr.smx,(y/11-0.5)*2-pBr.smy):0; const w=pBr.hov?0.5+0.5*Math.sin(d*5-t*5.5):0.5+0.5*Math.sin(x*0.42+t*1.2)*Math.cos(y*0.42-t*0.8); brX.fillStyle=w>0.65?RED:w>0.35?"#f5f4f0":"#2a2a2e"; brX.fillRect(48+x*24+1,36+y*24+1,22,22); }
    }

    if (visibleCanvases.has("thPrompt") && prX) {
    // Type Poster (crimson sun follows pointer!)
    const pPr = stepP("thPrompt");
    prX.fillStyle = "#111113"; prX.fillRect(0,0,480,360);
    prX.fillStyle = "#f5f4f0"; prX.fillRect(92,34,296,292);
    prX.fillStyle = RED; prX.beginPath(); prX.arc(240+(pPr.hov?pPr.smx*58:Math.sin(t)*28),175+(pPr.hov?pPr.smy*40:0),pPr.hov?66:58,0,Math.PI*2); prX.fill();
    prX.fillStyle = "#111"; prX.fillRect(114,58,140,14); prX.font = '800 38px "Barlow Condensed",sans-serif'; prX.fillText("MWF",114,300);
    }

    if (visibleCanvases.has("thGlass") && glX) {
    // Liquid Glass OS (refracts cursor light!)
    const pGl = stepP("thGlass");
    glX.fillStyle = "#111113"; glX.fillRect(0,0,480,360);
    glX.strokeStyle = "rgba(255,255,255,0.1)"; for(let x=0;x<480;x+=36){glX.beginPath();glX.moveTo(x,0);glX.lineTo(x,360);glX.stroke();}
    glX.fillStyle = RED; glX.beginPath(); glX.arc(200+(pGl.hov?pGl.smx*92:Math.sin(t)*30),165+(pGl.hov?pGl.smy*55:0),72,0,Math.PI*2); glX.fill();
    glX.fillStyle = "rgba(255,255,255,0.14)"; glX.strokeStyle = pGl.hov?"rgba(245,183,49,0.52)":"rgba(255,255,255,0.32)"; glX.beginPath(); glX.roundRect(120+pGl.smx*10,98+pGl.smy*8,240,164,22); glX.fill(); glX.stroke();
    }

    if (visibleCanvases.has("thMorph") && moX) {
    // Morph 3D (rotates with cursor!)
    const pMo = stepP("thMorph");
    moX.fillStyle = "#111113"; moX.fillRect(0,0,480,360);
    const ry = t*(pMo.hov?1.6:0.6) + pMo.smx*2.2;
    for (let i=0;i<160;i++){ const a=(i/160)*Math.PI*2, r=74+28*Math.cos(3*a)+(pMo.hov?14:0), px=r*Math.cos(2*a), py=r*Math.sin(2*a)+pMo.smy*18, pz=42*Math.sin(3*a), x1=px*Math.cos(ry)-pz*Math.sin(ry), z1=px*Math.sin(ry)+pz*Math.cos(ry), k=320/(320+z1+120); moX.fillStyle=i%3===0?RED:"rgba(244,243,239,0.78)"; moX.fillRect(240+x1*k,180+py*k,3*k,3*k); }
    }

    if (visibleCanvases.has("thCaustics") && caX) {
    // Caustics (intensifies on hover!)
    const pCa = stepP("thCaustics");
    caX.fillStyle = "#111113"; caX.fillRect(0,0,480,360); caX.strokeStyle = pCa.hov?"rgba(255,110,55,0.72)":"rgba(255,60,30,0.42)"; caX.lineWidth = pCa.hov?2.4:2;
    for(let r=0;r<6;r++){ caX.beginPath(); for(let x=0;x<=480;x+=14){ const y=180+pCa.smy*24+Math.sin(x*0.02+t*(pCa.hov?2.8:1.4)+r*0.9)*46+Math.cos(x*0.032-t+pCa.smx*2+r*1.3)*28; x?caX.lineTo(x,y):caX.moveTo(x,y);} caX.stroke(); }
    }

    if (visibleCanvases.has("thRag") && rX) {
    // RAG (pulls hub toward cursor!)
    const pRg = stepP("thRag");
    rX.fillStyle = "#111113"; rX.fillRect(0,0,480,360);
    const ns=[[88,180],[195+pRg.smx*28,112+pRg.smy*20],[250,240],[342,126],[402,190]];
    [[0,1],[0,2],[1,3],[2,3],[3,4],[2,4]].forEach(([a,b],i)=>{ rX.strokeStyle=pRg.hov?"rgba(245,183,49,0.34)":"rgba(255,255,255,0.16)"; rX.lineWidth=1.5; rX.beginPath(); rX.moveTo(ns[a][0],ns[a][1]); rX.lineTo(ns[b][0],ns[b][1]); rX.stroke(); const p=(t*(pRg.hov?0.85:0.35)+i*0.22)%1; rX.fillStyle=RED; rX.beginPath(); rX.arc(ns[a][0]+(ns[b][0]-ns[a][0])*p,ns[a][1]+(ns[b][1]-ns[a][1])*p,pRg.hov?4.2:3.4,0,Math.PI*2); rX.fill(); });
    ns.forEach(([x,y],i)=>{ rX.fillStyle=i===1?RED:"#f5f4f0"; rX.beginPath(); rX.arc(x,y,i===1&&pRg.hov?9:7,0,Math.PI*2); rX.fill(); });
    }

    if (visibleCanvases.has("thShader") && sX) {
    // Nebula
    const pSh = stepP("thShader");
    sX.fillStyle = "#111113"; sX.fillRect(0,0,480,360);
    for(let k=0;k<10;k++){ sX.strokeStyle=`rgba(255,${pSh.hov?96:48},18,${0.10+k*0.045})`; sX.lineWidth=pSh.hov?1.8:1.4; sX.beginPath(); for(let x=0;x<=480;x+=12){ const y=180+pSh.smy*22+Math.sin(x*0.012+t*(pSh.hov?2.5:1)+pSh.smx*2+k*0.38)*(46+k*4)*Math.sin(x/480*Math.PI); x?sX.lineTo(x,y):sX.moveTo(x,y);} sX.stroke(); }
    }

    if (visibleCanvases.has("thLattice") && lX) {
    // Lattice
    const pLt = stepP("thLattice");
    lX.fillStyle = "#111113"; lX.fillRect(0,0,480,360);
    for(let l=0;l<4;l++){ lX.strokeStyle=l===0?RED:`rgba(244,243,239,${0.4-l*0.08})`; lX.lineWidth=pLt.hov?1.8:1.4; lX.beginPath(); for(let i=0;i<=16;i++){ const a=(i/16)*Math.PI*2+t*(l%2?-0.25:0.25)*(pLt.hov?2.4:1)+pLt.smx*0.8, r=(i%2?54:118)-l*14; i?lX.lineTo(240+Math.cos(a)*r,180+Math.sin(a)*r*0.88):lX.moveTo(240+Math.cos(a)*r,180+Math.sin(a)*r*0.88);} lX.stroke(); }
    }

    if (visibleCanvases.has("thPucks") && kX) {
    // Pucks (speed up & scatter from cursor!)
    const pPk = stepP("thPucks");
    kX.fillStyle = "#111113"; kX.fillRect(0,0,480,360);
    const pmx = 240+pPk.smx*180, pmy = 180+pPk.smy*140;
    pucks.forEach(p=>{
      if(pPk.hov){ const dx=p.x-pmx, dy=p.y-pmy, d=Math.hypot(dx,dy); if(d<110&&d>1){ p.vx+=dx/d*0.18; p.vy+=dy/d*0.18; } }
      p.x+=p.vx*(pPk.hov?1.35:1); p.y+=p.vy*(pPk.hov?1.35:1);
      const sp=Math.hypot(p.vx,p.vy); if(sp>3.2){ p.vx*=0.92; p.vy*=0.92; }
      if(p.x<p.r+16||p.x>464-p.r) p.vx*=-1; if(p.y<p.r+16||p.y>344-p.r) p.vy*=-1;
      const gr=kX.createRadialGradient(p.x-p.r*0.3,p.y-p.r*0.3,4,p.x,p.y,p.r); gr.addColorStop(0,p.c); gr.addColorStop(1,"#1e1e20"); kX.fillStyle=gr; kX.beginPath(); kX.arc(p.x,p.y,p.r,0,Math.PI*2); kX.fill();
    });
    }

    if (visibleCanvases.has("thGame") && gaX) {
    // Runner (paddle tracks cursor!)
    const pGm = stepP("thGame");
    gaX.fillStyle = "#111113"; gaX.fillRect(0,0,480,360); gaX.strokeStyle="rgba(255,40,0,0.2)";
    for(let i=-5;i<=5;i++){ gaX.beginPath(); gaX.moveTo(240+i*20,120); gaX.lineTo(240+i*95,360); gaX.stroke(); }
    gaX.fillStyle=RED; gaX.beginPath(); gaX.arc(240+Math.sin(t*(pGm.hov?2.2:1.1))*105,165+Math.cos(t*1.4)*32,10,0,Math.PI*2); gaX.fill();
    gaX.fillStyle="#f5f4f0"; gaX.beginPath(); gaX.roundRect(240+(pGm.hov?pGm.smx*150:Math.sin(t*0.9)*90)-42,300,84,12,6); gaX.fill();
    }

    if (visibleCanvases.has("thLiquid") && liqX) {
    // Liquid
    const pLq = stepP("thLiquid");
    liqX.fillStyle = "#111113"; liqX.fillRect(0,0,480,360);
    const x1=185+(pLq.hov?pLq.smx*48:Math.sin(t*0.8)*44), x2=295-(pLq.hov?pLq.smx*48:Math.sin(t*0.8)*44);
    liqX.strokeStyle="rgba(255,40,0,0.5)"; liqX.lineWidth=Math.max(8,36-Math.abs(x2-x1)*0.14); liqX.beginPath(); liqX.moveTo(x1,180); liqX.lineTo(x2,180); liqX.stroke();
    [[x1,180,46,RED],[x2,180,52,"#f5f4f0"],[240,180+(pLq.hov?pLq.smy*52:Math.cos(t*1.1)*48),28,"#525256"]].forEach(([x,y,r,c])=>{ liqX.fillStyle=c; liqX.beginPath(); liqX.arc(x,y,r,0,Math.PI*2); liqX.fill(); });
    }

    if (visibleCanvases.has("thPlasma") && plX) {
    // Plasma (trails follow cursor!)
    const pPl = stepP("thPlasma");
    plX.fillStyle="rgba(17,17,19,0.22)"; plX.fillRect(0,0,480,360);
    for(let i=0;i<6;i++){ const px=pPl.hov?240+pPl.smx*150+Math.sin(t*3-i*0.4)*32:240+Math.sin(t-i*0.22)*125, py=pPl.hov?180+pPl.smy*110+Math.cos(t*2.6-i*0.4)*26:180+Math.sin(t*2-i*0.35)*62, rg=plX.createRadialGradient(px,py,2,px,py,64-i*6); rg.addColorStop(0,"rgba(255,70,35,0.48)"); rg.addColorStop(1,"rgba(17,17,19,0)"); plX.fillStyle=rg; plX.beginPath(); plX.arc(px,py,64-i*6,0,Math.PI*2); plX.fill(); }
    }

    if (visibleCanvases.has("thType") && tyX) {
    // Type (extrudes & tilts toward cursor!)
    const pTy = stepP("thType");
    tyX.fillStyle="#111113"; tyX.fillRect(0,0,480,360); tyX.font='800 96px "Barlow Condensed",sans-serif'; tyX.textAlign="center"; tyX.textBaseline="middle";
    [..."MW"].forEach((ch,i)=>{ const gx=194+i*92+pTy.smx*18, gy=180+Math.sin(t*1.5+i*1.1)*(pTy.hov?8:18)+pTy.smy*14; tyX.strokeStyle=pTy.hov?"rgba(245,183,49,0.68)":"rgba(255,40,0,0.45)"; tyX.lineWidth=2.2; tyX.strokeText(ch,gx+(pTy.hov?pTy.smx*18:10),gy+(pTy.hov?pTy.smy*14:10)); tyX.fillStyle="#f5f4f0"; tyX.fillText(ch,gx,gy); });
    }

    labRaf = requestAnimationFrame(render);
  }
  wakeLab();
})();

// ================= FLOATING FROSTED HEADER ON SCROLL + ACTIVE QUICK-LINK =================
(function floatingHeader() {
  const hdr = document.getElementById("siteHeader");
  if (!hdr) return;
  const links = [...hdr.querySelectorAll(".ln-quick-links a[data-sec]")];
  const secs = links.map(a => ({ a, el: document.getElementById(a.dataset.sec) })).filter(x => x.el);
  const sync = () => {
    hdr.classList.toggle("is-scrolled", scrollY > 48);
    const probe = scrollY + innerHeight * 0.35;
    let active = null;
    for (const s of secs) {
      if (s.el.offsetTop <= probe) active = s;
    }
    links.forEach(a => a.classList.toggle("active", Boolean(active && a === active.a)));
  };
  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync, { passive: true });
  sync();
})();

// ================= LIGHTWEIGHT LENIS INERTIA SMOOTH SCROLL (auto-pauses inside portals/modals/menu) =================
(function initSmoothScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const bootLenis = () => {
    if (typeof window.Lenis !== "function") return;
    const lenis = new window.Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.0,
    });
    window.__lenis = lenis;
    const syncPause = () => {
      const locked = document.documentElement.classList.contains("wt-under")
        || document.body.classList.contains("menu-open")
        || !document.getElementById("modalBackdrop")?.hidden;
      if (locked) lenis.stop(); else lenis.start();
    };
    const mo = new MutationObserver(syncPause);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    const mb = document.getElementById("modalBackdrop");
    if (mb) mo.observe(mb, { attributes: true, attributeFilter: ["hidden"] });
    function raf(time) {
      if (!document.hidden && !document.documentElement.classList.contains("wt-under")) lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  };
  if (typeof window.Lenis === "function") bootLenis();
  else addEventListener("load", bootLenis, { once: true });
})();

// ================= CLEAN ADDRESS BAR (drop ugly #work / #lab / #worlds hashtags on wello.studio) =================
(function cleanHashUrl() {
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute("href");
    if (!h || h === "#") return;
    const target = document.querySelector(h);
    if (!target) return;
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.05 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
  });
  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) {
      setTimeout(() => {
        t.scrollIntoView({ behavior: "auto", block: "start" });
        try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
      }, 120);
    }
  }
})();
