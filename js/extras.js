// "Hacks & Cas concrets" (Real-world spoken explanations + interactive simulators + 3-step guided practice)
// + "00 · Les Bases" (Zero-judgment foundation review)
import { evaluateNumericAnswer, evaluatePolyAnswer } from './algebra.js';

export const MATH_HACKS = [
  {
    tag: 'Pizza · Aire du disque π × r²',
    title: '1 grande pizza de 40 cm ou 2 moyennes de 26 cm : où y a-t-il le plus à manger ?',
    wow: 'Presque tout le monde parie sur les 2 moyennes (26 + 26 = 52 cm)… et tout le monde perd !',
    how: 'Ce qu’on mange, ce n’est pas le diamètre mais la SURFACE (l’aire = π × r²). Pour la grande de 40 cm (rayon 20 cm) : 3,14 × 20² = 1 256 cm². Pour 2 moyennes de 26 cm (rayon 13 cm) : 2 × 3,14 × 13² = 1 061 cm².',
    bonus: 'La grande pizza seule contient presque 20 % de pâte et de garniture en PLUS que les deux moyennes réunies — et coûte souvent moins cher !'
  },
  {
    tag: 'Pourcentages · Bluffant',
    title: 'Le hack des pourcentages inversibles : x % de y = y % de x',
    wow: 'Combien fait 8 % de 50 ? Pas besoin de calculette : c’est pareil que 50 % de 8 = 4 !',
    how: 'Comme (x/100) × y = (y/100) × x, tu peux TOUJOURS inverser les deux nombres quand c’est plus simple dans l’autre sens.',
    examples: [
      '16 % de 25  =  25 % de 16  =  un quart de 16  =  4',
      '12 % de 50  =  50 % de 12  =  la moitié de 12  =  6',
      '18 % de 50  =  50 % de 18  =  9',
      '40 % de 25  =  25 % de 40  =  10'
    ]
  },
  {
    tag: 'Moteur & Cuisine · Règle de 3',
    title: 'Faire un mélange essence/huile à 2 % (moto 2-temps, tondeuse) ou adapter une recette',
    wow: 'Pour 5 litres d’essence à 2 % d’huile : 2 % de 5 000 mL = 100 mL d’huile. Zéro prise de tête.',
    how: 'Un pourcentage veut littéralement dire « pour 100 ». Pour 2 %, tu mets 20 mL d’huile par litre d’essence (car 1 L = 1 000 mL, et 2 % de 1 000 = 20). Donc pour 3,5 L → 3,5 × 20 = 70 mL.',
    bonus: 'En cuisine c’est la même règle de 3 : recette pour 4 personnes qui demande 240 g de farine, tu es 6 → tu divises par 4 (= 60 g/pers) puis × 6 (= 360 g).'
  },
  {
    tag: 'Eau · Volumes & Débits',
    title: 'Remplir une piscine : combien de litres et combien d’heures au tuyau ?',
    wow: 'Une piscine de 8 m × 4 m avec 1,5 m d’eau = 48 m³ = 48 000 litres → 40 heures non-stop au tuyau d’arrosage !',
    how: 'Volume = 8 × 4 × 1,5 = 48 m³. Comme 1 m³ = 1 000 litres, ça fait 48 000 L. Un robinet de jardin sort environ 20 L/minute (= 1 200 L/heure). Temps = 48 000 ÷ 1 200 = 40 heures !',
    bonus: 'Utile aussi pour estimer le coût d’eau : à ~4 € le m³, remplir cette piscine coûte 48 × 4 ≈ 192 €.'
  },
  {
    tag: 'Route · Vitesse & Temps',
    title: 'Rouler à 130 km/h au lieu de 110 km/h : combien de minutes gagne-t-on vraiment ?',
    wow: 'Sur 100 km d’autoroute, rouler 20 km/h plus vite ne fait gagner que… 8 minutes !',
    how: 'Temps = Distance ÷ Vitesse. À 110 km/h : 100 ÷ 110 ≈ 0,91 h = 54,5 min. À 130 km/h : 100 ÷ 130 ≈ 0,77 h = 46,2 min. Différence : seulement 8 minutes et 20 secondes.',
    bonus: 'En revanche, la résistance de l’air augmente avec le CARRÉ de la vitesse (v²), donc tu consommes environ 20 à 25 % de carburant ou de batterie en plus.'
  },
  {
    tag: 'Météo · Vitesse du son',
    title: 'Savoir à quelle distance exacte tombe un éclair',
    wow: 'Compte les secondes entre l’éclair et le tonnerre, puis divise par 3 : tu as la distance en kilomètres !',
    how: 'La lumière arrive instantanément (300 000 km/s), mais le son voyage à 340 m/s, soit environ 1 km toutes les 3 secondes. 6 secondes = l’orage est à 6 ÷ 3 = 2 km.',
    bonus: 'Moins de 3 secondes = impact à moins d’1 km : il est temps de se mettre à l’abri !'
  },
  {
    tag: 'Dehors · Thalès sans soleil',
    title: 'Mesurer un building ou un arbre avec un simple bâton (technique bûcheron)',
    wow: 'Même sans soleil ni ombre, un bout de bois tenu à bout de bras donne la hauteur d’un immeuble !',
    how: 'Tiens un bâton vertical à bout de bras et recule jusqu’à ce que le bâton cache exactement l’immeuble du bas en haut. Garde ton poignet fixe et bascule le bâton de 90° à l’horizontale : repère où pointe son extrémité au sol. La distance entre le pied de l’immeuble et ce repère = sa hauteur !',
    bonus: 'Avec du soleil, utilise le simulateur d’ombre ci-dessus : Ombre de l’immeuble ÷ Ombre d’un bâton de 1 m = Hauteur !'
  },
  {
    tag: 'Calcul mental · 1 seconde',
    title: 'Multiplier un nombre de 2 chiffres par 11 de tête',
    wow: '35 × 11 = 385 · 42 × 11 = 462 · 63 × 11 = 693 — sans poser l’opération !',
    how: 'Écarte les deux chiffres (3 _ 5) et glisse leur somme (3 + 5 = 8) au milieu → 385 ! Si la somme dépasse 9 (ex. 75 × 11 : 7 + 5 = 12), garde le 2 au milieu et ajoute +1 à gauche → 825.',
    examples: [
      '26 × 11 → 2 (2+6) 6 = 286',
      '53 × 11 → 5 (5+3) 3 = 583',
      '84 × 11 → 8 (12) 4 → 924'
    ]
  },
  {
    tag: 'Puissances · Vertige',
    title: 'Plier une feuille de papier 42 fois atteint la Lune',
    wow: 'Une feuille fait 0,1 mm. Pliée 42 fois sur elle-même, son épaisseur dépasse 384 000 km !',
    how: 'À chaque pli, l’épaisseur double (× 2) : après 10 plis c’est × 1 024 (10 cm), après 20 plis c’est × 1 million (100 m), après 42 plis c’est 0,1 mm × 2⁴² ≈ 440 000 km !',
    bonus: 'Pareil en finances avec la « règle de 72 » : divise 72 par le taux d’intérêt annuel (ex. 6 %) → ton argent double en 72 ÷ 6 = 12 ans.'
  },
  {
    tag: 'Divisibilité · Scanner',
    title: 'Savoir en 2 secondes si un grand nombre se divise par 3, 4 ou 9',
    wow: 'Est-ce que 471 se divise par 3 ? Additionne ses chiffres : 4 + 7 + 1 = 12 (table de 3) → OUI !',
    how: 'Par 3 : somme des chiffres divisible par 3. Par 9 : somme divisible par 9 (7 821 → 7+8+2+1 = 18 → OUI). Par 4 : regarde juste les 2 derniers chiffres (5 316 → 16 ÷ 4 = 4 → OUI).',
    bonus: 'Ultra pratique pour simplifier n’importe quelle fraction sans hésiter !'
  }
];

export const BASES_MODULES = [
  {
    num: 'B1',
    title: 'Priorités de calcul (dans quel ordre calculer ?)',
    summary: 'En maths, on ne lit pas toujours de gauche à droite : il y a un ordre de priorité fixe.',
    points: [
      '1. Les parenthèses en premier : (2 + 3) × 4 = 5 × 4 = 20.',
      '2. Les puissances / carrés : 2 × 3² = 2 × 9 = 18 (et PAS 6² = 36 !).',
      '3. Les multiplications et divisions (× et ÷) passent AVANT + et −.',
      '4. Les additions et soustractions (+ et −) en dernier.'
    ],
    example: '2 + 3 × 4 = 2 + 12 = 14   (et JAMAIS 5 × 4 = 20 !)'
  },
  {
    num: 'B2',
    title: 'Les nombres négatifs (l’ascenseur & le compte en banque)',
    summary: 'Ne mélange jamais la règle d’ADDITION et la règle de MULTIPLICATION des signes !',
    points: [
      'Addition / Soustraction = l’ascenseur : −5 + 3 → tu pars de l’étage −5 et tu montes de 3 → −2. Et −5 − 3 → tu descends encore de 3 → −8.',
      'Deux « − » collés s’annulent : 5 − (−3) = 5 + 3 = 8 (effacer une dette de 3 €, c’est gagner 3 €).',
      'Multiplication / Division = même signe donne +, signes différents donne − : (−3) × (−4) = +12  |  (−3) × (+4) = −12.'
    ],
    example: '−4 + 7 = +3   |   −4 − 7 = −11   |   (−4) × (−7) = +28'
  },
  {
    num: 'B3',
    title: 'Tables de multiplication : les 6 seuls calculs à vraiment retenir',
    summary: 'Une fois enlevés les faciles (×1, ×2, ×5, ×10) et les doublons (6×7 = 7×6), il ne reste que 6 produits qui coincent :',
    table: {
      headers: ['Calcul', 'Résultat', 'Astuce mnémotechnique'],
      rows: [
        ['6 × 7', '42', 'La réponse à l’univers (H2G2) / 6×6 + 6'],
        ['6 × 8', '48', 'Six × huit = quarante-huit (ça rime !)'],
        ['7 × 7', '49', 'Carré juste avant 50'],
        ['7 × 8', '56', '5-6-7-8 dans l’ordre : 56 = 7 × 8 !'],
        ['7 × 9', '63', '7×10 − 7 = 70 − 7 = 63'],
        ['8 × 8 / 8 × 9', '64 / 72', '8×8 = 64 (échiquier) · 8×9 = 80 − 8 = 72']
      ]
    },
    example: 'Astuce universelle du ×9 : fais ×10 puis retire 1 fois le nombre (ex. 8×9 = 80 − 8 = 72).'
  },
  {
    num: 'B4',
    title: 'Virgules, ×10 / ÷10 et demi / quart',
    summary: 'Multiplier ou diviser par 10, 100, 1000, c’est juste déplacer la virgule.',
    points: [
      '× 10 → décale la virgule de 1 rang vers la droite : 4,5 × 10 = 45 (plus grand).',
      '÷ 10 → décale de 1 rang vers la gauche : 4,5 ÷ 10 = 0,45 (plus petit).',
      '× 0,5 = prendre la moitié (18 × 0,5 = 9). Et ÷ 0,5 = DOUBLER (18 ÷ 0,5 = 36) !',
      '× 0,25 = prendre le quart (diviser par 4).'
    ],
    example: '3,2 × 100 = 320   |   75 ÷ 100 = 0,75   |   24 × 0,5 = 12'
  },
  {
    num: 'B5',
    title: 'Fractions, décimaux et pourcentages : 3 costumes pour le même nombre',
    summary: 'Savoir traduire instantanément entre ces 3 écritures débloque la moitié des problèmes du collège :',
    table: {
      headers: ['Fraction', 'Décimal', 'Pourcentage', 'Image'],
      rows: [
        ['1/2', '0,5', '50 %', 'La moitié'],
        ['1/4', '0,25', '25 %', 'Un quart'],
        ['3/4', '0,75', '75 %', 'Trois quarts'],
        ['1/5', '0,2', '20 %', 'Un cinquième'],
        ['1/10', '0,1', '10 %', 'Un dixième'],
        ['1/3', '≈ 0,33', '≈ 33 %', 'Un tiers']
      ]
    },
    example: 'Prendre 25 % de 80 € = prendre 1/4 de 80 € = 80 ÷ 4 = 20 €.'
  },
  {
    num: 'B6',
    title: 'Périmètre (Ruban LED) vs Aire (Carreaux) vs Volume (Air)',
    summary: 'La confusion n°1 au collège, réglée définitivement avec une chambre de 4 m sur 3,5 m (hauteur 2,5 m) :',
    points: [
      'Périmètre (en m) = le RUBAN LED qui fait tout le TOUR des murs → 4 + 3,5 + 4 + 3,5 = 15 m à acheter.',
      'Aire (en m²) = la SURFACE du sol à carreler → 4 × 3,5 = 14 m². Avec des carreaux de 50×50 cm (0,25 m² chacun, soit 4 carreaux par m²), il faut 14 × 4 = 56 carreaux !',
      'Volume (en m³) = tout l’AIR contenu dans la pièce → 4 × 3,5 × 2,5 = 35 m³ (35 000 litres).',
      'Forme bizarre (pièce en L, coin en biais) ? On la découpe en formes simples (rectangle + carré + triangle) et on additionne leurs aires !'
    ],
    example: 'Tour (Ruban LED) = m · Sol (Carreaux) = m² · Air (Volume) = m³.'
  },
  {
    num: 'B7',
    title: 'Carré (n²) et Racine carrée (√) : aller et retour',
    summary: 'Deux touches inverses l’une de l’autre, comme + et −.',
    points: [
      'Mettre au carré (n²) = multiplier un nombre par LUI-MÊME : 6² = 6 × 6 = 36 (et JAMAIS 6 × 2 = 12 !).',
      'Racine carrée (√) = faire marche arrière : √36 = 6, parce que 6 × 6 = 36.',
      'Attention aux signes : (−5)² = (−5)×(−5) = +25 (un carré est toujours positif !).'
    ],
    example: '7² = 49  ⇔  √49 = 7   |   4,5² = 20,25  ⇔  √20,25 = 4,5'
  }
];

function rPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function rInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// ============================================================================
// REUSABLE INFINITE GUIDED MINI-QUIZ ("Prendre par la main" + Exos infinis)
// ============================================================================
function mountGuidedMiniQuiz(host, title, buildSteps) {
  let round = 0;
  let steps = buildSteps(false);
  let stepIdx = 0;
  let showHint = false;
  let solvedStep = false;
  let finishedAll = false;
  let feedback = null;
  let currentVal = '';

  function startNewSeries(randomize = true) {
    if (randomize) round++;
    steps = buildSteps(randomize);
    stepIdx = 0;
    showHint = false;
    solvedStep = false;
    finishedAll = false;
    feedback = null;
    currentVal = '';
    render();
  }

  function render() {
    if (finishedAll) {
      host.innerHTML = `
        <div class="mini-quiz done-box">
          <div class="mq-done-title">✓ Série ${round + 1} bouclée (${steps.length}/${steps.length})</div>
          <p class="mq-done-text">
            Franchement bien joué : tu viens de passer du concret aux maths d’école sans bloquer. Plus tu refais ce petit parcours avec d’autres chiffres, plus x devient naturel !
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button type="button" class="btn-primary" style="flex:1" data-mq-more>Nouvelle série · nouveaux chiffres ↻</button>
          </div>
        </div>
      `;
      host.querySelector('[data-mq-more]').addEventListener('click', () => startNewSeries(true));
      return;
    }

    const st = steps[stepIdx];
    const isPoly = st.type === 'poly';

    host.innerHTML = `
      <div class="mini-quiz">
        <div class="mq-head">
          <span class="mq-kicker">${title}</span>
          <div style="display:flex; align-items:center; gap:8px">
            <button type="button" class="mq-refresh" data-mq-new title="Générer d'autres chiffres">↻ Autres chiffres</button>
            <div class="mq-dots">
              ${steps.map((_, i) => `<span class="mq-dot ${i < stepIdx ? 'done' : i === stepIdx ? 'current' : ''}"></span>`).join('')}
            </div>
          </div>
        </div>

        <div class="mq-step-badge ${st.school ? 'is-school' : ''}">
          Étape ${stepIdx + 1}/${steps.length} · ${st.label}
        </div>

        <p class="mq-question">${st.question}</p>
        ${st.formula ? `<div class="mq-formula mono">${st.formula}</div>` : ''}

        ${feedback ? `<div class="feedback-box ${feedback.status}">${feedback.text}</div>` : ''}

        ${!solvedStep ? `
          <div class="mq-input-row">
            <input
              type="text"
              class="mq-input mono"
              data-mq-input
              value="${String(currentVal).replace(/"/g, '&quot;')}"
              placeholder="${st.placeholder || (isPoly ? 'Ex : 4x + 12' : 'Ta réponse…')}"
              autocomplete="off"
              inputmode="${isPoly ? 'text' : 'decimal'}"
            />
            <button type="button" class="btn-primary mq-submit" data-mq-check>Vérifier</button>
          </div>
          ${isPoly ? `
            <div class="mq-quick-keys">
              ${['x', 'x²', ' + ', ' - '].map((k) => `<button type="button" class="mq-key mono" data-ins="${k}">${k.trim()}</button>`).join('')}
            </div>
          ` : ''}
          <div class="mq-help-row">
            <button type="button" class="btn-ghost" data-mq-hint>
              ${showHint ? 'Masquer l’aide' : 'Besoin d’un coup de pouce ?'}
            </button>
          </div>
          ${showHint ? `<div class="hint-box">${st.hint}</div>` : ''}
        ` : `
          <button type="button" class="btn-green btn-full" data-mq-next>
            ${stepIdx < steps.length - 1 ? `Étape suivante (${stepIdx + 2}/${steps.length}) →` : 'Terminer cette série ✓'}
          </button>
        `}
      </div>
    `;

    const inp = host.querySelector('[data-mq-input]');
    const checkBtn = host.querySelector('[data-mq-check]');
    const hintBtn = host.querySelector('[data-mq-hint]');
    const nextBtn = host.querySelector('[data-mq-next]');
    const newBtn = host.querySelector('[data-mq-new]');

    function validate() {
      const val = inp ? inp.value : currentVal;
      currentVal = val;
      const ev = isPoly
        ? evaluatePolyAnswer(val, st.expectedPoly, { requireReduced: true })
        : evaluateNumericAnswer(val, st.expectedValue, st.tolerance ?? 0.15);

      if (ev.status === 'correct') {
        solvedStep = true;
        feedback = { status: 'correct', text: st.praise };
      } else {
        feedback = { status: ev.status, text: ev.message };
      }
      render();
    }

    if (newBtn) newBtn.addEventListener('click', () => startNewSeries(true));
    if (inp) {
      inp.addEventListener('input', () => { currentVal = inp.value; });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') validate(); });
    }
    if (checkBtn) checkBtn.addEventListener('click', validate);
    if (hintBtn) hintBtn.addEventListener('click', () => { showHint = !showHint; render(); });
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (stepIdx < steps.length - 1) {
          stepIdx++;
          showHint = false;
          solvedStep = false;
          feedback = null;
          currentVal = '';
        } else {
          finishedAll = true;
        }
        render();
      });
    }
    host.querySelectorAll('[data-ins]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        if (!inp) return;
        const k = btn.dataset.ins;
        inp.value += k;
        currentVal = inp.value;
        inp.focus();
      });
    });
  }

  render();
}

// ============================================================================
// CAS CONCRET #1: ROUE DE VÉLO (POUCES, RAYON, PÉRIMÈTRE AU SOL, AIRE & PI)
// ============================================================================
export function mountWheelHack(container) {
  const wheelSizes = [
    { inches: 20, label: '20" BMX' },
    { inches: 24, label: '24" Cruiser' },
    { inches: 26, label: '26" VTT' },
    { inches: 29, label: '29" Enduro' }
  ];
  let inches = 20;
  let rollPct = 100;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #1 · Cercle &amp; π (Pi)</span>
        <span class="mono muted" style="font-size:11.5px">1 pouce (") = 2,54 cm</span>
      </div>
      <h3 class="hack-title">Roue de BMX (20") vs VTT (26") : pouces, rayon, trace au sol &amp; π</h3>

      <div class="story-intro">
        <p>Quand on parle d’une roue de <strong>20 pouces</strong> (BMX) ou de <strong>26 pouces</strong> (VTT), ce sont des mesures américaines : <strong>1 pouce vaut 2,54 cm</strong>. Ce chiffre donne toujours le <strong>diamètre</strong> total de la roue (de tout en bas du pneu jusqu’à tout en haut). Le <strong>rayon</strong>, c’est littéralement la longueur d’un rayon en métal du centre jusqu’au bord — donc la moitié du diamètre.</p>
        <p>Et c’est quoi le <strong>périmètre</strong> ? Imagine que tu <strong>coupes ton pneu de BMX et que tu le mettes tout à plat par terre</strong> : si tu sors un mètre, il mesure exactement <strong>1,60 m</strong> ! Tu peux même le tester en vrai sur ton vélo avec une <strong>ficelle</strong> : fais le tour complet du pneu, tends la ficelle à côté d’un mètre → ça correspond exactement à la trace d’<strong>un tour complet de roue au sol</strong> !</p>
      </div>

      <div class="preset-row" data-wheel-tabs>
        ${wheelSizes.map((w) => `
          <button class="preset-pill ${w.inches === inches ? 'active' : ''}" data-wheel="${w.inches}">${w.label}</button>
        `).join('')}
      </div>

      <div data-wheel-svg></div>

      <div class="slider-group">
        <label><span>Fais rouler la roue (1 tour complet = 360°)</span><strong class="mono txt-green" data-wheel-readout></strong></label>
        <input type="range" id="wheel-roll" min="0" max="100" step="1" value="${rollPct}" />
      </div>

      <div class="room-metrics" data-wheel-metrics></div>

      <div class="case-explain">
        <div><strong>C’est quoi π (Pi ≈ 3,14) ?</strong> Prends <em>n’importe quel cercle</em> (une pièce, un BMX 20", un VTT 26", la Terre) : la trace d’un tour complet mesure <strong>TOUJOURS 3,14159… fois son diamètre</strong>. C’est juste ce rapport universel qu’on appelle <strong>π</strong>.</div>
        <div><strong>Et l’aire du disque (la surface pleine de la roue) ?</strong> Si tu découpes la roue en fines parts de pizza et que tu les ranges tête-bêche, elles forment un rectangle de hauteur <strong>r</strong> et de largeur <strong>π × r</strong> → <strong>Aire = π × r²</strong> !</div>
      </div>

      <div data-wheel-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-wheel-svg]');
  const readoutEl = container.querySelector('[data-wheel-readout]');
  const metricsEl = container.querySelector('[data-wheel-metrics]');
  const rollInput = container.querySelector('#wheel-roll');
  const wheelBtns = container.querySelectorAll('[data-wheel]');

  function update() {
    const diamCm = inches * 2.54;
    const radiusCm = diamCm / 2;
    const perimCm = Math.PI * diamCm;
    const perimM = perimCm / 100;
    const areaCm2 = Math.PI * radiusCm * radiusCm;
    const currentDistCm = (perimCm * rollPct) / 100;

    const wheelR = 20 + (inches - 20) * 0.9;
    const groundY = 122;
    const startX = 52;
    const maxTravel = 216;
    const travelPx = (maxTravel * rollPct) / 100;
    const cx = startX + travelPx;
    const cy = groundY - wheelR;
    const rotDeg = (rollPct / 100) * 360;

    const dotAngleRad = ((90 + rotDeg) * Math.PI) / 180;
    const dotX = cx + Math.cos(dotAngleRad) * wheelR;
    const dotY = cy + Math.sin(dotAngleRad) * wheelR;

    const spokeLines = [0, 45, 90, 135].map((a) => {
      const rad = ((a + rotDeg) * Math.PI) / 180;
      const dx = Math.cos(rad) * (wheelR - 2);
      const dy = Math.sin(rad) * (wheelR - 2);
      return `<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`;
    }).join('');

    wheelBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.wheel) === inches));
    readoutEl.textContent = `${rollPct}% du tour (${Math.round(rotDeg)}°)`;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 156" aria-label="Roue qui roule sur un tour complet et laisse sa trace au sol">
        <line x1="16" y1="${groundY}" x2="304" y2="${groundY}" stroke="#2A3040" stroke-width="2"/>
        <line x1="${startX}" y1="${groundY - 5}" x2="${startX}" y2="${groundY + 7}" stroke="#4ADE80" stroke-width="2"/>
        <text x="${startX}" y="${groundY + 20}" text-anchor="middle" fill="#949BA8" font-size="9.5" font-family="JetBrains Mono">0 cm</text>
        <line x1="${startX}" y1="${groundY}" x2="${cx.toFixed(1)}" y2="${groundY}" stroke="#22C55E" stroke-width="4.5" stroke-linecap="round"/>
        ${rollPct > 12 ? `
          <text x="${(startX + cx) / 2}" y="${groundY + 20}" text-anchor="middle" fill="#4ADE80" font-size="11" font-family="JetBrains Mono" font-weight="700">
            Trace = ${currentDistCm.toFixed(0)} cm (${(currentDistCm / 100).toFixed(2)} m)
          </text>
        ` : ''}
        <g transform="translate(${(cx - 20).toFixed(1)}, ${(cy - wheelR - 34).toFixed(1)})">
          <line x1="20" y1="${(wheelR + 34).toFixed(1)}" x2="10" y2="26" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="10" y1="26" x2="22" y2="22" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="9" cy="8" r="5" fill="#F4F4F6"/>
          <line x1="9" y1="13" x2="6" y2="27" stroke="#F4F4F6" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="8" y1="17" x2="21" y2="21" stroke="#F4F4F6" stroke-width="2" stroke-linecap="round"/>
          <line x1="6" y1="27" x2="14" y2="35" stroke="#949BA8" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${wheelR.toFixed(1)}" fill="#111319" stroke="#F4F4F6" stroke-width="3.5"/>
        ${spokeLines}
        <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${dotX.toFixed(1)}" y2="${dotY.toFixed(1)}" stroke="#38BDF8" stroke-width="2.5"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.5" fill="#F4F4F6"/>
        <circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="4.5" fill="#22C55E" stroke="#0B0C0F" stroke-width="1.5"/>
        <text x="16" y="20" fill="#949BA8" font-size="10" font-family="JetBrains Mono">Diamètre d = ${diamCm.toFixed(1)} cm</text>
        <text x="16" y="34" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">Rayon r = ${radiusCm.toFixed(1)} cm</text>
      </svg>
    `;

    metricsEl.innerHTML = `
      <div class="rm-tile">
        <span class="rm-lbl">Diamètre (${inches}")</span>
        <span class="mono rm-val">${diamCm.toFixed(1)} cm</span>
        <span class="rm-sub">${inches} × 2,54 cm (norme US)</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Rayon r (1 rayon métal)</span>
        <span class="mono rm-val txt-cyan">${radiusCm.toFixed(1)} cm</span>
        <span class="rm-sub">Moitié du diamètre (d ÷ 2)</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">1 tour au sol (Périmètre)</span>
        <span class="mono rm-val txt-green">${perimM.toFixed(2)} m</span>
        <span class="rm-sub">π × d = 3,14 × ${diamCm.toFixed(1)} cm</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Surface du disque (Aire)</span>
        <span class="mono rm-val txt-accent">${Math.round(areaCm2).toLocaleString('fr-FR')} cm²</span>
        <span class="rm-sub">π × r² = 3,14 × ${radiusCm.toFixed(1)}²</span>
      </div>
    `;
  }

  wheelBtns.forEach((btn) => {
    btn.addEventListener('click', () => { inches = Number(btn.dataset.wheel); update(); });
  });
  rollInput.addEventListener('input', (e) => {
    rollPct = Number(e.target.value);
    update();
  });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-wheel-quiz]'), 'Exos infinis · Roue & π', (rand) => {
    const d = rand ? rPick([40, 50, 60, 70, 80]) : 60;
    const r = d / 2;
    const perim = Number((3.14 * d).toFixed(1));
    const b = rand ? rInt(2, 6) : 2;
    return [
      {
        label: 'Concret facile',
        question: `Une roue de vélo a un diamètre de ${d} cm. Quelle est la longueur d’un rayon métallique (en cm) ?`,
        type: 'numeric',
        expectedValue: r,
        hint: `Le rayon part du centre jusqu’au bord : c’est la moitié du diamètre (${d} ÷ 2).`,
        praise: `Nickel ! Rayon = ${r} cm (moitié du diamètre). On continue sur la distance au sol :`
      },
      {
        label: '1 tour de roue au sol',
        question: `Toujours avec cette roue de ${d} cm de diamètre, combien de cm avance-t-elle en 1 tour complet ? (Prends π ≈ 3,14)`,
        formula: `Périmètre = π × Diamètre = 3,14 × ${d}`,
        type: 'numeric',
        expectedValue: perim,
        tolerance: 0.8,
        hint: `Calcule 3,14 × ${d} = ${String(perim).replace('.', ',')} cm.`,
        praise: `Bien joué ! En 1 tour complet, la roue avance de ${String(perim).replace('.', ',')} cm. Dernier cran, version cours avec x :`
      },
      {
        label: 'Version cours (avec x)',
        school: true,
        question: `Un cercle a un rayon égal à (x + ${b}). Son diamètre vaut le double : développe et réduis 2(x + ${b}) :`,
        formula: `Diamètre = 2(x + ${b})`,
        type: 'poly',
        expectedPoly: { a: 0, b: 2, c: 2 * b },
        placeholder: `Ex : 2x + ${2 * b}`,
        hint: `Distribue le 2 sur x (= 2x) puis sur +${b} (= +${2 * b}).`,
        praise: `Parfait ! 2(x + ${b}) = 2x + ${2 * b}. Tu viens de relier une roue de vélo à la distributivité.`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #2: LE TOIT D'UNE GRANDE MAISON (COMBIEN DE TUILES ACHETER ?)
// ============================================================================
export function mountRoofHack(container) {
  let houseL = 14;
  let houseW = 10;
  let roofH = 3.0;
  const tilesPerM2 = 12;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #2 · Pythagore + Aires</span>
        <span class="mono muted" style="font-size:11.5px">12 tuiles / m² + 10% marge</span>
      </div>
      <h3 class="hack-title">Refaire le toit d’une grande maison : combien de tuiles acheter ?</h3>

      <div class="story-intro">
        <p>Si tu dois commander des tuiles pour refaire le toit d’une grande maison, tu ne peux pas juste mesurer la largeur au sol : <strong>comme le toit est penché, la pente est plus longue que le sol</strong>. On commence donc par calculer la vraie longueur d’un pan avec <strong>Pythagore</strong>, puis on calcule l’aire des 2 côtés du toit pour savoir combien de tuiles acheter.</p>
      </div>

      <div data-roof-svg></div>

      <div class="slider-group">
        <label><span>Longueur de la maison</span><strong class="mono" data-roof-L></strong></label>
        <input type="range" id="roof-L" min="8" max="24" step="0.5" value="${houseL}" />
      </div>
      <div class="slider-group">
        <label><span data-roof-W-lbl>Largeur de la maison</span><strong class="mono txt-cyan" data-roof-W></strong></label>
        <input type="range" id="roof-W" min="6" max="16" step="0.5" value="${houseW}" />
      </div>
      <div class="slider-group">
        <label><span>Hauteur sous la pointe du toit (h)</span><strong class="mono txt-amber" data-roof-H></strong></label>
        <input type="range" id="roof-H" min="1.5" max="6" step="0.1" value="${roofH}" />
      </div>

      <div class="case-explain" data-roof-explain></div>
      <div data-roof-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-roof-svg]');
  const lOut = container.querySelector('[data-roof-L]');
  const wOut = container.querySelector('[data-roof-W]');
  const wLbl = container.querySelector('[data-roof-W-lbl]');
  const hOut = container.querySelector('[data-roof-H]');
  const explainEl = container.querySelector('[data-roof-explain]');

  function update() {
    const halfW = houseW / 2;
    const slopeLen = Math.hypot(halfW, roofH);
    const oneSideArea = slopeLen * houseL;
    const totalArea = oneSideArea * 2;
    const rawTiles = Math.ceil(totalArea * tilesPerM2);
    const withMargin = Math.ceil(rawTiles * 1.1);

    lOut.textContent = `${houseL} m`;
    wOut.textContent = `${houseW} m`;
    wLbl.textContent = `Largeur de la maison (2 côtés = ${halfW.toFixed(1)} m chacun)`;
    hOut.textContent = `${roofH.toFixed(1)} m`;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 148" aria-label="Coupe du toit d'une maison pour calculer les tuiles">
        <rect x="64" y="82" width="192" height="52" fill="#181C26" stroke="#475569" stroke-width="2"/>
        <polygon points="52,82 160,24 268,82" fill="#3B82F6" fill-opacity="0.14" stroke="#60A5FA" stroke-width="3" stroke-linejoin="round"/>
        <line x1="160" y1="24" x2="160" y2="82" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
        <polyline points="160,72 170,72 170,82" fill="none" stroke="#949BA8" stroke-width="1.4"/>
        <text x="154" y="64" text-anchor="end" fill="#FCD34D" font-size="10.5" font-family="JetBrains Mono" font-weight="700">h = ${roofH.toFixed(1)} m</text>
        <text x="208" y="98" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">½ larg. = ${halfW.toFixed(1)} m</text>
        <text x="228" y="45" text-anchor="middle" fill="#4ADE80" font-size="11.5" font-family="JetBrains Mono" font-weight="700" transform="rotate(28 228 45)">Pan = ${slopeLen.toFixed(2)} m</text>
        <text x="160" y="122" text-anchor="middle" fill="#949BA8" font-size="10.5" font-family="JetBrains Mono">Maison : ${houseL} m de long × ${houseW} m de large</text>
      </svg>
    `;

    explainEl.innerHTML = `
      <div><strong>1 · Le piège :</strong> le toit est penché, donc il est plus long que les <strong>${halfW.toFixed(1)} m</strong> au sol ! On utilise <strong>Pythagore</strong> sur la moitié du triangle : <span class="mono">√(${halfW.toFixed(1)}² + ${roofH.toFixed(1)}²) = <strong>${slopeLen.toFixed(2)} m</strong></span>.</div>
      <div><strong>2 · Surface des 2 pans :</strong> 1 pan = <span class="mono">${houseL} × ${slopeLen.toFixed(2)} = ${oneSideArea.toFixed(1)} m²</span>. Les 2 côtés du toit = <strong class="mono txt-accent">${totalArea.toFixed(1)} m²</strong>.</div>
      <div><strong>3 · Commande de tuiles :</strong> à 12 tuiles/m² → <span class="mono">${rawTiles.toLocaleString('fr-FR')} tuiles</span>. On ajoute toujours <strong>+10 %</strong> (× 1,10) pour les coupes et la casse → <strong class="mono txt-green">${withMargin.toLocaleString('fr-FR')} tuiles à commander</strong> !</div>
    `;
  }

  container.querySelector('#roof-L').addEventListener('input', (e) => { houseL = Number(e.target.value); update(); });
  container.querySelector('#roof-W').addEventListener('input', (e) => { houseW = Number(e.target.value); update(); });
  container.querySelector('#roof-H').addEventListener('input', (e) => { roofH = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-roof-quiz]'), 'Exos infinis · Toit & Tuiles', (rand) => {
    const [b, h, hyp] = rand ? rPick([[4, 3, 5], [8, 6, 10], [12, 5, 13]]) : [4, 3, 5];
    const houseL = rand ? rPick([10, 12, 14, 16]) : 10;
    const totalArea = 2 * houseL * hyp;
    const a = rand ? rPick([2, 3]) : 2;
    const c = rand ? rPick([2, 3, 4]) : 3;
    return [
      {
        label: 'Longueur de la pente',
        question: `Un toit a une demi-largeur de ${b} m au sol et une hauteur sous pointe de ${h} m. Combien mesure le pan incliné (en m) ?`,
        formula: `Pan² = ${b}² + ${h}²`,
        type: 'numeric',
        expectedValue: hyp,
        hint: `Pythagore : ${b}² + ${h}² = ${b * b} + ${h * h} = ${hyp * hyp}, puis √${hyp * hyp} = ${hyp} m.`,
        praise: `Exact ! ${hyp} m de pente. Maintenant la surface totale des 2 côtés du toit :`
      },
      {
        label: 'Surface des 2 pans',
        question: `La maison fait ${houseL} m de long et chaque pan mesure ${hyp} m de large. Quelle est la surface TOTALE des 2 pans du toit (en m²) ?`,
        formula: `2 pans = 2 × (${houseL} × ${hyp})`,
        type: 'numeric',
        expectedValue: totalArea,
        hint: `Un côté = ${houseL} × ${hyp} = ${houseL * hyp} m². Les 2 côtés = ${totalArea} m².`,
        praise: `Super ! ${totalArea} m² au total. Dernière étape version cours avec x :`
      },
      {
        label: 'Version cours (avec x)',
        school: true,
        question: `Un pan de toit mesure ${hyp} m de large et (${a}x + ${c}) m de long. Développe son aire : ${hyp}(${a}x + ${c}) :`,
        formula: `Aire d’un pan = ${hyp}(${a}x + ${c})`,
        type: 'poly',
        expectedPoly: { a: 0, b: hyp * a, c: hyp * c },
        placeholder: `Ex : ${hyp * a}x + ${hyp * c}`,
        hint: `Distribue ${hyp} sur ${a}x (= ${hyp * a}x) puis sur +${c} (= +${hyp * c}).`,
        praise: `Nickel ! ${hyp}(${a}x + ${c}) = ${hyp * a}x + ${hyp * c} m². Tu gères la formule avec x.`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #3: ESCALADE — DISTANCE ENTRE TOI (À 5M) ET TON FRÈRE EN HAUT
// ============================================================================
export function mountClimbingHack(container) {
  let distWall = 5;
  let climbH = 12;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #3 · Escalade &amp; Pythagore</span>
        <span class="mono muted" style="font-size:11.5px" data-climb-angle></span>
      </div>
      <h3 class="hack-title">Escalade : à quelle distance es-tu de ton frère en haut du mur ?</h3>

      <div class="story-intro">
        <p>Imagine que ton frère grimpe un mur d’escalade vertical et qu’il arrive en haut, pendant que toi tu es en bas, reculé de <strong>5 mètres</strong> du pied du mur. Quelle distance en ligne droite vous sépare ? Comme le mur vertical et le sol plat forment un <strong>angle droit (90°)</strong>, c’est un triangle rectangle — et le théorème de <strong>Pythagore</strong> te donne la distance exacte tout de suite.</p>
      </div>

      <div data-climb-svg></div>

      <div class="slider-group">
        <label><span>Hauteur de ton frère sur la paroi</span><strong class="mono" style="color:#C084FC" data-climb-H></strong></label>
        <input type="range" id="climb-H" min="4" max="20" step="0.5" value="${climbH}" />
      </div>
      <div class="slider-group">
        <label><span>Ta distance au pied du mur</span><strong class="mono txt-cyan" data-climb-D></strong></label>
        <input type="range" id="climb-D" min="1" max="12" step="0.5" value="${distWall}" />
      </div>

      <div class="case-explain" data-climb-explain></div>
      <div data-climb-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-climb-svg]');
  const angleEl = container.querySelector('[data-climb-angle]');
  const hOut = container.querySelector('[data-climb-H]');
  const dOut = container.querySelector('[data-climb-D]');
  const explainEl = container.querySelector('[data-climb-explain]');

  function update() {
    const directDist = Math.hypot(distWall, climbH);
    const angleDeg = (Math.atan2(climbH, distWall) * 180) / Math.PI;
    const ropeMin = Math.ceil(climbH + directDist + 3);

    const wallX = 78;
    const groundY = 136;
    const topY = Math.max(24, groundY - climbH * 5.2);
    const broX = Math.min(276, wallX + distWall * 14);

    angleEl.textContent = `Angle de visée : ${angleDeg.toFixed(0)}°`;
    hOut.textContent = `${climbH} m`;
    dOut.textContent = `${distWall} m`;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 162" aria-label="Schéma escalade avec frère en haut du mur et distance au sol">
        <line x1="16" y1="${groundY}" x2="304" y2="${groundY}" stroke="#334155" stroke-width="2"/>
        <rect x="44" y="16" width="34" height="${groundY - 16}" fill="#1E2430" stroke="#475569" stroke-width="2"/>
        <circle cx="71" cy="40" r="2.8" fill="#F59E0B"/>
        <circle cx="64" cy="64" r="2.8" fill="#38BDF8"/>
        <circle cx="72" cy="86" r="2.8" fill="#22C55E"/>
        <circle cx="66" cy="110" r="2.8" fill="#EC4899"/>
        <polyline points="${wallX},${groundY - 12} ${wallX + 12},${groundY - 12} ${wallX + 12},${groundY}" fill="none" stroke="#949BA8" stroke-width="1.5"/>
        <line x1="${wallX}" y1="${groundY}" x2="${wallX}" y2="${topY}" stroke="#C084FC" stroke-width="3"/>
        <line x1="${wallX}" y1="${groundY}" x2="${broX}" y2="${groundY}" stroke="#38BDF8" stroke-width="3"/>
        <line x1="${wallX}" y1="${topY}" x2="${broX}" y2="${groundY}" stroke="#22C55E" stroke-width="2.6" stroke-dasharray="5 3"/>
        <circle cx="${wallX + 6}" cy="${topY - 6}" r="5" fill="#F4F4F6"/>
        <text x="${wallX + 16}" y="${topY - 2}" fill="#F4F4F6" font-size="10" font-family="Inter" font-weight="600">Ton frère (${climbH} m)</text>
        <circle cx="${broX}" cy="${groundY - 14}" r="4.5" fill="#38BDF8"/>
        <line x1="${broX}" y1="${groundY - 9}" x2="${broX}" y2="${groundY}" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="${broX}" y="${groundY - 23}" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Inter" font-weight="600">Toi</text>
        <text x="${wallX - 6}" y="${(groundY + topY) / 2}" text-anchor="end" fill="#C084FC" font-size="11" font-family="JetBrains Mono" font-weight="700">${climbH} m</text>
        <text x="${(wallX + broX) / 2}" y="${groundY + 17}" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="JetBrains Mono" font-weight="700">${distWall} m du mur</text>
        <text x="${(wallX + broX) / 2 + 16}" y="${(groundY + topY) / 2 - 4}" text-anchor="start" fill="#4ADE80" font-size="12" font-family="JetBrains Mono" font-weight="800">${directDist.toFixed(1)} m</text>
      </svg>
    `;

    const sumSq = Number((distWall * distWall + climbH * climbH).toFixed(2));
    explainEl.innerHTML = `
      <div><strong>Pourquoi Pythagore ?</strong> Le mur vertical et le sol plat forment un <strong>angle droit (90°)</strong>. La distance directe entre vous deux est l’hypoténuse du triangle rectangle !</div>
      <div><strong>Calcul :</strong> <span class="mono">d = √(${distWall}² + ${climbH}²) = √(${Number((distWall * distWall).toFixed(2))} + ${Number((climbH * climbH).toFixed(2))}) = √${sumSq} = <strong class="txt-green">${directDist.toFixed(2).replace(/\.00$/, '')} m</strong></span>.</div>
      <div><strong>Astuce corde :</strong> pour l’assurer en moulinette depuis cet endroit, il faut <span class="mono">${climbH} m</span> (côté grimpeur) + <span class="mono">${directDist.toFixed(1)} m</span> (jusqu’à toi) + les nœuds → prévoir une corde d’au moins <strong>${ropeMin} m</strong> !</div>
    `;
  }

  container.querySelector('#climb-H').addEventListener('input', (e) => { climbH = Number(e.target.value); update(); });
  container.querySelector('#climb-D').addEventListener('input', (e) => { distWall = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-climb-quiz]'), 'Exos infinis · Escalade', (rand) => {
    const [d, h, hyp] = rand ? rPick([[6, 8, 10], [5, 12, 13], [3, 4, 5], [9, 12, 15]]) : [6, 8, 10];
    const k = rand ? rInt(2, 6) : 3;
    return [
      {
        label: 'Distance directe',
        question: `Ton frère est monté à ${h} m de haut, et tu es reculé à ${d} m du mur. Quelle distance directe vous sépare (en m) ?`,
        formula: `d² = ${d}² + ${h}²`,
        type: 'numeric',
        expectedValue: hyp,
        hint: `${d}² + ${h}² = ${d * d} + ${h * h} = ${hyp * hyp}. Puis √${hyp * hyp} = ${hyp} m.`,
        praise: `Impeccable ! Vous êtes exactement à ${hyp} m l’un de l’autre. On vérifie la corde :`
      },
      {
        label: 'Longueur de corde',
        question: `Pour l’assurer en moulinette (${h} m côté mur + ${hyp} m en diagonale jusqu’à toi + 2 m pour les nœuds), combien de mètres de corde faut-il ?`,
        type: 'numeric',
        expectedValue: h + hyp + 2,
        hint: `Additionne simplement les 3 longueurs : ${h} + ${hyp} + 2.`,
        praise: `Bien vu : ${h + hyp + 2} m minimum ! Maintenant un mini-exo type école :`
      },
      {
        label: 'Version cours (avec x)',
        school: true,
        question: `Dans le calcul d’un côté, on tombe sur (x + ${k})². Développe et réduis (x + ${k})(x + ${k}) :`,
        formula: `(x + ${k})(x + ${k})`,
        type: 'poly',
        expectedPoly: { a: 1, b: 2 * k, c: k * k },
        placeholder: `Ex : x² + ${2 * k}x + ${k * k}`,
        hint: `4 produits : x² + ${k}x + ${k}x + ${k * k}, puis regroupe les x (${2 * k}x).`,
        praise: `Solide ! x² + ${2 * k}x + ${k * k}. Tu n’as pas oublié le double produit !`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #4 & #5: BUILDING SHADOW & ROOM SPACE
// ============================================================================
export function mountBuildingHack(container) {
  let stickShadow = 1.5;
  let buildingShadow = 36;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center">
        <span class="hack-tag">Cas concret #4 · Thalès</span>
        <span class="mono muted" style="font-size:11.5px">Sans mètre ni drone</span>
      </div>
      <h3 class="hack-title">Mesurer la hauteur d’un building juste avec son ombre</h3>
      <div class="story-intro">
        <p>Comment connaître la hauteur d’un immeuble ou d’un arbre géant sans monter dessus ? Au soleil, tous les rayons arrivent parallèles : <strong>l’ombre du building et l’ombre d’un simple bâton de 1 m sont exactement dans la même proportion</strong>. Si l’ombre du building est 24 fois plus grande que celle du bâton, alors le building est 24 fois plus grand ! C’est le principe du théorème de <strong>Thalès</strong>.</p>
      </div>
      <div data-bldg-svg></div>

      <div class="slider-group">
        <label><span>Ombre du bâton de 1 m</span><strong class="mono txt-amber" data-stick-val></strong></label>
        <input type="range" id="sim-stick" min="0.5" max="3" step="0.1" value="${stickShadow}" />
      </div>
      <div class="slider-group">
        <label><span>Ombre du building au sol</span><strong class="mono txt-cyan" data-bldg-val></strong></label>
        <input type="range" id="sim-bldg" min="10" max="90" step="1" value="${buildingShadow}" />
      </div>
      <div class="final-result-bar" style="padding-top:6px" data-bldg-res></div>
      <div data-bldg-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-bldg-svg]');
  const stickOut = container.querySelector('[data-stick-val]');
  const bldgOut = container.querySelector('[data-bldg-val]');
  const resEl = container.querySelector('[data-bldg-res]');

  function update() {
    const height = buildingShadow / stickShadow;
    const floors = Math.max(1, Math.round(height / 3));

    stickOut.textContent = `${stickShadow.toFixed(1)} m`;
    bldgOut.textContent = `${buildingShadow} m`;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 132">
        <circle cx="34" cy="24" r="10" fill="#F59E0B" opacity="0.85"/>
        <line x1="16" y1="108" x2="306" y2="108" stroke="#334155" stroke-width="2"/>
        <rect x="76" y="24" width="38" height="84" rx="2" fill="#1E293B" stroke="#60A5FA" stroke-width="2"/>
        <rect x="84" y="34" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
        <rect x="98" y="34" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
        <rect x="84" y="50" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
        <rect x="98" y="50" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
        <rect x="84" y="66" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
        <rect x="98" y="66" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
        <line x1="114" y1="24" x2="210" y2="108" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="114" y1="108" x2="210" y2="108" stroke="#38BDF8" stroke-width="4"/>
        <text x="162" y="123" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono">Ombre : ${buildingShadow} m</text>
        <text x="69" y="68" text-anchor="end" fill="#4ADE80" font-size="12" font-family="JetBrains Mono" font-weight="700">${height.toFixed(1)} m</text>
        <line x1="246" y1="84" x2="246" y2="108" stroke="#F4F4F6" stroke-width="3"/>
        <line x1="246" y1="84" x2="286" y2="108" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="246" y1="108" x2="286" y2="108" stroke="#F59E0B" stroke-width="3.5"/>
        <text x="242" y="96" text-anchor="end" fill="#F4F4F6" font-size="9.5" font-family="JetBrains Mono">1m</text>
        <text x="268" y="123" text-anchor="middle" fill="#FCD34D" font-size="10" font-family="JetBrains Mono">${stickShadow.toFixed(1)} m</text>
      </svg>
    `;

    resEl.innerHTML = `
      <span class="mono muted">${buildingShadow} ÷ ${stickShadow.toFixed(1)} =</span>
      <span class="mono txt-green" style="font-size:17px; font-weight:800">${height.toFixed(1)} m</span>
      <span class="muted" style="font-size:12px">(≈ ${floors} étages)</span>
    `;
  }

  container.querySelector('#sim-stick').addEventListener('input', (e) => { stickShadow = Number(e.target.value); update(); });
  container.querySelector('#sim-bldg').addEventListener('input', (e) => { buildingShadow = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-bldg-quiz]'), 'Exos infinis · Building & Thalès', (rand) => {
    const stick = rand ? rPick([2, 1.5, 0.5]) : 2;
    const realH = rand ? rPick([12, 18, 20, 24, 30]) : 20;
    const bShadow = Number((realH * stick).toFixed(1));
    const treeH = rand ? rPick([10, 14, 16, 18, 22]) : 18;
    const treeShadow = treeH / 2;
    const eqA = rand ? rPick([2, 3, 4, 5]) : 2;
    const eqX = rand ? rPick([8, 12, 15, 18, 20]) : 15;
    return [
      {
        label: 'Concret facile',
        question: `Au soleil, un bâton de 1 m fait une ombre de ${String(stick).replace('.', ',')} m. À côté, un immeuble fait une ombre de ${String(bShadow).replace('.', ',')} m. Quelle est sa hauteur (en m) ?`,
        formula: `Hauteur = ${String(bShadow).replace('.', ',')} ÷ ${String(stick).replace('.', ',')}`,
        type: 'numeric',
        expectedValue: realH,
        hint: `Divise l’ombre de l’immeuble par l’ombre du bâton : ${String(bShadow).replace('.', ',')} ÷ ${String(stick).replace('.', ',')} = ${realH} m.`,
        praise: `Exact ! ${realH} m de haut sans sortir un mètre. Un deuxième :`
      },
      {
        label: 'Avec un arbre',
        question: `Plus tard, le bâton de 1 m fait une ombre de 0,5 m (la moitié). Un grand arbre fait une ombre de ${treeShadow} m. Quelle est sa hauteur (en m) ?`,
        type: 'numeric',
        expectedValue: treeH,
        hint: `Diviser par 0,5 c’est doubler ! ${treeShadow} ÷ 0,5 = ${treeShadow} × 2 = ${treeH} m.`,
        praise: `Bien joué ! ${treeH} m. Et maintenant version équation de cours :`
      },
      {
        label: 'Version cours (avec x)',
        school: true,
        question: `Par Thalès, on obtient l’équation ${eqA}x = ${eqA * eqX} (où x est la hauteur d’un bâtiment). Quelle est la valeur de x ?`,
        formula: `${eqA}x = ${eqA * eqX}  →  x = ?`,
        type: 'numeric',
        expectedValue: eqX,
        hint: `Pour isoler x, on divise des deux côtés par ${eqA} : x = ${eqA * eqX} ÷ ${eqA}.`,
        praise: `Propre ! x = ${eqX} m. Tu vois que Thalès mène directement à une équation simple.`
      }
    ];
  });
}

export function mountRoomHack(container) {
  let L = 4.0;
  let l = 3.5;
  let h = 2.5;
  let showSplit = true;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #5 · Périmètre vs Aire</span>
        <span class="mono muted" style="font-size:11.5px">Ruban LED vs Carreaux 50×50 cm</span>
      </div>
      <h3 class="hack-title">Refaire une chambre : ruban LED au mur (périmètre) &amp; carrelage au sol (aire)</h3>

      <div class="story-intro">
        <p>Si tu voulais acheter un <strong>grand ruban de LED qui fait tout le tour de ta chambre</strong>, tu devrais savoir combien de mètres de mur il y a autour : c’est exactement ça le <strong>périmètre</strong> (on additionne les 4 côtés).</p>
        <p>Par contre, si tu devais <strong>changer les carreaux du sol</strong>, le tour ne suffit plus : tu dois connaître toute la surface par terre — c’est l’<strong>aire</strong> (<span class="mono">Longueur × largeur</span>) — et connaître la taille d’un carreau (ex. <span class="mono">0,5 m × 0,5 m</span> = 50 cm) pour savoir combien en acheter.</p>
      </div>

      <div data-room-svg></div>

      <div class="room-metrics" data-room-metrics></div>

      <div class="slider-group">
        <label><span>Longueur de la chambre (L)</span><strong class="mono" data-rm-length></strong></label>
        <input type="range" id="rm-L" min="2" max="7" step="0.5" value="${L}" />
      </div>
      <div class="slider-group">
        <label><span>Largeur de la chambre (l)</span><strong class="mono" data-rm-width></strong></label>
        <input type="range" id="rm-l" min="2" max="5.5" step="0.5" value="${l}" />
      </div>
      <div class="slider-group">
        <label><span>Hauteur sous plafond (h, pour le volume d’air)</span><strong class="mono" data-rm-height></strong></label>
        <input type="range" id="rm-h" min="2" max="4" step="0.1" value="${h}" />
      </div>

      <div class="case-explain" data-room-explain></div>
      <div data-room-quiz></div>

      <!-- Part 2: Weird-shaped room decomposition -->
      <div class="weird-room-box">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap">
          <div>
            <div class="prof-section-lbl" style="margin-bottom:2px">Et si la pièce de la maison a une forme bizarre ?</div>
            <div style="font-size:13px; color:var(--text-dim)">On la découpe en formes simples qu’on sait calculer !</div>
          </div>
          <button type="button" class="btn-chip active" id="btn-toggle-split">Découpage visible ✓</button>
        </div>

        <div data-weird-svg></div>

        <div class="case-explain" style="margin-top:2px">
          <div><strong>Méthode en 3 morceaux :</strong></div>
          <div>1. <span class="txt-accent"><strong>Grand rectangle</strong></span> (<span class="mono">L × l</span>) = <span class="mono">5 × 4 = <strong>20 m²</strong></span></div>
          <div>2. <span class="txt-cyan"><strong>Carré (alcôve)</strong></span> (<span class="mono">c × c</span>) = <span class="mono">2 × 2 = <strong>4 m²</strong></span></div>
          <div>3. <span class="txt-green"><strong>Triangle (coin en biais)</strong></span> (<span class="mono">(base × h) ÷ 2</span>) = <span class="mono">(2 × 3) ÷ 2 = <strong>3 m²</strong></span></div>
          <div style="border-top:1px solid var(--border); padding-top:6px">
            <strong>Total sol :</strong> <span class="mono">20 + 4 + 3 = <strong class="txt-green">27 m²</strong></span> → soit <span class="mono">27 × 4 = <strong>108 carreaux</strong></span> de 50×50 cm (<strong>119</strong> avec +10 % de marge) !
          </div>
          <div>
            <strong>Et pour le ruban LED (périmètre) ?</strong> On additionne UNIQUEMENT les murs du <strong>tour extérieur</strong> (jamais les pointillés de découpe à l’intérieur !).
          </div>
        </div>

        <div class="recap-table-wrap">
          <div class="recap-table-title">Les 4 formules d’aires à garder en tête</div>
          <table class="recap-table">
            <thead><tr><th>Forme</th><th>Formule d’aire</th><th>Périmètre (tour)</th></tr></thead>
            <tbody>
              <tr><td>Carré (côté c)</td><td class="mono">c × c = c²</td><td class="mono">4 × c</td></tr>
              <tr><td>Rectangle (L, l)</td><td class="mono">L × l</td><td class="mono">2 × (L + l)</td></tr>
              <tr><td>Triangle (b, h)</td><td class="mono">(b × h) ÷ 2</td><td>Somme des 3 côtés</td></tr>
              <tr><td>Disque (rayon r)</td><td class="mono">π × r²</td><td class="mono">2 × π × r</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  const svgHost = container.querySelector('[data-room-svg]');
  const metricsEl = container.querySelector('[data-room-metrics]');
  const explainEl = container.querySelector('[data-room-explain]');
  const weirdSvgHost = container.querySelector('[data-weird-svg]');
  const splitBtn = container.querySelector('#btn-toggle-split');
  const lOut = container.querySelector('[data-rm-length]');
  const wOut = container.querySelector('[data-rm-width]');
  const hOut = container.querySelector('[data-rm-height]');

  function drawWeirdRoom() {
    splitBtn.classList.toggle('active', showSplit);
    splitBtn.textContent = showSplit ? 'Découpage visible ✓' : 'Afficher le découpage';

    // House floor plan:
    // Main rectangle: x=36..176 (5m -> 140px, 28px/m), y=34..146 (4m -> 112px)
    // Top-right alcove square: x=176..232 (2m -> 56px), y=34..90 (2m -> 56px)
    // Right slanted triangle: (176,90) -> (232,90) -> (176,146)... wait let's make triangle base 2m (56px) x height 3m (84px) cleanly!
    // Scale 26px = 1m:
    // Main rect (5m x 4m): x=32..162 (130px), y=28..132 (104px)
    // Alcove square (2m x 2m): x=162..214 (52px), y=28..80 (52px)
    // Right triangle (base 2m=52px horizontal at y=132, or attached to right of rect?):
    // Actually: attach triangle to the right bottom from (162, 80) -> (214, 80) -> (240, 132) -> (162, 132)?
    // Even cleaner! Exact 3 pieces with zero weirdness:
    // 1. Main rect (5m x 4m): x=36..166 (130px), y=28..132 (104px)
    // 2. Square alcove (2m x 2m) sticking out top-right: x=166..218 (52px), y=28..80 (52px)
    // 3. Triangle bay-window (base 2m x height 3m) sticking out right-bottom? If height is 2m (52px) from y=80 to y=132, base 3m (78px) from x=166 to x=244: (166,80) -> (244,132) -> (166,132)! Wait: (218,80) is at y=80 so it shares the horizontal edge!
    // Let's make the outer polygon SUPER clean (no self-overlap!):
    //  Main rect (5m x 4m): (34, 28) -> (164, 28) -> (164, 132) -> (34, 132)
    //  Square alcove (2m x 2m): (164, 28) -> (216, 28) -> (216, 80) -> (164, 80)
    //  Triangle corner (base 3m=78px, height 2m=52px): (164, 80) -> (242, 132) -> (164, 132) — wait (216,80) connects smoothly if triangle starts at (216,80) or if square is (2m x 2m) on top of rect!
    // YES! Put square (2m x 2m) on top-right (164..216, 28..80), and triangle (base 2m=52px, height 3m=78px) on the LEFT or RIGHT!
    // Look how clean this polygon is (scale 24px/m):
    //  - Grand rectangle (5m × 4m): x=34..154 (120px), y=34..130 (96px)
    //  - Carré alcôve (2m × 2m): x=154..202 (48px), y=34..82 (48px)
    //  - Triangle baie vitrée (base 2m=48px × hauteur 3m=72px): (202, 58) -> (274, 130)? No, put triangle on the RIGHT of the square/rect: vertices (202,82) -> (274,130) -> (154,130)? Better:
    //  - Triangle (base 2m=48px vertical on y=82..130, height 3m=72px horizontal x=154..226): (154,82) -> (226,130) -> (154,130) — wait (202,82) sticks out above! So make the outer wall go:
    //    (34,34) -> (202,34) -> (202,82) -> (154,82)? No, even cleaner:
    //    Put the Triangle (2m × 3m) sticking out to the RIGHT from (202, 82) down to (202, 130)? Wait:
    //    1. Grand rectangle (5m × 4m): x=40..160 (120px), y=30..126 (96px)
    //    2. Carré (2m × 2m) collé en haut à droite: x=160..208 (48px), y=30..78 (48px)
    //    3. Triangle (hauteur 3m=72px en bas, base 2m=48px verticale): collé en bas à droite: (160,78) → (232,126) → (160,126) — non, (208,78) passe au-dessus.
    //    SOLUTION ULTRA-PROPRE :
    //    - Grand rectangle (5m × 4m): x=70..190 (120px), y=30..126 (96px)
    //    - Carré (2m × 2m) collé à DROITE (en bas): x=190..238 (48px), y=78..126 (48px)
    //    - Triangle (base 2m=48px horizontale × hauteur 3m=72px verticale) collé à GAUCHE: (70,54) → (70,126) → (22,126) !
    //    Vérifions le contour extérieur :
    //    (22,126) -> (70,54) -> (70,30) -> (190,30) -> (190,78) -> (238,78) -> (238,126) -> (22,126) !
    //    Zéro chevauchement, 100% lisible, ressemblant exactement à un vrai plan de maison avec véranda en biais + alcôve !

    weirdSvgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 310 156" aria-label="Pièce de forme bizarre découpée en triangle, rectangle et carré">
        ${showSplit ? `
          <!-- Piece 3: Triangle (2m x 3m = 3 m²) -->
          <polygon points="36,126 84,54 84,126" fill="#22C55E" fill-opacity="0.22" stroke="#4ADE80" stroke-width="1.5" stroke-dasharray="4 3"/>
          <!-- Piece 1: Grand Rectangle (5m x 4m = 20 m²) -->
          <rect x="84" y="30" width="120" height="96" fill="#3B82F6" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1.5" stroke-dasharray="4 3"/>
          <!-- Piece 2: Carré alcôve (2m x 2m = 4 m²) -->
          <rect x="204" y="78" width="48" height="48" fill="#38BDF8" fill-opacity="0.22" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 3"/>
        ` : `
          <polygon points="36,126 84,54 84,30 204,30 204,78 252,78 252,126" fill="#3B82F6" fill-opacity="0.14"/>
        `}
        <!-- Outer LED Perimeter outline -->
        <polygon points="36,126 84,54 84,30 204,30 204,78 252,78 252,126" fill="none" stroke="#F4F4F6" stroke-width="2.5" stroke-linejoin="round"/>

        <!-- Outer wall dimensions -->
        <text x="144" y="21" text-anchor="middle" fill="#949BA8" font-size="10.5" font-family="JetBrains Mono">5 m</text>
        <text x="228" y="71" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">2 m</text>
        <text x="260" y="106" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">2 m</text>
        <text x="60" y="142" text-anchor="middle" fill="#4ADE80" font-size="10" font-family="JetBrains Mono">2 m</text>
        <text x="144" y="142" text-anchor="middle" fill="#949BA8" font-size="10" font-family="JetBrains Mono">5 m</text>
        <text x="228" y="142" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono">2 m</text>

        ${showSplit ? `
          <text x="144" y="76" text-anchor="middle" fill="#93C5FD" font-size="12" font-family="JetBrains Mono" font-weight="700">Rectangle</text>
          <text x="144" y="92" text-anchor="middle" fill="#F4F4F6" font-size="11.5" font-family="JetBrains Mono" font-weight="700">5×4 = 20 m²</text>

          <text x="228" y="100" text-anchor="middle" fill="#7DD3FC" font-size="10" font-family="JetBrains Mono" font-weight="700">Carré</text>
          <text x="228" y="114" text-anchor="middle" fill="#F4F4F6" font-size="10.5" font-family="JetBrains Mono" font-weight="700">4 m²</text>

          <text x="66" y="104" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-family="JetBrains Mono" font-weight="700">Tri.</text>
          <text x="66" y="117" text-anchor="middle" fill="#F4F4F6" font-size="10" font-family="JetBrains Mono" font-weight="700">3 m²</text>
          <text x="53" y="74" text-anchor="end" fill="#86EFAC" font-size="9.5" font-family="JetBrains Mono">h=3m</text>
        ` : `
          <text x="144" y="84" text-anchor="middle" fill="#F4F4F6" font-size="11.5" font-family="Inter" font-weight="600">Pièce de forme bizarre</text>
          <text x="144" y="100" text-anchor="middle" fill="#949BA8" font-size="10" font-family="Inter">Clique « Afficher le découpage »</text>
        `}
      </svg>
    `;
  }

  function update() {
    const perim = 2 * (L + l);
    const area = L * l;
    const vol = area * h;
    const diag = Math.hypot(L, l);
    const liters = Math.round(vol * 1000);
    // Tiles of 0.5m x 0.5m = 0.25 m² each -> 4 tiles per m²
    const tilesExact = Math.ceil(area / 0.25);
    const tilesMargin = Math.ceil(tilesExact * 1.1);
    const cols = Math.round(L / 0.5);
    const rows = Math.round(l / 0.5);

    lOut.textContent = `${L.toFixed(1)} m (${cols} carreaux)`;
    wOut.textContent = `${l.toFixed(1)} m (${rows} carreaux)`;
    hOut.textContent = `${h.toFixed(1)} m`;

    // Draw top-down floor plan SVG with glowing LED strip perimeter + 50x50cm tile grid
    const maxW = 224, maxH = 112;
    const scale = Math.min(maxW / L, maxH / l);
    const pxW = L * scale;
    const pxH = l * scale;
    const x0 = (320 - pxW) / 2;
    const y0 = 26 + (maxH - pxH) / 2;
    const tilePx = 0.5 * scale;

    let gridLines = '';
    for (let i = 1; i < cols; i++) {
      const gx = (x0 + i * tilePx).toFixed(1);
      gridLines += `<line x1="${gx}" y1="${y0.toFixed(1)}" x2="${gx}" y2="${(y0 + pxH).toFixed(1)}" stroke="#3B82F6" stroke-width="0.9" opacity="0.45"/>`;
    }
    for (let j = 1; j < rows; j++) {
      const gy = (y0 + j * tilePx).toFixed(1);
      gridLines += `<line x1="${x0.toFixed(1)}" y1="${gy}" x2="${(x0 + pxW).toFixed(1)}" y2="${gy}" stroke="#3B82F6" stroke-width="0.9" opacity="0.45"/>`;
    }

    // LED dots around perimeter
    let ledDots = '';
    const dotStep = 14;
    for (let dx = 0; dx <= pxW; dx += dotStep) {
      ledDots += `<circle cx="${(x0 + dx).toFixed(1)}" cy="${y0.toFixed(1)}" r="1.8" fill="#FDE047"/>`;
      ledDots += `<circle cx="${(x0 + dx).toFixed(1)}" cy="${(y0 + pxH).toFixed(1)}" r="1.8" fill="#FDE047"/>`;
    }
    for (let dy = dotStep; dy < pxH; dy += dotStep) {
      ledDots += `<circle cx="${x0.toFixed(1)}" cy="${(y0 + dy).toFixed(1)}" r="1.8" fill="#FDE047"/>`;
      ledDots += `<circle cx="${(x0 + pxW).toFixed(1)}" cy="${(y0 + dy).toFixed(1)}" r="1.8" fill="#FDE047"/>`;
    }

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 166" aria-label="Plan vu du dessus de la chambre avec ruban LED et carreaux 50x50cm">
        <!-- Legend -->
        <circle cx="22" cy="13" r="3" fill="#FDE047"/>
        <text x="30" y="16" fill="#FDE047" font-size="9.5" font-family="Inter" font-weight="600">Ruban LED = Périmètre (${perim.toFixed(1)} m)</text>
        <rect x="192" y="8" width="9" height="9" fill="#3B82F6" fill-opacity="0.35" stroke="#60A5FA" stroke-width="1"/>
        <text x="206" y="16" fill="#93C5FD" font-size="9.5" font-family="Inter" font-weight="600">1 carreau = 50×50 cm</text>

        <!-- Room floor fill -->
        <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${pxW.toFixed(1)}" height="${pxH.toFixed(1)}" fill="#1E3A8A" fill-opacity="0.22"/>
        <!-- Highlight 1 single 50x50cm tile in top-left corner -->
        <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${tilePx.toFixed(1)}" height="${tilePx.toFixed(1)}" fill="#3B82F6" fill-opacity="0.55"/>
        <!-- Tile grid -->
        ${gridLines}
        <!-- Glowing LED strip perimeter -->
        <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${pxW.toFixed(1)}" height="${pxH.toFixed(1)}" fill="none" stroke="#FACC15" stroke-width="3.2" rx="2"/>
        ${ledDots}

        <!-- Dimensions -->
        <text x="${(x0 + pxW / 2).toFixed(1)}" y="${(y0 + pxH + 17).toFixed(1)}" text-anchor="middle" fill="#F4F4F6" font-size="11" font-family="JetBrains Mono" font-weight="700">L = ${L.toFixed(1)} m</text>
        <text x="${(x0 - 8).toFixed(1)}" y="${(y0 + pxH / 2 + 4).toFixed(1)}" text-anchor="end" fill="#F4F4F6" font-size="11" font-family="JetBrains Mono" font-weight="700">${l.toFixed(1)} m</text>
      </svg>
    `;

    metricsEl.innerHTML = `
      <div class="rm-tile" style="border-color:rgba(250,204,21,0.35)">
        <span class="rm-lbl">Ruban LED (Périmètre)</span>
        <span class="mono rm-val" style="color:#FDE047">${perim.toFixed(1)} m</span>
        <span class="rm-sub">2 × (${L.toFixed(1)} + ${l.toFixed(1)})</span>
      </div>
      <div class="rm-tile" style="border-color:rgba(59,130,246,0.4)">
        <span class="rm-lbl">Sol à carreler (Aire)</span>
        <span class="mono rm-val txt-accent">${area.toFixed(1)} m²</span>
        <span class="rm-sub">${L.toFixed(1)} × ${l.toFixed(1)}</span>
      </div>
      <div class="rm-tile" style="border-color:rgba(34,197,94,0.35)">
        <span class="rm-lbl">Carreaux 50×50 cm</span>
        <span class="mono rm-val txt-green">${tilesExact} carreaux</span>
        <span class="rm-sub">${tilesMargin} avec +10 % coupe</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Air (Volume) &amp; Diag.</span>
        <span class="mono rm-val txt-cyan">${vol.toFixed(1)} m³</span>
        <span class="rm-sub">${liters.toLocaleString('fr-FR')} L · diag ${diag.toFixed(2)} m</span>
      </div>
    `;

    explainEl.innerHTML = `
      <div><strong>1 · Ruban LED (Périmètre = le tour en m) :</strong> tu additionnes les 4 murs → <span class="mono">${L.toFixed(1)} + ${l.toFixed(1)} + ${L.toFixed(1)} + ${l.toFixed(1)} = <strong style="color:#FDE047">${perim.toFixed(1)} m</strong></span> de ruban lumineux à acheter !</div>
      <div><strong>2 · Carrelage (Aire = la surface en m²) :</strong> <span class="mono">${L.toFixed(1)} × ${l.toFixed(1)} = <strong class="txt-accent">${area.toFixed(1)} m²</strong></span>.</div>
      <div><strong>3 · Combien de carreaux de 50 cm (0,5 m) ?</strong> Un carreau de <span class="mono">0,5 m × 0,5 m</span> couvre <strong class="mono">0,25 m²</strong> (un quart de m²) → donc il faut toujours <strong>4 carreaux pour 1 m²</strong> ! Ici : <span class="mono">${area.toFixed(1)} × 4 = <strong class="txt-green">${tilesExact} carreaux</strong></span> (ou <span class="mono">${cols} × ${rows} = ${tilesExact}</span>), et <strong>${tilesMargin} carreaux</strong> avec 10 % de sécurité.</div>
    `;
  }

  container.querySelector('#rm-L').addEventListener('input', (e) => { L = Number(e.target.value); update(); });
  container.querySelector('#rm-l').addEventListener('input', (e) => { l = Number(e.target.value); update(); });
  container.querySelector('#rm-h').addEventListener('input', (e) => { h = Number(e.target.value); update(); });
  splitBtn.addEventListener('click', () => { showSplit = !showSplit; drawWeirdRoom(); });

  update();
  drawWeirdRoom();

  mountGuidedMiniQuiz(container.querySelector('[data-room-quiz]'), 'Exos infinis · Chambre & x', (rand) => {
    const rL = rand ? rPick([4, 5, 6, 7]) : 5;
    const rl = rand ? rPick([3, 4, 5]) : 4;
    const perim = 2 * (rL + rl);
    const area = rL * rl;
    const tiles = area * 4;
    const w = rand ? rPick([3, 4, 5, 6]) : 4;
    const add = rand ? rPick([2, 3, 4, 5]) : 3;
    const d1 = rand ? rPick([1, 2, 3, 4]) : 2;
    const d2 = rand ? rPick([2, 3, 4, 5]) : 3;
    return [
      {
        label: 'Ruban LED (Périmètre)',
        question: `Ta chambre mesure ${rL} m de long sur ${rl} m de large. Combien de mètres de ruban LED dois-tu acheter pour faire tout le tour ?`,
        formula: `Périmètre = ${rL} + ${rl} + ${rL} + ${rl}`,
        type: 'numeric',
        expectedValue: perim,
        hint: `Additionne les 4 murs : ${rL} + ${rl} = ${rL + rl} m pour deux murs, donc × 2 = ${perim} m.`,
        praise: `Nickel ! Il faut ${perim} m de ruban LED. Maintenant le carrelage du sol :`
      },
      {
        label: 'Carreaux de 50 cm (Aire)',
        question: `Dans cette même chambre de ${rL} m × ${rl} m (= ${area} m²), tu poses des carreaux de 50×50 cm (4 carreaux par m²). Combien de carreaux faut-il pour remplir tout le sol ?`,
        formula: `Aire = ${area} m²  ·  4 carreaux par m²`,
        type: 'numeric',
        expectedValue: tiles,
        hint: `Chaque m² prend 4 carreaux de 50×50 cm, donc ${area} × 4 = ${tiles} carreaux.`,
        praise: `Bien joué ! ${tiles} carreaux pour couvrir les ${area} m². Maintenant, le même calcul avec des x :`
      },
      {
        label: 'Exo d’école (avec des x)',
        school: true,
        question: `On ne connaît pas encore un bout du mur, on l’appelle x. La chambre mesure ${w} m de large sur (x + ${add}) m de long. Développe son aire : ${w}(x + ${add}) :`,
        formula: `Aire = ${w}(x + ${add})`,
        type: 'poly',
        expectedPoly: { a: 0, b: w, c: w * add },
        placeholder: `Ex : ${w}x + ${w * add}`,
        hint: `Distribue le ${w} sur x (= ${w}x) puis sur +${add} (= +${w * add}).`,
        praise: `Bravo ! ${w}(x + ${add}) = ${w}x + ${w * add} m². Tu fais de l’algèbre à partir de ta chambre !`
      },
      {
        label: 'Bonus · Double distributivité',
        school: true,
        question: `Un cran au-dessus : si la chambre fait (x + ${d1}) m sur (x + ${d2}) m, développe et réduis son aire (x + ${d1})(x + ${d2}) :`,
        formula: `Aire = (x + ${d1})(x + ${d2})`,
        type: 'poly',
        expectedPoly: { a: 1, b: d1 + d2, c: d1 * d2 },
        placeholder: `Ex : x² + ${d1 + d2}x + ${d1 * d2}`,
        hint: `4 produits : x² + ${d2}x + ${d1}x + ${d1 * d2}, puis regroupe les x (${d1 + d2}x).`,
        praise: `Franchement propre ! (x + ${d1})(x + ${d2}) = x² + ${d1 + d2}x + ${d1 * d2}. Tu maîtrises la double distributivité !`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #6: ISOLER LES 4 MURS D'UNE GRANDE CHAMBRE (PLAQUES + VOLUME)
// ============================================================================
export function mountInsulationHack(container) {
  let L = 6.0;
  let l = 5.0;
  let h = 3.2;
  let openings = 6.0; // porte + fenêtres en m²
  const panelArea = 3.0; // plaque standard 2,5 m × 1,2 m = 3 m²

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #6 · Surface des murs &amp; Volume</span>
        <span class="mono muted" style="font-size:11.5px">1 plaque = 2,5m × 1,2m = 3 m²</span>
      </div>
      <h3 class="hack-title">Isoler les murs d’une grande chambre : combien de plaques acheter ?</h3>

      <div class="story-intro">
        <p>Dans une grande maison ou un château, les plafonds sont hauts et il faut parfois <strong>isoler tous les murs d’une chambre</strong> pour garder la chaleur. Ici, on ne couvre pas le sol mais les <strong>4 murs verticaux</strong> : imagine que tu les déplies à plat les uns à la suite des autres, ça forme un seul grand rectangle de <strong>Périmètre × Hauteur</strong> ! Il suffit ensuite de retirer les fenêtres et la porte, puis de diviser par la surface d’une plaque d’isolation (3 m²).</p>
      </div>

      <div data-iso-svg></div>

      <div class="room-metrics" data-iso-metrics></div>

      <div class="slider-group">
        <label><span>Longueur de la pièce (L)</span><strong class="mono" data-iso-len></strong></label>
        <input type="range" id="iso-L" min="3" max="10" step="0.5" value="${L}" />
      </div>
      <div class="slider-group">
        <label><span>Largeur de la pièce (l)</span><strong class="mono" data-iso-wid></strong></label>
        <input type="range" id="iso-l" min="3" max="8" step="0.5" value="${l}" />
      </div>
      <div class="slider-group">
        <label><span>Hauteur sous plafond (h)</span><strong class="mono txt-amber" data-iso-hei></strong></label>
        <input type="range" id="iso-h" min="2.2" max="4.5" step="0.1" value="${h}" />
      </div>
      <div class="slider-group">
        <label><span>Porte + fenêtres à déduire</span><strong class="mono txt-cyan" data-iso-open></strong></label>
        <input type="range" id="iso-open" min="2" max="14" step="0.5" value="${openings}" />
      </div>

      <div class="case-explain" data-iso-explain></div>
      <div data-iso-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-iso-svg]');
  const metricsEl = container.querySelector('[data-iso-metrics]');
  const explainEl = container.querySelector('[data-iso-explain]');
  const lenOut = container.querySelector('[data-iso-len]');
  const widOut = container.querySelector('[data-iso-wid]');
  const heiOut = container.querySelector('[data-iso-hei]');
  const openOut = container.querySelector('[data-iso-open]');

  function update() {
    const perim = 2 * (L + l);
    const grossWalls = perim * h;
    const netWalls = Math.max(0, grossWalls - openings);
    const exactPanels = Math.ceil(netWalls / panelArea);
    const panelsMargin = Math.ceil(exactPanels * 1.1);
    const vol = L * l * h;

    lenOut.textContent = `${L.toFixed(1)} m`;
    widOut.textContent = `${l.toFixed(1)} m`;
    heiOut.textContent = `${h.toFixed(1)} m`;
    openOut.textContent = `− ${openings.toFixed(1)} m²`;

    // Unfolded 4-walls visual strip (Perimeter x Height) showing the 4 walls side by side!
    const totalW = 248;
    const stripH = Math.min(82, Math.max(46, h * 18));
    const yTop = 104 - stripH;
    const xStart = 22;
    const wL = (L / perim) * totalW;
    const wl = (l / perim) * totalW;
    const x1 = xStart + wL;
    const x2 = x1 + wl;
    const x3 = x2 + wL;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 132" aria-label="Les 4 murs dépliés à plat pour calculer l'isolation">
        <text x="160" y="16" text-anchor="middle" fill="#949BA8" font-size="9.5" font-family="Inter" font-weight="600">4 murs dépliés à plat = Périmètre × Hauteur</text>
        <!-- 4 unfolded walls -->
        <rect x="${xStart}" y="${yTop}" width="${wL.toFixed(1)}" height="${stripH.toFixed(1)}" fill="#3B82F6" fill-opacity="0.22" stroke="#60A5FA" stroke-width="1.5"/>
        <rect x="${x1.toFixed(1)}" y="${yTop}" width="${wl.toFixed(1)}" height="${stripH.toFixed(1)}" fill="#38BDF8" fill-opacity="0.18" stroke="#38BDF8" stroke-width="1.5"/>
        <rect x="${x2.toFixed(1)}" y="${yTop}" width="${wL.toFixed(1)}" height="${stripH.toFixed(1)}" fill="#3B82F6" fill-opacity="0.22" stroke="#60A5FA" stroke-width="1.5"/>
        <rect x="${x3.toFixed(1)}" y="${yTop}" width="${wl.toFixed(1)}" height="${stripH.toFixed(1)}" fill="#38BDF8" fill-opacity="0.18" stroke="#38BDF8" stroke-width="1.5"/>
        <!-- Door & Window cutouts -->
        <rect x="${(xStart + wL * 0.25).toFixed(1)}" y="${(yTop + stripH * 0.24).toFixed(1)}" width="${Math.max(14, wL * 0.26).toFixed(1)}" height="${(stripH * 0.5).toFixed(1)}" fill="#0B0C0F" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="${(x2 + wL * 0.42).toFixed(1)}" y="${(yTop + stripH * 0.26).toFixed(1)}" width="${Math.max(14, wL * 0.22).toFixed(1)}" height="${(stripH * 0.74).toFixed(1)}" fill="#0B0C0F" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- Labels inside walls -->
        <text x="${(xStart + wL / 2).toFixed(1)}" y="${(yTop + stripH + 14).toFixed(1)}" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-family="JetBrains Mono">${L.toFixed(1)}m</text>
        <text x="${(x1 + wl / 2).toFixed(1)}" y="${(yTop + stripH + 14).toFixed(1)}" text-anchor="middle" fill="#7DD3FC" font-size="9.5" font-family="JetBrains Mono">${l.toFixed(1)}m</text>
        <text x="${(x2 + wL / 2).toFixed(1)}" y="${(yTop + stripH + 14).toFixed(1)}" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-family="JetBrains Mono">${L.toFixed(1)}m</text>
        <text x="${(x3 + wl / 2).toFixed(1)}" y="${(yTop + stripH + 14).toFixed(1)}" text-anchor="middle" fill="#7DD3FC" font-size="9.5" font-family="JetBrains Mono">${l.toFixed(1)}m</text>
        <!-- Height label -->
        <text x="276" y="${(yTop + stripH / 2 + 3).toFixed(1)}" text-anchor="start" fill="#FCD34D" font-size="9.5" font-family="JetBrains Mono" font-weight="700">${h.toFixed(1)}m</text>
      </svg>
    `;

    metricsEl.innerHTML = `
      <div class="rm-tile">
        <span class="rm-lbl">4 murs bruts</span>
        <span class="mono rm-val txt-accent">${grossWalls.toFixed(1)} m²</span>
        <span class="rm-sub">Périm. ${perim.toFixed(1)} m × ${h.toFixed(1)} m</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Surface nette à isoler</span>
        <span class="mono rm-val">${netWalls.toFixed(1)} m²</span>
        <span class="rm-sub">Après − ${openings.toFixed(1)} m² ouvertures</span>
      </div>
      <div class="rm-tile" style="border-color:rgba(34,197,94,0.4)">
        <span class="rm-lbl">Plaques de 3 m²</span>
        <span class="mono rm-val txt-green">${exactPanels} plaques</span>
        <span class="rm-sub">${panelsMargin} avec +10 % coupes</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Volume à chauffer</span>
        <span class="mono rm-val txt-cyan">${vol.toFixed(0)} m³</span>
        <span class="rm-sub">L × l × h (air de la pièce)</span>
      </div>
    `;

    explainEl.innerHTML = `
      <div><strong>1 · Le réflexe des 4 murs :</strong> plutôt que calculer chaque mur un par un, déplie-les à plat ! Ça donne un seul rectangle : <span class="mono">Périmètre × Hauteur = ${perim.toFixed(1)} × ${h.toFixed(1)} = <strong>${grossWalls.toFixed(1)} m²</strong></span>.</div>
      <div><strong>2 · On retire les ouvertures :</strong> on ne met pas d’isolant sur la porte ni sur les fenêtres → <span class="mono">${grossWalls.toFixed(1)} − ${openings.toFixed(1)} = <strong>${netWalls.toFixed(1)} m²</strong></span>.</div>
      <div><strong>3 · Nombre de plaques :</strong> une plaque standard (laine de bois / Placo) mesure <span class="mono">2,5 m × 1,2 m = 3 m²</span> → <span class="mono">${netWalls.toFixed(1)} ÷ 3 = <strong>${exactPanels} plaques</strong></span> (et <strong class="txt-green">${panelsMargin} plaques</strong> avec +10 % pour les découpes).</div>
    `;
  }

  container.querySelector('#iso-L').addEventListener('input', (e) => { L = Number(e.target.value); update(); });
  container.querySelector('#iso-l').addEventListener('input', (e) => { l = Number(e.target.value); update(); });
  container.querySelector('#iso-h').addEventListener('input', (e) => { h = Number(e.target.value); update(); });
  container.querySelector('#iso-open').addEventListener('input', (e) => { openings = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-iso-quiz]'), 'Exos infinis · Isolation des murs', (rand) => {
    const perim = rand ? rPick([18, 20, 22, 24]) : 20;
    const ht = rand ? rPick([3, 3, 4]) : 3;
    const gross = perim * ht;
    const ded = rand ? rPick([6, 9]) : 6;
    const net = gross - ded;
    const panels = Math.ceil(net / 3);
    const a = rand ? rPick([2, 4]) : 4;
    const b = rand ? rPick([4, 6, 8]) : 6;
    return [
      {
        label: 'Surface des 4 murs',
        question: `Une pièce a un périmètre de ${perim} m (tour des 4 murs) et une hauteur sous plafond de ${ht} m. Quelle est la surface brute des 4 murs (en m²) ?`,
        formula: `Surface murs = Périmètre × Hauteur = ${perim} × ${ht}`,
        type: 'numeric',
        expectedValue: gross,
        hint: `Multiplie le tour par la hauteur : ${perim} × ${ht} = ${gross} m².`,
        praise: `Exact ! ${gross} m² de murs au total. Maintenant on enlève porte + fenêtres et on compte les plaques :`
      },
      {
        label: 'Nombre de plaques',
        question: `On enlève ${ded} m² pour la porte et les fenêtres (il reste ${net} m² à isoler). Chaque plaque couvre 3 m². Combien de plaques faut-il ?`,
        formula: `${net} ÷ 3 = ?`,
        type: 'numeric',
        expectedValue: panels,
        hint: `Divise ${net} par 3 → ${panels} plaques.`,
        praise: `Bien joué ! ${panels} plaques. Maintenant version cours avec x :`
      },
      {
        label: 'Version cours (avec x)',
        school: true,
        question: `Si la hauteur vaut ${ht} m et le périmètre vaut (${a}x + ${b}) m, développe la surface des murs ${ht}(${a}x + ${b}) :`,
        formula: `Surface = ${ht}(${a}x + ${b})`,
        type: 'poly',
        expectedPoly: { a: 0, b: ht * a, c: ht * b },
        placeholder: `Ex : ${ht * a}x + ${ht * b}`,
        hint: `Distribue ${ht} sur ${a}x (= ${ht * a}x) et sur +${b} (= +${ht * b}).`,
        praise: `Impeccable ! ${ht}(${a}x + ${b}) = ${ht * a}x + ${ht * b} m².`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #7: LE PARC D'UN CHÂTEAU — C'EST QUOI 1 HA, 10 HA ET 1 KM² ?
// ============================================================================
export function mountEstateHack(container) {
  let hectares = 10;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #7 · Hectares &amp; km²</span>
        <span class="mono muted" style="font-size:11.5px">1 ha = 100m × 100m</span>
      </div>
      <h3 class="hack-title">Le parc d’un château : c’est quoi 1 ha, 10 ha et 1 km² ?</h3>

      <div class="story-intro">
        <p>On entend souvent qu’un terrain ou le parc d’un château fait « 10 hectares », mais ça représente quoi en vrai ? <strong>1 hectare (1 ha), c’est tout simplement un carré de 100 m sur 100 m</strong>, soit <strong>10 000 m²</strong>. Donc si un parc fait <strong>10 ha</strong>, ça fait 100 000 m². Et si un immense domaine mesurait <strong>1 km sur 1 km</strong> (1 000 m × 1 000 m), ça ferait <strong>100 hectares</strong> (= 1 million de m²) ! Bouge le curseur pour voir les carrés s’allumer :</p>
      </div>

      <div class="preset-row" data-ha-presets>
        <button class="preset-pill" data-ha="1">1 ha</button>
        <button class="preset-pill active" data-ha="10">10 ha</button>
        <button class="preset-pill" data-ha="25">25 ha</button>
        <button class="preset-pill" data-ha="50">50 ha</button>
        <button class="preset-pill" data-ha="100">100 ha = 1 km²</button>
      </div>

      <div data-estate-svg></div>

      <div class="slider-group">
        <label><span>Surface du terrain du domaine</span><strong class="mono txt-green" data-ha-val></strong></label>
        <input type="range" id="estate-ha" min="1" max="100" step="1" value="${hectares}" />
      </div>

      <div class="room-metrics" data-estate-metrics></div>

      <div class="case-explain" data-estate-explain></div>
      <div data-estate-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-estate-svg]');
  const valOut = container.querySelector('[data-ha-val]');
  const metricsEl = container.querySelector('[data-estate-metrics]');
  const explainEl = container.querySelector('[data-estate-explain]');
  const slider = container.querySelector('#estate-ha');
  const presetBtns = container.querySelectorAll('[data-ha]');

  function update() {
    const m2 = hectares * 10000;
    const km2 = hectares / 100;
    const footballFields = (hectares / 0.714).toFixed(1).replace('.', ',');
    const sqSideM = Math.sqrt(m2);
    const perimM = sqSideM * 4;
    const bikeMins = (perimM / 1000 / 20) * 60; // tour du parc à 20 km/h

    valOut.textContent = `${hectares} ha${hectares === 100 ? ' (= 1 km²)' : ''}`;
    presetBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.ha) === hectares));

    // 10x10 grid = 1 km x 1 km = 100 squares of 1 ha (100m x 100m) each!
    const gridSize = 110;
    const cell = gridSize / 10;
    const gx0 = 32;
    const gy0 = 24;
    let cellsSvg = '';
    for (let i = 0; i < 100; i++) {
      const col = i % 10;
      const row = Math.floor(i / 10);
      const active = i < hectares;
      cellsSvg += `<rect x="${(gx0 + col * cell).toFixed(1)}" y="${(gy0 + row * cell).toFixed(1)}" width="${(cell - 1.2).toFixed(1)}" height="${(cell - 1.2).toFixed(1)}" rx="1.5" fill="${active ? '#22C55E' : '#1E2430'}" fill-opacity="${active ? '0.82' : '0.9'}"/>`;
    }

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 156" aria-label="Grille 1 km sur 1 km divisée en 100 carrés de 1 hectare">
        <!-- 10x10 grid of 1 ha squares -->
        <rect x="${gx0 - 3}" y="${gy0 - 3}" width="${gridSize + 5}" height="${gridSize + 5}" rx="4" fill="none" stroke="#60A5FA" stroke-width="1.5"/>
        ${cellsSvg}
        <!-- 1 km dimension labels -->
        <text x="${gx0 + gridSize / 2}" y="16" text-anchor="middle" fill="#60A5FA" font-size="10.5" font-family="JetBrains Mono" font-weight="700">1 km = 1 000 m</text>
        <text x="${gx0 - 8}" y="${gy0 + gridSize / 2}" text-anchor="middle" fill="#60A5FA" font-size="10" font-family="JetBrains Mono" font-weight="700" transform="rotate(-90 ${gx0 - 8} ${gy0 + gridSize / 2})">1 km</text>
        <text x="${gx0 + gridSize / 2}" y="${gy0 + gridSize + 15}" text-anchor="middle" fill="#949BA8" font-size="9.5" font-family="Inter">100 carrés = 100 ha = 1 km²</text>

        <!-- Right side visual legend -->
        <rect x="166" y="30" width="14" height="14" rx="2" fill="#22C55E"/>
        <text x="186" y="41" fill="#F4F4F6" font-size="11" font-family="Inter" font-weight="700">1 carré = 1 ha</text>
        <text x="186" y="55" fill="#949BA8" font-size="10" font-family="JetBrains Mono">100 m × 100 m</text>
        <text x="186" y="68" fill="#949BA8" font-size="10" font-family="JetBrains Mono">= 10 000 m²</text>

        <line x1="166" y1="82" x2="304" y2="82" stroke="#252B38" stroke-width="1"/>
        <text x="166" y="99" fill="#4ADE80" font-size="13" font-family="JetBrains Mono" font-weight="800">${hectares} ha allumés</text>
        <text x="166" y="115" fill="#F4F4F6" font-size="11" font-family="JetBrains Mono">= ${m2.toLocaleString('fr-FR')} m²</text>
        <text x="166" y="131" fill="#38BDF8" font-size="10.5" font-family="Inter">≈ ${footballFields} terrains de foot</text>
      </svg>
    `;

    metricsEl.innerHTML = `
      <div class="rm-tile">
        <span class="rm-lbl">Surface en m²</span>
        <span class="mono rm-val txt-green">${m2.toLocaleString('fr-FR')} m²</span>
        <span class="rm-sub">${km2.toFixed(2).replace('.', ',')} km²</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Carré équivalent</span>
        <span class="mono rm-val txt-accent">${Math.round(sqSideM)} m × ${Math.round(sqSideM)} m</span>
        <span class="rm-sub">√(${m2.toLocaleString('fr-FR')})</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Clôture (Périmètre)</span>
        <span class="mono rm-val txt-cyan">${perimM >= 1000 ? (perimM / 1000).toFixed(2) + ' km' : Math.round(perimM) + ' m'}</span>
        <span class="rm-sub">4 × ${Math.round(sqSideM)} m de tour</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Tour du parc à vélo</span>
        <span class="mono rm-val">${bikeMins.toFixed(1)} min</span>
        <span class="rm-sub">À 20 km/h de moyenne</span>
      </div>
    `;

    explainEl.innerHTML = `
      <div><strong>1 hectare (1 ha) :</strong> c’est un carré de <strong>100 m × 100 m = 10 000 m²</strong> (environ 1,4 terrain de foot).</div>
      <div><strong>10 hectares :</strong> c’est <span class="mono">10 × 10 000 = <strong>100 000 m²</strong></span> — par exemple un grand rectangle de <strong>500 m × 200 m</strong> (clôture : 1 400 m) ou un carré de <strong>316 m × 316 m</strong> (clôture : 1,26 km).</div>
      <div><strong>1 km × 1 km (= 1 km²) :</strong> comme 1 km = 1 000 m, ça fait <span class="mono">1 000 × 1 000 = <strong>1 000 000 m²</strong></span> = exactement <strong class="txt-green">100 hectares</strong> (les 100 carrés verts) et un périmètre de <strong>4 km</strong> !</div>
    `;
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      hectares = Number(btn.dataset.ha);
      slider.value = String(hectares);
      update();
    });
  });
  slider.addEventListener('input', (e) => { hectares = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-estate-quiz]'), 'Exos infinis · Hectares & km²', (rand) => {
    const gL = rand ? rPick([300, 400, 500, 600]) : 500;
    const gl = rand ? rPick([100, 200, 250]) : 200;
    const areaM2 = gL * gl;
    const haVal = areaM2 / 10000;
    const fence = 2 * (gL + gl);
    const sqKm = rand ? rPick([1, 2, 3]) : 1;
    return [
      {
        label: `Comprendre ${haVal} ha`,
        question: `Un jardin de château mesure ${gL} m de long sur ${gl} m de large. Combien de m² fait-il au total ?`,
        formula: `Aire = ${gL} × ${gl}`,
        type: 'numeric',
        expectedValue: areaM2,
        hint: `Multiplie ${gL} × ${gl} = ${areaM2.toLocaleString('fr-FR')} m² (soit ${haVal} ha).`,
        praise: `Exact ! ${areaM2.toLocaleString('fr-FR')} m² (= ${haVal} ha). Maintenant son périmètre :`
      },
      {
        label: 'Clôturer le jardin',
        question: `Pour clôturer ce même jardin de ${gL} m sur ${gl} m, quelle longueur totale de clôture (en m) faut-il ?`,
        formula: `Périmètre = 2 × (${gL} + ${gl})`,
        type: 'numeric',
        expectedValue: fence,
        hint: `${gL} + ${gl} = ${gL + gl} m, puis × 2 = ${fence} m.`,
        praise: `Bien vu ! ${fence} m de clôture. Dernier repère clé :`
      },
      {
        label: `Repère ${sqKm} km²`,
        school: true,
        question: `${sqKm} km² contient combien d’hectares au total ?`,
        type: 'numeric',
        expectedValue: sqKm * 100,
        hint: `1 km² = 100 ha (car 1 000 m × 1 000 m = 100 carrés de 100 m × 100 m), donc ${sqKm} km² = ${sqKm * 100} ha !`,
        praise: `Parfait ! ${sqKm} km² = ${sqKm * 100} hectares. Ce repère sert toute la vie !`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #8: PENTES DE BOSSES BMX / DIRT (% vs DEGRÉS + BROUETTES DE TERRE)
// ============================================================================
export function mountJumpHack(container) {
  let base = 3.0;
  let height = 1.6;
  let width = 2.0;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret #8 · Pentes % vs Degrés &amp; Volume</span>
        <span class="mono muted" style="font-size:11.5px" data-jmp-feel></span>
      </div>
      <h3 class="hack-title">Shaper une bosse BMX / Dirt : pente en %, angle en ° &amp; brouettes de terre</h3>

      <div class="story-intro">
        <p>Quand tu construis une bosse en terre pour le BMX ou que tu vois un panneau « pente 10 % » sur une route, comment on calcule l’inclinaison ? <strong>La pente en %, c’est juste Hauteur ÷ Base (× 100)</strong> : si la bosse monte autant qu’elle avance (ex. 2 m de haut sur 2 m au sol), la pente fait <strong>100 %</strong>, ce qui correspond à un angle de <strong>45°</strong> ! Et pour savoir combien de terre pelleter, on calcule le <strong>volume du prisme triangulaire</strong>.</p>
      </div>

      <div data-jmp-svg></div>

      <div class="room-metrics" data-jmp-metrics></div>

      <div class="slider-group">
        <label><span>Longueur de la bosse au sol (base)</span><strong class="mono txt-cyan" data-jmp-b></strong></label>
        <input type="range" id="jmp-b" min="1.5" max="6" step="0.1" value="${base}" />
      </div>
      <div class="slider-group">
        <label><span>Hauteur de la bosse (h)</span><strong class="mono" style="color:#C084FC" data-jmp-h></strong></label>
        <input type="range" id="jmp-h" min="0.5" max="3" step="0.1" value="${height}" />
      </div>
      <div class="slider-group">
        <label><span>Largeur de la bosse</span><strong class="mono" data-jmp-w></strong></label>
        <input type="range" id="jmp-w" min="1" max="4" step="0.1" value="${width}" />
      </div>

      <div class="case-explain" data-jmp-explain></div>
      <div data-jmp-quiz></div>
    </div>
  `;

  const feelEl = container.querySelector('[data-jmp-feel]');
  const svgHost = container.querySelector('[data-jmp-svg]');
  const metricsEl = container.querySelector('[data-jmp-metrics]');
  const explainEl = container.querySelector('[data-jmp-explain]');
  const bOut = container.querySelector('[data-jmp-b]');
  const hOut = container.querySelector('[data-jmp-h]');
  const wOut = container.querySelector('[data-jmp-w]');

  function update() {
    const slopePct = (height / base) * 100;
    const angleDeg = (Math.atan2(height, base) * 180) / Math.PI;
    const rampLen = Math.hypot(base, height);
    const volM3 = ((base * height) / 2) * width;
    const wheelbarrows = Math.round(volM3 * 10); // 1 brouette pleine ≈ 100 L = 0,1 m³

    let feel = 'Bosse roulante (Pump Track)';
    if (angleDeg >= 24 && angleDeg <= 38) feel = 'Tremplin Dirt équilibré';
    else if (angleDeg > 38) feel = 'Gros kicker raide !';

    feelEl.textContent = feel;
    bOut.textContent = `${base.toFixed(1)} m`;
    hOut.textContent = `${height.toFixed(1)} m`;
    wOut.textContent = `${width.toFixed(1)} m`;

    // Scale SVG ramp cleanly
    const scale = Math.min(200 / base, 96 / height);
    const pxW = base * scale;
    const pxH = height * scale;
    const x0 = 44;
    const y0 = 126;
    const x1 = x0 + pxW;
    const y1 = y0 - pxH;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 150" aria-label="Profil d'une bosse BMX avec angle, pente en pourcentage et volume">
        <line x1="16" y1="${y0}" x2="304" y2="${y0}" stroke="#334155" stroke-width="2"/>
        <!-- Earth ramp -->
        <polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Curved lip hint -->
        <path d="M ${x0} ${y0} Q ${(x0 + x1) * 0.55} ${y0} ${x1} ${y1}" fill="none" stroke="#4ADE80" stroke-width="1.8" stroke-dasharray="4 3"/>
        <polyline points="${x1 - 10},${y0} ${x1 - 10},${y0 - 10} ${x1},${y0 - 10}" fill="none" stroke="#949BA8" stroke-width="1.4"/>
        <!-- Labels -->
        <text x="${(x0 + x1) / 2}" y="${y0 + 16}" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono">Base = ${base.toFixed(1)} m</text>
        <text x="${x1 + 8}" y="${(y0 + y1) / 2 + 4}" fill="#C084FC" font-size="10.5" font-family="JetBrains Mono">h = ${height.toFixed(1)} m</text>
        <text x="${x0 + 34}" y="${y0 - 6}" fill="#4ADE80" font-size="11" font-family="JetBrains Mono" font-weight="700">${angleDeg.toFixed(0)}°</text>
        <text x="16" y="20" fill="#FCD34D" font-size="11" font-family="JetBrains Mono" font-weight="700">Pente = ${Math.round(slopePct)}%  (angle ${angleDeg.toFixed(1)}°)</text>
      </svg>
    `;

    metricsEl.innerHTML = `
      <div class="rm-tile">
        <span class="rm-lbl">Angle de décollage</span>
        <span class="mono rm-val txt-green">${angleDeg.toFixed(1)}°</span>
        <span class="rm-sub">tan(α) = ${height.toFixed(1)} ÷ ${base.toFixed(1)}</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Pente en % (panneau route)</span>
        <span class="mono rm-val txt-amber">${Math.round(slopePct)} %</span>
        <span class="rm-sub">100 % = 45° (h = base)</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Longueur de pente</span>
        <span class="mono rm-val txt-accent">${rampLen.toFixed(2)} m</span>
        <span class="rm-sub">Pythagore √(b² + h²)</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Terre nécessaire</span>
        <span class="mono rm-val txt-cyan">${volM3.toFixed(1)} m³</span>
        <span class="rm-sub">≈ ${wheelbarrows} brouettes (100 L)</span>
      </div>
    `;

    explainEl.innerHTML = `
      <div><strong>Le piège classique :</strong> une pente à <strong>10 %</strong> sur un panneau de route ne vaut PAS 10° ! Ça veut dire « tu montes de 10 m quand tu avances de 100 m » (soit seulement <strong>5,7°</strong>). Une pente à <strong>100 %</strong> correspond à <strong>45°</strong> !</div>
      <div><strong>Volume de terre (prisme triangulaire) :</strong> aire du côté triangle <span class="mono">(${base.toFixed(1)} × ${height.toFixed(1)}) ÷ 2 = ${((base * height) / 2).toFixed(2)} m²</span>, puis × la largeur <span class="mono">${width.toFixed(1)} m</span> = <strong class="mono txt-cyan">${volM3.toFixed(1)} m³</strong> (soit environ <strong>${wheelbarrows} brouettes</strong> bien pleines !).</div>
    `;
  }

  container.querySelector('#jmp-b').addEventListener('input', (e) => { base = Number(e.target.value); update(); });
  container.querySelector('#jmp-h').addEventListener('input', (e) => { height = Number(e.target.value); update(); });
  container.querySelector('#jmp-w').addEventListener('input', (e) => { width = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-jmp-quiz]'), 'Exos infinis · Bosse & Volume', (rand) => {
    const [b, h, pct] = rand ? rPick([[2, 1, 50], [4, 2, 50], [4, 1, 25], [2, 2, 100]]) : [2, 1, 50];
    const w = rand ? rPick([2, 3, 4]) : 3;
    const vol = ((b * h) / 2) * w;
    const k = rand ? rPick([2, 3, 4]) : 2;
    const sub = rand ? rPick([1, 2, 3]) : 1;
    return [
      {
        label: 'Pente en %',
        question: `Une bosse monte de ${h} m de haut sur ${b} m de long au sol. Quelle est sa pente en % ?`,
        formula: `Pente = (${h} ÷ ${b}) × 100`,
        type: 'numeric',
        expectedValue: pct,
        hint: `${h} ÷ ${b} = ${h / b}, puis × 100 = ${pct} %.`,
        praise: `Nickel ! Pente de ${pct} %. Maintenant le volume de terre pour la shaper :`
      },
      {
        label: 'Volume de terre',
        question: `Cette bosse (base ${b} m, hauteur ${h} m) fait ${w} m de large. Quel volume de terre (en m³) faut-il ?`,
        formula: `V = [(${b} × ${h}) ÷ 2] × ${w}`,
        type: 'numeric',
        expectedValue: vol,
        hint: `Aire du triangle = (${b} × ${h}) ÷ 2 = ${(b * h) / 2} m². Puis × ${w} m de large = ${vol} m³.`,
        praise: `Top ! ${vol} m³ de terre (≈ ${vol * 10} brouettes). Dernier mini-défi avec x :`
      },
      {
        label: 'Version cours (avec x)',
        school: true,
        question: `Développe et réduis ${k}(x − ${sub}) :`,
        formula: `${k}(x − ${sub})`,
        type: 'poly',
        expectedPoly: { a: 0, b: k, c: -k * sub },
        placeholder: `Ex : ${k}x - ${k * sub}`,
        hint: `Distribue ${k} sur x (= ${k}x) et sur −${sub} (= −${k * sub}).`,
        praise: `Parfait ! ${k}(x − ${sub}) = ${k}x − ${k * sub}. Tu gères les signes négatifs !`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #9: ÉQUATIONS — POURQUOI + DEVIENT − ET 3x DEVIENT ÷ 3 ?
// (L'histoire des boîtes de gâteaux pour une fête !)
// ============================================================================
export function mountEquationCakeHack(container) {
  const scenes = [
    {
      title: '3x + 4 = 28 (les boîtes de gâteaux)',
      aL: 3, cL: 4, aR: 0, cR: 28,
      story: 'Tu prépares une fête : tu poses 3 boîtes identiques de gâteaux (chaque boîte contient x gâteaux) + 4 gâteaux en vrac sur la table. En tout tu comptes 28 gâteaux. Combien y a-t-il de gâteaux dans UNE boîte ?'
    },
    {
      title: '5x + 2 = 2x + 14 (deux tables égales)',
      aL: 5, cL: 2, aR: 2, cR: 14,
      story: 'Deux tables ont exactement le même nombre de gâteaux : à gauche 5 boîtes + 2 gâteaux ; à droite 2 boîtes + 14 gâteaux. Enlève autant de boîtes et de gâteaux des deux côtés pour trouver ce qu’il y a dans 1 boîte !'
    },
    {
      title: '4x + 6 = 26 (partage en 4)',
      aL: 4, cL: 6, aR: 0, cR: 26,
      story: '4 boîtes identiques + 6 gâteaux = 26 gâteaux au total. Retire d’abord les 6 gâteaux en vrac, puis partage le reste entre les 4 boîtes !'
    }
  ];

  let sceneIdx = 0;
  let cur = { ...scenes[0] };
  let logSteps = [];

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret · Comprendre les Équations</span>
        <span class="mono muted" style="font-size:11.5px">+ ↔ −  ·  3x ↔ ÷ 3</span>
      </div>
      <h3 class="hack-title">Équations : pourquoi passer de l’autre côté transforme + en − et 3x en ÷ 3 ?</h3>

      <div class="story-intro">
        <p>En cours, on entend souvent « quand on passe un nombre de l’autre côté du <span class="mono">=</span>, le <span class="mono">+</span> devient <span class="mono">−</span> et le <span class="mono">3x</span> devient <span class="mono">÷ 3</span> ». Ça a l’air magique, mais en vrai c’est <strong>100 % logique</strong> !</p>
        <p>Imagine des <strong>boîtes fermées de gâteaux</strong> (chacune contient <strong class="mono">x</strong> gâteaux) posées sur une table. Si tu as <strong>3 boîtes + 4 gâteaux = 28 gâteaux</strong> (<span class="mono">3x + 4 = 28</span>) : pour trouver ce qu’il y a dans une boîte, tu <strong>enlèves d’abord les 4 gâteaux en vrac des deux côtés</strong> (<span class="mono">28 − 4 = 24</span>), puis tu <strong>partages les 24 gâteaux entre les 3 boîtes</strong> (<span class="mono">24 ÷ 3 = 8</span> gâteaux par boîte) !</p>
      </div>

      <div class="preset-row" data-eqc-tabs>
        ${scenes.map((s, i) => `<button class="preset-pill ${i === 0 ? 'active' : ''}" data-eqc="${i}">${s.title.split('(')[0].trim()}</button>`).join('')}
      </div>

      <p class="muted" style="margin:0; font-size:13px" data-eqc-story></p>

      <div data-eqc-svg></div>
      <div class="balance-actions" data-eqc-actions></div>
      <div data-eqc-log></div>

      <div class="recap-table-wrap">
        <div class="recap-table-title">Pourquoi l’opération s’inverse en traversant le « = »</div>
        <table class="recap-table">
          <thead><tr><th>Au départ</th><th>Ce qu’on fait des deux côtés</th><th>Ce que ça donne</th></tr></thead>
          <tbody>
            <tr><td>x + 4 = 12</td><td>On enlève 4 gâteaux</td><td class="mono">x = 12 − 4 = 8</td></tr>
            <tr><td>x − 5 = 10</td><td>On remet 5 gâteaux</td><td class="mono">x = 10 + 5 = 15</td></tr>
            <tr><td>5x = 2x + 12</td><td>On enlève 2 boîtes (2x)</td><td class="mono">5x − 2x = 12</td></tr>
            <tr><td>3x = 24</td><td>On partage en 3 boîtes (÷ 3)</td><td class="mono">x = 24 / 3 = 8</td></tr>
            <tr><td>x / 4 = 6</td><td>On réunit 4 quarts (× 4)</td><td class="mono">x = 6 × 4 = 24</td></tr>
          </tbody>
        </table>
      </div>

      <div data-eqc-quiz></div>
    </div>
  `;

  const storyEl = container.querySelector('[data-eqc-story]');
  const svgHost = container.querySelector('[data-eqc-svg]');
  const actionsEl = container.querySelector('[data-eqc-actions]');
  const logEl = container.querySelector('[data-eqc-log]');
  const tabBtns = container.querySelectorAll('[data-eqc]');

  function drawSideBoxes(a, c, xStart, boxColor) {
    let out = '';
    // Draw up to 5 boxes representing "x"
    for (let i = 0; i < Math.min(a, 6); i++) {
      const bx = xStart + (i % 3) * 34;
      const by = 22 + Math.floor(i / 3) * 28;
      out += `<rect x="${bx}" y="${by}" width="28" height="22" rx="5" fill="${boxColor}" fill-opacity="0.22" stroke="${boxColor}" stroke-width="1.6"/>`;
      out += `<text x="${bx + 14}" y="${by + 15}" text-anchor="middle" fill="#F4F4F6" font-size="11" font-family="JetBrains Mono" font-weight="700">x</text>`;
    }
    if (c > 0) {
      const cy = a > 3 ? 84 : a > 0 ? 58 : 44;
      out += `<rect x="${xStart}" y="${cy}" width="96" height="22" rx="6" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.3"/>`;
      out += `<text x="${xStart + 48}" y="${cy + 15}" text-anchor="middle" fill="#FCD34D" font-size="11" font-family="JetBrains Mono" font-weight="700">+ ${c} gâteau${c > 1 ? 'x' : ''}</text>`;
    }
    return out;
  }

  function fmtSide(a, c) {
    const parts = [];
    if (a > 0) parts.push(a === 1 ? 'x' : `${a}x`);
    if (c > 0) parts.push(parts.length ? `+ ${c}` : `${c}`);
    return parts.length ? parts.join(' ') : '0';
  }

  function update() {
    const solved = cur.aL === 1 && cur.cL === 0 && cur.aR === 0;
    tabBtns.forEach((b, i) => b.classList.toggle('active', i === sceneIdx));
    storyEl.textContent = scenes[sceneIdx].story;

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 142" aria-label="Deux tables de boîtes de gâteaux pour résoudre l'équation">
        <!-- Left table -->
        <rect x="14" y="12" width="122" height="104" rx="10" fill="#131722" stroke="#3B82F6" stroke-width="1.5"/>
        ${drawSideBoxes(cur.aL, cur.cL, 26, '#60A5FA')}
        <text x="75" y="132" text-anchor="middle" fill="#93C5FD" font-size="12.5" font-family="JetBrains Mono" font-weight="700">${fmtSide(cur.aL, cur.cL)}</text>

        <!-- Equals circle -->
        <circle cx="160" cy="64" r="14" fill="${solved ? '#22C55E' : '#3B82F6'}"/>
        <text x="160" y="70" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="800">=</text>

        <!-- Right table -->
        <rect x="184" y="12" width="122" height="104" rx="10" fill="#131722" stroke="#38BDF8" stroke-width="1.5"/>
        ${drawSideBoxes(cur.aR, cur.cR, 196, '#38BDF8')}
        <text x="245" y="132" text-anchor="middle" fill="#7DD3FC" font-size="12.5" font-family="JetBrains Mono" font-weight="700">${fmtSide(cur.aR, cur.cR)}</text>
      </svg>
    `;

    const acts = [];
    if (!solved) {
      if (cur.aR > 0) {
        acts.push({
          label: `1 · Enlever ${cur.aR} boîte${cur.aR > 1 ? 's' : ''} des 2 côtés (−${cur.aR}x)`,
          run: () => {
            const rem = cur.aR;
            cur.aL -= rem; cur.aR -= rem;
            logSteps.push(`On retire ${rem}x des 2 tables → ${fmtSide(cur.aL, cur.cL)} = ${fmtSide(cur.aR, cur.cR)}`);
          }
        });
      }
      if (cur.cL > 0) {
        acts.push({
          label: `Enlever ${cur.cL} gâteaux en vrac des 2 côtés (−${cur.cL})`,
          run: () => {
            const rem = cur.cL;
            cur.cL -= rem; cur.cR -= rem;
            logSteps.push(`On enlève ${rem} des 2 côtés (le +${rem} devient −${rem}) → ${fmtSide(cur.aL, cur.cL)} = ${fmtSide(cur.aR, cur.cR)}`);
          }
        });
      }
      if (cur.aL > 1 && cur.cL === 0 && cur.aR === 0) {
        acts.push({
          label: `Partager en ${cur.aL} boîtes égales (÷ ${cur.aL})`,
          run: () => {
            const div = cur.aL;
            cur.aL = 1; cur.cR = cur.cR / div;
            logSteps.push(`On partage ${cur.cR * div} entre ${div} boîtes (/${div}) → x = ${cur.cR} gâteaux par boîte !`);
          }
        });
      }
    }

    if (solved) {
      actionsEl.innerHTML = `<div class="solved-banner" style="width:100%"><strong>1 boîte = ${cur.cR} gâteaux !</strong> Tu as isolé <span class="mono">x = ${cur.cR}</span>.</div>`;
    } else {
      actionsEl.innerHTML = acts.map((a, i) => `<button type="button" class="btn-secondary" data-eqc-act="${i}">${a.label}</button>`).join('');
      actionsEl.querySelectorAll('[data-eqc-act]').forEach((btn) => {
        btn.addEventListener('click', () => { acts[Number(btn.dataset.eqcAct)].run(); update(); });
      });
    }

    logEl.innerHTML = logSteps.length
      ? `<div class="balance-history">${logSteps.map((l) => `<div class="mono hist-line">↳ ${l}</div>`).join('')}</div>`
      : '';
  }

  tabBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      sceneIdx = i;
      cur = { ...scenes[i] };
      logSteps = [];
      update();
    });
  });

  update();

  mountGuidedMiniQuiz(container.querySelector('[data-eqc-quiz]'), 'Exos infinis · Équations', (rand) => {
    // Step 1: ax + b = c (cake boxes)
    const a1 = rand ? rPick([2, 3, 4, 5]) : 3;
    const x1 = rand ? rInt(3, 9) : 8;
    const b1 = rand ? rInt(2, 8) : 4;
    const c1 = a1 * x1 + b1;

    // Step 2: ax - b = c (with minus sign -> becomes +)
    const a2 = rand ? rPick([2, 3, 4, 5]) : 4;
    const x2 = rand ? rInt(3, 9) : 6;
    const b2 = rand ? rInt(2, 7) : 5;
    const c2 = a2 * x2 - b2;

    // Step 3: ax + b = cx + d (x on both sides)
    const c3 = rand ? rPick([2, 3]) : 2;
    const diff3 = rand ? rPick([2, 3, 4]) : 3;
    const a3 = c3 + diff3;
    const x3 = rand ? rInt(2, 8) : 4;
    const b3 = rand ? rInt(2, 6) : 2;
    const d3 = diff3 * x3 + b3;

    return [
      {
        label: 'Boîtes de gâteaux (+ → − puis ÷)',
        question: `${a1} boîtes identiques + ${b1} gâteaux en vrac font ${c1} gâteaux au total. Combien y a-t-il de gâteaux dans 1 boîte (x) ?`,
        formula: `${a1}x + ${b1} = ${c1}`,
        type: 'numeric',
        expectedValue: x1,
        hint: `1) Enlève ${b1} des deux côtés : ${a1}x = ${c1} − ${b1} = ${c1 - b1}.  2) Partage en ${a1} : x = ${c1 - b1} ÷ ${a1} = ${x1}.`,
        praise: `Nickel ! +${b1} est devenu −${b1}, puis ×${a1} est devenu ÷${a1} → x = ${x1}. Maintenant avec un « − » :`
      },
      {
        label: 'Avec un signe moins (− → + puis ÷)',
        question: `On retire ${b2} gâteaux de ${a2} boîtes pleines, il en reste ${c2}. Combien contient 1 boîte (trouve x) ?`,
        formula: `${a2}x − ${b2} = ${c2}`,
        type: 'numeric',
        expectedValue: x2,
        hint: `1) Remets les ${b2} gâteaux des deux côtés (−${b2} devient +${b2}) : ${a2}x = ${c2 + b2}.  2) Divise par ${a2} → x = ${x2}.`,
        praise: `Bien joué ! Tu vois : un « − » devient « + » de l’autre côté. Dernier cran, x des deux côtés :`
      },
      {
        label: 'Des boîtes x des deux côtés',
        school: true,
        question: `À gauche : ${a3} boîtes + ${b3} gâteaux. À droite : ${c3} boîtes + ${d3} gâteaux. Trouve x :`,
        formula: `${a3}x + ${b3} = ${c3}x + ${d3}`,
        type: 'numeric',
        expectedValue: x3,
        hint: `1) Retire ${c3}x des deux côtés → ${diff3}x + ${b3} = ${d3}.  2) Retire ${b3} → ${diff3}x = ${d3 - b3}.  3) Divise par ${diff3} → x = ${x3}.`,
        praise: `Solide ! x = ${x3}. Tu as résolu une vraie équation complète de 4e/3e !`
      }
    ];
  });
}

// ============================================================================
// CAS CONCRET #10: PLANTATION DE BANANIERS (BELIZE / BALI · POSER x & MARCHÉ)
// ============================================================================
export function mountBananaHack(container) {
  let L = 50;        // longueur terrain (m)
  let l = 20;        // largeur terrain (m)
  let spacing = 5;   // distance entre bananiers (m) -> carré spacing x spacing
  let kgPerTree = 25; // kilos par bananier par récolte

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px">
        <span class="hack-tag">Cas concret · Plantation de bananiers (Belize / Bali)</span>
        <span class="mono muted" style="font-size:11.5px">Poser x = ce qu’on cherche</span>
      </div>
      <h3 class="hack-title">Planter des bananiers sur un terrain : combien d’arbres (x) et de kilos au marché ?</h3>

      <div class="story-intro">
        <p>Imagine que tu aides dans une ferme tropicale au Belize ou à Bali : on te confie un terrain rectangulaire (par exemple <strong>50 m sur 20 m</strong>) pour planter des bananiers. Chaque bananier a besoin d’espace pour ses feuilles et ses racines — disons un carré de <strong>5 m sur 5 m</strong> (soit <strong>25 m²</strong> par arbre).</p>
        <p>En maths, quand on ne connaît pas encore ce qu’on cherche, on lui donne le nom <strong class="mono">x</strong> : ici, <strong>soit <span class="mono">x</span> = le nombre de bananiers</strong>. Comme chaque bananier prend 25 m², on pose tout simplement l’équation : <strong class="mono">25 × x = Aire du terrain</strong> ! Puis on multiplie <span class="mono">x</span> par la récolte d’un arbre (≈ 25 kg) pour savoir combien vendre au marché.</p>
      </div>

      <div data-ban-svg></div>

      <div class="room-metrics" data-ban-metrics></div>

      <div class="slider-group">
        <label><span>Longueur de la parcelle (L)</span><strong class="mono" data-ban-len></strong></label>
        <input type="range" id="ban-L" min="20" max="80" step="5" value="${L}" />
      </div>
      <div class="slider-group">
        <label><span>Largeur de la parcelle (l)</span><strong class="mono" data-ban-wid></strong></label>
        <input type="range" id="ban-l" min="10" max="50" step="5" value="${l}" />
      </div>
      <div class="slider-group">
        <label><span>Espacement entre bananiers (e × e)</span><strong class="mono txt-amber" data-ban-sp></strong></label>
        <input type="range" id="ban-sp" min="3" max="6" step="0.5" value="${spacing}" />
      </div>
      <div class="slider-group">
        <label><span>Récolte par bananier (1 régime)</span><strong class="mono txt-green" data-ban-kg></strong></label>
        <input type="range" id="ban-kg" min="15" max="35" step="1" value="${kgPerTree}" />
      </div>

      <div class="case-explain" data-ban-explain></div>
      <div data-ban-quiz></div>
    </div>
  `;

  const svgHost = container.querySelector('[data-ban-svg]');
  const metricsEl = container.querySelector('[data-ban-metrics]');
  const explainEl = container.querySelector('[data-ban-explain]');
  const lenOut = container.querySelector('[data-ban-len]');
  const widOut = container.querySelector('[data-ban-wid]');
  const spOut = container.querySelector('[data-ban-sp]');
  const kgOut = container.querySelector('[data-ban-kg]');

  function update() {
    const area = L * l;
    const perTreeArea = spacing * spacing;
    const cols = Math.floor(L / spacing);
    const rows = Math.floor(l / spacing);
    const treesGrid = cols * rows;
    const totalKg = treesGrid * kgPerTree;
    const tons = totalKg / 1000;

    lenOut.textContent = `${L} m (${cols} lignes)`;
    widOut.textContent = `${l} m (${rows} rangs)`;
    spOut.textContent = `${spacing} m × ${spacing} m (${perTreeArea} m²)`;
    kgOut.textContent = `${kgPerTree} kg / arbre`;

    // Draw top-down plantation SVG with actual planted banana trees in rows!
    const maxW = 244, maxH = 104;
    const scale = Math.min(maxW / L, maxH / l);
    const pxW = L * scale;
    const pxH = l * scale;
    const x0 = (320 - pxW) / 2;
    const y0 = 24 + (maxH - pxH) / 2;

    // Cap visual dots so dense grids stay crisp and fast
    const stepC = cols > 16 ? Math.ceil(cols / 14) : 1;
    const stepR = rows > 10 ? Math.ceil(rows / 8) : 1;
    const cellW = pxW / Math.max(1, cols);
    const cellH = pxH / Math.max(1, rows);
    const dotR = Math.max(2.2, Math.min(5.2, Math.min(cellW, cellH) * 0.34));

    let treesSvg = '';
    for (let r = 0; r < rows; r += stepR) {
      for (let c = 0; c < cols; c += stepC) {
        const cx = (x0 + (c + 0.5) * cellW).toFixed(1);
        const cy = (y0 + (r + 0.5) * cellH).toFixed(1);
        treesSvg += `<circle cx="${cx}" cy="${cy}" r="${dotR.toFixed(1)}" fill="#22C55E" fill-opacity="0.82"/>`;
      }
    }

    svgHost.innerHTML = `
      <svg class="lab-svg" viewBox="0 0 320 156" aria-label="Plan de la plantation de bananiers en rangées">
        <text x="160" y="15" text-anchor="middle" fill="#949BA8" font-size="9.5" font-family="Inter" font-weight="600">Parcelle ${L} m × ${l} m = ${area.toLocaleString('fr-FR')} m² · ${cols} × ${rows} = ${treesGrid} bananiers</text>
        <!-- Soil rectangle -->
        <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${pxW.toFixed(1)}" height="${pxH.toFixed(1)}" rx="4" fill="#1C1917" stroke="#84CC16" stroke-width="1.8"/>
        <!-- Banana tree canopy dots -->
        ${treesSvg}
        <!-- Dimensions -->
        <text x="${(x0 + pxW / 2).toFixed(1)}" y="${(y0 + pxH + 16).toFixed(1)}" text-anchor="middle" fill="#F4F4F6" font-size="10.5" font-family="JetBrains Mono" font-weight="700">L = ${L} m</text>
        <text x="${(x0 - 7).toFixed(1)}" y="${(y0 + pxH / 2 + 4).toFixed(1)}" text-anchor="end" fill="#F4F4F6" font-size="10.5" font-family="JetBrains Mono" font-weight="700">${l} m</text>
      </svg>
    `;

    metricsEl.innerHTML = `
      <div class="rm-tile">
        <span class="rm-lbl">Aire du terrain</span>
        <span class="mono rm-val txt-accent">${area.toLocaleString('fr-FR')} m²</span>
        <span class="rm-sub">${L} m × ${l} m</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Place par bananier</span>
        <span class="mono rm-val txt-amber">${perTreeArea} m²</span>
        <span class="rm-sub">Carré ${spacing} m × ${spacing} m</span>
      </div>
      <div class="rm-tile" style="border-color:rgba(34,197,94,0.4)">
        <span class="rm-lbl">Bananiers (x)</span>
        <span class="mono rm-val txt-green">${treesGrid} arbres</span>
        <span class="rm-sub">${cols} colonnes × ${rows} rangs</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Récolte au marché</span>
        <span class="mono rm-val txt-cyan">${totalKg.toLocaleString('fr-FR')} kg</span>
        <span class="rm-sub">${tons.toFixed(2).replace('.', ',')} tonne${tons >= 2 ? 's' : ''} (${kgPerTree} kg/arbre)</span>
      </div>
    `;

    explainEl.innerHTML = `
      <div><strong>1 · On pose l’inconnue :</strong> soit <strong class="mono">x</strong> = le nombre de bananiers qu’on peut planter.</div>
      <div><strong>2 · On écrit l’équation :</strong> chaque arbre occupe <span class="mono">${perTreeArea} m²</span> sur un terrain de <span class="mono">${area.toLocaleString('fr-FR')} m²</span> → <strong class="mono txt-accent">${perTreeArea}x = ${area.toLocaleString('fr-FR')}</strong>.</div>
      <div><strong>3 · On résout (× devient ÷) :</strong> <span class="mono">x = ${area.toLocaleString('fr-FR')} ÷ ${perTreeArea} = <strong class="txt-green">${Math.floor(area / perTreeArea)} bananiers</strong></span> (en rangées droites : <span class="mono">${cols} × ${rows} = ${treesGrid}</span>).</div>
      <div><strong>4 · Récolte pour le marché :</strong> <span class="mono">${treesGrid} × ${kgPerTree} kg = <strong class="txt-cyan">${totalKg.toLocaleString('fr-FR')} kg</strong></span> de bananes à vendre en fin de saison !</div>
    `;
  }

  container.querySelector('#ban-L').addEventListener('input', (e) => { L = Number(e.target.value); update(); });
  container.querySelector('#ban-l').addEventListener('input', (e) => { l = Number(e.target.value); update(); });
  container.querySelector('#ban-sp').addEventListener('input', (e) => { spacing = Number(e.target.value); update(); });
  container.querySelector('#ban-kg').addEventListener('input', (e) => { kgPerTree = Number(e.target.value); update(); });
  update();

  mountGuidedMiniQuiz(container.querySelector('[data-ban-quiz]'), 'Exos infinis · Plantation de bananiers', (rand) => {
    const sp = rand ? rPick([4, 5]) : 5;
    const perTree = sp * sp; // 16 or 25
    const cols = rand ? rPick([8, 10, 12]) : 10;
    const rows = rand ? rPick([4, 5, 6]) : 4;
    const tL = cols * sp;
    const tl = rows * sp;
    const tArea = tL * tl;
    const trees = cols * rows;
    const kg = rand ? rPick([20, 25, 30]) : 20;
    const totalKg = trees * kg;

    // Step 4: Net revenue equation at the market: revPerTree * x - transport = targetNet
    const revPerTree = rand ? rPick([30, 40, 50]) : 40;
    const transport = rand ? rPick([100, 150, 200]) : 100;
    const xTarget = rand ? rPick([15, 20, 25, 30]) : 25;
    const targetNet = revPerTree * xTarget - transport;

    return [
      {
        label: 'Aire de la parcelle',
        question: `Une parcelle de ferme mesure ${tL} m de long sur ${tl} m de large. Quelle est son aire (en m²) ?`,
        formula: `Aire = ${tL} × ${tl}`,
        type: 'numeric',
        expectedValue: tArea,
        hint: `Multiplie Longueur × largeur : ${tL} × ${tl} = ${tArea} m².`,
        praise: `Nickel ! Le terrain fait ${tArea} m². Maintenant on pose x = nombre de bananiers :`
      },
      {
        label: 'Poser l’équation pour x',
        question: `Chaque bananier a besoin de ${perTree} m² (${sp} m × ${sp} m). Soit x le nombre de bananiers : résous ${perTree}x = ${tArea} pour trouver x :`,
        formula: `${perTree}x = ${tArea}  →  x = ?`,
        type: 'numeric',
        expectedValue: trees,
        hint: `Comme ${perTree} multiplie x, il passe de l’autre côté en division : x = ${tArea} ÷ ${perTree} = ${trees}.`,
        praise: `Bien joué ! Tu peux planter ${trees} bananiers sur cette parcelle. Voyons la récolte au marché :`
      },
      {
        label: 'Récolte au marché',
        question: `Si chacun de tes ${trees} bananiers donne ${kg} kg de bananes en fin de saison, combien de kg peux-tu espérer vendre au marché ?`,
        formula: `Récolte = ${trees} × ${kg} kg`,
        type: 'numeric',
        expectedValue: totalKg,
        hint: `Multiplie le nombre d’arbres par les kilos par arbre : ${trees} × ${kg} = ${totalKg} kg.`,
        praise: `Top ! ${totalKg} kg de bananes ! Dernier défi : une vraie équation de bénéfice au marché :`
      },
      {
        label: 'Équation du marché (avec x)',
        school: true,
        question: `Au marché, chaque bananier te rapporte ${revPerTree} €, mais le transport coûte ${transport} €. Combien de bananiers x faut-il pour gagner ${targetNet} € net ?`,
        formula: `${revPerTree}x − ${transport} = ${targetNet}`,
        type: 'numeric',
        expectedValue: xTarget,
        hint: `1) −${transport} passe en +${transport} : ${revPerTree}x = ${targetNet + transport}.  2) Divise par ${revPerTree} : x = ${targetNet + transport} ÷ ${revPerTree} = ${xTarget}.`,
        praise: `Franchement bravo ! x = ${xTarget} bananiers. Tu sais maintenant mettre un vrai problème en équation et le résoudre !`
      }
    ];
  });
}
