/*
 * Authentication helper.
 *  - Demo mode (default): accounts live only in this browser (localStorage).
 *  - Supabase mode: set supabaseUrl + supabaseAnonKey in js/config.js and this
 *    file talks to Supabase Auth (GoTrue) over its REST API - no library needed.
 */
(function () {
  "use strict";

  const cfg = window.PF_CONFIG || {};
  const KEY = "pf_session";
  const baseUrl = (cfg.supabaseUrl || "").replace(/\/+$/, "");
  const live = !!(baseUrl && cfg.supabaseAnonKey);

  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function write(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage blocked */ } }

  function getSession() {
    const s = read();
    if (!s) return null;
    if (s.expires_at && Date.now() / 1000 > s.expires_at) { clear(); return null; }
    return s;
  }
  function clear() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }

  async function call(path, opts) {
    const headers = Object.assign({ "Content-Type": "application/json", apikey: cfg.supabaseAnonKey }, (opts && opts.headers) || {});
    let res;
    try {
      res = await fetch(baseUrl + path, { method: (opts && opts.method) || "POST", headers: headers, body: opts && opts.body ? JSON.stringify(opts.body) : undefined });
    } catch (e) { throw new Error("Network error. Check your connection and try again."); }
    let data = {};
    try { data = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) throw new Error(data.msg || data.error_description || data.message || data.error || "Something went wrong. Please try again.");
    return data;
  }

  function toSession(d, fallbackName) {
    const u = d.user || {};
    const meta = u.user_metadata || {};
    return {
      mode: "supabase",
      email: u.email || "",
      name: meta.full_name || meta.name || fallbackName || (u.email || "").split("@")[0],
      access_token: d.access_token,
      refresh_token: d.refresh_token,
      expires_at: d.expires_at || (d.expires_in ? Math.floor(Date.now() / 1000) + d.expires_in : undefined)
    };
  }

  /* ----- demo accounts (browser only) ----- */
  function demoUsers() { try { return JSON.parse(localStorage.getItem("pf_demo_users") || "{}"); } catch (e) { return {}; } }
  function saveDemoUsers(u) { try { localStorage.setItem("pf_demo_users", JSON.stringify(u)); } catch (e) { /* ignore */ } }

  async function signUp(email, password, name) {
    if (live) {
      const d = await call("/auth/v1/signup", { body: { email: email, password: password, data: { full_name: name } } });
      if (d.access_token) { write(toSession(d, name)); return { session: true }; }
      return { session: false, message: "Check your inbox to confirm your email, then log in." };
    }
    const users = demoUsers(), k = email.toLowerCase();
    if (users[k]) throw new Error("An account with this email already exists in this browser. Try logging in.");
    users[k] = { password: password, name: name || email.split("@")[0] };
    saveDemoUsers(users);
    write({ mode: "demo", email: email, name: users[k].name });
    return { session: true };
  }

  async function logIn(email, password) {
    if (live) {
      const d = await call("/auth/v1/token?grant_type=password", { body: { email: email, password: password } });
      write(toSession(d));
      return;
    }
    const u = demoUsers()[email.toLowerCase()];
    if (!u || u.password !== password) throw new Error("Wrong email or password. (Demo mode: sign up first on this browser.)");
    write({ mode: "demo", email: email, name: u.name });
  }

  function oauth(provider) {
    if (!live) throw new Error("Social login needs Supabase. Add your keys in js/config.js to enable it.");
    const redirect = new URL("app.html", window.location.href).href;
    window.location.href = baseUrl + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) + "&redirect_to=" + encodeURIComponent(redirect);
  }

  /* Call on app.html: finishes an OAuth redirect (#access_token=...). */
  async function consumeOAuthHash() {
    if (!live || !window.location.hash || window.location.hash.indexOf("access_token=") === -1) return false;
    const p = new URLSearchParams(window.location.hash.slice(1));
    const token = p.get("access_token");
    if (!token) return false;
    try {
      const user = await call("/auth/v1/user", { method: "GET", headers: { Authorization: "Bearer " + token } });
      write(toSession({
        user: user, access_token: token, refresh_token: p.get("refresh_token"),
        expires_in: parseInt(p.get("expires_in") || "3600", 10)
      }));
    } catch (e) { return false; }
    history.replaceState(null, "", window.location.pathname + window.location.search);
    return true;
  }

  async function signOut() {
    const s = read();
    if (live && s && s.access_token) { try { await call("/auth/v1/logout", { headers: { Authorization: "Bearer " + s.access_token } }); } catch (e) { /* best effort */ } }
    clear();
  }

  window.PFAuth = { live: live, getSession: getSession, signUp: signUp, logIn: logIn, oauth: oauth, signOut: signOut, consumeOAuthHash: consumeOAuthHash };

  /* ----- wiring for login.html / signup.html ----- */
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("authForm");
    if (!form) return;
    const isSignup = form.dataset.mode === "signup";
    const msg = document.getElementById("formMsg");
    const submit = form.querySelector("button[type=submit]");
    const note = document.getElementById("demoNote");
    if (note && !live) note.hidden = false;

    if (getSession()) { window.location.replace("app.html"); return; }

    const saved = window.PFDraft && window.PFDraft.peek();
    const hint = document.getElementById("draftHint");
    if (hint && saved && saved.prompt) hint.hidden = false;

    function say(text, ok) { msg.textContent = text || ""; msg.className = "form-msg" + (ok ? " ok" : ""); }

    document.querySelectorAll("[data-provider]").forEach(function (b) {
      b.addEventListener("click", function () { try { oauth(b.dataset.provider); } catch (e) { say(e.message); } });
    });

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      say("");
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;
      const name = form.elements.name ? form.elements.name.value.trim() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("Enter a valid email address."); form.elements.email.focus(); return; }
      const min = isSignup ? 8 : 6;
      if (password.length < min) { say("Password must be at least " + min + " characters."); form.elements.password.focus(); return; }
      submit.disabled = true;
      const label = submit.textContent;
      submit.textContent = isSignup ? "Creating account..." : "Logging in...";
      try {
        if (isSignup) {
          const r = await signUp(email, password, name);
          if (!r.session) { say(r.message, true); submit.disabled = false; submit.textContent = label; return; }
        } else {
          await logIn(email, password);
        }
        window.location.href = "app.html";
      } catch (err) {
        say(err.message);
        submit.disabled = false; submit.textContent = label;
      }
    });
  });
})();
