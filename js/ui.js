// UI Views — Sobre, moderne, explications concrètes "Prof" & Décomposeur d'exos
import { CHAPTERS, getChapter } from './curriculum.js';
import { PROF_GUIDES, renderTrigCheatSheetSvg } from './prof_guides.js';
import {
  MATH_HACKS,
  BASES_MODULES,
  mountWheelHack,
  mountRoofHack,
  mountClimbingHack,
  mountBuildingHack,
  mountRoomHack,
  mountInsulationHack,
  mountEstateHack,
  mountJumpHack,
  mountEquationCakeHack,
  mountBananaHack
} from './extras.js';
import { LAB_LIST, renderLab, renderExerciseDiagram } from './labs.js';
import {
  evaluatePolyAnswer,
  evaluateNumericAnswer,
  decomposeExpression,
  formatPoly,
  formatSignedTerm,
  fmtMonomial,
  fmtSignedMonomial
} from './algebra.js';
import { renderMathKeypad, bindMathKeypad } from './keyboard.js';

export function showToast(msg) {
  const host = document.getElementById('toast-container');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2200);
}

// ============================================================================
// REUSABLE "LE PROF T'EXPLIQUE" CONCRETE BLOCK (Summary + Link to Full Fiche)
// ============================================================================
function renderProfGuideHtml(chapterId, openByDefault = true, showFullFicheBtn = true) {
  const g = PROF_GUIDES[chapterId];
  if (!g) return '';
  return `
    <div class="prof-box" data-prof-box>
      <button type="button" class="prof-toggle" data-prof-toggle>
        <span class="prof-toggle-left">
          <span class="prof-kicker">Cours concret · À quoi ça sert &amp; règles</span>
          <span class="prof-title">${g.shortHook || g.title}</span>
        </span>
        <span class="prof-chevron" data-prof-chevron>${openByDefault ? '−' : '+'}</span>
      </button>
      <div class="prof-body ${openByDefault ? '' : 'hidden'}" data-prof-body>
        <div>
          <div class="prof-section-lbl">${g.concreteTitle}</div>
          <p class="prof-p">${g.concreteText}</p>
        </div>
        ${g.secondImage ? `<p class="prof-p">${g.secondImage}</p>` : ''}
        ${g.svgTrigDiagram ? renderTrigCheatSheetSvg() : ''}
        <div>
          <div class="prof-section-lbl">Les 3 règles du jeu</div>
          <ul class="prof-rules">
            ${g.rules.map((r) => `<li>${r}</li>`).join('')}
          </ul>
        </div>
        <div class="prof-worked">
          <div class="prof-section-lbl" style="margin-bottom:2px">Exemple décomposé</div>
          <div class="prof-worked-expr">${g.workedExample.expr}</div>
          ${g.workedExample.steps.map((s) => `<div class="prof-worked-step">${s}</div>`).join('')}
        </div>
        ${showFullFicheBtn ? `
          <button type="button" class="btn-secondary btn-full" data-open-fiche="${chapterId}">
            Ouvrir la fiche complète (astuces, tableaux &amp; pièges) →
          </button>
        ` : ''}
        <div class="prof-mindset">${g.mindset}</div>
      </div>
    </div>
  `;
}

function bindProfToggle(container, actions) {
  const toggle = container.querySelector('[data-prof-toggle]');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const body = container.querySelector('[data-prof-body]');
      const chev = container.querySelector('[data-prof-chevron]');
      const isHidden = body.classList.toggle('hidden');
      chev.textContent = isHidden ? '+' : '−';
    });
  }
  const ficheBtn = container.querySelector('[data-open-fiche]');
  if (ficheBtn && actions && actions.openFiche) {
    ficheBtn.addEventListener('click', () => actions.openFiche(ficheBtn.dataset.openFiche));
  }
}

// ============================================================================
// HOME / PROGRAMME VIEW
// ============================================================================
export function renderHomeView(container, state, actions) {
  container.innerHTML = `
    <section class="hero-focus">
      <div class="hero-kicker">En cours · Calcul littéral</div>
      <h1 class="hero-title">Distributivité &amp; Réduction</h1>
      <p class="hero-desc">
        Simple distributivité <span class="mono">k(a + b)</span>, double distributivité <span class="mono">(a + b)(c + d)</span> et réduction. Zéro piège : on décompose chaque étape.
      </p>
      <div class="hero-actions">
        <button class="btn-primary" id="btn-start-series">▶ Série de 5 exos</button>
        <button class="btn-secondary" id="btn-open-decomp">⊞ Décomposer un exo</button>
      </div>
    </section>

    <div class="mindset-card">
      <strong>Les maths, c’est juste un jeu d’adresse mentale avec des règles.</strong>
      Rien d’abstrait ou réservé aux « génies » : dès qu’on comprend l’image concrète derrière la règle et qu’on répète le geste quelques fois, ça devient automatique — et on finit par y prendre goût.
    </div>

    <div class="shortcut-row">
      <button class="shortcut-card" id="btn-home-hacks">
        <span class="sc-kicker txt-green">Cas concrets · Vraie vie</span>
        <span class="sc-title">Hacks &amp; Exemples</span>
        <span class="sc-sub">Roue 20"/26" &amp; π, toit/tuiles, escalade, building…</span>
      </button>
      <button class="shortcut-card" id="btn-home-bases">
        <span class="sc-kicker txt-cyan">00 · Kit de départ</span>
        <span class="sc-title">Rappel des bases</span>
        <span class="sc-sub">Priorités, négatifs, tables, m²/m³, √</span>
      </button>
    </div>

    ${renderProfGuideHtml('algebre', false)}

    <div class="section-head">
      <h2 class="section-title">Programme · 4e → Cap Brevet</h2>
      <span class="muted" style="font-size:12px">7 chapitres</span>
    </div>

    <div class="chapters-list">
      ${CHAPTERS.map((ch) => {
        const prog = state.chapterProgress[ch.id] || { solved: 0, levelsDone: [] };
        const isCurrent = ch.id === 'algebre';
        return `
          <button class="chapter-card ${isCurrent ? 'featured' : ''}" data-open-chapter="${ch.id}">
            <div class="chapter-num" style="color:${ch.accent}">${ch.num}</div>
            <div class="chapter-body">
              <div class="chapter-top">
                <span class="chapter-name">${ch.name}</span>
                <span class="chapter-badge ${isCurrent ? 'current' : ''}">${ch.badge}</span>
              </div>
              <div class="chapter-sub">${ch.subtitle}</div>
            </div>
            <div class="chapter-progress">${prog.levelsDone.length}/${ch.levels.length}</div>
          </button>
        `;
      }).join('')}
    </div>
  `;

  bindProfToggle(container, actions);
  container.querySelector('#btn-start-series').addEventListener('click', () => actions.startSeries('algebre'));
  container.querySelector('#btn-open-decomp').addEventListener('click', () => actions.navigate('decompose'));
  container.querySelector('#btn-home-hacks').addEventListener('click', () => actions.openFiche('hacks'));
  container.querySelector('#btn-home-bases').addEventListener('click', () => actions.openFiche('bases'));
  container.querySelectorAll('[data-open-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openChapter(btn.dataset.openChapter));
  });
}

// ============================================================================
// CHAPTER DETAIL VIEW
// ============================================================================
export function renderChapterDetailView(container, chapterId, state, actions) {
  const ch = getChapter(chapterId);
  const prog = state.chapterProgress[ch.id] || { solved: 0, levelsDone: [] };

  container.innerHTML = `
    <div class="back-bar">
      <button class="back-btn" id="btn-back-home">← Programme</button>
      <span class="chapter-badge ${ch.id === 'algebre' ? 'current' : ''}">${ch.badge}</span>
    </div>

    <div class="card">
      <div style="display:flex; align-items:center; gap:12px">
        <div class="chapter-num" style="color:${ch.accent}">${ch.num}</div>
        <div>
          <h2 class="section-title" style="font-size:20px">${ch.name}</h2>
          <div class="muted" style="font-size:13px">${ch.subtitle}</div>
        </div>
      </div>

      ${ch.hasLab ? `
        <button class="btn-secondary btn-full" id="btn-ch-lab" style="margin-top:13px">
          Ouvrir le schéma interactif · ${ch.labName}
        </button>
      ` : ''}
    </div>

    ${renderProfGuideHtml(ch.id, true)}

    <div class="section-head">
      <h3 class="section-title" style="font-size:16px">S’entraîner par palier</h3>
      <span class="muted" style="font-size:12px">Générateur illimité</span>
    </div>

    <div class="level-list">
      ${ch.levels.map((lvl) => {
        const isDone = prog.levelsDone.includes(lvl.id);
        const isBrevet = lvl.tag.toLowerCase().includes('brevet');
        return `
          <button class="level-btn ${isDone ? 'done' : ''}" data-level="${lvl.id}">
            <div>
              <span class="level-tag ${isBrevet ? 'brevet' : ''}">${lvl.tag}</span>
              <div class="level-name">${lvl.name}</div>
            </div>
            <div class="level-check">${isDone ? '✓' : '▶'}</div>
          </button>
        `;
      }).join('')}
    </div>
  `;

  bindProfToggle(container, actions);
  container.querySelector('#btn-back-home').addEventListener('click', () => actions.navigate('home'));
  const labBtn = container.querySelector('#btn-ch-lab');
  if (labBtn) {
    labBtn.addEventListener('click', () => actions.openLab(ch.hasLab));
  }
  container.querySelectorAll('[data-level]').forEach((btn) => {
    btn.addEventListener('click', () => actions.startSingleLevel(ch.id, btn.dataset.level));
  });
}

// ============================================================================
// FICHES RÉCAPITULATIVES VIEW (Hacks + 00 Bases + All 7 Chapters)
// ============================================================================
export function renderFichesView(container, activeFicheId, actions) {
  const currentId = activeFicheId || 'hacks';

  const shortNames = {
    algebre: '01 Algèbre',
    nombres: '02 Nombres',
    equations: '03 Équations',
    fonctions: '04 Fonctions',
    geometrie: '05 Géométrie & Trigo',
    espace: '06 Volumes',
    stats: '07 Stats & Probas'
  };

  const tabsHtml = `
    <div class="fiches-nav">
      <div class="fiches-primary-tabs">
        <button type="button" class="fp-tab ${currentId === 'hacks' ? 'active' : ''}" data-fiche-tab="hacks">
          ★ Cas concrets <span class="fp-count">10</span>
        </button>
        <button type="button" class="fp-tab ${currentId === 'bases' ? 'active' : ''}" data-fiche-tab="bases">
          00 · Les Bases
        </button>
      </div>
      <div class="fiches-chapter-pills">
        ${CHAPTERS.map((c) => `
          <button type="button" class="fc-pill ${c.id === currentId ? 'active' : ''}" data-fiche-tab="${c.id}">
            ${shortNames[c.id] || `${c.num} ${c.name}`}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  if (currentId === 'hacks') {
    const cases = [
      { id: 'room', tag: 'Périmètre · Aire · x', title: 'Chambre · LED & Carreaux', sub: 'Ruban LED, 50×50 cm, formes bizarres', mount: mountRoomHack },
      { id: 'eqcake', tag: '+ → − · 3x → ÷3', title: 'Équations · Gâteaux', sub: 'Pourquoi ça s’inverse des 2 côtés', mount: mountEquationCakeHack },
      { id: 'banana', tag: 'Poser x · Belize/Bali', title: 'Plantation · Bananiers', sub: 'Aire, espacement, équation & marché', mount: mountBananaHack },
      { id: 'wheel', tag: 'Pouces · Ficelle · π', title: 'Roue BMX 20" / VTT 26"', sub: 'Rayon, trace 1,60 m au sol, π × r²', mount: mountWheelHack },
      { id: 'roof', tag: 'Pythagore · 2 pans', title: 'Toit maison · Tuiles', sub: 'Longueur inclinée, m² & commande', mount: mountRoofHack },
      { id: 'climbing', tag: 'Pythagore · Corde', title: 'Escalade · Avec ton frère', sub: 'Distance à 5 m du mur & corde', mount: mountClimbingHack },
      { id: 'building', tag: 'Thalès · Soleil', title: 'Building · Par son ombre', sub: 'Mesurer un immeuble avec 1 bâton', mount: mountBuildingHack },
      { id: 'insulation', tag: '4 murs · Volume', title: 'Isoler les 4 murs', sub: 'Plaques de 3 m² & air à chauffer', mount: mountInsulationHack },
      { id: 'estate', tag: '1 ha · 10 ha · 1 km²', title: 'Parc château · Hectares', sub: 'Grille 100 ha, clôture & vélo', mount: mountEstateHack },
      { id: 'jump', tag: '% vs ° · Brouettes', title: 'Bosse BMX · Pente & Terre', sub: 'Pente 10% ≠ 10°, 100% = 45°, m³', mount: mountJumpHack }
    ];

    let activeCaseId = null;
    let showBonusHacks = false;

    container.innerHTML = `
      <div class="section-head">
        <h2 class="section-title">Cas concrets &amp; Hacks</h2>
        <span class="muted" style="font-size:12px">10 cas interactifs</span>
      </div>
      ${tabsHtml}
      <p class="muted" style="margin:0; font-size:13px">
        Touche une tuile pour ouvrir le cas concret, ses schémas et ses exos infinis. Retouche-la (ou <strong>✕ Fermer</strong>) pour la replier.
      </p>

      <div class="cases-tile-grid" data-cases-grid>
        ${cases.map((c) => `
          <button type="button" class="case-tile" data-case-id="${c.id}">
            <span class="ct-tag">${c.tag}</span>
            <span class="ct-title">${c.title}</span>
            <span class="ct-sub">${c.sub}</span>
          </button>
        `).join('')}
      </div>

      <div class="active-case-wrap hidden" data-active-case-wrap>
        <div class="active-case-bar">
          <span class="mono muted" style="font-size:12px" data-active-case-label></span>
          <button type="button" class="back-btn" data-close-case>✕ Fermer</button>
        </div>
        <div data-active-case-mount></div>
        <button type="button" class="btn-secondary btn-full" data-close-case style="margin-top:8px">
          ✕ Fermer ce cas et revenir aux 10 tuiles
        </button>
      </div>

      <div class="prof-box" style="margin-top:4px">
        <button type="button" class="prof-toggle" data-toggle-bonus>
          <span class="prof-toggle-left">
            <span class="prof-kicker">Bonus · 10 astuces express</span>
            <span class="prof-title">Pizza 40 cm, 8% de 50, Orage ÷ 3, × 11, 42 plis…</span>
          </span>
          <span class="prof-chevron" data-bonus-chev>+</span>
        </button>
        <div class="prof-body hidden" data-bonus-body>
          <div class="hacks-stack">
            ${MATH_HACKS.map((h) => `
              <article class="hack-card">
                <span class="hack-tag">${h.tag}</span>
                <h3 class="hack-title">${h.title}</h3>
                <p class="hack-wow">${h.wow}</p>
                <p class="prof-p">${h.how}</p>
                ${h.examples ? `
                  <div class="prof-worked" style="margin-top:4px">
                    ${h.examples.map((ex) => `<div class="prof-worked-step">${ex}</div>`).join('')}
                  </div>
                ` : ''}
                ${h.bonus ? `<div class="hack-bonus"><strong>Bonus :</strong> ${h.bonus}</div>` : ''}
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const gridEl = container.querySelector('[data-cases-grid]');
    const wrapEl = container.querySelector('[data-active-case-wrap]');
    const mountEl = container.querySelector('[data-active-case-mount]');
    const labelEl = container.querySelector('[data-active-case-label]');

    function selectCase(id) {
      if (activeCaseId === id || !id) {
        activeCaseId = null;
        wrapEl.classList.add('hidden');
        mountEl.innerHTML = '';
        gridEl.querySelectorAll('.case-tile').forEach((t) => t.classList.remove('active'));
        return;
      }
      const chosen = cases.find((c) => c.id === id);
      if (!chosen) return;
      activeCaseId = id;
      gridEl.querySelectorAll('.case-tile').forEach((t) => {
        t.classList.toggle('active', t.dataset.caseId === id);
      });
      labelEl.textContent = chosen.title;
      mountEl.innerHTML = '';
      wrapEl.classList.remove('hidden');
      chosen.mount(mountEl);
      wrapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    gridEl.querySelectorAll('.case-tile').forEach((btn) => {
      btn.addEventListener('click', () => selectCase(btn.dataset.caseId));
    });

    container.querySelectorAll('[data-close-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCase(null);
        gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const bonusToggle = container.querySelector('[data-toggle-bonus]');
    const bonusBody = container.querySelector('[data-bonus-body]');
    const bonusChev = container.querySelector('[data-bonus-chev]');
    bonusToggle.addEventListener('click', () => {
      showBonusHacks = !showBonusHacks;
      bonusBody.classList.toggle('hidden', !showBonusHacks);
      bonusChev.textContent = showBonusHacks ? '−' : '+';
    });

    container.querySelectorAll('[data-fiche-tab]').forEach((btn) => {
      btn.addEventListener('click', () => actions.openFiche(btn.dataset.ficheTab));
    });
    return;
  }

  if (currentId === 'bases') {
    container.innerHTML = `
      <div class="section-head">
        <h2 class="section-title">00 · Les Bases (Remise à niveau)</h2>
        <span class="muted" style="font-size:12px">Kit de départ</span>
      </div>
      ${tabsHtml}
      <div class="mindset-card">
        <strong>Si tu as loupé des bouts ces dernières années, tout tient dans ces 7 blocs.</strong>
        Pas de jugement : on revoit en 5 minutes les 7 fondations qui débloquent tout le reste du collège.
      </div>

      <div class="hacks-stack">
        ${BASES_MODULES.map((m) => `
          <article class="fiche-card" style="gap:10px">
            <div style="display:flex; align-items:center; gap:10px">
              <span class="chapter-num" style="width:32px; height:32px; font-size:12px; color:var(--cyan)">${m.num}</span>
              <h3 class="section-title" style="font-size:16px">${m.title}</h3>
            </div>
            <p class="prof-p">${m.summary}</p>
            ${m.points ? `
              <ul class="prof-rules">
                ${m.points.map((p) => `<li>${p}</li>`).join('')}
              </ul>
            ` : ''}
            ${m.table ? `
              <div class="recap-table-wrap">
                <table class="recap-table">
                  <thead><tr>${m.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                  <tbody>${m.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
            ` : ''}
            <div class="prof-worked">
              <div class="prof-worked-step" style="color:var(--accent-light)">${m.example}</div>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-fiche-tab]').forEach((btn) => {
      btn.addEventListener('click', () => actions.openFiche(btn.dataset.ficheTab));
    });
    return;
  }

  const ch = getChapter(currentId);
  const g = PROF_GUIDES[currentId];

  container.innerHTML = `
    <div class="section-head">
      <h2 class="section-title">Fiches de cours &amp; Astuces</h2>
      <span class="muted" style="font-size:12px">4e → Brevet</span>
    </div>

    ${tabsHtml}

    <article class="fiche-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap">
        <div>
          <span class="hero-kicker" style="margin-bottom:5px">${ch.num} · Fiche récap</span>
          <h3 class="section-title" style="font-size:19px">${g.title}</h3>
        </div>
      </div>

      <!-- 1. À quoi ça sert -->
      <div class="fiche-block">
        <div class="prof-section-lbl">À quoi ça sert dans la vraie vie ?</div>
        <ul class="fiche-list">
          ${g.whyUseful.map((w) => `<li>${w}</li>`).join('')}
        </ul>
      </div>

      <!-- 2. Comprendre concrètement -->
      <div class="fiche-block">
        <div class="prof-section-lbl">${g.concreteTitle}</div>
        <p class="prof-p">${g.concreteText}</p>
        ${g.secondImage ? `<p class="prof-p">${g.secondImage}</p>` : ''}
        ${g.svgTrigDiagram ? renderTrigCheatSheetSvg() : ''}
      </div>

      <!-- 3. Règles essentielles -->
      <div class="fiche-block">
        <div class="prof-section-lbl">Les règles essentielles</div>
        <ul class="prof-rules">
          ${g.rules.map((r) => `<li>${r}</li>`).join('')}
        </ul>
      </div>

      <!-- 4. Tips & moyens mnémotechniques -->
      <div class="fiche-block">
        <div class="prof-section-lbl">Astuces &amp; Mnémotechniques</div>
        <div class="tips-stack">
          ${g.tips.map((t) => `
            <div class="tip-card">
              <div class="tip-title">${t.title}</div>
              <p class="tip-text">${t.text}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 5. Tableaux récapitulatifs -->
      ${g.tables && g.tables.length ? `
        <div class="fiche-block">
          ${g.tables.map((tbl) => `
            <div class="recap-table-wrap">
              <div class="recap-table-title">${tbl.title}</div>
              <table class="recap-table">
                <thead>
                  <tr>${tbl.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${tbl.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- 6. Exemple décomposé -->
      <div class="prof-worked">
        <div class="prof-section-lbl" style="margin-bottom:2px">Exemple pas à pas</div>
        <div class="prof-worked-expr">${g.workedExample.expr}</div>
        ${g.workedExample.steps.map((s) => `<div class="prof-worked-step">${s}</div>`).join('')}
      </div>

      <!-- 7. Pièges classiques -->
      ${g.traps && g.traps.length ? `
        <div class="fiche-block">
          <div class="prof-section-lbl" style="color:var(--amber)">Pièges classiques à éviter</div>
          <div class="traps-stack">
            ${g.traps.map((tr) => `
              <div class="trap-row">
                <span class="trap-bad">✕ ${tr.bad}</span>
                <span class="trap-good">✓ ${tr.good}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div style="display:flex; gap:8px; flex-wrap:wrap">
        <button class="btn-primary" style="flex:1" id="btn-fiche-practice">S’entraîner sur ce chapitre →</button>
        ${ch.hasLab ? `<button class="btn-secondary" id="btn-fiche-lab">Schéma</button>` : ''}
      </div>
    </article>
  `;

  container.querySelectorAll('[data-fiche-tab]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openFiche(btn.dataset.ficheTab));
  });
  container.querySelector('#btn-fiche-practice').addEventListener('click', () => actions.openChapter(currentId));
  const labBtn = container.querySelector('#btn-fiche-lab');
  if (labBtn) {
    labBtn.addEventListener('click', () => actions.openLab(ch.hasLab));
  }
}

// ============================================================================
// DECOMPOSER VIEW ("Décomposer mon exo" — Teacher-commented live solver!)
// ============================================================================
export function renderDecomposerView(container, initialExpr, actions) {
  let exprInput = initialExpr || '(x - 2)(3x + 3)';
  const quickExamples = [
    '(x - 2)(3x + 3)',
    '(2x - 3)(x + 5)',
    '-3(2x - 4)',
    '2x(x + 5)',
    '(x + 4)²',
    '2(x + 3) - 3(2x - 1)'
  ];

  function renderResult(res) {
    if (!res.ok) {
      return `<div class="feedback-box invalid">${res.error}</div>`;
    }

    if (res.kind === 'double') {
      const [lt0, lt1] = res.leftTerms;
      const [rt0, rt1] = res.rightTerms;
      const xTerms = res.products.filter((p) => p.deg === 1);
      const xSum = xTerms.reduce((acc, p) => acc + p.coeff, 0);

      return `
        <div class="decomp-steps-list">
          <div class="decomp-step-card">
            <div class="decomp-step-num">Étape 1 · Les 4 multiplications (chaque terme distribue)</div>
            <p class="decomp-step-explain">
              On prend <strong class="mono txt-accent">${fmtMonomial(lt0.coeff, lt0.deg)}</strong> puis <strong class="mono txt-cyan">${fmtMonomial(lt1.coeff, lt1.deg)}</strong> (en gardant son signe collé) et on les multiplie chacun par <strong class="mono">${fmtMonomial(rt0.coeff, rt0.deg)}</strong> et <strong class="mono">${fmtMonomial(rt1.coeff, rt1.deg)}</strong>.
            </p>
            <div class="decomp-products">
              ${res.products.map((p) => `
                <div class="decomp-prod-item">
                  <span class="decomp-prod-calc">${p.calc}</span>
                  <span class="decomp-prod-res">${p.result}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="decomp-step-card">
            <div class="decomp-step-num">Étape 2 · Écriture développée (avant réduction)</div>
            <div class="expanded-chips" style="justify-content:flex-start">
              ${res.products.map((p, idx) => {
                const fam = p.deg === 2 ? 'x2' : p.deg === 1 ? 'x' : 'unit';
                const label = idx === 0 ? fmtMonomial(p.coeff, p.deg) : fmtSignedMonomial(p.coeff, p.deg);
                return `<span class="fam-chip fam-${fam}">${label}</span>`;
              }).join('')}
            </div>
          </div>

          <div class="decomp-step-card">
            <div class="decomp-step-num">Étape 3 · Réduire (regrouper par famille)</div>
            <p class="decomp-step-explain">
              ${xTerms.length === 2
                ? `Les termes en <span class="mono txt-cyan">x</span> se regroupent : <strong class="mono">${xTerms[0].result} ${fmtSignedMonomial(xTerms[1].coeff, 1)} = ${fmtMonomial(xSum, 1)}</strong>. Les <span class="mono">x²</span> et la constante restent à part.`
                : 'On regroupe les termes de même degré entre eux.'}
            </p>
            <div class="final-result-bar" style="justify-content:flex-start; border-top:none; padding-top:4px">
              <span class="mono muted">${res.inputClean} =</span>
              <span class="mono final-poly">${res.finalStr}</span>
            </div>
          </div>

          <button class="btn-secondary btn-full" id="btn-practice-similar">
            S’entraîner sur un exo similaire →
          </button>
        </div>
      `;
    }

    if (res.kind === 'simple') {
      const kStr = fmtMonomial(res.kTerm.coeff, res.kTerm.deg);
      return `
        <div class="decomp-steps-list">
          <div class="decomp-step-card">
            <div class="decomp-step-num">Étape 1 · Distribuer ${kStr} sur chaque terme</div>
            <p class="decomp-step-explain">
              Le facteur <strong class="mono txt-accent">${kStr}</strong> devant la parenthèse multiplie <strong>chacun</strong> des termes à l’intérieur (pense à la règle des signes).
            </p>
            <div class="decomp-products">
              ${res.products.map((p) => `
                <div class="decomp-prod-item">
                  <span class="decomp-prod-calc">${p.calc}</span>
                  <span class="decomp-prod-res">${p.result}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="decomp-step-card">
            <div class="decomp-step-num">Étape 2 · Résultat réduit</div>
            <div class="final-result-bar" style="justify-content:flex-start; border-top:none; padding-top:2px">
              <span class="mono muted">${res.inputClean} =</span>
              <span class="mono final-poly">${res.finalStr}</span>
            </div>
          </div>

          <button class="btn-secondary btn-full" id="btn-practice-similar">
            S’entraîner sur la distributivité simple →
          </button>
        </div>
      `;
    }

    // Compound or pure reduction
    const { x2Terms, xTerms, cTerms } = res.groups;
    return `
      <div class="decomp-steps-list">
        ${res.kind === 'compound' ? `
          <div class="decomp-step-card">
            <div class="decomp-step-num">Étape 1 · Développer chaque bloc séparément</div>
            ${res.blocks.map((b) => `
              <div class="mono" style="font-size:13.5px; color:#D2D6DF">${b.raw} &nbsp;→&nbsp; <strong style="color:var(--text)">${b.expanded}</strong></div>
            `).join('')}
          </div>
        ` : ''}

        <div class="decomp-step-card">
          <div class="decomp-step-num">${res.kind === 'compound' ? 'Étape 2' : 'Étape 1'} · Regrouper par familles</div>
          ${x2Terms.length ? `<div class="mono" style="font-size:13px"><span class="txt-accent">x²</span> : ${x2Terms.join(' + ').replace(/\+ -/g, '- ')} = <strong>${res.finalPoly.a}x²</strong></div>` : ''}
          ${xTerms.length ? `<div class="mono" style="font-size:13px"><span class="txt-cyan">x</span> : ${xTerms.join(' + ').replace(/\+ -/g, '- ')} = <strong>${res.finalPoly.b}x</strong></div>` : ''}
          ${cTerms.length ? `<div class="mono" style="font-size:13px"><span class="txt-green">Constantes</span> : ${cTerms.join(' + ').replace(/\+ -/g, '- ')} = <strong>${res.finalPoly.c}</strong></div>` : ''}
          <div class="final-result-bar" style="justify-content:flex-start; margin-top:4px">
            <span class="mono muted">${res.inputClean} =</span>
            <span class="mono final-poly">${res.finalStr}</span>
          </div>
        </div>
      </div>
    `;
  }

  function draw() {
    const res = decomposeExpression(exprInput);

    container.innerHTML = `
      <div class="section-head">
        <h2 class="section-title">Décomposer mon exo</h2>
        <span class="muted" style="font-size:12px">Étape par étape</span>
      </div>
      <p class="muted" style="margin:0; font-size:13.5px">
        Entre une expression de ton cahier ou de ton prof pour voir exactement comment la développer et la réduire.
      </p>

      <div class="preset-row">
        ${quickExamples.map((ex, i) => `
          <button class="preset-pill ${exprInput.trim() === ex ? 'active' : ''}" data-ex="${i}">${ex}</button>
        `).join('')}
      </div>

      <div class="card decomp-form">
        <input
          type="text"
          id="decomp-input"
          class="math-input"
          value="${escapeAttr(exprInput)}"
          placeholder="Ex : (x - 2)(3x + 3)"
          autocomplete="off"
        />
        ${renderMathKeypad('poly')}
      </div>

      <div id="decomp-output">
        ${renderResult(res)}
      </div>
    `;

    const inp = container.querySelector('#decomp-input');
    const out = container.querySelector('#decomp-output');

    const updateOutput = () => {
      exprInput = inp.value;
      out.innerHTML = renderResult(decomposeExpression(exprInput));
      bindSimilarBtn();
    };

    const bindSimilarBtn = () => {
      const btn = out.querySelector('#btn-practice-similar');
      if (btn) {
        btn.addEventListener('click', () => {
          const curRes = decomposeExpression(exprInput);
          const lvl = curRes.kind === 'simple' ? 'alg-1' : 'alg-3';
          actions.startSingleLevel('algebre', lvl);
        });
      }
    };

    bindSimilarBtn();

    inp.addEventListener('input', updateOutput);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') updateOutput(); });
    bindMathKeypad(container, () => inp, updateOutput);

    container.querySelectorAll('[data-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        exprInput = quickExamples[Number(btn.dataset.ex)];
        draw();
      });
    });
  }

  draw();
}

// ============================================================================
// INTERACTIVE VISUAL SCHEMAS HUB
// ============================================================================
export function renderLabsView(container, activeLabId, actions) {
  const currentId = activeLabId || 'distributivity';
  container.innerHTML = `
    <div class="section-head">
      <h2 class="section-title">Schémas interactifs</h2>
      <span class="muted" style="font-size:12px">Voir comment ça réagit</span>
    </div>

    <div class="labs-tab-grid">
      ${LAB_LIST.map((l) => `
        <button type="button" class="lab-nav-btn ${l.id === currentId ? 'active' : ''}" data-lab-tab="${l.id}">
          ${l.title}
        </button>
      `).join('')}
    </div>

    <div id="lab-mount"></div>
  `;

  renderLab(container.querySelector('#lab-mount'), currentId);

  container.querySelectorAll('[data-lab-tab]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openLab(btn.dataset.labTab));
  });
}

// ============================================================================
// EXERCISE RUNNER VIEW (with Guided Step-by-Step + Direct Mode)
// ============================================================================
export function renderExerciseView(container, session, state, actions) {
  const ex = session.exercises[session.index];
  const isSeries = session.exercises.length > 1;
  const hasGuided = Boolean(ex.guidedSteps && ex.guidedSteps.length > 0);
  let useGuided = hasGuided && state.prefs.stepByStepDefault;
  let guidedPhase = 1;
  let hintLevel = 0;
  let solved = false;
  let showInlineVisual = false;
  let selectedMcq = null;
  let activeInputEl = null;

  const guidedValues = (ex.guidedSteps || []).map(() => '');
  const guidedStates = (ex.guidedSteps || []).map(() => '');
  let mainInputVal = '';
  let feedback = null;

  function render() {
    const dotsHtml = isSeries
      ? `<div class="run-dots">
          ${session.exercises.map((_, i) => `<span class="run-dot ${i < session.index ? 'done' : i === session.index ? 'current' : ''}"></span>`).join('')}
         </div>`
      : `<span class="muted" style="font-size:12px">Entraînement libre</span>`;

    const inlineVisualHtml = showInlineVisual && ex.visualModel
      ? `<div class="inline-visual-box" id="inline-lab-slot"></div>`
      : '';

    let interactionHtml = '';
    if (ex.type === 'mcq') {
      interactionHtml = `
        <div class="mcq-list">
          ${ex.choices.map((ch, idx) => {
            let cls = '';
            if (solved && ch === ex.correctChoice) cls = 'correct';
            else if (selectedMcq === ch) cls = feedback && feedback.status !== 'correct' ? 'wrong' : 'selected';
            return `<button class="mcq-btn ${cls}" data-choice="${idx}" ${solved ? 'disabled' : ''}>${ch}</button>`;
          }).join('')}
        </div>
        ${!solved ? `<button class="btn-primary btn-full" id="btn-submit-mcq">Valider</button>` : ''}
      `;
    } else if (useGuided && hasGuided) {
      if (guidedPhase === 1) {
        interactionHtml = `
          <div class="guided-panel">
            <div class="guided-step-title">Étape 1/2 · Calcule chaque produit</div>
            <div class="guided-grid">
              ${ex.guidedSteps.map((st, idx) => `
                <div class="guided-cell ${guidedStates[idx] === 'ok' ? 'cell-ok' : guidedStates[idx] === 'err' ? 'cell-err' : ''}" data-gcell="${idx}">
                  <span class="guided-label">${st.label} =</span>
                  <input
                    type="text"
                    inputmode="none"
                    class="guided-input"
                    data-ginput="${idx}"
                    value="${escapeAttr(guidedValues[idx])}"
                    placeholder="?"
                    autocomplete="off"
                  />
                </div>
              `).join('')}
            </div>
            ${!solved ? renderMathKeypad('poly') : ''}
          </div>
        `;
      } else {
        const expandedChips = ex.guidedSteps.map((st, idx) => {
          const fam = st.deg === 2 ? 'x2' : st.deg === 1 ? 'x' : 'unit';
          const txt = idx === 0
            ? formatPoly({ a: st.deg === 2 ? st.coeff : 0, b: st.deg === 1 ? st.coeff : 0, c: st.deg === 0 ? st.coeff : 0 })
            : formatSignedTerm(st.coeff, st.deg).replace(/^([+-])/, '$1 ');
          return `<span class="fam-chip fam-${fam}">${txt}</span>`;
        }).join('');

        interactionHtml = `
          <div class="guided-panel">
            <div class="guided-step-title" style="color:#4ADE80">✓ Produits justes · Étape 2/2 : Réduis par degré</div>
            <div class="expanded-chips">${expandedChips}</div>
            <input
              type="text"
              inputmode="none"
              id="main-math-input"
              class="math-input"
              value="${escapeAttr(mainInputVal)}"
              placeholder="Ex : 2x² + 7x - 15"
              autocomplete="off"
              ${solved ? 'disabled' : ''}
            />
            ${!solved ? renderMathKeypad('poly') : ''}
          </div>
        `;
      }
    } else {
      const kpMode = ex.type === 'poly' ? 'poly' : 'num';
      interactionHtml = `
        <input
          type="text"
          inputmode="${kpMode === 'poly' ? 'none' : 'decimal'}"
          id="main-math-input"
          class="math-input"
          value="${escapeAttr(mainInputVal)}"
          placeholder="${kpMode === 'poly' ? 'Ex : 2x² + 7x - 15' : 'Ex : 12 ou 3/4'}"
          autocomplete="off"
          ${solved ? 'disabled' : ''}
        />
        ${!solved ? renderMathKeypad(kpMode) : ''}
      `;
    }

    container.innerHTML = `
      <div class="run-header">
        <button class="back-btn" id="btn-exit-ex">✕ Quitter</button>
        ${dotsHtml}
      </div>

      <div class="ex-card">
        <div class="ex-top-row">
          <span class="ex-badge">${ex.badge}</span>
          ${hasGuided && !solved ? `
            <div class="mode-switch">
              <button class="mode-sw-btn ${useGuided ? 'active' : ''}" data-gmode="guided">Pas à Pas</button>
              <button class="mode-sw-btn ${!useGuided ? 'active' : ''}" data-gmode="direct">Direct</button>
            </div>
          ` : ''}
        </div>

        <p class="ex-context">${ex.context}</p>
        <p class="ex-prompt">${ex.prompt}</p>
        <div class="ex-expression">${ex.expression}</div>

        ${ex.svgDiagram ? renderExerciseDiagram(ex.svgDiagram) : ''}
        ${inlineVisualHtml}

        ${feedback ? `<div class="feedback-box ${feedback.status}">${feedback.message}</div>` : ''}

        ${interactionHtml}

        ${solved ? `
          <div class="hint-box" style="border-color:rgba(34,197,94,0.35); background:rgba(34,197,94,0.08)">
            <strong>Correction :</strong> <span class="mono">${ex.solutionText}</span>
          </div>
          <button class="btn-primary btn-full" id="btn-next-ex">
            ${isSeries && session.index < session.exercises.length - 1
              ? 'Exercice suivant →'
              : isSeries
                ? 'Terminer la série →'
                : 'Nouvel exercice →'}
          </button>
        ` : `
          <div class="hint-bar">
            <button class="btn-ghost" id="btn-hint">
              Indice (${hintLevel}/${ex.hints.length})
            </button>
            <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap">
              ${ex.visualModel ? `
                <button class="btn-ghost" id="btn-toggle-visual" style="color:var(--accent-light)">
                  ${showInlineVisual ? 'Masquer tableau' : '⊞ Tableau'}
                </button>
              ` : ''}
              <button class="btn-ghost" id="btn-ex-calc" style="color:var(--cyan)">Calc</button>
              <button class="btn-ghost" id="btn-ex-notes" style="color:#4ADE80">✎ Brouillon</button>
            </div>
          </div>
          ${hintLevel > 0 ? `
            <div class="hint-box">
              ${ex.hints.slice(0, hintLevel).map((h, i) => `<div style="margin-bottom:${i < hintLevel - 1 ? 6 : 0}px"><strong>Étape ${i + 1} :</strong> ${h}</div>`).join('')}
            </div>
          ` : ''}
        `}
      </div>
    `;

    if (showInlineVisual && ex.visualModel) {
      const slot = container.querySelector('#inline-lab-slot');
      if (slot) renderLab(slot, 'distributivity', ex.visualModel);
    }

    container.querySelector('#btn-exit-ex').addEventListener('click', () => actions.exitExercise(ex.chapterId));
    container.querySelectorAll('[data-gmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        useGuided = btn.dataset.gmode === 'guided';
        state.prefs.stepByStepDefault = useGuided;
        actions.savePrefs();
        feedback = null;
        render();
      });
    });

    const hintBtn = container.querySelector('#btn-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        if (hintLevel < ex.hints.length) { hintLevel++; render(); }
      });
    }
    const visBtn = container.querySelector('#btn-toggle-visual');
    if (visBtn) {
      visBtn.addEventListener('click', () => { showInlineVisual = !showInlineVisual; render(); });
    }
    const calcBtn = container.querySelector('#btn-ex-calc');
    if (calcBtn && actions.openTools) {
      calcBtn.addEventListener('click', () => actions.openTools('calc'));
    }
    const notesBtn = container.querySelector('#btn-ex-notes');
    if (notesBtn && actions.openTools) {
      notesBtn.addEventListener('click', () => actions.openTools('notes'));
    }
    const nextBtn = container.querySelector('#btn-next-ex');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => actions.nextExercise());
    }

    if (ex.type === 'mcq' && !solved) {
      container.querySelectorAll('[data-choice]').forEach((btn) => {
        btn.addEventListener('click', () => { selectedMcq = ex.choices[Number(btn.dataset.choice)]; render(); });
      });
      container.querySelector('#btn-submit-mcq').addEventListener('click', () => {
        if (!selectedMcq) {
          feedback = { status: 'invalid', message: 'Choisis une option avant de valider.' };
          render();
          return;
        }
        if (selectedMcq === ex.correctChoice) {
          solved = true;
          feedback = { status: 'correct', message: 'Exact.' };
          actions.onSolved(ex);
          render();
        } else {
          feedback = { status: 'close', message: 'Pas celle-là. Regarde l’indice et réessaie.' };
          render();
        }
      });
      return;
    }

    if (useGuided && hasGuided && guidedPhase === 1 && !solved) {
      const inputs = Array.from(container.querySelectorAll('[data-ginput]'));
      const firstIdx = guidedStates.findIndex((s) => s !== 'ok');
      activeInputEl = inputs[firstIdx >= 0 ? firstIdx : 0] || inputs[0];
      highlightActiveCell(container, activeInputEl);

      inputs.forEach((inp, idx) => {
        inp.addEventListener('focus', () => { activeInputEl = inp; highlightActiveCell(container, inp); });
        inp.addEventListener('click', () => { activeInputEl = inp; highlightActiveCell(container, inp); });
        inp.addEventListener('input', () => { guidedValues[idx] = inp.value; });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkGuidedPhase1(); });
      });

      bindMathKeypad(container, () => activeInputEl, checkGuidedPhase1);
      return;
    }

    const mainInp = container.querySelector('#main-math-input');
    if (mainInp && !solved) {
      activeInputEl = mainInp;
      mainInp.addEventListener('input', () => { mainInputVal = mainInp.value; });
      mainInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkMainAnswer(); });
      bindMathKeypad(container, () => mainInp, checkMainAnswer);
    }
  }

  function highlightActiveCell(root, inp) {
    root.querySelectorAll('.guided-cell').forEach((c) => c.classList.remove('active-field'));
    if (inp && inp.closest('.guided-cell')) inp.closest('.guided-cell').classList.add('active-field');
  }

  function checkGuidedPhase1() {
    let allOk = true;
    let firstErrMsg = '';
    ex.guidedSteps.forEach((st, idx) => {
      const targetPoly = {
        a: st.deg === 2 ? st.coeff : 0,
        b: st.deg === 1 ? st.coeff : 0,
        c: st.deg === 0 ? st.coeff : 0
      };
      const ev = evaluatePolyAnswer(guidedValues[idx], targetPoly, { requireReduced: true });
      if (ev.status === 'correct') {
        guidedStates[idx] = 'ok';
      } else {
        guidedStates[idx] = 'err';
        allOk = false;
        if (!firstErrMsg) {
          firstErrMsg = `Case « ${st.label} » : ${ev.status === 'invalid' ? 'saisis le produit (ex. 2x² ou -6x).' : ev.message}`;
        }
      }
    });

    if (allOk) {
      guidedPhase = 2;
      feedback = {
        status: 'correct',
        message: ex.distMode === 'simple'
          ? 'Les deux produits sont justes. Assemble maintenant l’expression finale.'
          : 'Les 4 produits sont justes. Regroupe maintenant les deux termes en x pour réduire.'
      };
      render();
    } else {
      feedback = { status: 'close', message: firstErrMsg };
      render();
    }
  }

  function checkMainAnswer() {
    const ev = ex.type === 'poly'
      ? evaluatePolyAnswer(mainInputVal, ex.expectedPoly, { requireReduced: true })
      : evaluateNumericAnswer(mainInputVal, ex.expectedValue, ex.tolerance ?? 0.05);

    feedback = ev;
    if (ev.status === 'correct') {
      solved = true;
      actions.onSolved(ex);
    }
    render();
  }

  render();
}

// ============================================================================
// SERIES SUMMARY VIEW (Clean, zero points/confetti fluff)
// ============================================================================
export function renderSeriesSummaryView(container, summary, actions) {
  container.innerHTML = `
    <div class="summary-hero">
      <div class="hero-kicker" style="background:var(--green-soft); color:#4ADE80">Série terminée</div>
      <h2 class="summary-big">${summary.count} exercices bouclés</h2>
      <p class="muted" style="margin:0 0 18px">
        Plus tu répètes le geste, plus il devient fluide et automatique.
      </p>
      <div style="display:flex; flex-direction:column; gap:9px">
        <button class="btn-primary btn-full" id="btn-sum-again">Refaire une série de 5 (nouveaux exos)</button>
        <button class="btn-secondary btn-full" id="btn-sum-decomp">Décomposer un exo de mon cahier</button>
        <button class="btn-ghost btn-full" id="btn-sum-home">Retour au programme</button>
      </div>
    </div>
  `;

  container.querySelector('#btn-sum-again').addEventListener('click', () => actions.startSeries(summary.mode));
  container.querySelector('#btn-sum-decomp').addEventListener('click', () => actions.navigate('decompose'));
  container.querySelector('#btn-sum-home').addEventListener('click', () => actions.navigate('home'));
}

// ============================================================================
// MODALS (Règles des signes & Suivi sobre)
// ============================================================================
export function renderSignMemoModal() {
  return `
    <div style="display:flex; justify-content:space-between; align-items:center">
      <h3 class="section-title">Règles des signes &amp; degrés</h3>
      <button class="back-btn" data-close-modal>✕</button>
    </div>

    <div class="stage-label">1 · Multiplication (quand on distribue)</div>
    <div class="sign-grid">
      <div class="sign-tile" style="border-color:rgba(34,197,94,0.4)"><span class="txt-green">(+) × (+) = +</span></div>
      <div class="sign-tile" style="border-color:rgba(34,197,94,0.4)"><span class="txt-green">(−) × (−) = +</span></div>
      <div class="sign-tile" style="border-color:rgba(245,158,11,0.4)"><span class="txt-amber">(+) × (−) = −</span></div>
      <div class="sign-tile" style="border-color:rgba(245,158,11,0.4)"><span class="txt-amber">(−) × (+) = −</span></div>
    </div>
    <p class="muted" style="margin:0; font-size:13px">
      Deux signes identiques donnent <strong>+</strong>. Deux signes différents donnent <strong>−</strong>.
    </p>

    <div class="stage-label">2 · Ne pas confondre addition et multiplication</div>
    <div class="card" style="padding:12px; display:flex; flex-direction:column; gap:6px; font-size:13.5px">
      <div><strong class="mono txt-cyan">x + x = 2x</strong> <span class="muted">(addition de deux x)</span></div>
      <div><strong class="mono txt-accent">x × x = x²</strong> <span class="muted">(multiplication : degré 2)</span></div>
      <div><strong class="mono txt-green">3x² + 2x</strong> <span class="muted">ne se réduit pas (degrés différents)</span></div>
    </div>

    <button class="btn-primary btn-full" data-close-modal>Fermer</button>
  `;
}

export function renderInfoModal(state) {
  const totalLevels = CHAPTERS.reduce((acc, c) => acc + c.levels.length, 0);
  const doneLevels = CHAPTERS.reduce((acc, c) => acc + (state.chapterProgress[c.id]?.levelsDone.length || 0), 0);

  return `
    <div style="display:flex; justify-content:space-between; align-items:center">
      <h3 class="section-title">Suivi local (4e → Cap Brevet)</h3>
      <button class="back-btn" data-close-modal>✕</button>
    </div>

    <p class="muted" style="margin:0; font-size:13px">
      Sauvegarde automatique sur cet appareil, sans compte ni classement.
    </p>

    <div class="card" style="padding:12px">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; text-align:center">
        <div>
          <div class="mono" style="font-size:20px; font-weight:700; color:#4ADE80">${doneLevels}/${totalLevels}</div>
          <div class="muted" style="font-size:11.5px">Paliers validés</div>
        </div>
        <div>
          <div class="mono" style="font-size:20px; font-weight:700; color:var(--accent-light)">${state.exercisesSolved}</div>
          <div class="muted" style="font-size:11.5px">Exercices réussis</div>
        </div>
      </div>
    </div>

    ${state.recentLog.length ? `
      <div>
        <div class="stage-label">Derniers exercices</div>
        <div style="display:flex; flex-direction:column; gap:4px; max-height:140px; overflow-y:auto">
          ${state.recentLog.slice(0, 8).map((l) => `
            <div style="display:flex; justify-content:space-between; font-size:12.5px; padding:5px 8px; background:var(--bg-card); border-radius:8px">
              <span>${l.label}</span>
              <span class="mono muted">${l.date}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    <div style="display:flex; gap:8px; justify-content:space-between; padding-top:4px">
      <button class="btn-ghost" id="btn-reset-progress" style="color:#FCA5A5">Réinitialiser</button>
      <button class="btn-primary" data-close-modal>Fermer</button>
    </div>
  `;
}

function escapeAttr(str) {
  return String(str || '').replace(/"/g, '&quot;');
}
