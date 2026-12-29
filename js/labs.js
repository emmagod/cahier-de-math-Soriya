// Clean Interactive Math Visuals — Zero gimmicks, straight to the math
import { formatPoly, formatLinearFactor } from './algebra.js';

export const LAB_LIST = [
  { id: 'distributivity', title: 'Grille & Flèches', sub: 'Distributivité simple & double + réduction' },
  { id: 'ramp', title: 'Triangle & Pente', sub: 'Pythagore & Trigonométrie en direct' },
  { id: 'balance', title: 'Équations', sub: 'Résolution pas à pas équilibrée' },
  { id: 'functions', title: 'Courbe f(x)', sub: 'Coefficient directeur a et ordonnée b' }
];

export function renderLab(container, labId, initialConfig = {}) {
  switch (labId) {
    case 'distributivity':
      mountDistributivityLab(container, initialConfig);
      break;
    case 'ramp':
      mountTriangleLab(container);
      break;
    case 'balance':
      mountBalanceLab(container);
      break;
    case 'functions':
      mountFunctionsLab(container);
      break;
    default:
      mountDistributivityLab(container, initialConfig);
  }
}

// ============================================================================
// 1. GRILLE & FLÈCHES DE DISTRIBUTIVITÉ
// ============================================================================
function mountDistributivityLab(container, init = {}) {
  const state = {
    mode: init.mode || 'double',
    k: init.kCoeff ?? 3,
    kDeg: init.kDeg ?? 0,
    a: init.a ?? 2,
    b: init.b ?? -3,
    c: init.c ?? 1,
    d: init.d ?? 5,
    activeCell: null
  };

  const presetsSimple = [
    { label: '3(x + 2)', mode: 'simple', k: 3, kDeg: 0, a: 1, b: 2 },
    { label: '-2(3x - 4)', mode: 'simple', k: -2, kDeg: 0, a: 3, b: -4 },
    { label: '2x(x + 3)', mode: 'simple', k: 2, kDeg: 1, a: 1, b: 3 },
    { label: '-3x(2x - 5)', mode: 'simple', k: -3, kDeg: 1, a: 2, b: -5 }
  ];
  const presetsDouble = [
    { label: '(x + 3)(x + 2)', mode: 'double', a: 1, b: 3, c: 1, d: 2 },
    { label: '(2x + 1)(x + 4)', mode: 'double', a: 2, b: 1, c: 1, d: 4 },
    { label: '(2x - 3)(x + 5)', mode: 'double', a: 2, b: -3, c: 1, d: 5 },
    { label: '(3x - 2)(2x - 1)', mode: 'double', a: 3, b: -2, c: 2, d: -1 }
  ];

  function termStr(coeff, deg) {
    if (coeff === 0) return '0';
    const abs = Math.abs(coeff);
    const sign = coeff < 0 ? '−' : '';
    if (deg === 0) return `${sign}${abs}`;
    const v = deg === 2 ? 'x²' : 'x';
    return `${sign}${abs === 1 ? '' : abs}${v}`;
  }

  function signedStr(coeff, deg) {
    const abs = Math.abs(coeff);
    const sign = coeff < 0 ? '− ' : '+ ';
    if (deg === 0) return `${sign}${abs}`;
    const v = deg === 2 ? 'x²' : 'x';
    return `${sign}${abs === 1 ? '' : abs}${v}`;
  }

  function draw() {
    const isDouble = state.mode === 'double';
    const presets = isDouble ? presetsDouble : presetsSimple;

    let exprStr = '';
    let blocks = [];
    let reduced = { a: 0, b: 0, c: 0 };

    if (!isDouble) {
      const kText = termStr(state.k, state.kDeg);
      const t1Coeff = state.k * state.a;
      const t1Deg = state.kDeg + 1;
      const t2Coeff = state.k * state.b;
      const t2Deg = state.kDeg;
      exprStr = `${kText}(${formatLinearFactor(state.a, state.b)})`;
      blocks = [
        { id: 0, mult: `${kText} × ${termStr(state.a, 1)}`, coeff: t1Coeff, deg: t1Deg, family: t1Deg === 2 ? 'x2' : 'x' },
        { id: 1, mult: `${kText} × (${state.b >= 0 ? '+' + state.b : state.b})`, coeff: t2Coeff, deg: t2Deg, family: t2Deg === 1 ? 'x' : 'unit' }
      ];
      reduced = {
        a: (t1Deg === 2 ? t1Coeff : 0) + (t2Deg === 2 ? t2Coeff : 0),
        b: (t1Deg === 1 ? t1Coeff : 0) + (t2Deg === 1 ? t2Coeff : 0),
        c: (t1Deg === 0 ? t1Coeff : 0) + (t2Deg === 0 ? t2Coeff : 0)
      };
    } else {
      const f1 = formatLinearFactor(state.a, state.b);
      const f2 = formatLinearFactor(state.c, state.d);
      exprStr = `(${f1})(${f2})`;
      const p1 = state.a * state.c;
      const p2 = state.a * state.d;
      const p3 = state.b * state.c;
      const p4 = state.b * state.d;
      blocks = [
        { id: 0, mult: `${termStr(state.a, 1)} × ${termStr(state.c, 1)}`, coeff: p1, deg: 2, family: 'x2' },
        { id: 1, mult: `${termStr(state.a, 1)} × (${state.d >= 0 ? '+' + state.d : state.d})`, coeff: p2, deg: 1, family: 'x' },
        { id: 2, mult: `(${state.b >= 0 ? '+' + state.b : state.b}) × ${termStr(state.c, 1)}`, coeff: p3, deg: 1, family: 'x' },
        { id: 3, mult: `(${state.b >= 0 ? '+' + state.b : state.b}) × (${state.d >= 0 ? '+' + state.d : state.d})`, coeff: p4, deg: 0, family: 'unit' }
      ];
      reduced = { a: p1, b: p2 + p3, c: p4 };
    }

    const arrowsSvg = isDouble
      ? `
        <svg class="dist-arcs-svg" viewBox="0 0 340 104" aria-label="Flèches de double distributivité">
          <path d="M 74 44 C 74 10, 198 10, 198 44" class="arc arc-1 ${state.activeCell === 0 ? 'arc-active' : ''}" />
          <path d="M 74 44 C 74 -4, 276 -4, 276 44" class="arc arc-2 ${state.activeCell === 1 ? 'arc-active' : ''}" />
          <path d="M 134 64 C 134 94, 198 94, 198 64" class="arc arc-3 ${state.activeCell === 2 ? 'arc-active' : ''}" />
          <path d="M 134 64 C 134 102, 276 102, 276 64" class="arc arc-4 ${state.activeCell === 3 ? 'arc-active' : ''}" />
          <text x="170" y="60" text-anchor="middle" class="arc-expr">
            <tspan fill="#6B7280">(</tspan>
            <tspan fill="#60A5FA">${termStr(state.a, 1)}</tspan>
            <tspan fill="#38BDF8"> ${signedStr(state.b, 0)}</tspan>
            <tspan fill="#6B7280">)(</tspan>
            <tspan fill="#F4F4F6">${termStr(state.c, 1)}</tspan>
            <tspan fill="#4ADE80"> ${signedStr(state.d, 0)}</tspan>
            <tspan fill="#6B7280">)</tspan>
          </text>
        </svg>
      `
      : `
        <svg class="dist-arcs-svg" viewBox="0 0 320 90" aria-label="Flèches de distributivité simple">
          <path d="M 96 48 C 96 14, 174 14, 174 48" class="arc arc-1 ${state.activeCell === 0 ? 'arc-active' : ''}" />
          <path d="M 96 48 C 96 2, 238 2, 238 48" class="arc arc-2 ${state.activeCell === 1 ? 'arc-active' : ''}" />
          <text x="165" y="68" text-anchor="middle" class="arc-expr">
            <tspan fill="#60A5FA">${termStr(state.k, state.kDeg)}</tspan>
            <tspan fill="#6B7280">(</tspan>
            <tspan fill="#38BDF8">${termStr(state.a, 1)}</tspan>
            <tspan fill="#4ADE80"> ${signedStr(state.b, 0)}</tspan>
            <tspan fill="#6B7280">)</tspan>
          </text>
        </svg>
      `;

    const gridHtml = isDouble
      ? `
        <div class="area-model">
          <div class="area-corner">×</div>
          <div class="area-col-head">${termStr(state.c, 1)}</div>
          <div class="area-col-head">${signedStr(state.d, 0)}</div>
          <div class="area-row-head">${termStr(state.a, 1)}</div>
          ${renderGridCell(blocks[0], state.activeCell === 0)}
          ${renderGridCell(blocks[1], state.activeCell === 1)}
          <div class="area-row-head">${signedStr(state.b, 0)}</div>
          ${renderGridCell(blocks[2], state.activeCell === 2)}
          ${renderGridCell(blocks[3], state.activeCell === 3)}
        </div>
      `
      : `
        <div class="area-model">
          <div class="area-corner">×</div>
          <div class="area-col-head">${termStr(state.a, 1)}</div>
          <div class="area-col-head">${signedStr(state.b, 0)}</div>
          <div class="area-row-head">${termStr(state.k, state.kDeg)}</div>
          ${renderGridCell(blocks[0], state.activeCell === 0)}
          ${renderGridCell(blocks[1], state.activeCell === 1)}
        </div>
      `;

    const controlsHtml = isDouble
      ? `
        <div class="lab-steppers">
          ${stepper('a (1er x)', 'a', state.a, 1, 4)}
          ${stepper('b (1re const.)', 'b', state.b, -6, 6)}
          ${stepper('c (2e x)', 'c', state.c, 1, 4)}
          ${stepper('d (2e const.)', 'd', state.d, -6, 6)}
        </div>
      `
      : `
        <div class="lab-steppers">
          ${stepper('Facteur k', 'k', state.k, -6, 6)}
          <div class="stepper-box">
            <span class="stepper-lbl">Facteur avec x</span>
            <button class="btn-chip ${state.kDeg === 1 ? 'active' : ''}" data-action="toggle-kdeg">${state.kDeg === 1 ? 'Oui (kx)' : 'Non (k)'}</button>
          </div>
          ${stepper('a (terme x)', 'a', state.a, 1, 4)}
          ${stepper('b (constante)', 'b', state.b, -6, 6)}
        </div>
      `;

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-tabs">
          <button class="lab-tab ${!isDouble ? 'active' : ''}" data-mode="simple">Simple · k(a + b)</button>
          <button class="lab-tab ${isDouble ? 'active' : ''}" data-mode="double">Double · (a + b)(c + d)</button>
        </div>

        <div class="preset-row">
          ${presets.map((p, idx) => `<button class="preset-pill" data-preset="${idx}">${p.label}</button>`).join('')}
        </div>

        <div class="visual-stage">
          <div class="stage-label">1 · Flèches de distribution</div>
          ${arrowsSvg}

          <div class="stage-label">2 · Tableau des produits</div>
          ${gridHtml}

          <div class="stage-label">3 · Réduction par degré</div>
          <div class="reduction-flow">
            <div class="expanded-chips">
              ${blocks.map((bl, idx) => `
                <span class="fam-chip fam-${bl.family}" data-cell="${idx}">
                  ${idx === 0 ? termStr(bl.coeff, bl.deg) : signedStr(bl.coeff, bl.deg)}
                </span>
              `).join('')}
            </div>
            ${isDouble ? `
              <div class="merge-hint">
                Regroupement des <span class="txt-cyan">x</span> :
                <strong>${blocks[1].coeff}x ${blocks[2].coeff >= 0 ? '+ ' + blocks[2].coeff : '− ' + Math.abs(blocks[2].coeff)}x = ${blocks[1].coeff + blocks[2].coeff}x</strong>
              </div>
            ` : ''}
            <div class="final-result-bar">
              <span class="mono muted">${exprStr} =</span>
              <span class="mono final-poly">${formatPoly(reduced)}</span>
            </div>
          </div>
        </div>

        <div class="lab-controls-wrap">
          <div class="stage-label">Paramètres</div>
          ${controlsHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('.lab-tab').forEach((btn) => {
      btn.addEventListener('click', () => { state.mode = btn.dataset.mode; state.activeCell = null; draw(); });
    });
    container.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.addEventListener('click', () => { Object.assign(state, presets[Number(btn.dataset.preset)]); state.activeCell = null; draw(); });
    });
    container.querySelectorAll('[data-cell]').forEach((el) => {
      el.addEventListener('click', () => { const idx = Number(el.dataset.cell); state.activeCell = state.activeCell === idx ? null : idx; draw(); });
    });
    container.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        const delta = Number(btn.dataset.step);
        const min = Number(btn.dataset.min);
        const max = Number(btn.dataset.max);
        let next = state[key] + delta;
        if (next === 0) next += delta;
        if (next >= min && next <= max) { state[key] = next; draw(); }
      });
    });
    const kdegBtn = container.querySelector('[data-action="toggle-kdeg"]');
    if (kdegBtn) {
      kdegBtn.addEventListener('click', () => { state.kDeg = state.kDeg === 1 ? 0 : 1; draw(); });
    }
  }

  function renderGridCell(bl, active) {
    const valStr = termStr(bl.coeff, bl.deg);
    return `
      <button class="area-block fam-${bl.family} ${bl.coeff < 0 ? 'is-neg' : ''} ${active ? 'is-active' : ''}" data-cell="${bl.id}">
        <span class="area-calc">${bl.mult}</span>
        <span class="area-val mono">${valStr}</span>
        <span class="area-tag">${bl.family === 'x2' ? 'degré 2 (x²)' : bl.family === 'x' ? 'degré 1 (x)' : 'constante'}</span>
      </button>
    `;
  }

  function stepper(label, key, value, min, max) {
    return `
      <div class="stepper-box">
        <span class="stepper-lbl">${label}</span>
        <div class="stepper-ctrl">
          <button class="step-btn" data-key="${key}" data-step="-1" data-min="${min}" data-max="${max}">−</button>
          <span class="mono step-val">${value}</span>
          <button class="step-btn" data-key="${key}" data-step="1" data-min="${min}" data-max="${max}">+</button>
        </div>
      </div>
    `;
  }

  draw();
}

// ============================================================================
// 2. TRIANGLE RECTANGLE (PYTHAGORE & TRIGONOMÉTRIE)
// ============================================================================
function mountTriangleLab(container) {
  let base = 4.0;
  let height = 3.0;

  container.innerHTML = `
    <div class="lab-card">
      <div class="ramp-feel-badge" data-tri-badge></div>
      <div data-tri-svg></div>

      <div class="slider-group">
        <label><span>Côté adjacent</span><strong class="mono txt-cyan" data-tri-base></strong></label>
        <input type="range" id="ramp-base" min="1" max="8" step="0.1" value="${base}" />
      </div>
      <div class="slider-group">
        <label><span>Côté opposé</span><strong class="mono" style="color:#C084FC" data-tri-height></strong></label>
        <input type="range" id="ramp-height" min="0.5" max="5" step="0.1" value="${height}" />
      </div>

      <div class="formula-grid" data-tri-formulas></div>
    </div>
  `;

  const badgeEl = container.querySelector('[data-tri-badge]');
  const svgHost = container.querySelector('[data-tri-svg]');
  const baseOut = container.querySelector('[data-tri-base]');
  const heightOut = container.querySelector('[data-tri-height]');
  const formulasEl = container.querySelector('[data-tri-formulas]');

  function update() {
    const hyp = Math.hypot(base, height);
    const angleRad = Math.atan2(height, base);
    const angleDeg = (angleRad * 180) / Math.PI;
    const sinA = height / hyp;
    const cosA = base / hyp;
    const tanA = height / base;
    const slopePct = Math.round((height / base) * 100);

    const scale = Math.min(220 / base, 125 / height);
    const pxW = base * scale;
    const pxH = height * scale;
    const x0 = 45, y0 = 158;
    const x1 = x0 + pxW, y1 = y0 - pxH;

    badgeEl.innerHTML = `Angle <span class="mono txt-accent">${angleDeg.toFixed(1)}°</span> · Pente <span class="mono">${slopePct}%</span>`;
    baseOut.textContent = base.toFixed(1);
    heightOut.textContent = height.toFixed(1);

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 190">
        <line x1="15" y1="${y0}" x2="305" y2="${y0}" stroke="#2A2F3A" stroke-width="1.5" stroke-dasharray="4 4"/>
        <polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="#3B82F6" fill-opacity="0.14" stroke="#60A5FA" stroke-width="2.5" stroke-linejoin="round"/>
        <polyline points="${x1 - 12},${y0} ${x1 - 12},${y0 - 12} ${x1},${y0 - 12}" fill="none" stroke="#949BA8" stroke-width="1.5"/>
        <path d="M ${x0 + 28} ${y0} A 28 28 0 0 0 ${x0 + 28 * Math.cos(angleRad)} ${y0 - 28 * Math.sin(angleRad)}" fill="none" stroke="#22C55E" stroke-width="2"/>
        <text x="${x0 + 35}" y="${y0 - 8}" fill="#4ADE80" font-size="12" font-family="JetBrains Mono" font-weight="700">${angleDeg.toFixed(0)}°</text>
        <text x="${(x0 + x1) / 2}" y="${y0 + 18}" text-anchor="middle" fill="#38BDF8" font-size="11.5" font-family="JetBrains Mono">Adj = ${base.toFixed(1)}</text>
        <text x="${x1 + 8}" y="${(y0 + y1) / 2 + 4}" fill="#C084FC" font-size="11.5" font-family="JetBrains Mono">Opp = ${height.toFixed(1)}</text>
        <text x="${(x0 + x1) / 2 - 24}" y="${(y0 + y1) / 2 - 14}" text-anchor="middle" fill="#F4F4F6" font-size="12.5" font-family="JetBrains Mono" font-weight="700">Hyp = ${hyp.toFixed(2)}</text>
      </svg>
    `;

    formulasEl.innerHTML = `
      <div class="formula-box">
        <div class="f-title">Pythagore</div>
        <div class="mono f-val">√(${base.toFixed(1)}² + ${height.toFixed(1)}²) = <strong>${hyp.toFixed(2)}</strong></div>
      </div>
      <div class="formula-box">
        <div class="f-title">Trigonométrie (SOH-CAH-TOA)</div>
        <div class="mono f-val">sin = ${sinA.toFixed(2)} · cos = ${cosA.toFixed(2)} · tan = ${tanA.toFixed(2)}</div>
      </div>
    `;
  }

  container.querySelector('#ramp-base').addEventListener('input', (e) => { base = Number(e.target.value); update(); });
  container.querySelector('#ramp-height').addEventListener('input', (e) => { height = Number(e.target.value); update(); });
  update();
}

// ============================================================================
// 3. ÉQUATIONS PAS À PAS
// ============================================================================
function mountBalanceLab(container) {
  const presets = [
    { aL: 3, cL: 4, aR: 0, cR: 19, title: '3x + 4 = 19' },
    { aL: 4, cL: 2, aR: 2, cR: 10, title: '4x + 2 = 2x + 10' },
    { aL: 5, cL: -3, aR: 2, cR: 12, title: '5x − 3 = 2x + 12' }
  ];
  let currentPreset = 0;
  let eq = { ...presets[0] };
  let history = [];

  function fmtSide(a, c) { return formatPoly({ a: 0, b: a, c }); }

  function applyOp(type, val) {
    let label = '';
    if (type === 'addC') {
      eq.cL += val; eq.cR += val;
      label = val >= 0 ? `+ ${val}` : `− ${Math.abs(val)}`;
    } else if (type === 'addX') {
      eq.aL += val; eq.aR += val;
      label = val >= 0 ? `+ ${val}x` : `− ${Math.abs(val)}x`;
    } else if (type === 'div') {
      if (val !== 0 && eq.aL % val === 0 && eq.cL % val === 0 && eq.aR % val === 0 && eq.cR % val === 0) {
        eq.aL /= val; eq.cL /= val; eq.aR /= val; eq.cR /= val;
        label = `÷ ${val}`;
      }
    }
    if (label) {
      history.push(`${label} des deux côtés  →  ${fmtSide(eq.aL, eq.cL)} = ${fmtSide(eq.aR, eq.cR)}`);
    }
    draw();
  }

  function draw() {
    const solved = (eq.aL === 1 && eq.cL === 0 && eq.aR === 0);
    const actions = [];
    if (!solved) {
      if (eq.aR !== 0) actions.push({ type: 'addX', val: -eq.aR, label: `${eq.aR > 0 ? '−' : '+'} ${Math.abs(eq.aR)}x des deux côtés` });
      if (eq.cL !== 0) actions.push({ type: 'addC', val: -eq.cL, label: `${eq.cL > 0 ? '−' : '+'} ${Math.abs(eq.cL)} des deux côtés` });
      if (eq.aL > 1 && eq.cL === 0 && eq.aR === 0) {
        actions.push({ type: 'div', val: eq.aL, label: `÷ ${eq.aL} des deux côtés` });
      }
    }

    container.innerHTML = `
      <div class="lab-card">
        <div class="preset-row">
          ${presets.map((p, i) => `<button class="preset-pill ${i === currentPreset ? 'active' : ''}" data-eq="${i}">${p.title}</button>`).join('')}
        </div>

        <svg class="lab-svg" viewBox="0 0 320 150">
          <polygon points="160,96 146,128 174,128" fill="#1F2430" stroke="#60A5FA" stroke-width="1.8"/>
          <line x1="55" y1="96" x2="265" y2="96" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/>
          <rect x="34" y="46" width="106" height="44" rx="10" fill="#181B22" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="87" y="73" text-anchor="middle" fill="#F4F4F6" font-size="16" font-family="JetBrains Mono" font-weight="700">${fmtSide(eq.aL, eq.cL)}</text>
          <circle cx="160" cy="68" r="13" fill="#22C55E"/>
          <text x="160" y="73" text-anchor="middle" fill="#0B0C0F" font-size="17" font-weight="800">=</text>
          <rect x="180" y="46" width="106" height="44" rx="10" fill="#181B22" stroke="#38BDF8" stroke-width="1.5"/>
          <text x="233" y="73" text-anchor="middle" fill="#F4F4F6" font-size="16" font-family="JetBrains Mono" font-weight="700">${fmtSide(eq.aR, eq.cR)}</text>
          <text x="160" y="144" text-anchor="middle" fill="#949BA8" font-size="10.5">${solved ? 'Résolu : x est isolé' : 'Même opération des deux côtés = égalité conservée'}</text>
        </svg>

        ${solved ? `
          <div class="solved-banner">Solution : <strong class="mono">x = ${eq.cR}</strong></div>
        ` : `
          <div class="balance-actions">
            ${actions.map((act, idx) => `<button class="btn-secondary" data-act="${idx}">${act.label}</button>`).join('')}
          </div>
        `}

        ${history.length ? `
          <div class="balance-history">
            ${history.map((h) => `<div class="mono hist-line">↳ ${h}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    `;

    container.querySelectorAll('[data-eq]').forEach((btn) => {
      btn.addEventListener('click', () => { currentPreset = Number(btn.dataset.eq); eq = { ...presets[currentPreset] }; history = []; draw(); });
    });
    container.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => { const act = actions[Number(btn.dataset.act)]; applyOp(act.type, act.val); });
    });
  }
  draw();
}

// ============================================================================
// 4. COURBE f(x) = ax + b
// ============================================================================
function mountFunctionsLab(container) {
  let a = 5, b = 20, xTest = 4;

  container.innerHTML = `
    <div class="lab-card">
      <div class="func-header-pill mono" data-fn-head></div>
      <div data-fn-svg></div>

      <div class="slider-group">
        <label><span>Coefficient directeur <strong class="mono">a</strong> (pente)</span><strong class="mono txt-accent" data-fn-a></strong></label>
        <input type="range" id="fn-a" min="1" max="10" step="1" value="${a}" />
      </div>
      <div class="slider-group">
        <label><span>Ordonnée à l’origine <strong class="mono">b</strong></span><strong class="mono txt-cyan" data-fn-b></strong></label>
        <input type="range" id="fn-b" min="0" max="40" step="1" value="${b}" />
      </div>
      <div class="slider-group">
        <label><span>Valeur de <strong class="mono">x</strong></span><strong class="mono txt-green" data-fn-x></strong></label>
        <input type="range" id="fn-x" min="0" max="10" step="0.5" value="${xTest}" />
      </div>
    </div>
  `;

  const headEl = container.querySelector('[data-fn-head]');
  const svgHost = container.querySelector('[data-fn-svg]');
  const aOut = container.querySelector('[data-fn-a]');
  const bOut = container.querySelector('[data-fn-b]');
  const xOut = container.querySelector('[data-fn-x]');

  function update() {
    const yTest = a * xTest + b;
    const padL = 40, padR = 16, padT = 18, padB = 30;
    const W = 320 - padL - padR, H = 200 - padT - padB;
    const toX = (x) => padL + (x / 10) * W;
    const toY = (y) => padT + H - (Math.max(0, Math.min(100, y)) / 100) * H;

    headEl.innerHTML = `f(x) = <span class="txt-accent">${a}</span>x + <span class="txt-cyan">${b}</span> &nbsp;→&nbsp; f(${xTest}) = <strong class="txt-green">${yTest}</strong>`;
    aOut.textContent = String(a);
    bOut.textContent = String(b);
    xOut.textContent = String(xTest);

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 200">
        ${[0, 25, 50, 75, 100].map((gy) => `
          <line x1="${padL}" y1="${toY(gy)}" x2="${padL + W}" y2="${toY(gy)}" stroke="#1F2430" stroke-width="1"/>
          <text x="${padL - 6}" y="${toY(gy) + 4}" text-anchor="end" fill="#6B7280" font-size="10" font-family="JetBrains Mono">${gy}</text>
        `).join('')}
        ${[0, 2, 4, 6, 8, 10].map((gx) => `
          <line x1="${toX(gx)}" y1="${padT}" x2="${toX(gx)}" y2="${padT + H}" stroke="#1F2430" stroke-width="1"/>
          <text x="${toX(gx)}" y="${padT + H + 15}" text-anchor="middle" fill="#6B7280" font-size="10" font-family="JetBrains Mono">${gx}</text>
        `).join('')}
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + H}" stroke="#6B7280" stroke-width="1.5"/>
        <line x1="${padL}" y1="${padT + H}" x2="${padL + W}" y2="${padT + H}" stroke="#6B7280" stroke-width="1.5"/>
        <line x1="${toX(0)}" y1="${toY(b)}" x2="${toX(10)}" y2="${toY(a * 10 + b)}" stroke="#60A5FA" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="${toX(0)}" cy="${toY(b)}" r="4.5" fill="#38BDF8"/>
        <line x1="${toX(xTest)}" y1="${padT + H}" x2="${toX(xTest)}" y2="${toY(yTest)}" stroke="#22C55E" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="${padL}" y1="${toY(yTest)}" x2="${toX(xTest)}" y2="${toY(yTest)}" stroke="#22C55E" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="${toX(xTest)}" cy="${toY(yTest)}" r="5.5" fill="#22C55E" stroke="#0B0C0F" stroke-width="2"/>
      </svg>
    `;
  }

  container.querySelector('#fn-a').addEventListener('input', (e) => { a = Number(e.target.value); update(); });
  container.querySelector('#fn-b').addEventListener('input', (e) => { b = Number(e.target.value); update(); });
  container.querySelector('#fn-x').addEventListener('input', (e) => { xTest = Number(e.target.value); update(); });
  update();
}

export function renderExerciseDiagram(diag) {
  if (!diag) return '';
  if (diag.type === 'ramp') {
    return `
      <svg class="ex-diagram-svg" viewBox="0 0 280 125">
        <line x1="20" y1="102" x2="260" y2="102" stroke="#2A2F3A" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="48,102 222,102 222,30" fill="#3B82F6" fill-opacity="0.12" stroke="#60A5FA" stroke-width="2.2" stroke-linejoin="round"/>
        <polyline points="210,102 210,90 222,90" fill="none" stroke="#949BA8" stroke-width="1.5"/>
        ${diag.angle ? `<text x="74" y="96" fill="#4ADE80" font-size="11" font-family="JetBrains Mono" font-weight="700">${diag.angle}</text>` : ''}
        ${diag.base !== '' ? `<text x="135" y="118" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="JetBrains Mono">${diag.base}${typeof diag.base === 'number' ? ' m' : ''}</text>` : ''}
        ${diag.height !== '' ? `<text x="229" y="70" fill="#C084FC" font-size="11" font-family="JetBrains Mono">${diag.height}${typeof diag.height === 'number' ? ' m' : ''}</text>` : ''}
        ${diag.hyp !== '' ? `<text x="122" y="57" text-anchor="middle" fill="#F4F4F6" font-size="12" font-family="JetBrains Mono" font-weight="700">${diag.hyp}${typeof diag.hyp === 'number' ? ' m' : ''}</text>` : ''}
      </svg>
    `;
  }
  if (diag.type === 'thales') {
    return `
      <svg class="ex-diagram-svg" viewBox="0 0 280 125">
        <polygon points="32,102 240,102 240,22" fill="#38BDF8" fill-opacity="0.08" stroke="#38BDF8" stroke-width="2"/>
        <line x1="120" y1="102" x2="120" y2="68" stroke="#60A5FA" stroke-width="2.8"/>
        <line x1="240" y1="102" x2="240" y2="22" stroke="#4ADE80" stroke-width="2.8"/>
        <text x="76" y="117" text-anchor="middle" fill="#949BA8" font-size="10" font-family="JetBrains Mono">${diag.smallBase} m</text>
        <text x="136" y="117" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">Total ${diag.bigBase} m</text>
        <text x="126" y="88" fill="#60A5FA" font-size="11" font-family="JetBrains Mono">${diag.smallH} m</text>
        <text x="246" y="65" fill="#4ADE80" font-size="12" font-family="JetBrains Mono" font-weight="700">H = ?</text>
      </svg>
    `;
  }
  if (diag.type === 'affine') {
    return `
      <svg class="ex-diagram-svg" viewBox="0 0 280 115">
        <line x1="36" y1="14" x2="36" y2="96" stroke="#6B7280" stroke-width="1.5"/>
        <line x1="36" y1="96" x2="255" y2="96" stroke="#6B7280" stroke-width="1.5"/>
        <line x1="36" y1="74" x2="240" y2="24" stroke="#60A5FA" stroke-width="2.5"/>
        <circle cx="36" cy="74" r="4" fill="#38BDF8"/>
        <text x="42" y="82" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">b = ${diag.b}</text>
        <circle cx="170" cy="41" r="4.5" fill="#22C55E"/>
        <line x1="170" y1="96" x2="170" y2="41" stroke="#22C55E" stroke-dasharray="3 3"/>
        <text x="170" y="110" text-anchor="middle" fill="#4ADE80" font-size="10" font-family="JetBrains Mono">x = ${diag.xMark}</text>
      </svg>
    `;
  }
  return '';
}
