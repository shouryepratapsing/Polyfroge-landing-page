/* Dashboard: session guard, prompt composer, local project list, connector toggles. */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const PROJ_KEY = "pf_projects", CONN_KEY = "pf_connected";

  function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key) || "") || fallback; } catch (e) { return fallback; } }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function ago(ts) {
    const s = Math.max(1, Math.round((Date.now() - ts) / 1000));
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago";
    return Math.floor(s / 86400) + " d ago";
  }

  async function init() {
    await window.PFAuth.consumeOAuthHash();
    const session = window.PFAuth.getSession();
    if (!session) { window.location.replace("login.html"); return; }
    document.documentElement.classList.remove("app-pending");

    const name = session.name || session.email.split("@")[0] || "there";
    $("#hello").textContent = "Hi " + name.split(" ")[0] + ", what are we building?";
    $("#who").textContent = session.email;
    $("#avatar").textContent = (name[0] || "?").toUpperCase();
    $("#logout").addEventListener("click", async () => { await window.PFAuth.signOut(); window.location.href = "index.html"; });

    /* composer */
    const modes = window.PF_MODES;
    const draft = window.PFDraft.take();
    const comp = window.PFComposer.mount($("#composer"), {
      type: false,
      mode: draft && draft.mode,
      engine: draft && draft.engine,
      onSubmit(d) {
        const list = load(PROJ_KEY, []);
        list.unshift({ id: Date.now().toString(36), title: d.prompt, mode: d.mode, engine: d.engine, createdAt: Date.now(), status: "Draft" });
        store(PROJ_KEY, list.slice(0, 60));
        comp.setPrompt("");
        renderProjects();
        toast("Project saved. Connect your generation backend to render it.");
      }
    });
    if (draft && draft.prompt) comp.setPrompt(draft.prompt, draft.mode, draft.engine);

    /* projects */
    function renderProjects() {
      const box = $("#projects"), list = load(PROJ_KEY, []);
      box.textContent = "";
      $("#projCount").textContent = list.length ? list.length + (list.length === 1 ? " project" : " projects") : "";
      if (!list.length) {
        const e = document.createElement("div");
        e.className = "empty"; e.textContent = "No projects yet. Write a prompt above to create your first one.";
        box.appendChild(e); return;
      }
      list.forEach((p) => {
        const m = modes.find((x) => x.id === p.mode) || modes[0];
        const card = document.createElement("article"); card.className = "proj";
        const th = document.createElement("div"); th.className = "thumb m-" + m.id;
        const body = document.createElement("div"); body.className = "proj-body";
        const h = document.createElement("h3"); h.textContent = p.title;
        const meta = document.createElement("div"); meta.className = "proj-meta";
        const st = document.createElement("span"); st.className = "status"; st.textContent = m.label + (p.engine && p.engine !== "auto" ? " \u00b7 " + ((window.PF_ENGINES.find((x) => x.id === p.engine) || {}).label || "") : "");
        const when = document.createElement("span"); when.textContent = ago(p.createdAt);
        const del = document.createElement("button"); del.type = "button"; del.className = "del"; del.textContent = "Delete";
        del.addEventListener("click", () => { store(PROJ_KEY, load(PROJ_KEY, []).filter((x) => x.id !== p.id)); renderProjects(); });
        meta.appendChild(st); meta.appendChild(when);
        body.appendChild(h); body.appendChild(meta); body.appendChild(del);
        del.style.justifySelf = "start";
        card.appendChild(th); card.appendChild(body);
        box.appendChild(card);
      });
    }
    renderProjects();

    /* connectors */
    const on = load(CONN_KEY, {});
    const cards = $("#cards");
    function countConnected() { return Object.keys(on).filter((k) => on[k]).length; }
    function updateCount() { $("#connCount").textContent = countConnected() + " of " + window.PF_CONNECTORS.length + " connected"; }
    window.PF_CONNECTORS.forEach((c) => {
      const row = document.createElement("div"); row.className = "cn";
      const img = new Image(); img.src = c.logo; img.alt = ""; img.width = 44; img.height = 44;
      const txt = document.createElement("div");
      const h = document.createElement("h3"); h.textContent = c.name;
      const p = document.createElement("p"); p.textContent = c.use;
      txt.appendChild(h); txt.appendChild(p);
      const sw = document.createElement("button");
      sw.type = "button"; sw.className = "switchbtn"; sw.setAttribute("role", "switch");
      sw.setAttribute("aria-label", "Connect " + c.name);
      sw.setAttribute("aria-checked", on[c.id] ? "true" : "false");
      sw.addEventListener("click", () => {
        on[c.id] = !on[c.id];
        sw.setAttribute("aria-checked", on[c.id] ? "true" : "false");
        store(CONN_KEY, on); updateCount();
      });
      row.appendChild(img); row.appendChild(txt); row.appendChild(sw);
      cards.appendChild(row);
    });
    updateCount();
  }

  init();
})();
