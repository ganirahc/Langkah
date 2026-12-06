(function () {
  const L = window.LANGKAH;
  const DAYS = L.days.slice().sort((a, b) => a.id - b.id);
  const TOTAL_DAYS = L.weeks.length * 7;
  const KEY = 'langkah.v1';
  const INTERVALS = [1, 2, 4, 7, 15, 30]; // days until a flashcard comes back, per box
  const STEPS = [
    { key: 'learn', label: 'Learn' },
    { key: 'practice', label: 'Practice' },
    { key: 'challenge', label: 'Challenge' },
    { key: 'finish', label: 'Reflect' },
  ];

  // ---------- state ----------
  const fresh = () => ({ version: 1, startedAt: null, completed: {}, passed: {}, code: {}, hints: {}, solutions: {}, lcSubmitted: {}, reflections: {}, cards: {}, log: {}, rest: {}, theme: 'auto' });
  let state = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.version === 1) return Object.assign(fresh(), s); } catch (e) {}
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const dateStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 86400000);
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }
  function markActive() { if (!state.startedAt) state.startedAt = dateStr(); state.log[dateStr()] = true; save(); }

  const dayById = (id) => DAYS.find(d => d.id === Number(id));
  // Practice labs sit between numbered days (id 7.1, 7.2…) and carry their own label.
  const dayName = (d) => d.label || `Day ${d.id}`;
  const isDone = (id) => !!state.completed[id];
  const isUnlocked = (id) => { const i = DAYS.findIndex(d => d.id === Number(id)); return i === 0 || (i > 0 && isDone(DAYS[i - 1].id)); };
  const nextDay = () => DAYS.find(d => !isDone(d.id)) || null;
  const exercisesOf = (day) => [...day.practice, day.challenge];
  const dayProgress = (day) => exercisesOf(day).filter(e => state.passed[e.id]).length;

  // Rest days don't add to the streak, but they don't break it either.
  const MAX_REST_PER_WEEK = 2;
  function streak() {
    let d = new Date(); let n = 0;
    if (!state.log[dateStr(d)]) d = addDays(d, -1);
    while (state.log[dateStr(d)] || state.rest[dateStr(d)]) { if (state.log[dateStr(d)]) n++; d = addDays(d, -1); }
    return n;
  }
  // Days between the last study day before today and today that are neither studied nor rest days.
  function missedDays() {
    const today = dateStr();
    const before = Object.keys(state.log).filter(k => k < today).sort().pop();
    const out = [];
    if (!before) return out;
    for (let d = addDays(new Date(before + 'T00:00'), 1); dateStr(d) < today; d = addDays(d, 1)) {
      if (!state.rest[dateStr(d)]) out.push(dateStr(d));
    }
    return out;
  }
  const weekOf = (ds) => { const d = new Date(ds + 'T00:00'); return dateStr(addDays(d, -((d.getDay() + 6) % 7))); };
  function canRest(days) {
    const used = {};
    Object.keys(state.rest).forEach(k => { used[weekOf(k)] = (used[weekOf(k)] || 0) + 1; });
    return days.every(k => (used[weekOf(k)] = (used[weekOf(k)] || 0) + 1) <= MAX_REST_PER_WEEK);
  }
  function lessonsToday() { const t = dateStr(); return Object.values(state.completed).filter(c => c.date === t).length; }
  function lastActive() { const ks = Object.keys(state.log).sort(); return ks[ks.length - 1] || null; }
  function dueCards() {
    const today = dateStr();
    return Object.entries(state.cards).filter(([, c]) => c.due <= today).map(([id]) => id);
  }
  function cardById(id) { const [dayId, idx] = id.split(':'); const d = dayById(dayId); return d && d.cards[Number(idx)]; }
  function greeting() { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; }

  // ---------- editor ----------
  function makeEditor(host, value, onChange, opts = {}) {
    if (window.CodeMirror) {
      const cm = CodeMirror(host, {
        value, mode: 'python', lineNumbers: true, indentUnit: 4, tabSize: 4, matchBrackets: true, viewportMargin: Infinity,
        readOnly: opts.readOnly || false,
        extraKeys: { Tab: (c) => c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    '), 'Shift-Tab': (c) => c.indentSelection('subtract'), 'Cmd-Enter': () => opts.onRun && opts.onRun(), 'Ctrl-Enter': () => opts.onRun && opts.onRun() },
      });
      if (onChange) cm.on('change', () => onChange(cm.getValue()));
      setTimeout(() => cm.refresh(), 0);
      return { get: () => cm.getValue(), set: (v) => cm.setValue(v) };
    }
    const ta = document.createElement('textarea');
    ta.className = 'code-fallback'; ta.value = value; ta.spellcheck = false; ta.readOnly = !!opts.readOnly;
    ta.rows = Math.max(4, value.split('\n').length + 1);
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); onChange && onChange(ta.value); }
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); opts.onRun && opts.onRun(); }
    });
    ta.addEventListener('input', () => onChange && onChange(ta.value));
    host.appendChild(ta);
    return { get: () => ta.value, set: (v) => { ta.value = v; } };
  }

  function renderResult(box, res, withTests) {
    if (res.timeout) {
      box.innerHTML = `<div class="err"><b>Stopped after 5 seconds.</b> Your code was still running. That usually means a loop that never ends: check that your <code>while</code> condition eventually becomes False.</div>`;
      return false;
    }
    let html = res.out ? `<span class="out-label">Output</span>${esc(res.out.replace(/\n$/, ''))}` : '';
    if (res.error) {
      const e = PyRunner.explainError(res.error);
      html += `<div class="err"><b>${esc(e.type)}${e.line ? ` on line ${e.line}` : ''}</b><br>${esc(e.hint)}<pre>${esc((e.snippet ? e.snippet + '\n' : '') + e.message)}</pre></div>`;
    }
    let allOk = false;
    if (withTests) {
      if (!res.error && res.results.length) {
        allOk = res.results.every(r => r.ok);
        html += `<ul class="tests">${res.results.map(r => `<li class="${r.ok ? 'ok' : 'no'}"><span class="mark">${r.ok ? '✓' : '✗'}</span><span>${esc(r.name)}${r.ok ? '' : `<br><span class="why">${esc(shortMsg(r.msg))}</span>`}</span></li>`).join('')}</ul>`;
        if (allOk) html += `<div class="pass-banner">All checks passed. Nice work!</div>`;
      } else if (!res.error && !res.out) {
        html += `<span class="muted">Your code ran, but printed nothing.</span>`;
      }
    } else if (!res.out && !res.error) {
      html = `<span class="muted">Ran fine, with no output. Add a print() to see something.</span>`;
    }
    box.innerHTML = html;
    return allOk;
  }
  function shortMsg(m) {
    const last = String(m || '').trim().split('\n').pop();
    return last.replace(/^AssertionError:?\s*/, '') || 'This check failed.';
  }

  // ---------- views ----------
  const view = () => $('#view');
  const ui = { step: {} };

  function renderToday() {
    const nd = nextDay();
    const s = streak();
    const due = dueCards().length;
    const doneCount = Object.keys(state.completed).length;
    const doneToday = lessonsToday();
    const solved = Object.keys(state.passed).filter(k => DAYS.some(d => d.challenge.id === k && d.challenge.leetcode)).length;
    const last = lastActive();
    const gap = last ? daysBetween(last, dateStr()) : 0;
    const weekNum = nd ? nd.week : Math.min(L.weeks.length, (DAYS[DAYS.length - 1].week || 1));

    // This week's dots, Monday first
    const now = new Date(); const dow = (now.getDay() + 6) % 7; const monday = addDays(now, -dow);
    const dots = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => {
      const d = dateStr(addDays(monday, i));
      return `<i class="${state.log[d] ? 'on' : state.rest[d] ? 'rest' : ''} ${i === dow ? 'today' : ''}" title="${d}${state.rest[d] ? ' (rest day)' : ''}">${l}</i>`;
    }).join('');

    const missed = missedDays();
    const fmtDay = (ds) => new Date(ds + 'T00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
    let repair = '';
    if (missed.length && missed.length <= 3 && canRest(missed)) {
      repair = `<div class="callout warn small" style="margin:12px 0 0"><b>Missed ${missed.length === 1 ? 'a day' : missed.length + ' days'}</b> (${missed.map(fmtDay).join(', ')}). Life happens: long workdays count as rest too.
        <div class="btn-row" style="margin-top:8px"><button class="btn" id="restBtn">Mark as rest day${missed.length > 1 ? 's' : ''}</button></div>
        <div class="muted" style="margin-top:6px">Up to ${MAX_REST_PER_WEEK} rest days per week keep your streak alive, so it still means something.</div></div>`;
    } else if (missed.length) {
      repair = `<p class="small muted" style="margin:10px 0 0">Your last streak ended, and that's OK. Today is day 1 of a new one.</p>`;
    }

    let welcome = '';
    if (!state.startedAt) {
      welcome = `<div class="callout tip"><strong>New here?</strong> Read <a href="#/start">Start here</a> first (5 minutes). It explains the plan and how to use this site, so you never have to wonder what to study next.</div>`;
    } else if (gap >= 2) {
      welcome = `<div class="callout warn"><strong>Welcome back!</strong> It's been ${gap} days. That's completely fine. Do your review cards first to wake your memory up, then continue where you left off. No catching up needed, just one step today.</div>`;
    }

    let main;
    if (nd) {
      const prog = dayProgress(nd), total = exercisesOf(nd).length;
      const started = prog > 0 || state.hints[nd.practice[0].id];
      const label = started ? 'Continue lesson' : doneToday ? `Keep going: ${dayName(nd)}` : 'Start today’s lesson';
      main = `<section class="today-main">
        <div class="eyebrow">Week ${nd.week} · ${dayName(nd)} ${nd.mastery ? '· <span class="pill warm">Mastery check</span>' : ''} ${doneToday && !started ? '· <span class="pill accent">Bonus lesson</span>' : ''}</div>
        <h2>${esc(nd.title)}</h2>
        <p class="muted">${esc(nd.goal)}</p>
        <div class="btn-row" style="margin-top:14px">
          <a class="btn primary big" href="#/day/${nd.id}">${label} →</a>
          <span class="pill">⏱ ~${nd.minutes} min</span>
          ${prog ? `<span class="pill ok">${prog}/${total} exercises done</span>` : ''}
        </div>
      </section>`;
    } else {
      main = `<section class="today-main">
        <div class="eyebrow">Batch complete</div>
        <h2>You finished every lesson available so far 🎉</h2>
        <p>Next step: go to <a href="#/journal">Journal</a>, press <b>Copy summary for Claude</b>, and paste it to Claude asking for the next batch of lessons. They'll be adjusted to what you found hard.</p>
        <p class="muted">Until then: keep doing your daily review cards, and re-solve one past challenge from memory each day.</p>
      </section>`;
    }

    view().innerHTML = `
      <div class="hero"><div><div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</div><h1>${greeting()} 👋</h1><p class="muted" style="margin:0">Week ${weekNum} of ${L.weeks.length}. ${doneToday ? `${doneToday} lesson${doneToday > 1 ? 's' : ''} done today ✓ Keep going if you're still fresh.` : 'One step today is enough. More is a bonus.'}</p></div></div>
      ${welcome}
      ${main}
      <div class="grid grid-2" style="margin-top:16px">
        <div class="card">
          <div class="eyebrow">Daily review</div>
          ${due ? `<p style="margin:.4rem 0 .8rem"><b>${due} card${due > 1 ? 's' : ''}</b> ready. About ${Math.max(1, Math.ceil(due / 3))} min. Do these before the lesson.</p><a class="btn" href="#/review">Review now</a>`
                : `<p style="margin:.4rem 0 0" class="muted">${Object.keys(state.cards).length ? 'All caught up. Cards come back right before you would forget them.' : 'Finish your first lesson to unlock review cards.'}</p>`}
        </div>
        <div class="card">
          <div class="eyebrow">Your streak</div>
          <div class="stat" style="margin-top:6px"><b>${s} day${s === 1 ? '' : 's'}</b><span>${s ? 'Keep it gentle. Consistency beats intensity.' : 'Study today to start one.'}</span></div>
          <div class="week-dots">${dots}</div>
          ${repair}
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="eyebrow" style="margin-bottom:10px">Progress</div>
        <div class="grid grid-3">
          <div class="stat"><b>${doneCount}</b><span>lessons finished</span></div>
          <div class="stat"><b>${Object.keys(state.passed).length}</b><span>exercises passed</span></div>
          <div class="stat"><b>${solved}</b><span>LeetCode problems solved</span></div>
        </div>
        <div style="margin-top:16px"><div class="progress"><span style="width:${(doneCount / TOTAL_DAYS * 100).toFixed(1)}%"></span></div>
        <p class="small muted" style="margin-top:6px">${doneCount} of ${TOTAL_DAYS} days on the full 26-week path · ${DAYS.length} lessons released so far</p></div>
      </div>`;
    const rb = $('#restBtn');
    if (rb) rb.onclick = () => {
      missed.forEach(d => { state.rest[d] = true; });
      save();
      toast(`Rest day${missed.length > 1 ? 's' : ''} saved. Streak: ${streak()} 🔥`);
      renderToday();
    };
  }

  function renderJourney() {
    const nd = nextDay();
    const html = L.phases.map(p => {
      const weeks = L.weeks.filter(w => w.phase === p.id);
      return `<section class="phase" style="--pc:var(--${p.color})">
        <div class="phase-head"><span class="swatch"></span><h2>${esc(p.title)}</h2><span class="muted small">Weeks ${weeks[0].n}–${weeks[weeks.length - 1].n}</span></div>
        <p class="muted small" style="margin-top:-4px">${esc(p.why)}</p>
        ${weeks.map(w => {
          const wd = DAYS.filter(d => d.week === w.n);
          const doneW = wd.filter(d => isDone(d.id)).length;
          return `<div class="week ${wd.length ? '' : 'locked'}">
            <div class="week-top"><h3>Week ${w.n} · ${esc(w.title)}</h3>
              ${wd.length ? `<span class="pill ${doneW === wd.length ? 'ok' : 'accent'}">${doneW}/${wd.length} done</span>` : `<span class="pill">Coming in a later batch</span>`}</div>
            <p class="small muted" style="margin:.3rem 0 0">${esc(w.goal)}</p>
            ${wd.length ? `<div class="days">${wd.map(d => {
              const cls = isDone(d.id) ? 'done' : (nd && nd.id === d.id) ? 'current' : isUnlocked(d.id) ? '' : 'locked';
              return `<a class="day-tile ${cls}" href="#/day/${d.id}"><span class="n">${isDone(d.id) ? '✓' : d.short || d.id}</span><span>${esc(d.title)}${d.mastery ? ' ★' : ''}</span></a>`;
            }).join('')}</div>` : `<div class="chips">${w.topics.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>`}
          </div>`;
        }).join('')}
      </section>`;
    }).join('');
    view().innerHTML = `<h1>Your journey</h1><p class="muted">26 weeks, 6 phases. Each one builds on the last, so follow the order. ★ marks a mastery check.</p>${html}`;
  }

  // ----- lesson -----
  function renderDay(id) {
    const day = dayById(id);
    if (!day) { view().innerHTML = `<h1>Not found</h1><p><a href="#/journey">Back to the journey</a></p>`; return; }
    if (!isUnlocked(day.id)) {
      view().innerHTML = `<div class="crumbs"><a href="#/journey">Journey</a> / ${dayName(day)}</div><h1>${esc(day.title)}</h1><div class="callout warn">This lesson unlocks after you finish the previous one. Lessons build on each other, so skipping ahead tends to cause confusion later.</div><a class="btn primary" href="#/day/${nextDay().id}">Go to ${dayName(nextDay())}</a>`;
      return;
    }
    PyRunner.boot().catch(() => {});
    const stepKey = ui.step[day.id] || (isDone(day.id) ? 'learn' : dayProgress(day) ? (day.practice.every(e => state.passed[e.id]) ? 'challenge' : 'practice') : 'learn');
    ui.step[day.id] = stepKey;
    const si = STEPS.findIndex(s => s.key === stepKey);
    const stepDone = {
      learn: si > 0 || isDone(day.id),
      practice: day.practice.every(e => state.passed[e.id]),
      challenge: !!state.passed[day.challenge.id],
      finish: isDone(day.id),
    };
    view().innerHTML = `
      <div class="crumbs"><a href="#/journey">Journey</a> / Week ${day.week} / ${dayName(day)}</div>
      <h1>${esc(day.title)}</h1>
      <div class="btn-row"><span class="pill">⏱ ~${day.minutes} min</span>${day.mastery ? '<span class="pill warm">★ Mastery check</span>' : ''}${isDone(day.id) ? '<span class="pill ok">✓ Completed</span>' : ''}</div>
      <p class="muted" style="margin-top:10px">${esc(day.goal)}</p>
      <div class="stepper">${STEPS.map((s, i) => `<button class="step ${i === si ? 'active' : ''} ${stepDone[s.key] && i !== si ? 'done' : ''}" data-step="${s.key}"><div class="bar"></div><span class="lbl">${stepDone[s.key] ? '✓' : i + 1}. ${s.key === 'challenge' && day.challenge.leetcode ? 'LeetCode' : s.label}</span></button>`).join('')}</div>
      <div id="stepBody"></div>
      <div class="lesson-nav">
        ${si > 0 ? `<button class="btn" data-go="${STEPS[si - 1].key}">← ${STEPS[si - 1].label}</button>` : '<span></span>'}
        ${si < STEPS.length - 1 ? `<button class="btn primary" data-go="${STEPS[si + 1].key}">Next: ${STEPS[si + 1].key === 'challenge' && day.challenge.leetcode ? 'LeetCode' : STEPS[si + 1].label} →</button>` : '<span></span>'}
      </div>`;
    $$('[data-step],[data-go]').forEach(b => b.addEventListener('click', () => {
      ui.step[day.id] = b.dataset.step || b.dataset.go; renderDay(day.id); window.scrollTo({ top: 0 });
    }));
    const body = $('#stepBody');
    if (stepKey === 'learn') renderLearn(day, body);
    if (stepKey === 'practice') renderPractice(day, body);
    if (stepKey === 'challenge') renderChallenge(day, body);
    if (stepKey === 'finish') renderFinish(day, body);
  }

  function renderLearn(day, body) {
    body.innerHTML = (day.ee ? `<div class="callout ee"><strong>⚡ EE bridge:</strong> ${day.ee}</div>` : '') +
      day.learn.map((s, i) => `<section class="lesson-section"><h3>${esc(s.h)}</h3>${s.html}${s.code ? `<div class="code-box" data-ex="${i}"><div class="code-bar"><span>Example · edit it and run it</span><button class="btn primary" data-run>▶ Run</button></div><div class="ed"></div><div class="output"></div></div>` : ''}${s.after || ''}</section>`).join('');
    $$('.code-box[data-ex]', body).forEach(box => {
      const s = day.learn[Number(box.dataset.ex)];
      let ed;
      const run = async () => {
        const out = $('.output', box); out.innerHTML = '<span class="muted">Running…</span>';
        const res = await PyRunner.run(ed.get());
        renderResult(out, res, false);
      };
      ed = makeEditor($('.ed', box), s.code, null, { onRun: run });
      $('[data-run]', box).addEventListener('click', run);
    });
  }

  function exerciseCard(day, ex, host, opts = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'exercise card';
    const passed = () => !!state.passed[ex.id];
    wrap.innerHTML = `
      <div class="exercise-head"><h3>${esc(ex.title)}</h3><span class="status">${passed() ? '<span class="pill ok">✓ Passed</span>' : ''}</span></div>
      ${opts.header || ''}
      <div class="prompt">${ex.prompt}</div>
      <div class="code-box"><div class="code-bar"><span>Your code · ⌘/Ctrl + Enter to check</span>
        <span class="btn-row"><button class="btn ghost" data-reset title="Start over">↺ Reset</button><button class="btn" data-run>▶ Run</button><button class="btn primary" data-check>✓ Check</button></span></div>
        <div class="ed"></div><div class="output"></div></div>
      <div class="btn-row"><button class="btn ghost" data-hint>💡 Hint</button><button class="btn ghost" data-sol hidden>Show solution</button></div>
      <div class="hints"></div><div class="solution-box"></div><div class="after"></div>`;
    host.appendChild(wrap);
    const out = $('.output', wrap);
    let saveT;
    const ed = makeEditor($('.ed', wrap), state.code[ex.id] ?? ex.starter, (v) => {
      clearTimeout(saveT); saveT = setTimeout(() => { state.code[ex.id] = v; save(); }, 300);
    }, { onRun: () => check() });

    const shownHints = () => state.hints[ex.id] || 0;
    function drawHints() {
      const n = shownHints();
      $('.hints', wrap).innerHTML = ex.hints.slice(0, n).map((h, i) => `<div class="hint-box"><b>Hint ${i + 1}:</b> ${h}</div>`).join('');
      const hb = $('[data-hint]', wrap);
      hb.textContent = n < ex.hints.length ? `💡 ${n ? 'Another hint' : 'Hint'} (${n}/${ex.hints.length})` : '💡 All hints shown';
      hb.disabled = n >= ex.hints.length;
      $('[data-sol]', wrap).hidden = n < ex.hints.length || !ex.solution;
    }
    function drawAfter() {
      if (passed() && opts.after) $('.after', wrap).innerHTML = opts.after;
    }
    drawHints(); drawAfter();
    $('[data-hint]', wrap).addEventListener('click', () => { state.hints[ex.id] = shownHints() + 1; save(); drawHints(); });
    $('[data-sol]', wrap).addEventListener('click', () => {
      state.solutions[ex.id] = true; save();
      const sb = $('.solution-box', wrap);
      sb.innerHTML = `<div class="callout tip"><b>One way to solve it.</b> Read it, close it, then type it yourself. Typing it is how it sticks.</div><div class="code-box"><div class="ed"></div></div>`;
      makeEditor($('.ed', sb), ex.solution, null, { readOnly: true });
    });
    $('[data-reset]', wrap).addEventListener('click', () => { if (confirm('Reset this exercise to the starting code?')) { ed.set(ex.starter); state.code[ex.id] = ex.starter; save(); } });
    $('[data-run]', wrap).addEventListener('click', async () => {
      out.innerHTML = '<span class="muted">Running…</span>';
      renderResult(out, await PyRunner.run(ed.get()), false);
    });
    async function check() {
      out.innerHTML = '<span class="muted">Checking…</span>';
      const res = await PyRunner.run(ed.get(), ex.tests);
      const ok = renderResult(out, res, true);
      markActive();
      if (ok && !passed()) {
        state.passed[ex.id] = true; save();
        $('.status', wrap).innerHTML = '<span class="pill ok">✓ Passed</span>';
        drawAfter();
        opts.onPass && opts.onPass();
      }
    }
    $('[data-check]', wrap).addEventListener('click', check);
  }

  function renderPractice(day, body) {
    body.innerHTML = `<p class="muted">${day.mastery ? 'Mastery check: these mix everything from this week. Try each one <b>without hints first</b>. If you need the hints, that is useful information, not failure.' : 'Write code until every check passes. Stuck for more than 5 minutes? Open a hint. That is what they are for.'}</p>`;
    day.practice.forEach(ex => exerciseCard(day, ex, body, {
      onPass: () => { if (day.practice.every(e => state.passed[e.id])) toast('Practice complete! On to the challenge →'); },
    }));
  }

  function renderChallenge(day, body) {
    const c = day.challenge;
    if (c.leetcode) {
      body.innerHTML = `<div class="callout tip"><b>This is a real LeetCode problem.</b> Solve it here first (with checks and hints), then submit the same code on LeetCode. Getting "Accepted" there is great practice for the real thing.</div>`;
    } else {
      body.innerHTML = `<div class="callout tip"><b>Mini challenge.</b> LeetCode starts on Day 8, once you know functions (LeetCode answers are always written as functions). Until then, these challenges train the same thinking.</div>`;
    }
    const lc = c.leetcode;
    const header = lc ? `<div class="lc-meta"><span class="pill ${lc.difficulty === 'Easy' ? 'ok' : 'warm'}">${lc.difficulty}</span><span class="pill">LeetCode #${lc.num}</span><a class="btn ghost" href="${lc.url}" target="_blank" rel="noopener">Open on LeetCode ↗</a></div>` : '';
    const after = (c.approach ? `<div class="approach callout ee"><strong>How to think about it:</strong> ${c.approach}</div>` : '') +
      (lc ? `<label class="check-row"><input type="checkbox" id="lcSub" ${state.lcSubmitted[c.id] ? 'checked' : ''}> I also submitted it on LeetCode and got “Accepted” (optional)</label>` : '');
    exerciseCard(day, c, body, { header, after, onPass: () => { toast('Challenge solved! 🎉'); bindLc(); } });
    function bindLc() { const cb = $('#lcSub'); if (cb) cb.onchange = () => { state.lcSubmitted[c.id] = cb.checked; save(); }; }
    bindLc();
  }

  function renderFinish(day, body) {
    const reqs = [
      ...day.practice.map(e => ({ label: e.title, ok: !!state.passed[e.id] })),
      { label: (day.challenge.leetcode ? 'LeetCode: ' : 'Challenge: ') + day.challenge.title, ok: !!state.passed[day.challenge.id] },
    ];
    const ready = reqs.every(r => r.ok);
    if (isDone(day.id) && !ui.justFinished) {
      body.innerHTML = `<div class="card"><h2>${dayName(day)} is complete ✓</h2><p class="muted">Your reflection:</p><div class="entry">${esc(state.reflections[day.id] || '(none written)')}</div>${nextLink(day)}</div>`;
      return;
    }
    if (ui.justFinished === day.id) {
      ui.justFinished = null;
      const nd = nextDay();
      const today = lessonsToday();
      // Opening several solutions means the ideas haven't settled yet: nudge toward rest over speed.
      const peeked = exercisesOf(day).filter(e => state.solutions[e.id]).length;
      const slowDown = peeked >= 2;
      const pace = slowDown
        ? `<div class="callout warn" style="text-align:left"><b>You opened ${peeked} solutions in this lesson.</b> That's completely normal at this stage. It's also a sign the ideas haven't settled yet. Best move: stop here today. Tomorrow, before the next lesson, retype those exercises <b>from memory</b> (Journey → this lesson → Practice → ↺ Reset).</div>`
        : today >= 3
        ? `<div class="callout warn" style="text-align:left"><b>${today} lessons today. Great energy!</b> You can keep going. But if the last exercises felt shaky, stopping here is smart: your brain locks new ideas in while you rest.</div>`
        : '';
      body.innerHTML = `<div class="card celebrate"><div class="big-emoji">🎉</div><h2>${dayName(day)} done!</h2>
        <p>Streak: <b>${streak()} day${streak() === 1 ? '' : 's'}</b> · Lessons today: <b>${today}</b>. ${day.cards.length} new review card${day.cards.length > 1 ? 's' : ''} will show up tomorrow.</p>
        ${pace}
        ${nd ? `<p class="muted">Next up: <b>${dayName(nd)}: ${esc(nd.title)}</b> (~${nd.minutes} min). Still fresh? Keep going. Tired? Stop here, and it will be waiting for you.</p>` : `<p class="muted">You finished this batch! Head to the Journal to ask for the next one.</p>`}
        <div class="btn-row" style="justify-content:center;margin-top:14px">
          ${!nd ? `<a class="btn primary" href="#/journal">Go to Journal</a>`
            : slowDown ? `<a class="btn primary big" href="#/today">Done for today ✓</a><a class="btn" href="#/day/${nd.id}">Keep going anyway</a>`
            : `<a class="btn primary big" href="#/day/${nd.id}">Keep going: ${dayName(nd)} →</a><a class="btn" href="#/today">Done for today</a>`}
        </div></div>`;
      return;
    }
    body.innerHTML = `
      <div class="card"><h2>Before you finish</h2>
        <ul class="req">${reqs.map(r => `<li class="${r.ok ? 'ok' : ''}"><span class="mark">${r.ok ? '✓' : ''}</span>${esc(r.label)}</li>`).join('')}</ul>
        ${ready ? '' : '<p class="small muted">Pass every exercise above to finish the day. Solutions are always there if you are stuck: read one, close it, then type it yourself.</p>'}
      </div>
      <div class="card"><h2>Reflect (2 minutes)</h2>
        <p>${esc(day.reflect)}</p>
        <textarea class="note" id="refl" placeholder="Be honest. 'I don't get X' is the most useful thing you can write here. It shapes your next lessons.">${esc(state.reflections[day.id] || '')}</textarea>
        <div class="btn-row" style="margin-top:12px"><button class="btn primary big" id="finishBtn" ${ready ? '' : 'disabled'}>Finish ${dayName(day)} ✓</button></div>
      </div>`;
    const ta = $('#refl');
    ta.addEventListener('input', () => { state.reflections[day.id] = ta.value; save(); });
    $('#finishBtn').addEventListener('click', () => {
      state.reflections[day.id] = ta.value.trim();
      state.completed[day.id] = { date: dateStr() };
      const due = dateStr(addDays(new Date(), 1));
      day.cards.forEach((_, i) => { const cid = `${day.id}:${i}`; if (!state.cards[cid]) state.cards[cid] = { box: 0, due }; });
      markActive();
      ui.justFinished = day.id;
      renderDay(day.id); updateBadge();
    });
  }
  function nextLink(day) {
    const nd = nextDay();
    return nd ? `<div class="btn-row" style="margin-top:14px"><a class="btn primary" href="#/day/${nd.id}">Go to ${dayName(nd)}: ${esc(nd.title)} →</a></div>` : '';
  }

  // ----- review -----
  let reviewQueue = null;
  function renderReview(practice) {
    if (!reviewQueue || practice) {
      let ids = practice ? Object.keys(state.cards) : dueCards();
      ids = ids.sort(() => Math.random() - .5).slice(0, practice ? 6 : 20);
      reviewQueue = { ids, i: 0, flipped: false, practice: !!practice, right: 0 };
    }
    const q = reviewQueue;
    if (!q.ids.length) {
      const has = Object.keys(state.cards).length;
      view().innerHTML = `<h1>Review</h1><div class="card celebrate"><div class="big-emoji">${has ? '✨' : '🌱'}</div><h2>${has ? 'All caught up' : 'No cards yet'}</h2>
        <p class="muted">${has ? 'Nothing is due today. Cards come back on a schedule: after 1, 2, 4, 7, 15 and 30 days.' : 'Each lesson you finish adds a few cards here.'}</p>
        ${has ? '<button class="btn" id="practiceAny">Practice a few anyway</button>' : ''}</div>`;
      const p = $('#practiceAny'); if (p) p.onclick = () => renderReview(true);
      reviewQueue = null; return;
    }
    if (q.i >= q.ids.length) {
      view().innerHTML = `<h1>Review</h1><div class="card celebrate"><div class="big-emoji">🧠</div><h2>Review done</h2><p>${q.right} of ${q.ids.length} remembered. The ones you missed come back tomorrow.</p><a class="btn primary" href="#/today">Back to Today</a></div>`;
      reviewQueue = null; updateBadge(); return;
    }
    const id = q.ids[q.i]; const card = cardById(id);
    if (!card) { q.i++; return renderReview(); }
    const day = dayById(id.split(':')[0]);
    view().innerHTML = `<h1>Review</h1><p class="muted">Card ${q.i + 1} of ${q.ids.length}${q.practice ? ' · practice round (does not change the schedule)' : ''} · from ${dayName(day)}: ${esc(day.title)}</p>
      <div class="card flash"><div class="q">${card.q}</div>${q.flipped ? `<div class="a">${card.a}</div>` : '<p class="muted small" style="margin-top:14px">Answer in your head (or out loud), then reveal.</p>'}</div>
      <div class="btn-row" style="justify-content:center;margin-top:16px">
        ${q.flipped ? `<button class="btn" data-r="0">Not yet ✗</button><button class="btn primary" data-r="1">I knew it ✓</button>` : `<button class="btn primary big" id="flip">Show answer</button>`}
      </div>`;
    const f = $('#flip'); if (f) f.onclick = () => { q.flipped = true; renderReview(); };
    $$('[data-r]').forEach(b => b.onclick = () => {
      const good = b.dataset.r === '1';
      if (good) q.right++;
      if (!q.practice) {
        const c = state.cards[id];
        c.box = good ? Math.min(c.box + 1, INTERVALS.length - 1) : 0;
        c.due = dateStr(addDays(new Date(), INTERVALS[c.box]));
        markActive();
      }
      q.i++; q.flipped = false; renderReview();
    });
  }

  // ----- journal -----
  function renderJournal() {
    const entries = DAYS.filter(d => state.completed[d.id] || state.reflections[d.id]);
    view().innerHTML = `<h1>Journal</h1>
      <p class="muted">Your reflections, newest first. When you finish a batch of lessons, copy the summary and paste it to Claude. The next lessons will be built around what you found hard.</p>
      <div class="btn-row"><button class="btn primary" id="copySum">Copy summary for Claude</button></div>
      <div style="margin-top:18px">${entries.length ? entries.reverse().map(d => `<div class="entry"><div class="when">${dayName(d)} · ${esc(d.title)}${state.completed[d.id] ? ' · ' + state.completed[d.id].date : ''}</div><div>${esc(state.reflections[d.id] || '(no reflection)')}</div></div>`).join('') : '<p class="muted">Nothing yet. Your first reflection appears after Day 1.</p>'}</div>`;
    $('#copySum').onclick = async () => {
      const text = buildSummary();
      try { await navigator.clipboard.writeText(text); toast('Copied! Paste it to Claude.'); }
      catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('Copied!'); }
    };
  }
  function buildSummary() {
    const lines = ['Langkah progress summary. Please write my next batch of lessons.', ''];
    lines.push(`Started: ${state.startedAt || 'not yet'} · Today: ${dateStr()} · Streak: ${streak()} · Lessons done: ${Object.keys(state.completed).length}/${DAYS.length} released`);
    lines.push('');
    DAYS.forEach(d => {
      if (!state.completed[d.id] && !dayProgress(d)) return;
      const struggled = exercisesOf(d).filter(e => state.solutions[e.id] || (state.hints[e.id] || 0) >= 2).map(e => `${e.title} (hints ${state.hints[e.id] || 0}${state.solutions[e.id] ? ', viewed solution' : ''})`);
      lines.push(`${dayName(d)} ${d.title}: ${state.completed[d.id] ? 'done ' + state.completed[d.id].date : `in progress (${dayProgress(d)}/${exercisesOf(d).length})`}`);
      if (struggled.length) lines.push(`  Needed help: ${struggled.join('; ')}`);
      if (state.reflections[d.id]) lines.push(`  Reflection: ${state.reflections[d.id]}`);
    });
    const weak = Object.entries(state.cards).filter(([, c]) => c.box === 0).map(([id]) => cardById(id)).filter(Boolean).map(c => c.q.replace(/<[^>]+>/g, ''));
    if (weak.length) { lines.push(''); lines.push('Review cards I keep forgetting: ' + weak.slice(0, 10).join(' | ')); }
    return lines.join('\n');
  }

  // ----- start here -----
  function renderStart() {
    view().innerHTML = L.startHere;
    const go = $('#startGo'); if (go) go.onclick = () => { markActive(); location.hash = '#/day/' + (nextDay() || DAYS[0]).id; };
  }

  // ----- settings -----
  function renderSettings() {
    view().innerHTML = `<h1>Settings</h1>
      <div class="card"><h2>Appearance</h2><div class="btn-row">${['auto', 'light', 'dark'].map(t => `<button class="btn ${state.theme === t ? 'primary' : ''}" data-theme="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div></div>
      <div class="card"><h2>Back up your progress</h2>
        <p class="muted">Progress is saved in this browser only. Download a backup every week or so, and before clearing browser data or switching computers.</p>
        <div class="btn-row"><button class="btn primary" id="exp">Download backup</button><label class="btn">Restore from backup<input type="file" id="imp" accept="application/json" hidden></label></div></div>
      <div class="card"><h2>Python engine</h2><p class="muted">Code runs inside your browser (Pyodide, Python 3.12). Nothing is sent anywhere. The first load downloads about 10 MB, then it's cached.</p><button class="btn" id="restartPy">Restart Python</button></div>
      <div class="card"><h2>Start over</h2><p class="muted">Erases all progress, code, reflections and review cards in this browser.</p><button class="btn" id="reset" style="color:var(--bad)">Reset everything</button></div>`;
    $$('[data-theme]').forEach(b => b.onclick = () => { state.theme = b.dataset.theme; save(); applyTheme(); renderSettings(); });
    $('#exp').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `langkah-backup-${dateStr()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    $('#imp').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const s = JSON.parse(await f.text()); if (s.version !== 1) throw new Error(); state = Object.assign(fresh(), s); save(); applyTheme(); toast('Progress restored'); renderSettings(); updateBadge(); }
      catch (err) { toast('That file is not a Langkah backup'); }
    };
    $('#restartPy').onclick = () => { PyRunner.restart(); toast('Restarting Python…'); };
    $('#reset').onclick = () => { if (confirm('Erase ALL progress? Consider downloading a backup first.') && confirm('Really erase everything?')) { state = fresh(); save(); applyTheme(); toast('Reset done'); renderSettings(); updateBadge(); } };
  }

  // ---------- shell ----------
  function applyTheme() {
    if (state.theme === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', state.theme);
  }
  function updateBadge() { const n = dueCards().length; const b = $('#reviewBadge'); b.hidden = !n; b.textContent = n; }

  function route() {
    const [page, arg] = (location.hash.replace(/^#\/?/, '') || 'today').split('/');
    $$('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.page === page || (page === 'day' && a.dataset.page === 'journey')));
    if (page !== 'review') reviewQueue = null;
    ({ today: renderToday, journey: renderJourney, day: () => renderDay(arg), review: () => renderReview(), journal: renderJournal, start: renderStart, settings: renderSettings }[page] || renderToday)();
    updateBadge();
    view().focus({ preventScroll: true });
    if (page !== 'day') window.scrollTo({ top: 0 });
  }

  PyRunner.onStatus((s) => {
    const el = $('#pyStatus'); el.dataset.s = s;
    $('.label', el).textContent = { sleeping: 'Python sleeping', loading: 'Python warming up…', ready: 'Python ready', error: 'Python failed to load (offline?)' }[s];
  });
  applyTheme();
  window.addEventListener('hashchange', route);
  route();
})();
