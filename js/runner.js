// Runs Python in the browser with Pyodide, inside a Web Worker so an
// infinite loop can be stopped instead of freezing the page.
(function () {
  const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const TIMEOUT_MS = 5000;

  // Helpers available to every exercise's tests (never shown to the learner).
  const PRELUDE = String.raw`
from typing import List, Optional, Dict, Tuple

def __check(actual, expected):
    if actual != expected:
        raise AssertionError(f"expected {expected!r}, but got {actual!r}")

def __close(actual, expected, tol=1e-6):
    if not isinstance(actual, (int, float)) or isinstance(actual, bool) or abs(actual - expected) > tol:
        raise AssertionError(f"expected about {expected!r}, but got {actual!r}")

def __lines(text=None):
    text = __output__ if text is None else text
    return [line.rstrip() for line in text.strip().split("\n")] if text.strip() else []

def __calls(name):
    # True if the learner's code calls the built-in name(...), not e.g. find_max(...).
    import re
    return re.search(r"(?<![\w.])" + name + r"\s*\(", __code__) is not None

def __rerun(**values):
    # Run the learner's code again with different starting values,
    # so a hard-coded answer doesn't pass.
    import re, io, contextlib
    src = __code__
    for name, value in values.items():
        src = re.sub(r"^" + name + r"\s*=.*$", name + " = " + repr(value), src, count=1, flags=re.M)
    g = {"__builtins__": __builtins__}
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(src, g)
    g["__out__"] = buf.getvalue()
    return g
`;

  const WORKER_SRC = `
    importScripts('${PYODIDE_URL}pyodide.js');
    let py;
    const ready = loadPyodide({ indexURL: '${PYODIDE_URL}' }).then(p => { py = p; postMessage({ type: 'ready' }); })
      .catch(err => postMessage({ type: 'loadError', error: String(err) }));
    onmessage = async (e) => {
      await ready;
      const { id, code, tests, prelude } = e.data;
      const ns = py.globals.get('dict')();
      let out = '';
      const write = { batched: s => { out += s + '\\n'; } };
      py.setStdout(write); py.setStderr(write);
      py.setStdin({ stdin: () => { throw new Error('input() is not available on this site. Put the value in a variable instead.'); } });
      let error = null, shown = '';
      const results = [];
      try {
        ns.set('__code__', code);
        await py.runPythonAsync(prelude, { globals: ns });
        try { await py.runPythonAsync(code, { globals: ns }); }
        catch (err) { error = String(err.message || err); }
        shown = out;
        if (tests && tests.length && !error) {
          ns.set('__output__', shown);
          for (const t of tests) {
            try { await py.runPythonAsync(t.code, { globals: ns }); results.push({ name: t.name, ok: true }); }
            catch (err) { results.push({ name: t.name, ok: false, msg: String(err.message || err) }); }
          }
        }
      } finally { ns.destroy(); }
      postMessage({ type: 'result', id, out: shown, error, results });
    };
  `;

  let worker = null, readyPromise = null, nextId = 1;
  const pending = new Map();
  const listeners = new Set();
  let status = 'sleeping';

  function setStatus(s) { status = s; listeners.forEach(fn => fn(s)); }

  function boot() {
    if (readyPromise) return readyPromise;
    setStatus('loading');
    readyPromise = new Promise((resolve, reject) => {
      try {
        const blob = new Blob([WORKER_SRC], { type: 'text/javascript' });
        worker = new Worker(URL.createObjectURL(blob));
      } catch (err) {
        setStatus('error'); reject(err); return;
      }
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.type === 'ready') { setStatus('ready'); resolve(); }
        else if (m.type === 'loadError') { setStatus('error'); reject(new Error(m.error)); }
        else if (m.type === 'result') {
          const p = pending.get(m.id);
          if (p) { clearTimeout(p.timer); pending.delete(m.id); p.resolve(m); }
        }
      };
      worker.onerror = (e) => { setStatus('error'); reject(new Error(e.message || 'Python failed to start')); };
    });
    return readyPromise;
  }

  function restart() {
    if (worker) worker.terminate();
    worker = null; readyPromise = null;
    pending.forEach(p => p.resolve({ timeout: true, out: '', results: [] }));
    pending.clear();
    boot().catch(() => {});
  }

  async function run(code, tests) {
    await boot();
    const id = nextId++;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        resolve({ timeout: true, out: '', results: [] });
        restart();
      }, TIMEOUT_MS);
      pending.set(id, { resolve, timer });
      worker.postMessage({ id, code, tests: tests || [], prelude: PRELUDE });
    });
  }

  // Turn a Pyodide traceback into something a beginner can act on.
  const EXPLAIN = {
    SyntaxError: 'Python could not read this line. Look for a missing quote, bracket, colon (:) or comma.',
    IndentationError: 'The spacing at the start of a line is off. Lines inside an if/for/def need 4 spaces.',
    NameError: 'Python does not know this name. Check the spelling, and make sure you created it before using it.',
    TypeError: 'You mixed types that do not work together (like text + number), or called a function with the wrong inputs.',
    IndexError: 'You asked for a position that does not exist. Remember: indexes start at 0, and the last one is len - 1.',
    KeyError: 'That key is not in the dictionary. Use .get(key, default) or check with "in" first.',
    ZeroDivisionError: 'You divided by zero. Check the value of the bottom number.',
    AttributeError: 'That type does not have this method. Check the spelling, or the type of your value.',
    ValueError: 'The type is right but the value is not, e.g. int("hello").',
    AssertionError: 'A check did not pass.',
    UnboundLocalError: 'You used a variable inside a function before giving it a value there.',
    RecursionError: 'A function kept calling itself forever. It needs a stopping case.',
  };

  function explainError(raw) {
    if (!raw) return null;
    const lines = raw.trim().split('\n');
    const last = lines[lines.length - 1];
    const type = (last.match(/^(\w+(?:Error|Exception))/) || [])[1] || 'Error';
    let line = null;
    for (const l of lines) { const m = l.match(/File "<exec>", line (\d+)/); if (m) line = Number(m[1]); }
    // Keep the caret snippet for syntax errors.
    let snippet = '';
    const i = lines.findIndex(l => /File "<exec>", line \d+$/.test(l.trim()));
    if (i >= 0 && /SyntaxError|IndentationError/.test(type)) snippet = lines.slice(i + 1, lines.length - 1).join('\n');
    return { type, message: last, line, snippet, hint: EXPLAIN[type] || 'Read the last line of the error. It usually says what went wrong.' };
  }

  window.PyRunner = {
    boot, run, restart, explainError,
    get status() { return status; },
    onStatus(fn) { listeners.add(fn); fn(status); },
  };
})();
