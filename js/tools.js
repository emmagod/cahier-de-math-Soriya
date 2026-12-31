// Floating Movable & Resizable Tools Window:
// College Calculator + Keyboard Notes + Apple Pencil / Finger / Mouse Drawing Pad

const WIN_STORAGE_KEY = 'maths_4e3e_tools_win_v1';

export function mountToolsPanel(root) {
  let activeTab = 'calc'; // 'calc' | 'notes' | 'draw'
  let calcExpr = '';
  let calcDisplay = '0';
  let calcHistory = [];
  let notesText = '';
  let isOpen = false;
  let isExpanded = false;

  // Floating window geometry (px in viewport coordinates)
  let winRect = null; // { left, top, width, height }
  let savedCustomRect = null;
  try {
    const raw = localStorage.getItem(WIN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Number.isFinite(parsed.width) && Number.isFinite(parsed.height)) {
        savedCustomRect = parsed;
      }
    }
  } catch {
    // ignore storage errors
  }

  // Drawing pad state
  let drawColor = '#F4F4F6';
  let isEraser = false;
  let strokes = []; // array of { color, eraser, width, points: [{x,y}] }
  let currentStroke = null;
  let canvasEl = null;
  let ctx = null;

  root.innerHTML = `
    <aside class="tools-panel hidden" id="tools-panel" aria-label="Outils calculatrice et brouillon">
      <div class="tools-top-resize" data-resize="n" title="Tirer vers le haut ou le bas pour redimensionner" aria-label="Redimensionner en hauteur">
        <span class="tools-top-pill"></span>
      </div>

      <div class="tools-head" id="tools-drag-handle" title="Glisser pour déplacer la fenêtre">
        <span class="tools-grip" aria-hidden="true">⋮⋮</span>
        <div class="tools-tabs" role="tablist">
          <button type="button" class="t-tab active" data-ttab="calc">Calculette</button>
          <button type="button" class="t-tab" data-ttab="notes">Notes</button>
          <button type="button" class="t-tab" data-ttab="draw">Dessin</button>
        </div>
        <div class="tools-win-btns">
          <button type="button" class="win-icon-btn" id="btn-snap-bottom" title="Placer en bas de l'écran" aria-label="Placer en bas">↓</button>
          <button type="button" class="win-icon-btn" id="btn-expand-tools" title="Agrandir / Réduire" aria-label="Agrandir ou réduire">⤢</button>
          <button type="button" class="win-icon-btn win-close-btn" id="btn-close-tools" title="Fermer" aria-label="Fermer les outils">✕</button>
        </div>
      </div>

      <!-- TAB 1: COLLEGE CALCULATOR -->
      <div class="tools-pane tools-pane-calc" data-tpane="calc">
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
      <div class="tools-pane tools-pane-fill hidden" data-tpane="notes">
        <div class="notes-bar">
          <span class="muted" style="font-size:12px">Pose tes étapes au clavier</span>
          <button type="button" class="mq-refresh" id="btn-clear-notes">Effacer</button>
        </div>
        <textarea
          id="scratch-notes"
          class="scratch-textarea mono"
          placeholder="Ex :&#10;3/4 = 9/12&#10;9/12 + 2/12 = 11/12&#10;&#10;ou 4,5² = 20,25"
          spellcheck="false"
        ></textarea>
      </div>

      <!-- TAB 3: DRAWING WHITEBOARD (APPLE PENCIL / FINGER / MOUSE) -->
      <div class="tools-pane tools-pane-fill hidden" data-tpane="draw">
        <div class="draw-bar">
          <div class="draw-colors">
            <button type="button" class="d-col active" data-dcol="#F4F4F6" style="background:#F4F4F6" aria-label="Blanc"></button>
            <button type="button" class="d-col" data-dcol="#60A5FA" style="background:#60A5FA" aria-label="Bleu"></button>
            <button type="button" class="d-col" data-dcol="#4ADE80" style="background:#4ADE80" aria-label="Vert"></button>
            <button type="button" class="d-col" data-dcol="#FACC15" style="background:#FACC15" aria-label="Jaune"></button>
          </div>
          <div class="draw-actions">
            <button type="button" class="mq-refresh" id="btn-draw-eraser">Gomme</button>
            <button type="button" class="mq-refresh" id="btn-draw-undo" title="Annuler le dernier trait">↶</button>
            <button type="button" class="mq-refresh" id="btn-draw-clear">Effacer</button>
          </div>
        </div>
        <div class="canvas-wrap" id="canvas-wrap">
          <canvas id="scratch-canvas" class="scratch-canvas"></canvas>
        </div>
        <div class="draw-footer-hint">
          <span>Stylet, doigt ou souris · glisse la barre du haut pour déplacer</span>
        </div>
      </div>

      <!-- Resize handles (corners) -->
      <div class="tools-resize-handle tools-resize-se" data-resize="se" title="Glisser pour agrandir ou réduire" aria-label="Redimensionner">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path d="M6 14 14 6"/>
          <path d="M10.5 14 14 10.5"/>
        </svg>
      </div>
      <div class="tools-resize-handle tools-resize-sw" data-resize="sw" title="Glisser pour redimensionner" aria-label="Redimensionner à gauche"></div>
    </aside>
  `;

  const panel = root.querySelector('#tools-panel');
  const dragHandle = root.querySelector('#tools-drag-handle');
  const expandBtn = root.querySelector('#btn-expand-tools');
  const snapBottomBtn = root.querySelector('#btn-snap-bottom');
  const exprEl = root.querySelector('[data-calc-expr]');
  const valEl = root.querySelector('[data-calc-val]');
  const histEl = root.querySelector('[data-calc-hist]');
  const notesEl = root.querySelector('#scratch-notes');
  const canvasWrap = root.querySelector('#canvas-wrap');
  canvasEl = root.querySelector('#scratch-canvas');
  ctx = canvasEl.getContext('2d');

  // --- Floating Window Geometry & Persistence ---
  const MIN_W = 290;
  const MIN_H = 300;
  const TOP_MARGIN = 58;
  const BOTTOM_NAV_H = 74;
  const EDGE_PAD = 10;

  function getViewportBounds() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return {
      vw,
      vh,
      maxW: Math.max(MIN_W, vw - EDGE_PAD * 2),
      maxH: Math.max(MIN_H, vh - TOP_MARGIN - BOTTOM_NAV_H - 8)
    };
  }

  function clampRect(r) {
    const { vw, vh, maxW, maxH } = getViewportBounds();
    const width = Math.round(Math.min(maxW, Math.max(MIN_W, r.width)));
    const height = Math.round(Math.min(maxH, Math.max(MIN_H, r.height)));
    const maxLeft = Math.max(EDGE_PAD, vw - width - EDGE_PAD);
    const maxTop = Math.max(TOP_MARGIN, vh - BOTTOM_NAV_H - height);
    const left = Math.round(Math.min(maxLeft, Math.max(EDGE_PAD, r.left)));
    const top = Math.round(Math.min(maxTop, Math.max(TOP_MARGIN, r.top)));
    return { left, top, width, height };
  }

  function getBottomLargeRect() {
    const { vw, vh, maxW, maxH } = getViewportBounds();
    const width = Math.min(maxW, vw >= 720 ? Math.min(820, Math.round(vw * 0.92)) : maxW);
    // Generous lower-half drawing area (on iPad portrait ~45% height, never overlapping top header)
    const targetH = vw >= 720 ? Math.round(vh * 0.46) : Math.round(vh * 0.50);
    const height = Math.min(maxH, Math.max(360, targetH));
    const left = Math.round((vw - width) / 2);
    const top = Math.round(vh - BOTTOM_NAV_H - height - 4);
    return clampRect({ left, top, width, height });
  }

  function getCompactRect() {
    const { vw, vh, maxW, maxH } = getViewportBounds();
    const width = Math.min(maxW, 350);
    const height = Math.min(maxH, 415);
    const left = vw >= 820 ? vw - width - 18 : Math.round((vw - width) / 2);
    const top = vh - BOTTOM_NAV_H - height - 4;
    return clampRect({ left, top, width, height });
  }

  function saveWinRect(r) {
    savedCustomRect = { ...r };
    try {
      localStorage.setItem(WIN_STORAGE_KEY, JSON.stringify(savedCustomRect));
    } catch {
      // ignore
    }
  }

  function applyWinRect(r, { persist = false } = {}) {
    winRect = clampRect(r);
    panel.style.left = `${winRect.left}px`;
    panel.style.top = `${winRect.top}px`;
    panel.style.width = `${winRect.width}px`;
    panel.style.height = `${winRect.height}px`;

    const { vw, vh } = getViewportBounds();
    isExpanded = winRect.width >= Math.min(vw - 40, 560) || winRect.height >= Math.round(vh * 0.42);
    expandBtn.textContent = isExpanded ? '⤡' : '⤢';
    expandBtn.title = isExpanded ? 'Réduire la fenêtre' : 'Agrandir pour dessiner';

    if (persist) saveWinRect(winRect);
    if (isOpen && activeTab === 'draw') {
      requestAnimationFrame(resizeCanvas);
    }
  }

  // --- Drag-to-Move (Header bar) ---
  let dragState = null;

  dragHandle.addEventListener('pointerdown', (e) => {
    // Do not start dragging when tapping tab buttons or window action buttons
    if (e.target.closest('button')) return;
    e.preventDefault();
    dragHandle.setPointerCapture(e.pointerId);
    if (!winRect) applyWinRect(getCompactRect());
    dragState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: winRect.left,
      origTop: winRect.top
    };
    panel.classList.add('is-dragging');
  });

  dragHandle.addEventListener('pointermove', (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    e.preventDefault();
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    applyWinRect({
      ...winRect,
      left: dragState.origLeft + dx,
      top: dragState.origTop + dy
    });
  });

  const endDrag = (e) => {
    if (!dragState || (e && e.pointerId !== dragState.pointerId)) return;
    panel.classList.remove('is-dragging');
    saveWinRect(winRect);
    dragState = null;
  };
  dragHandle.addEventListener('pointerup', endDrag);
  dragHandle.addEventListener('pointercancel', endDrag);

  // --- Drag-to-Resize (Top edge + Bottom-right + Bottom-left corners) ---
  let resizeState = null;

  panel.querySelectorAll('[data-resize]').forEach((handle) => {
    handle.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      handle.setPointerCapture(e.pointerId);
      if (!winRect) applyWinRect(getCompactRect());
      resizeState = {
        pointerId: e.pointerId,
        dir: handle.dataset.resize,
        startX: e.clientX,
        startY: e.clientY,
        orig: { ...winRect }
      };
      panel.classList.add('is-resizing');
    });

    handle.addEventListener('pointermove', (e) => {
      if (!resizeState || e.pointerId !== resizeState.pointerId) return;
      e.preventDefault();
      const dx = e.clientX - resizeState.startX;
      const dy = e.clientY - resizeState.startY;
      const { orig, dir } = resizeState;
      const { vw, vh, maxW, maxH } = getViewportBounds();

      let next = { ...orig };

      if (dir === 'se') {
        next.width = Math.min(maxW, Math.max(MIN_W, orig.width + dx));
        // If already near bottom and pulling down, grow upward slightly or clamp cleanly
        const desiredH = Math.min(maxH, Math.max(MIN_H, orig.height + dy));
        const maxBottom = vh - BOTTOM_NAV_H;
        if (orig.top + desiredH > maxBottom) {
          next.height = desiredH;
          next.top = Math.max(TOP_MARGIN, maxBottom - desiredH);
        } else {
          next.height = desiredH;
        }
      } else if (dir === 'sw') {
        const rightEdge = orig.left + orig.width;
        const desiredW = Math.min(maxW, Math.max(MIN_W, orig.width - dx));
        next.width = desiredW;
        next.left = Math.max(EDGE_PAD, rightEdge - desiredW);
        const desiredH = Math.min(maxH, Math.max(MIN_H, orig.height + dy));
        const maxBottom = vh - BOTTOM_NAV_H;
        if (orig.top + desiredH > maxBottom) {
          next.height = desiredH;
          next.top = Math.max(TOP_MARGIN, maxBottom - desiredH);
        } else {
          next.height = desiredH;
        }
      } else if (dir === 'n') {
        const bottomEdge = orig.top + orig.height;
        const desiredTop = Math.max(TOP_MARGIN, Math.min(bottomEdge - MIN_H, orig.top + dy));
        next.top = desiredTop;
        next.height = Math.min(maxH, bottomEdge - desiredTop);
      }

      // Ensure right edge never leaves viewport
      if (next.left + next.width > vw - EDGE_PAD) {
        next.width = Math.max(MIN_W, vw - EDGE_PAD - next.left);
      }

      applyWinRect(next);
    });

    const endResize = (e) => {
      if (!resizeState || (e && e.pointerId !== resizeState.pointerId)) return;
      panel.classList.remove('is-resizing');
      saveWinRect(winRect);
      resizeState = null;
    };
    handle.addEventListener('pointerup', endResize);
    handle.addEventListener('pointercancel', endResize);
  });

  // Quick Snap-to-Bottom button (keeps width/height or moves right into the lower zone)
  snapBottomBtn.addEventListener('click', () => {
    const { vw, vh } = getViewportBounds();
    const cur = winRect || getBottomLargeRect();
    const w = activeTab === 'draw' ? Math.max(cur.width, Math.min(vw - EDGE_PAD * 2, 760)) : cur.width;
    const h = activeTab === 'draw' ? Math.max(cur.height, Math.round(vh * 0.42)) : cur.height;
    applyWinRect({
      left: Math.round((vw - w) / 2),
      top: vh - BOTTOM_NAV_H - h - 4,
      width: w,
      height: h
    }, { persist: true });
  });

  // Quick Expand / Compact toggle button
  expandBtn.addEventListener('click', () => {
    if (isExpanded) {
      applyWinRect(getCompactRect(), { persist: true });
    } else {
      applyWinRect(getBottomLargeRect(), { persist: true });
    }
  });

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

  // --- Drawing Canvas (Smooth 120Hz Apple Pencil / Finger / Mouse) ---
  let lastCanvasW = 0;
  let lastCanvasH = 0;

  function resizeCanvas() {
    if (!canvasEl || panel.classList.contains('hidden') || activeTab !== 'draw') return;
    const rect = canvasWrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = Math.round(rect.width * dpr);
    const nextH = Math.round(rect.height * dpr);
    if (nextW === lastCanvasW && nextH === lastCanvasH) return;
    lastCanvasW = nextW;
    lastCanvasH = nextH;
    canvasEl.width = nextW;
    canvasEl.height = nextH;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawCanvas();
  }

  function drawGrid(w, h) {
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 24; x < w; x += 24) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 24; y < h; y += 24) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
  }

  function drawSingleStroke(st) {
    const pts = st.points;
    if (pts.length < 2) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = st.eraser ? '#0C0E13' : st.color;
    ctx.lineWidth = st.width;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    if (pts.length === 2) {
      ctx.lineTo(pts[1].x, pts[1].y);
    } else {
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) * 0.5;
        const midY = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
    }
    ctx.stroke();
  }

  function redrawCanvas() {
    if (!ctx || !canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvasEl.width / dpr;
    const h = canvasEl.height / dpr;
    ctx.clearRect(0, 0, w, h);
    drawGrid(w, h);
    for (const st of strokes) {
      drawSingleStroke(st);
    }
  }

  function drawIncrementalSegment(st) {
    const pts = st.points;
    const len = pts.length;
    if (len < 2) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = st.eraser ? '#0C0E13' : st.color;
    ctx.lineWidth = st.width;
    ctx.beginPath();
    if (len === 2) {
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
    } else {
      const p0 = pts[len - 3];
      const p1 = pts[len - 2];
      const p2 = pts[len - 1];
      const mid1X = (p0.x + p1.x) * 0.5;
      const mid1Y = (p0.y + p1.y) * 0.5;
      const mid2X = (p1.x + p2.x) * 0.5;
      const mid2Y = (p1.y + p2.y) * 0.5;
      ctx.moveTo(mid1X, mid1Y);
      ctx.quadraticCurveTo(p1.x, p1.y, mid2X, mid2Y);
    }
    ctx.stroke();
  }

  function getPoint(e) {
    const rect = canvasEl.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvasEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvasEl.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    const penWidth =
      e.pointerType === 'pen' && e.pressure > 0
        ? Math.max(1.8, Math.min(3.8, 1.6 + e.pressure * 2.2))
        : 2.6;
    currentStroke = {
      pointerId: e.pointerId,
      color: drawColor,
      eraser: isEraser,
      width: isEraser ? 18 : penWidth,
      points: [pt, { x: pt.x + 0.1, y: pt.y + 0.1 }]
    };
    strokes.push(currentStroke);
    drawIncrementalSegment(currentStroke);
  });

  canvasEl.addEventListener('pointermove', (e) => {
    if (!currentStroke || e.pointerId !== currentStroke.pointerId) return;
    e.preventDefault();
    const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
    const list = events && events.length ? events : [e];
    for (const ev of list) {
      const pt = getPoint(ev);
      const prev = currentStroke.points[currentStroke.points.length - 1];
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      if (dist >= 1.2) {
        currentStroke.points.push(pt);
        drawIncrementalSegment(currentStroke);
      }
    }
  });

  const endDraw = (e) => {
    if (!currentStroke || (e && e.pointerId !== currentStroke.pointerId)) return;
    currentStroke = null;
  };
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

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      if (isOpen && activeTab === 'draw') resizeCanvas();
    });
    ro.observe(canvasWrap);
  }

  window.addEventListener('resize', () => {
    if (isOpen && winRect) {
      applyWinRect(winRect);
    }
  });

  // --- Tabs & Open/Close API ---
  function switchTab(tab, { autoSize = false } = {}) {
    activeTab = tab;
    root.querySelectorAll('[data-ttab]').forEach((b) => b.classList.toggle('active', b.dataset.ttab === tab));
    root.querySelectorAll('[data-tpane]').forEach((p) => p.classList.toggle('hidden', p.dataset.tpane !== tab));

    if (tab === 'draw') {
      // If user hasn't manually positioned a big window yet, give them a generous lower drawing pad!
      if (!savedCustomRect || (autoSize && winRect && winRect.height < 360)) {
        applyWinRect(getBottomLargeRect());
      }
      requestAnimationFrame(() => {
        lastCanvasW = 0;
        resizeCanvas();
      });
    } else if (tab === 'notes') {
      notesEl.value = notesText;
    }
  }

  root.querySelectorAll('[data-ttab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.ttab;
      // When switching to Dessin and window is still tiny compact, smoothly open it big at the bottom
      const shouldGrow = targetTab === 'draw' && !savedCustomRect;
      switchTab(targetTab, { autoSize: shouldGrow });
    });
  });

  function setOpen(open, tab) {
    isOpen = open;
    panel.classList.toggle('hidden', !open);
    document.body.classList.toggle('tools-open', open);

    if (open) {
      const targetTab = tab || activeTab;
      if (!winRect) {
        if (savedCustomRect) {
          applyWinRect(savedCustomRect);
        } else if (targetTab === 'draw') {
          applyWinRect(getBottomLargeRect());
        } else {
          applyWinRect(getCompactRect());
        }
      } else {
        applyWinRect(winRect);
      }

      if (tab) {
        switchTab(tab, { autoSize: tab === 'draw' && !savedCustomRect });
      } else if (activeTab === 'draw') {
        requestAnimationFrame(() => {
          lastCanvasW = 0;
          resizeCanvas();
        });
      }
    }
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
