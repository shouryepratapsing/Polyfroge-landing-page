/* Chat box: type + engine dropdowns, typing placeholder, submit handling, draft storage. */
(function () {
  "use strict";

  const DRAFT_KEY = "pf_draft";
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const Draft = {
    save(d) { try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch (e) { /* storage blocked */ } },
    peek() { try { return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null"); } catch (e) { return null; } },
    take() { const d = Draft.peek(); try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ } return d; }
  };

  function fill(select, items) {
    items.forEach((it) => {
      const o = document.createElement("option");
      o.value = it.id; o.textContent = it.label;
      select.appendChild(o);
    });
  }

  function mount(form, opts) {
    opts = opts || {};
    const modes = window.PF_MODES || [], engines = window.PF_ENGINES || [];
    const ta = form.querySelector("textarea");
    const selMode = form.querySelector("select[name=mode]");
    const selEngine = form.querySelector("select[name=engine]");
    if (!ta || !selMode || !selEngine || !modes.length) return null;

    fill(selMode, modes);
    fill(selEngine, engines);

    let timer = 0;
    const baseHolder = "Build anything...";

    function exampleFor(id) { return (modes.find((m) => m.id === id) || modes[0]).example; }
    function stopTyping() { if (timer) { clearTimeout(timer); timer = 0; } }

    function startTyping(text) {
      stopTyping();
      if (reduce || !opts.type) { ta.placeholder = text; return; }
      let i = 0;
      ta.placeholder = baseHolder;
      (function step() {
        if (ta.value || document.activeElement === ta) { ta.placeholder = text; timer = 0; return; }
        i += 1;
        ta.placeholder = text.slice(0, i);
        if (i < text.length) timer = setTimeout(step, 20 + Math.random() * 26); else timer = 0;
      })();
    }

    function setMode(id) {
      if (!modes.some((m) => m.id === id)) id = modes[0].id;
      selMode.value = id;
      startTyping(exampleFor(id));
    }
    function setEngine(id) {
      selEngine.value = engines.some((e) => e.id === id) ? id : engines[0].id;
    }

    selMode.addEventListener("change", () => setMode(selMode.value));
    ta.addEventListener("focus", () => { stopTyping(); ta.placeholder = exampleFor(selMode.value); });
    ta.addEventListener("blur", () => { if (!ta.value && !opts.type) ta.placeholder = baseHolder; });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); form.requestSubmit(); }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const prompt = ta.value.trim();
      if (!prompt) {
        ta.classList.remove("shake"); void ta.offsetWidth; ta.classList.add("shake");
        ta.focus();
        return;
      }
      if (opts.onSubmit) opts.onSubmit({ prompt: prompt, mode: selMode.value, engine: selEngine.value });
    });

    setMode(opts.mode || modes[0].id);
    setEngine(opts.engine);
    if (!opts.type) ta.placeholder = baseHolder;

    return {
      setMode: setMode,
      setEngine: setEngine,
      setPrompt(text, modeId, engineId) {
        if (modeId) setMode(modeId);
        if (engineId) setEngine(engineId);
        ta.value = text || "";
      },
      focus() { ta.focus(); }
    };
  }

  window.PFComposer = { mount: mount };
  window.PFDraft = Draft;
})();
