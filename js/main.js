/* Landing page behaviour. */
(function () {
  "use strict";

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const session = window.PFAuth ? window.PFAuth.getSession() : null;

  /* ---------- nav ---------- */
  const nav = $(".nav");
  const burger = $(".burger");
  const links = $("#navLinks");
  function onScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeMenu() { if (links) { links.classList.remove("open"); } if (burger) burger.setAttribute("aria-expanded", "false"); }
  if (burger && links) {
    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", links).forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  }

  if (session) {
    $$("[data-auth='login']").forEach((a) => { a.textContent = "Open studio"; a.href = "app.html"; });
    $$("[data-auth='signup']").forEach((a) => { a.hidden = true; });
  }

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- reveal on scroll ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- hero composer ---------- */
  const form = $("#composer");
  if (form && window.PFComposer) {
    window.PFComposer.mount(form, {
      type: true,
      onSubmit(draft) {
        if (window.PFDraft) window.PFDraft.save(draft);
        window.location.href = session ? "app.html" : "signup.html";
      }
    });
  }

  /* ---------- 3D stages ---------- */
  function startStage(canvas, shape, palette) {
    if (!canvas || !window.PFStage) return null;
    const holder = canvas.closest(".stage, .stage-card");
    const st = window.PFStage.create(canvas, { shape: shape, palette: palette });
    if (holder) holder.classList.add(st ? "ready" : "no-webgl");
    return st;
  }
  startStage($("#heroCanvas"), "torusKnot", "aurora");

  /* ---------- floating connector lanes (right to left) ---------- */
  const ROT = [-6, 4, -3, 6, -5, 3, 5, -4];
  const YOFF = [0, 18, -10, 26, 6, -16, 22, -6];
  const LANES = [
    { offset: 0, speed: 44 },
    { offset: 6, speed: 58 },
    { offset: 11, speed: 38 }
  ];

  function makeTile(item, k, li) {
    const el = document.createElement("div");
    el.className = "tile";
    el.style.setProperty("--r", ROT[(k + li * 3) % ROT.length] + "deg");
    el.style.setProperty("--y", YOFF[(k * 3 + li) % YOFF.length] + "px");
    el.style.setProperty("--d", "-" + ((k * 0.9 + li * 1.7) % 6).toFixed(2) + "s");
    const img = new Image();
    img.src = item.logo; img.alt = ""; img.width = 48; img.height = 48; img.draggable = false;
    const label = document.createElement("span");
    label.textContent = item.name;
    el.title = item.name;
    el.appendChild(img); el.appendChild(label);
    return el;
  }

  function buildLanes() {
    const root = $("#lanes");
    const items = window.PF_CONNECTORS;
    if (!root || !items) return;
    root.textContent = "";
    LANES.forEach((ln, li) => {
      const lane = document.createElement("div");
      lane.className = "lane";
      lane.dataset.speed = String(ln.speed);
      lane.style.setProperty("--li", String(li));
      for (let copy = 0; copy < 2; copy++) {
        const set = document.createElement("div");
        set.className = "set";
        if (copy === 1) set.setAttribute("aria-hidden", "true");
        for (let rep = 0; rep < 2; rep++) {
          for (let i = 0; i < items.length; i++) {
            set.appendChild(makeTile(items[(i + ln.offset) % items.length], i + rep * items.length, li));
          }
        }
        lane.appendChild(set);
      }
      root.appendChild(lane);
    });
    setDurations();
  }

  function setDurations() {
    $$("#lanes .lane").forEach((lane) => {
      const w = lane.firstElementChild.getBoundingClientRect().width;
      const speed = parseFloat(lane.dataset.speed) || 40;
      if (w > 0) lane.style.setProperty("--dur", (w / speed).toFixed(1) + "s");
    });
  }

  buildLanes();
  let lastW = window.innerWidth, rt = 0;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (window.innerWidth !== lastW) { lastW = window.innerWidth; setDurations(); } }, 250);
  });

  /* ---------- showcase tabs ---------- */
  const tabsBox = $("#tabs");
  const tabs = window.PF_TABS || [];
  if (tabsBox && tabs.length) {
    const stage = startStage($("#buildCanvas"), tabs[0].shape, tabs[0].palette);
    const tTitle = $("#tabTitle"), tText = $("#tabText"), tList = $("#tabPoints"), tTry = $("#tabTry"), panel = $("#tabPanel");
    const btns = tabs.map((t, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "tab"; b.id = "tab-" + t.id; b.textContent = t.label;
      b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "tabPanel");
      b.addEventListener("click", () => select(i, true));
      b.addEventListener("keydown", (e) => {
        let n = -1;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (n >= 0) { e.preventDefault(); select(n, true); btns[n].focus(); }
      });
      tabsBox.appendChild(b);
      return b;
    });
    let currentTab = 0;

    function select(i, scroll) {
      currentTab = i;
      const t = tabs[i];
      btns.forEach((b, k) => { const on = k === i; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; });
      panel.setAttribute("aria-labelledby", "tab-" + t.id);
      tTitle.textContent = t.title;
      tText.textContent = t.text;
      tList.textContent = "";
      t.points.forEach((p) => { const li = document.createElement("li"); li.textContent = p; tList.appendChild(li); });
      if (stage) stage.set(t.shape, t.palette);
      if (scroll && btns[i].scrollIntoView) {
        const box = btns[i].parentElement;
        box.scrollTo({ left: btns[i].offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
      }
    }
    tTry.addEventListener("click", () => {
      const t = tabs[currentTab];
      if (window.PFDraft) window.PFDraft.save({ prompt: t.example, mode: t.mode });
      window.location.href = session ? "app.html" : "signup.html";
    });
    select(0, false);
  }

  /* ---------- connectors: grouped list ---------- */
  const list = $("#connList");
  const conns = window.PF_CONNECTORS || [], cats = window.PF_CATS || [];
  if (list && conns.length) {
    cats.forEach((cat) => {
      const items = conns.filter((c) => c.cat === cat.id);
      if (!items.length) return;
      const h = document.createElement("h3");
      h.className = "grp"; h.textContent = cat.label;
      const ul = document.createElement("ul");
      ul.className = "int-list";
      items.forEach((c) => {
        const li = document.createElement("li");
        li.className = "int";
        const img = new Image();
        img.src = c.logo; img.alt = ""; img.width = 32; img.height = 32; img.loading = "lazy";
        const t = document.createElement("span"); t.className = "t"; t.textContent = c.name;
        const d = document.createElement("span"); d.className = "d"; d.textContent = c.use;
        li.appendChild(img); li.appendChild(t); li.appendChild(d);
        ul.appendChild(li);
      });
      list.appendChild(h); list.appendChild(ul);
    });
    const count = $("#connCount");
    if (count) count.textContent = String(conns.length);
  }
})();
