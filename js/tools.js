// Side/Drawer Tools Panel: College Calculator + Text Scratchpad + Finger/Stylus/Mouse Drawing Pad

export function mountToolsPanel(root) {
  let activeTab = 'calc'; // 'calc' | 'notes' | 'draw'
  let calcExpr = '';
  let calcDisplay = '0';
  let calcHistory = [];
  let notesText = '';
  let isOpen = false;

  // Drawing pad state
  let drawColor = '#F4F4F6';
  let isEraser = false;
  let strokes = []; // array of { color, width, points: [{x,y}] }
  let currentStroke = null;
  let canvasEl = null;
  let ctx = null;

  root.innerHTML = `
    <aside class="tools-panel hidden" id="tools-panel" aria-label="Outils calculatrice et brouillon">
      <div class="tools-head">
        <div class="tools-tabs" role="tablist">
          <button type="button" class="t-tab active" data-ttab="calc">Calculette</button>
          <button type="button" class="t-tab" data-ttab="notes">Notes</button>
          <button type="button" class="t-tab" data-ttab="draw">Dessin</button>
        </div>
        <button type="button" class="back-btn" id="btn-close-tools" aria-label="Fermer les outils">✕</button>
      </div>

      <!-- TAB 1: COLLEGE CALCULATOR -->
      <div class="tools-pane" data-tpane="calc">
        <div class="calc-screen">
          <div class="calc-hist" data-calc-hist></div>
          <div class="calc-expr mono" data-calc-expr>&nbsp;</div>
          <div class="calc-val mono" data-calc-val>0</div>
        </div>
        <div class="calc-grid" data-calc-grid>
          <button type="button" class="c-btn c-fn" data-cact="clear">C</button>
          <button type="button" class="c-btn c-fn" data-cact="back">⌫</button>
          <button type="button" class="c-btn c-fn" data-cval="(">(</button>
          <button type="button" class="c-btn c-fn" data-cval=")">)</button>

          <button type="button" class="c-btn c-sci" data-cact="sq">x²</button>
          <button type="button" class="c-btn c-sci" data-cact="sqrt">√</button>
          <button type="button" class="c-btn c-sci" data-cval="π">π</button>
          <button type="button" class="c-btn c-op" data-cval="÷">÷</button>

          <button type="button" class="c-btn" data-cval="7">7</button>
          <button type="button" class="c-btn" data-cval="8">8</button>
          <button type="button" class="c-btn" data-cval="9">9</button>
          <button type="button" class="c-btn c-op" data-cval="×">×</button>

          <button type="button" class="c-btn" data-cval="4">4</button>
          <button type="button" class="c-btn" data-cval="5">5</button>
          <button type="button" class="c-btn" data-cval="6">6</button>
          <button type="button" class="c-btn c-op" data-cval="-">−</button>

          <button type="button" class="c-btn" data-cval="1">1</button>
          <button type="button" class="c-btn" data-cval="2">2</button>
          <button type="button" class="c-btn" data-cval="3">3</button>
          <button type="button" class="c-btn c-op" data-cval="+">+</button>

          <button type="button" class="c-btn c-zero" data-cval="0">0</button>
          <button type="button" class="c-btn" data-cval=".">,</button>
          <button type="button" class="c-btn c-eq" data-cact="eval">=</button>
        </div>
      </div>

      <!-- TAB 2: KEYBOARD SCRATCHPAD -->
      <div class="tools-pane hidden" data-tpane="notes">
        <div class="notes-bar">
          <span class="muted" style="font-size:12px">Pose tes étapes au clavier (sans stylet)</span>
          <button type="button" class="mq-refresh" id="btn-clear-notes">Effacer</button>
        </div>
        <textarea
          id="scratch-notes"
          class="scratch-textarea mono"
          placeholder="Ex :&#10;3/4 = 9/12&#10;9/12 + 2/12 = 11/12&#10;&#10;ou 4,5² = 20,25"
          spellcheck="false"
        ></textarea>
      </div>

      <!-- TAB 3: DRAWING WHITEBOARD (FINGER / STYLUS / MOUSE) -->
      <div class="tools-pane hidden" data-tpane="draw">
        <div class="draw-bar">
          <div class="draw-colors">
            <button type="button" class="d-col active" data-dcol="#F4F4F6" style="background:#F4F4F6" aria-label="Blanc"></button>
            <button type="button" class="d-col" data-dcol="#60A5FA" style="background:#60A5FA" aria-label="Bleu"></button>
            <button type="button" class="d-col" data-dcol="#4ADE80" style="background:#4ADE80" aria-label="Vert"></button>
            <button type="button" class="d-col" data-dcol="#FACC15" style="background:#FACC15" aria-label="Jaune"></button>
          </div>
          <div class="draw-actions">
            <button type="button" class="mq-refresh" id="btn-draw-eraser">Gomme</button>
            <button type="button" class="mq-refresh" id="btn-draw-undo">↶</button>
            <button type="button" class="mq-refresh" id="btn-draw-clear">Effacer</button>
          </div>
        </div>
        <div class="canvas-wrap">
          <canvas id="scratch-canvas" class="scratch-canvas"></canvas>
        </div>
        <div class="muted" style="font-size:11.5px; text-align:center">Dessine au doigt, à la souris ou au stylet</div>
      </div>
    </aside>
  `;

  const panel = root.querySelector('#tools-panel');
  const exprEl = root.querySelector('[data-calc-expr]');
  const valEl = root.querySelector('[data-calc-val]');
  const histEl = root.querySelector('[data-calc-hist]');
  const notesEl = root.querySelector('#scratch-notes');
  canvasEl = root.querySelector('#scratch-canvas');
  ctx = canvasEl.getContext('2d');

  // --- Safe Arithmetic Evaluator (supports +, -, *, /, (), decimals, sqrt(), ^2, π) ---
  function safeEval(raw) {
    let s = raw
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, `(${Math.PI})`);

    // Support implicit multiplication like 2(3+4) or 2π
    s = s.replace(/(\d|\))\(/g, '$1*(').replace(/\)(\d)/g, ')*$1');

    // Tokenize numbers, operators, parens, sqrt, ^
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/[0-9.]/.test(ch)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const n = Number(s.slice(i, j));
        if (Number.isNaN(n)) return null;
        tokens.push({ t: 'num', v: n });
        i = j;
      } else if (s.slice(i, i + 4) === 'sqrt') {
        tokens.push({ t: 'fn', v: 'sqrt' });
        i += 4;
      } else if ('+-*/^()'.includes(ch)) {
        tokens.push({ t: ch, v: ch });
        i++;
      } else {
        return null;
      }
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];

    function parseAdd() {
      let left = parseMul();
      if (left === null) return null;
      while (peek() && (peek().t === '+' || peek().t === '-')) {
        const op = eat().t;
        const right = parseMul();
        if (right === null) return null;
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseMul() {
      let left = parsePow();
      if (left === null) return null;
      while (peek() && (peek().t === '*' || peek().t === '/')) {
        const op = eat().t;
        const right = parsePow();
        if (right === null) return null;
        if (op === '/' && right === 0) return NaN;
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parsePow() {
      let left = parseUnary();
      if (left === null) return null;
      while (peek() && peek().t === '^') {
        eat();
        const right = parseUnary();
        if (right === null) return null;
        left = Math.pow(left, right);
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().t === '-') { eat(); const v = parseUnary(); return v === null ? null : -v; }
      if (peek() && peek().t === '+') { eat(); return parseUnary(); }
      if (peek() && peek().t === 'fn' && peek().v === 'sqrt') {
        eat();
        const v = parseUnary();
        if (v === null) return null;
        return v < 0 ? NaN : Math.sqrt(v);
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) return null;
      if (tok.t === 'num') { eat(); return tok.v; }
      if (tok.t === '(') {
        eat();
        const v = parseAdd();
        if (v === null || !peek() || peek().t !== ')') return null;
        eat();
        return v;
      }
      return null;
    }

    const res = parseAdd();
    if (res === null || pos !== tokens.length) return null;
    return res;
  }

  function formatCalcNum(n) {
    if (!Number.isFinite(n)) return 'Erreur';
    const rounded = Math.round(n * 1e6) / 1e6;
    return String(rounded).replace('.', ',');
  }

  function renderCalc() {
    exprEl.textContent = calcExpr ? calcExpr.replace(/\./g, ',').replace(/sqrt\(/g, '√(').replace(/\^2/g, '²') : '\u00A0';
    valEl.textContent = calcDisplay;
    histEl.innerHTML = calcHistory.slice(0, 3).map((h) => `<div class="mono ch-line">${h}</div>`).join('');
  }

  root.querySelector('[data-calc-grid]').addEventListener('click', (e) => {
    const btn = e.target.closest('.c-btn');
    if (!btn) return;
    const val = btn.dataset.cval;
    const act = btn.dataset.cact;

    if (act === 'clear') {
      calcExpr = '';
      calcDisplay = '0';
      renderCalc();
      return;
    }
    if (act === 'back') {
      if (calcExpr.endsWith('sqrt(')) calcExpr = calcExpr.slice(0, -5);
      else if (calcExpr.endsWith('^2')) calcExpr = calcExpr.slice(0, -2);
      else calcExpr = calcExpr.slice(0, -1);
      calcDisplay = calcExpr ? calcExpr.replace(/\./g, ',') : '0';
      renderCalc();
      return;
    }
    if (act === 'sq') {
      if (!calcExpr && calcDisplay !== '0' && calcDisplay !== 'Erreur') {
        calcExpr = calcDisplay.replace(',', '.');
      }
      if (calcExpr) {
        calcExpr += '^2';
        const r = safeEval(calcExpr);
        if (r !== null && Number.isFinite(r)) {
          const disp = formatCalcNum(r);
          calcHistory.unshift(`${calcExpr.replace(/\./g, ',').replace(/\^2/g, '²')} = ${disp}`);
          calcDisplay = disp;
          calcExpr = String(Math.round(r * 1e6) / 1e6);
        }
      }
      renderCalc();
      return;
    }
    if (act === 'sqrt') {
      // If a number is already computed, take its sqrt directly!
      if (calcExpr && /^[0-9.]+$/.test(calcExpr)) {
        const n = Number(calcExpr);
        const r = Math.sqrt(n);
        const disp = formatCalcNum(r);
        calcHistory.unshift(`√${calcExpr.replace('.', ',')} = ${disp}`);
        calcDisplay = disp;
        calcExpr = Number.isFinite(r) ? String(Math.round(r * 1e6) / 1e6) : '';
      } else {
        calcExpr += 'sqrt(';
      }
      renderCalc();
      return;
    }
    if (act === 'eval') {
      if (!calcExpr) return;
      // Auto-close open parens for convenience
      const openCount = (calcExpr.match(/\(/g) || []).length;
      const closeCount = (calcExpr.match(/\)/g) || []).length;
      const balanced = calcExpr + ')'.repeat(Math.max(0, openCount - closeCount));
      const r = safeEval(balanced);
      if (r === null || !Number.isFinite(r)) {
        calcDisplay = 'Erreur';
      } else {
        const disp = formatCalcNum(r);
        const prettyExpr = balanced.replace(/\./g, ',').replace(/sqrt\(/g, '√(').replace(/\^2/g, '²');
        calcHistory.unshift(`${prettyExpr} = ${disp}`);
        calcDisplay = disp;
        calcExpr = String(Math.round(r * 1e6) / 1e6);
      }
      renderCalc();
      return;
    }

    if (val) {
      calcExpr += val;
      calcDisplay = calcExpr.replace(/\./g, ',').replace(/sqrt\(/g, '√(').replace(/\^2/g, '²');
      renderCalc();
    }
  });

  // --- Text Notes ---
  notesEl.addEventListener('input', () => { notesText = notesEl.value; });
  root.querySelector('#btn-clear-notes').addEventListener('click', () => {
    notesText = '';
    notesEl.value = '';
    notesEl.focus();
  });

  // --- Drawing Canvas (Pointer Events: Finger, Apple Pencil/Stylus, Mouse) ---
  function resizeCanvas() {
    if (!canvasEl || panel.classList.contains('hidden') || activeTab !== 'draw') return;
    const rect = canvasEl.parentElement.getBoundingClientRect();
    if (rect.width < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.round(rect.width * dpr);
    canvasEl.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawCanvas();
  }

  function redrawCanvas() {
    if (!ctx || !canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvasEl.width / dpr;
    const h = canvasEl.height / dpr;
    ctx.clearRect(0, 0, w, h);

    // Subtle blueprint dots/grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let x = 20; x < w; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 20; y < h; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const st of strokes) {
      if (st.points.length < 2) continue;
      ctx.strokeStyle = st.eraser ? '#0C0E13' : st.color;
      ctx.lineWidth = st.width;
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      ctx.stroke();
    }
  }

  function getPoint(e) {
    const rect = canvasEl.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvasEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvasEl.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    currentStroke = {
      color: drawColor,
      eraser: isEraser,
      width: isEraser ? 16 : 2.6,
      points: [pt, { x: pt.x + 0.1, y: pt.y + 0.1 }]
    };
    strokes.push(currentStroke);
    redrawCanvas();
  });

  canvasEl.addEventListener('pointermove', (e) => {
    if (!currentStroke) return;
    e.preventDefault();
    currentStroke.points.push(getPoint(e));
    redrawCanvas();
  });

  const endDraw = () => { currentStroke = null; };
  canvasEl.addEventListener('pointerup', endDraw);
  canvasEl.addEventListener('pointercancel', endDraw);

  root.querySelectorAll('[data-dcol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drawColor = btn.dataset.dcol;
      isEraser = false;
      root.querySelectorAll('[data-dcol]').forEach((b) => b.classList.toggle('active', b === btn));
      root.querySelector('#btn-draw-eraser').classList.remove('active-eraser');
    });
  });

  const eraserBtn = root.querySelector('#btn-draw-eraser');
  eraserBtn.addEventListener('click', () => {
    isEraser = !isEraser;
    eraserBtn.classList.toggle('active-eraser', isEraser);
  });

  root.querySelector('#btn-draw-undo').addEventListener('click', () => {
    strokes.pop();
    redrawCanvas();
  });

  root.querySelector('#btn-draw-clear').addEventListener('click', () => {
    strokes = [];
    redrawCanvas();
  });

  window.addEventListener('resize', resizeCanvas);

  // --- Tabs & Open/Close API ---
  function switchTab(tab) {
    activeTab = tab;
    root.querySelectorAll('[data-ttab]').forEach((b) => b.classList.toggle('active', b.dataset.ttab === tab));
    root.querySelectorAll('[data-tpane]').forEach((p) => p.classList.toggle('hidden', p.dataset.tpane !== tab));
    if (tab === 'draw') {
      requestAnimationFrame(resizeCanvas);
    } else if (tab === 'notes') {
      notesEl.value = notesText;
    }
  }

  root.querySelectorAll('[data-ttab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.ttab));
  });

  function setOpen(open, tab) {
    isOpen = open;
    panel.classList.toggle('hidden', !open);
    document.body.classList.toggle('tools-open', open);
    if (open && tab) switchTab(tab);
    if (open && activeTab === 'draw') requestAnimationFrame(resizeCanvas);
  }

  root.querySelector('#btn-close-tools').addEventListener('click', () => setOpen(false));

  renderCalc();

  return {
    toggle(tab) {
      if (isOpen && (!tab || tab === activeTab)) setOpen(false);
      else setOpen(true, tab || activeTab);
    },
    open(tab) { setOpen(true, tab || activeTab); },
    close() { setOpen(false); }
  };
}
