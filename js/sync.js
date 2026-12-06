// Langkah cloud sync with Supabase: accounts, and progress/streak that follow you across devices.
//
// How it works (no changes to app.js are needed):
//  - app.js keeps all progress in ONE object in localStorage ("langkah.v1"). This file watches
//    that key, and after every change uploads the object to your row in the `progress` table.
//  - On sign-in (and on every page load while signed in) it downloads your row and MERGES it
//    with this browser's copy. Merging never throws progress away: streak days, completed
//    lessons, passed exercises and rest days are unioned, so the streak survives across devices.
//  - Not configured (js/config.js empty) or not signed in: Langkah behaves exactly as before.
(function () {
  const KEY = 'langkah.v1';
  const META = 'langkah.sync.meta';

  // ---------- merging (pure, no browser needed) ----------
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const OR_MAPS = new Set(['log', 'rest', 'passed', 'solutions', 'lcSubmitted']);

  function mergeMap(name, a, b) { // a = the newer side's map
    const out = {};
    new Set([...Object.keys(a), ...Object.keys(b)]).forEach((id) => {
      const x = a[id], y = b[id];
      if (x === undefined) out[id] = y;
      else if (y === undefined) out[id] = x;
      else if (OR_MAPS.has(name)) out[id] = x || y;
      else if (name === 'completed') out[id] = (x && y && x.date && y.date && y.date < x.date) ? y : x;
      else if (name === 'hints') out[id] = Math.max(Number(x) || 0, Number(y) || 0);
      else if (name === 'cards') out[id] = (y && x && y.box > x.box) ? y : x;
      else out[id] = x;
    });
    return out;
  }

  function mergeStates(local, remote, localNewer) {
    if (!local) return remote ? clone(remote) : null;
    if (!remote) return clone(local);
    const win = localNewer ? local : remote, lose = localNewer ? remote : local;
    const out = {};
    new Set([...Object.keys(local), ...Object.keys(remote)]).forEach((k) => {
      const a = win[k], b = lose[k];
      if (k === 'version') out[k] = 1;
      else if (k === 'startedAt') out[k] = [a, b].filter(Boolean).sort()[0] || null;
      else if (isObj(a) && isObj(b)) out[k] = mergeMap(k, a, b);
      else out[k] = a !== undefined ? a : b;
    });
    return out;
  }

  const stable = (v) => JSON.stringify(v, (k, x) => isObj(x) ? Object.keys(x).sort().reduce((o, key) => (o[key] = x[key], o), {}) : x);
  window.LangkahSync = { mergeStates, stable };

  // ---------- setup (stays silent until configured) ----------
  const cfg = window.LANGKAH_SUPABASE || {};
  if (!cfg.url || !cfg.anonKey || !window.supabase) return;

  const rawSet = Storage.prototype.setItem;
  const readState = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.version === 1 ? s : null; } catch (e) { return null; } };
  const meta = () => { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { return {}; } };
  const setMeta = (patch) => { try { rawSet.call(localStorage, META, JSON.stringify(Object.assign(meta(), patch))); } catch (e) {} };
  const hasProgress = (s) => !!s && (Object.keys(s.completed || {}).length > 0 || Object.keys(s.log || {}).length > 0);

  const client = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true } });
  let user = null, ready = false, applying = false, pushTimer = null, syncedFor = null, lastCheck = 0;
  let status = 'signed-out', statusAt = null, lastError = '';

  // Watch app.js saving its state.
  Storage.prototype.setItem = function (k, v) {
    if (this === localStorage && k === KEY) {
      if (applying) return;
      rawSet.call(this, k, v);
      setMeta({ modifiedAt: new Date().toISOString() });
      schedulePush();
      return;
    }
    return rawSet.call(this, k, v);
  };

  function setStatus(s) { status = s; if (s !== 'error') lastError = ''; if (s === 'synced') statusAt = new Date(); renderNav(); renderModal(); }

  // ---------- talking to Supabase ----------
  async function fetchRemote() {
    const { data, error } = await client.from('progress').select('state, updated_at').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    return data;
  }
  async function upload(state) {
    const { error } = await client.from('progress').upsert({ user_id: user.id, state, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
    if (error) throw error;
  }

  // Download, merge, and (if needed) upload. Returns the merged state.
  async function reconcile({ replaceLocal = false } = {}) {
    const row = await fetchRemote();
    const remote = row ? row.state : null;
    const local = replaceLocal ? null : readState();
    const localNewer = Date.parse(meta().modifiedAt || 0) >= Date.parse(row ? row.updated_at : 0);
    const merged = mergeStates(local, remote, localNewer);
    if (merged && stable(merged) !== stable(remote)) await upload(merged);
    return { merged, changedLocal: !!merged && stable(merged) !== stable(readState()) };
  }

  function applyAndReload(merged) {
    applying = true;
    rawSet.call(localStorage, KEY, JSON.stringify(merged));
    setMeta({ modifiedAt: new Date().toISOString() });
    // At most one automatic reload every 20 seconds, so a surprise can never become a loop.
    let last = 0; try { last = Number(sessionStorage.getItem('langkah.sync.reload')) || 0; } catch (e) {}
    if (Date.now() - last < 20000) { applying = false; return false; }
    try { sessionStorage.setItem('langkah.sync.reload', String(Date.now())); } catch (e) {}
    location.reload();
    return true;
  }

  async function initialSync() {
    setStatus('syncing');
    try {
      const m = meta();
      let replaceLocal = false;
      if (m.owner && m.owner !== user.id && hasProgress(readState())) {
        const ok = window.confirm('This browser holds progress from a different Langkah account.\n\nOK: replace it with THIS account\'s progress.\nCancel: sign out and keep it as it is.');
        if (!ok) { await client.auth.signOut(); return; }
        replaceLocal = true;
      }
      const { merged, changedLocal } = await reconcile({ replaceLocal });
      setMeta({ owner: user.id });
      ready = true;
      if (replaceLocal && !merged) { // the new account has no progress yet: start clean here
        applying = true; localStorage.removeItem(KEY); location.reload(); return;
      }
      if (changedLocal && merged && applyAndReload(merged)) return;
      setStatus('synced');
    } catch (e) { console.warn('Langkah sync:', e); lastError = (e && (e.message || e.details || e.code)) || String(e); setStatus(navigator.onLine ? 'error' : 'offline'); }
  }

  function schedulePush() {
    if (!user || !ready) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushNow, 1500);
  }
  async function pushNow() {
    clearTimeout(pushTimer); pushTimer = null;
    if (!user || !ready) return;
    setStatus('syncing');
    try {
      // Read-merge-write, so another device's newer progress is never overwritten.
      const row = await fetchRemote();
      const merged = mergeStates(readState(), row ? row.state : null, true);
      if (merged && stable(merged) !== stable(row ? row.state : null)) await upload(merged);
      setStatus('synced');
    } catch (e) { console.warn('Langkah sync:', e); lastError = (e && (e.message || e.details || e.code)) || String(e); setStatus(navigator.onLine ? 'error' : 'offline'); }
  }

  // When you come back to the tab: is there newer progress from another device?
  async function checkRemote() {
    if (!user || !ready || Date.now() - lastCheck < 30000) return;
    lastCheck = Date.now();
    try {
      const row = await fetchRemote();
      if (!row) return;
      const merged = mergeStates(readState(), row.state, false);
      if (merged && stable(merged) !== stable(readState())) showBanner(merged);
    } catch (e) {}
  }

  // ---------- UI ----------
  const css = document.createElement('style');
  css.textContent = `
  .lk-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:1000;padding:16px}
  .lk-modal{background:var(--surface,#fff);color:var(--ink,#1f1d1a);border:1px solid var(--line,#e4e1d9);border-radius:16px;padding:22px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.3)}
  .lk-modal h2{margin:0 0 4px;font-size:1.2rem}
  .lk-modal p{margin:6px 0;color:var(--muted,#6b675f);font-size:.9rem}
  .lk-tabs{display:flex;gap:6px;margin:14px 0 10px}
  .lk-tabs button{flex:1;font:inherit;font-weight:700;padding:8px;border-radius:10px;border:1px solid var(--line,#e4e1d9);background:transparent;color:var(--muted,#6b675f);cursor:pointer}
  .lk-tabs button.on{background:var(--accent-soft,#e2f3f0);color:var(--accent,#0f766e);border-color:transparent}
  .lk-input{display:block;width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;margin:8px 0;border-radius:10px;border:1px solid var(--line,#e4e1d9);background:var(--bg,#fff);color:var(--ink,#1f1d1a)}
  .lk-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
  .lk-msg{min-height:1.2em;font-size:.88rem;margin-top:8px}
  .lk-msg.bad{color:var(--bad,#b91c1c)} .lk-msg.ok{color:var(--ok,#15803d)}
  .lk-link{background:none;border:none;padding:0;font:inherit;font-size:.85rem;color:var(--accent,#0f766e);cursor:pointer;text-decoration:underline}
  .lk-banner{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:999;display:flex;gap:10px;align-items:center;background:var(--surface,#fff);color:var(--ink,#1f1d1a);border:1px solid var(--line,#e4e1d9);border-radius:12px;padding:10px 14px;box-shadow:0 8px 30px rgba(0,0,0,.2);font-size:.9rem}`;
  document.head.appendChild(css);

  const link = document.createElement('a');
  link.className = 'nav-link'; link.href = '#'; link.id = 'syncLink'; link.setAttribute('role', 'button');
  link.innerHTML = '<span class="ico">☁</span><span id="syncLabel">Sign in</span>';
  link.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
  function mountLink() {
    const py = document.getElementById('pyStatus');
    if (py && py.parentNode) py.parentNode.insertBefore(link, py);
    else { link.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:900'; document.body.appendChild(link); }
  }

  function renderNav() {
    const label = document.getElementById('syncLabel'); if (!label) return;
    label.textContent = !user ? 'Sign in' : ({ syncing: 'Syncing…', synced: 'Synced ✓', offline: 'Offline', error: 'Sync problem' }[status] || 'Account');
    link.title = user ? user.email : 'Sign in to keep your streak and progress on every device';
  }

  let modal = null, mode = 'signin', message = { text: '', cls: '' }, busy = false;
  function openModal(m) { if (m) mode = m; else if (mode === 'recover' && !user) mode = 'signin'; message = { text: '', cls: '' }; if (!modal) { modal = document.createElement('div'); modal.className = 'lk-modal-bg'; modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); }); document.body.appendChild(modal); document.addEventListener('keydown', onKey); } renderModal(); const i = modal.querySelector('input'); if (i) i.focus(); }
  function closeModal() { if (!modal) return; modal.remove(); modal = null; document.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') closeModal(); }
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function say(text, cls) { message = { text, cls: cls || '' }; const el = modal && modal.querySelector('.lk-msg'); if (el) { el.textContent = text; el.className = 'lk-msg ' + (cls || ''); } }

  function renderModal() {
    if (!modal) return;
    let body;
    if (user && mode === 'recover') {
      body = `<h2>Choose a new password</h2><p>You are signed in as ${esc(user.email)}.</p>
        <form id="lkForm"><input class="lk-input" type="password" id="lkPw" placeholder="New password (8+ characters)" autocomplete="new-password" minlength="8" required>
        <div class="lk-row"><button class="btn primary" type="submit">Save password</button></div></form>`;
    } else if (user) {
      const when = statusAt ? statusAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
      const line = { syncing: 'Syncing…', synced: `Synced${when ? ' at ' + when : ''} ✓`, offline: 'Offline. It will sync when you are back online.', error: 'Could not sync. Press "Sync now" to try again.' }[status] || '';
      const why = status === 'error' && lastError ? `<p style="color:var(--bad,#b91c1c);word-break:break-word"><b>Reason:</b> ${esc(lastError)}</p>` : '';
      body = `<h2>Your account</h2><p>Signed in as <b>${esc(user.email)}</b>.</p><p>${line}</p>${why}
        <p>Your streak, progress and reflections follow you to every device you sign in on.</p>
        <div class="lk-row"><button class="btn primary" id="lkSync">Sync now</button><button class="btn" id="lkOut">Sign out</button></div>
        <div class="lk-row" style="margin-top:18px"><button class="lk-link" id="lkDel">Delete my cloud progress</button></div>`;
    } else {
      const forgot = mode === 'forgot';
      body = `<h2>${forgot ? 'Reset password' : 'Keep your streak everywhere'}</h2>
        <p>${forgot ? 'We will email you a link to choose a new password.' : 'Sign in to sync your progress and streak across devices. Langkah works without an account too.'}</p>
        ${forgot ? '' : `<div class="lk-tabs"><button type="button" data-mode="signin" class="${mode === 'signin' ? 'on' : ''}">Sign in</button><button type="button" data-mode="signup" class="${mode === 'signup' ? 'on' : ''}">Create account</button></div>`}
        <form id="lkForm"><input class="lk-input" type="email" id="lkEmail" placeholder="Email" autocomplete="email" required>
        ${forgot ? '' : `<input class="lk-input" type="password" id="lkPw" placeholder="Password${mode === 'signup' ? ' (8+ characters)' : ''}" autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}" minlength="${mode === 'signup' ? 8 : 1}" required>`}
        <div class="lk-row"><button class="btn primary" type="submit">${forgot ? 'Send reset link' : mode === 'signup' ? 'Create account' : 'Sign in'}</button><button class="btn ghost" type="button" id="lkClose">Not now</button></div></form>
        <div style="margin-top:10px">${forgot ? '<button class="lk-link" id="lkBack">Back to sign in</button>' : mode === 'signin' ? '<button class="lk-link" id="lkForgot">Forgot password?</button>' : ''}</div>`;
    }
    modal.innerHTML = `<div class="lk-modal" role="dialog" aria-modal="true" aria-label="Langkah account">${body}<div class="lk-msg ${message.cls}">${esc(message.text)}</div></div>`;
    wire();
  }

  function friendly(err) {
    const m = (err && err.message) || String(err);
    if (/invalid login/i.test(m)) return 'Wrong email or password.';
    if (/email not confirmed/i.test(m)) return 'Please confirm your email first. Check your inbox for the link.';
    if (/rate limit|too many/i.test(m)) return 'Too many tries. Wait a minute and try again.';
    if (/password/i.test(m) && /(short|least|weak)/i.test(m)) return 'That password is too short or too weak.';
    if (/network|fetch/i.test(m)) return 'Could not reach the server. Check your internet connection.';
    return m;
  }

  function wire() {
    const $ = (s) => modal.querySelector(s);
    modal.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; message = { text: '', cls: '' }; renderModal(); }));
    if ($('#lkClose')) $('#lkClose').addEventListener('click', closeModal);
    if ($('#lkForgot')) $('#lkForgot').addEventListener('click', () => { mode = 'forgot'; message = { text: '', cls: '' }; renderModal(); });
    if ($('#lkBack')) $('#lkBack').addEventListener('click', () => { mode = 'signin'; message = { text: '', cls: '' }; renderModal(); });
    if ($('#lkSync')) $('#lkSync').addEventListener('click', async () => { say(''); await pushNow(); });
    if ($('#lkOut')) $('#lkOut').addEventListener('click', async () => { await client.auth.signOut(); closeModal(); });
    if ($('#lkDel')) $('#lkDel').addEventListener('click', async () => {
      if (!window.confirm('Delete your progress from the cloud?\n\nThis browser keeps its own copy. Other devices keep theirs until they sync again, and the next sync would upload it again.')) return;
      const { error } = await client.from('progress').delete().eq('user_id', user.id);
      say(error ? friendly(error) : 'Cloud progress deleted.', error ? 'bad' : 'ok');
    });
    const form = $('#lkForm'); if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (busy) return; busy = true; say('Please wait…');
      try {
        const email = $('#lkEmail') ? $('#lkEmail').value.trim() : '';
        const pw = $('#lkPw') ? $('#lkPw').value : '';
        const back = location.origin + location.pathname;
        if (mode === 'recover') {
          const { error } = await client.auth.updateUser({ password: pw });
          if (error) throw error; mode = 'signin'; say('Password updated ✓', 'ok'); setTimeout(closeModal, 900);
        } else if (mode === 'forgot') {
          const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: back });
          if (error) throw error; say('If that email has an account, a reset link is on its way.', 'ok');
        } else if (mode === 'signup') {
          const { data, error } = await client.auth.signUp({ email, password: pw, options: { emailRedirectTo: back } });
          if (error) throw error;
          if (data.user && data.user.identities && data.user.identities.length === 0) say('This email already has an account. Try signing in.', 'bad');
          else if (!data.session) say('Almost done: check your email and click the confirmation link, then sign in.', 'ok');
        } else {
          const { error } = await client.auth.signInWithPassword({ email, password: pw });
          if (error) throw error; // success is handled by onAuthStateChange
        }
      } catch (err) { say(friendly(err), 'bad'); }
      busy = false;
    });
  }

  let banner = null;
  function showBanner(merged) {
    if (banner) return;
    banner = document.createElement('div'); banner.className = 'lk-banner';
    banner.innerHTML = '<span>Newer progress from another device is available.</span><button class="btn primary" type="button">Load it</button><button class="btn ghost" type="button">Later</button>';
    const [load, later] = banner.querySelectorAll('button');
    load.addEventListener('click', () => { try { sessionStorage.removeItem('langkah.sync.reload'); } catch (e) {} applyAndReload(merged); });
    later.addEventListener('click', () => { banner.remove(); banner = null; });
    document.body.appendChild(banner);
  }

  // ---------- auth events ----------
  function onSession(event, session) {
    user = session ? session.user : null;
    if (!user) { ready = false; syncedFor = null; status = 'signed-out'; renderNav(); renderModal(); return; }
    renderNav();
    if (event === 'PASSWORD_RECOVERY') { openModal('recover'); }
    else if (modal && mode !== 'recover' && !modal.querySelector('#lkSync')) { renderModal(); }
    if (syncedFor !== user.id) { syncedFor = user.id; initialSync().then(() => { if (modal && mode !== 'recover') closeModal(); }); }
  }
  client.auth.onAuthStateChange((event, session) => { setTimeout(() => onSession(event, session), 0); });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && pushTimer) pushNow();
    if (document.visibilityState === 'visible') checkRemote();
  });
  window.addEventListener('online', () => { if (user && ready) pushNow(); });

  function boot() { mountLink(); renderNav(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
