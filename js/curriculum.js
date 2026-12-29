// Programme complet 4ème → Cap Brevet (3ème) — Ton direct, clair, sans infantilisation
import { formatPoly, formatLinearFactor, formatSignedTerm } from './algebra.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}

// ============================================================================
// LES 7 CHAPITRES (4e → Cap Brevet)
// ============================================================================
export const CHAPTERS = [
  {
    id: 'algebre',
    num: '01',
    name: 'Calcul littéral',
    subtitle: 'Réduction · Distributivité simple & double · Factorisation',
    badge: 'EN COURS',
    accent: '#3B82F6',
    hasLab: 'distributivity',
    labName: 'Grille & Flèches',
    summaryNote: 'Développer = supprimer les parenthèses en multipliant chaque terme. Réduire = regrouper les x² entre eux, les x entre eux, et les constantes entre elles.',
    levels: [
      { id: 'alg-0', name: 'Réduction & règle des signes', tag: '4e · Bases' },
      { id: 'alg-1', name: 'Distributivité simple : k(a + b)', tag: '4e · En cours' },
      { id: 'alg-2', name: 'Double distributivité (signes positifs)', tag: '4e · En cours' },
      { id: 'alg-3', name: 'Double distributivité avec signes & réduction', tag: '4e · Objectif' },
      { id: 'alg-4', name: 'Identités remarquables & factorisation', tag: 'Cap Brevet' }
    ]
  },
  {
    id: 'nombres',
    num: '02',
    name: 'Nombres & Calculs',
    subtitle: 'Fractions · Puissances de 10 · Diviseurs & PGCD',
    badge: '4E → 3E',
    accent: '#06B6D4',
    hasLab: null,
    summaryNote: 'Simplifier une fraction, additionner au même dénominateur, manipuler les exposants de 10 et décomposer un entier en diviseurs.',
    levels: [
      { id: 'num-1', name: 'Fractions (simplification & addition)', tag: '4e' },
      { id: 'num-2', name: 'Puissances de 10 & écriture scientifique', tag: '4e' },
      { id: 'num-3', name: 'Diviseurs communs & PGCD', tag: 'Cap Brevet' }
    ]
  },
  {
    id: 'equations',
    num: '03',
    name: 'Équations & Inéquations',
    subtitle: '1er degré · x des deux côtés · Produit nul',
    badge: '4E → 3E',
    accent: '#22C55E',
    hasLab: 'balance',
    labName: 'Résolution pas à pas',
    summaryNote: 'On conserve l’égalité en appliquant exactement la même opération des deux côtés du signe = jusqu’à isoler x.',
    levels: [
      { id: 'eq-1', name: 'Équations simples (ax + b = c)', tag: '4e' },
      { id: 'eq-2', name: 'Inconnue x des deux côtés', tag: '4e' },
      { id: 'eq-3', name: 'Équations produit nul & inéquations', tag: 'Cap Brevet' }
    ]
  },
  {
    id: 'fonctions',
    num: '04',
    name: 'Proportionnalité & Fonctions',
    subtitle: 'Vitesse · Pourcentages · Fonctions linéaires & affines',
    badge: '4E → 3E',
    accent: '#F59E0B',
    hasLab: 'functions',
    labName: 'Courbe f(x) = ax + b',
    summaryNote: 'Relier deux grandeurs (vitesse/distance, remises en %, ou une fonction f(x) = ax + b représentée par une droite).',
    levels: [
      { id: 'fn-1', name: 'Vitesse, distance & pourcentages', tag: '4e' },
      { id: 'fn-2', name: 'Fonctions : images & antécédents', tag: 'Cap Brevet' },
      { id: 'fn-3', name: 'Fonctions affines f(x) = ax + b', tag: 'Cap Brevet' }
    ]
  },
  {
    id: 'geometrie',
    num: '05',
    name: 'Triangles & Géométrie',
    subtitle: 'Pythagore · Thalès · Trigonométrie (SOH-CAH-TOA)',
    badge: '4E → 3E',
    accent: '#A855F7',
    hasLab: 'ramp',
    labName: 'Triangle & Pente',
    summaryNote: 'Dans un triangle rectangle, Pythagore relie les 3 côtés et la trigonométrie relie les angles aux longueurs. Thalès gère les droites parallèles.',
    levels: [
      { id: 'geo-1', name: 'Théorème de Pythagore', tag: '4e' },
      { id: 'geo-2', name: 'Théorème de Thalès', tag: '4e → 3e' },
      { id: 'geo-3', name: 'Trigonométrie (sin, cos, tan)', tag: 'Cap Brevet' }
    ]
  },
  {
    id: 'espace',
    num: '06',
    name: 'Transformations & Volumes',
    subtitle: 'Agrandissements (k, k², k³) · Volumes usuels',
    badge: '4E → 3E',
    accent: '#EC4899',
    hasLab: null,
    summaryNote: 'Multiplier les longueurs par k multiplie les aires par k² et les volumes par k³.',
    levels: [
      { id: 'esp-1', name: 'Transformations & agrandissements', tag: '4e → 3e' },
      { id: 'esp-2', name: 'Volumes (prisme, cylindre)', tag: '4e → 3e' }
    ]
  },
  {
    id: 'stats',
    num: '07',
    name: 'Statistiques & Probabilités',
    subtitle: 'Moyenne · Médiane · Étendue · Probabilités',
    badge: '4E → 3E',
    accent: '#14B8A6',
    hasLab: null,
    summaryNote: 'La médiane coupe une série rangée en deux moitiés égales. Une probabilité est toujours comprise entre 0 et 1.',
    levels: [
      { id: 'st-1', name: 'Moyenne, médiane & étendue', tag: '4e' },
      { id: 'st-2', name: 'Probabilités & événement contraire', tag: '4e → 3e' }
    ]
  }
];

export function getChapter(chapterId) {
  return CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
}

// ============================================================================
// GENERATORS
// ============================================================================
export function generateExercise(chapterId, levelId) {
  switch (levelId) {
    case 'alg-0': return genAlgReduction();
    case 'alg-1': return genAlgSimpleDist();
    case 'alg-2': return genAlgDoubleDistPositive();
    case 'alg-3': return genAlgDoubleDistSigned();
    case 'alg-4': return genAlgIdentities();
    case 'num-1': return genFractions();
    case 'num-2': return genPowers();
    case 'num-3': return genArithmetic();
    case 'eq-1': return genEqSimple();
    case 'eq-2': return genEqTwoSides();
    case 'eq-3': return genEqProductAndIneq();
    case 'fn-1': return genSpeedPercent();
    case 'fn-2': return genFuncImages();
    case 'fn-3': return genFuncAffine();
    case 'geo-1': return genPythagore();
    case 'geo-2': return genThales();
    case 'geo-3': return genTrigo();
    case 'esp-1': return genTransformations();
    case 'esp-2': return genVolumes();
    case 'st-1': return genStats();
    case 'st-2': return genProba();
    default: return genAlgSimpleDist();
  }
}

export function generateSeries(mode = 'algebre') {
  if (mode === 'algebre') {
    return [
      genAlgReduction(),
      genAlgSimpleDist(),
      genAlgSimpleDist(true),
      genAlgDoubleDistPositive(),
      genAlgDoubleDistSigned()
    ];
  }
  return [
    genAlgSimpleDist(),
    genAlgDoubleDistSigned(),
    genEqSimple(),
    genPythagore(),
    genStats()
  ];
}

// ---------- 01: CALCUL LITTÉRAL ----------

function genAlgReduction() {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const a = pick([2, 3, 4, 5, -2, -3]);
    const b = pick([1, 2, 3, 4, -2, -5, -3]);
    const c = pick([1, 2, 3, -1, -2, -4]);
    const d = pick([2, 3, 5, -1, -4, -6]);
    const expr = `${formatPoly({ a: 0, b: a, c: b })} ${c >= 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x ${d >= 0 ? '+' : '-'} ${Math.abs(d)}`;
    const expected = { a: 0, b: a + c, c: b + d };
    return {
      chapterId: 'algebre',
      levelId: 'alg-0',
      type: 'poly',
      badge: 'Réduction',
      context: 'Regroupe les termes en x entre eux, et les nombres seuls entre eux.',
      prompt: 'Réduis cette expression :',
      expression: expr,
      expectedPoly: expected,
      hints: [
        'Sépare d’un côté les termes avec x, de l’autre les nombres sans x.',
        `En x : ${a}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)}x = ${a + c}x. Constantes : ${b} ${d >= 0 ? '+' : '-'} ${Math.abs(d)} = ${b + d}.`,
        `Forme réduite : ${formatPoly(expected)}`
      ],
      solutionText: `${expr} = ${formatPoly(expected)}`
    };
  }
  if (variant === 1) {
    const a = pick([2, 3, 4]);
    const b = pick([2, 3, -2, -4, 5]);
    const c = pick([1, 2, -1, -2]);
    const d = pick([1, 3, -3, -2]);
    const e = pick([3, -4, 5, -2]);
    const expr = `${a}x² ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x² ${d >= 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x ${e >= 0 ? '+' : '-'} ${Math.abs(e)}`;
    const expected = { a: a + c, b: b + d, c: e };
    return {
      chapterId: 'algebre',
      levelId: 'alg-0',
      type: 'poly',
      badge: 'Réduction (x², x, constantes)',
      context: 'Les x², les x et les nombres seuls ne s’additionnent pas entre eux.',
      prompt: 'Réduis cette expression :',
      expression: expr,
      expectedPoly: expected,
      hints: [
        'Additionne les coefficients par degré : x² ensemble, x ensemble, constante à part.',
        `x² : ${a} + (${c}) = ${a + c}.  x : ${b} + (${d}) = ${b + d}.  Constante : ${e}.`,
        `Résultat : ${formatPoly(expected)}`
      ],
      solutionText: `${expr} = ${formatPoly(expected)}`
    };
  }
  const p = pick([-2, -3, -4, -5, 3, 4]);
  const q = pick([-2, -3, -5, -6, 2, -4]);
  const prod = p * q;
  return {
    chapterId: 'algebre',
    levelId: 'alg-0',
    type: 'numeric',
    badge: 'Règle des signes',
    context: 'Réflexe indispensable avant de distribuer.',
    prompt: `Calcule (${p}) × (${q}) :`,
    expression: `(${p}) × (${q})`,
    expectedValue: prod,
    hints: [
      'Même signe (+×+ ou -×-) → +. Signes différents (+×- ou -×+) → -.',
      `${Math.abs(p)} × ${Math.abs(q)} = ${Math.abs(prod)}, puis applique le signe.`,
      `(${p}) × (${q}) = ${prod}`
    ],
    solutionText: `(${p}) × (${q}) = ${prod}`
  };
}

function genAlgSimpleDist(forceNeg = false) {
  const withXOutside = Math.random() < 0.35;
  const k = forceNeg
    ? pick([-2, -3, -4, -5])
    : pick([2, 3, 4, 5, -2, -3, -4]);
  const b = pick([1, 2, 3, 4]);
  const c = pick([1, 2, 3, 4, 5, -2, -3, -4, -5]);

  if (withXOutside) {
    const kDisp = k === -1 ? '-x' : k === 1 ? 'x' : `${k}x`;
    const inner = formatLinearFactor(b, c);
    const expr = `${kDisp}(${inner})`;
    const t1 = { coeff: k * b, deg: 2, label: `${kDisp} × ${b === 1 ? 'x' : b + 'x'}` };
    const t2 = { coeff: k * c, deg: 1, label: `${kDisp} × (${c >= 0 ? '+' + c : c})` };
    const expected = { a: t1.coeff, b: t2.coeff, c: 0 };
    return {
      chapterId: 'algebre',
      levelId: 'alg-1',
      type: 'poly',
      distMode: 'simple',
      guidedSteps: [t1, t2],
      visualModel: { mode: 'simple', kCoeff: k, kDeg: 1, a: b, b: c },
      badge: 'Distributivité simple (avec x)',
      context: 'Multiplie le facteur devant la parenthèse par chacun des deux termes. Rappel : x × x = x².',
      prompt: 'Développe et réduis :',
      expression: expr,
      expectedPoly: expected,
      hints: [
        `Distribue ${kDisp} sur ${b === 1 ? 'x' : b + 'x'} puis sur ${c >= 0 ? '+' + c : c}.`,
        `${t1.label} = ${formatPoly({ a: t1.coeff, b: 0, c: 0 })}  et  ${t2.label} = ${formatPoly({ a: 0, b: t2.coeff, c: 0 })}.`,
        `Résultat : ${formatPoly(expected)}`
      ],
      solutionText: `${expr} = ${formatPoly(expected)}`
    };
  }
  const inner = formatLinearFactor(b, c);
  const expr = `${k}(${inner})`;
  const t1 = { coeff: k * b, deg: 1, label: `${k} × ${b === 1 ? 'x' : b + 'x'}` };
  const t2 = { coeff: k * c, deg: 0, label: `${k} × (${c >= 0 ? '+' + c : c})` };
  const expected = { a: 0, b: t1.coeff, c: t2.coeff };
  return {
    chapterId: 'algebre',
    levelId: 'alg-1',
    type: 'poly',
    distMode: 'simple',
    guidedSteps: [t1, t2],
    visualModel: { mode: 'simple', kCoeff: k, kDeg: 0, a: b, b: c },
    badge: k < 0 ? 'Distributivité simple (facteur négatif)' : 'Distributivité simple',
    context: 'Multiplie le nombre devant la parenthèse par les deux termes à l’intérieur.',
    prompt: 'Développe et réduis :',
    expression: expr,
    expectedPoly: expected,
    hints: [
      `Fais deux produits : ${k} × (${b === 1 ? 'x' : b + 'x'}) et ${k} × (${c >= 0 ? '+' + c : c}).`,
      `1er produit : ${formatPoly({ a: 0, b: t1.coeff, c: 0 })}.  2e produit : ${t2.coeff}.`,
      `Résultat : ${formatPoly(expected)}`
    ],
    solutionText: `${expr} = ${formatPoly(expected)}`
  };
}

function genAlgDoubleDistPositive() {
  const a = pick([1, 1, 2, 3]);
  const b = pick([1, 2, 3, 4, 5]);
  const c = pick([1, 1, 2, 3]);
  const d = pick([1, 2, 3, 4, 5]);

  const f1 = formatLinearFactor(a, b);
  const f2 = formatLinearFactor(c, d);
  const expr = `(${f1})(${f2})`;

  const p1 = { coeff: a * c, deg: 2, label: `${a === 1 ? 'x' : a + 'x'} × ${c === 1 ? 'x' : c + 'x'}` };
  const p2 = { coeff: a * d, deg: 1, label: `${a === 1 ? 'x' : a + 'x'} × (+${d})` };
  const p3 = { coeff: b * c, deg: 1, label: `(+${b}) × ${c === 1 ? 'x' : c + 'x'}` };
  const p4 = { coeff: b * d, deg: 0, label: `(+${b}) × (+${d})` };

  const expected = { a: p1.coeff, b: p2.coeff + p3.coeff, c: p4.coeff };
  return {
    chapterId: 'algebre',
    levelId: 'alg-2',
    type: 'poly',
    distMode: 'double',
    guidedSteps: [p1, p2, p3, p4],
    visualModel: { mode: 'double', a, b, c, d },
    badge: 'Double distributivité',
    context: '4 multiplications au total, puis réduction des deux termes en x.',
    prompt: 'Développe et réduis :',
    expression: expr,
    expectedPoly: expected,
    hints: [
      'Distribue le 1er terme sur la 2e parenthèse, puis le 2e terme sur la 2e parenthèse.',
      `Les 4 produits : ${formatPoly({ a: p1.coeff, b: 0, c: 0 })} ${formatSignedTerm(p2.coeff, 1)} ${formatSignedTerm(p3.coeff, 1)} ${formatSignedTerm(p4.coeff, 0)}.`,
      `Après réduction (${p2.coeff}x + ${p3.coeff}x = ${expected.b}x) : ${formatPoly(expected)}`
    ],
    solutionText: `${expr} = ${formatPoly({ a: p1.coeff, b: 0, c: 0 })} + ${p2.coeff}x + ${p3.coeff}x + ${p4.coeff} = ${formatPoly(expected)}`
  };
}

function genAlgDoubleDistSigned() {
  const a = pick([1, 2, 3]);
  const b = pick([-1, -2, -3, -4, 2, 3, 4]);
  const c = pick([1, 2, 3]);
  let d = pick([-1, -2, -3, -4, -5, 2, 3, 5]);
  if (b > 0 && d > 0) d = -d;

  const f1 = formatLinearFactor(a, b);
  const f2 = formatLinearFactor(c, d);
  const expr = `(${f1})(${f2})`;

  const p1 = { coeff: a * c, deg: 2, label: `${a === 1 ? 'x' : a + 'x'} × ${c === 1 ? 'x' : c + 'x'}` };
  const p2 = { coeff: a * d, deg: 1, label: `${a === 1 ? 'x' : a + 'x'} × (${d >= 0 ? '+' + d : d})` };
  const p3 = { coeff: b * c, deg: 1, label: `(${b >= 0 ? '+' + b : b}) × ${c === 1 ? 'x' : c + 'x'}` };
  const p4 = { coeff: b * d, deg: 0, label: `(${b >= 0 ? '+' + b : b}) × (${d >= 0 ? '+' + d : d})` };

  const expected = { a: p1.coeff, b: p2.coeff + p3.coeff, c: p4.coeff };
  const rawExpanded = `${formatPoly({ a: p1.coeff, b: 0, c: 0 })} ${formatSignedTerm(p2.coeff, 1)} ${formatSignedTerm(p3.coeff, 1)} ${formatSignedTerm(p4.coeff, 0)}`;

  return {
    chapterId: 'algebre',
    levelId: 'alg-3',
    type: 'poly',
    distMode: 'double',
    guidedSteps: [p1, p2, p3, p4],
    visualModel: { mode: 'double', a, b, c, d },
    badge: 'Double distributivité & signes',
    context: 'Garde chaque signe attaché à son terme lors des 4 produits, puis réduis.',
    prompt: 'Développe et réduis :',
    expression: expr,
    expectedPoly: expected,
    hints: [
      `Termes à distribuer : (${a === 1 ? 'x' : a + 'x'}) et (${b >= 0 ? '+' + b : b}) sur (${c === 1 ? 'x' : c + 'x'}) et (${d >= 0 ? '+' + d : d}).`,
      `Développement : ${rawExpanded}. Regroupe maintenant les x (${p2.coeff}x et ${p3.coeff}x).`,
      `Forme réduite : ${formatPoly(expected)}`
    ],
    solutionText: `${expr} = ${rawExpanded} = ${formatPoly(expected)}`
  };
}

function genAlgIdentities() {
  const kind = randInt(0, 2);
  const k = pick([2, 3, 4, 5, 6]);
  if (kind === 0) {
    const expected = { a: 1, b: 2 * k, c: k * k };
    return {
      chapterId: 'algebre',
      levelId: 'alg-4',
      type: 'poly',
      badge: 'Identité (a + b)²',
      context: `(x + ${k})² signifie (x + ${k})(x + ${k}). N’oublie pas le double produit 2ab.`,
      prompt: 'Développe et réduis :',
      expression: `(x + ${k})²`,
      expectedPoly: expected,
      hints: [
        `Réécris en double distributivité : (x + ${k})(x + ${k}).`,
        `x² + ${k}x + ${k}x + ${k * k}.`,
        `Résultat : ${formatPoly(expected)}`
      ],
      solutionText: `(x + ${k})² = x² + ${2 * k}x + ${k * k}`
    };
  }
  if (kind === 1) {
    const expected = { a: 1, b: 0, c: -(k * k) };
    return {
      chapterId: 'algebre',
      levelId: 'alg-4',
      type: 'poly',
      badge: 'Identité (a - b)(a + b)',
      context: 'Développe les 4 termes ou utilise directement a² - b².',
      prompt: 'Développe et réduis :',
      expression: `(x - ${k})(x + ${k})`,
      expectedPoly: expected,
      hints: [
        `x² + ${k}x - ${k}x - ${k * k}.`,
        `+${k}x et -${k}x s’annulent.`,
        `Résultat : ${formatPoly(expected)}`
      ],
      solutionText: `(x - ${k})(x + ${k}) = ${formatPoly(expected)}`
    };
  }
  const f = pick([3, 4, 5, 6]);
  const m = pick([2, 3, 5]);
  const n = pick([1, 2, 4]);
  const expr = `${f * m}x + ${f * n}`;
  const correct = `${f}(${m}x + ${n})`;
  return {
    chapterId: 'algebre',
    levelId: 'alg-4',
    type: 'mcq',
    badge: 'Factorisation',
    context: 'Repère le facteur commun aux deux termes.',
    prompt: `Quelle est la forme factorisée de ${expr} ?`,
    expression: expr,
    choices: shuffle([correct, `${f}(${m}x + ${f * n})`, `${m}(${f}x + ${n})`, `${f}x(${m} + ${n})`]),
    correctChoice: correct,
    hints: [
      `Quel nombre divise à la fois ${f * m} et ${f * n} ?`,
      `${f * m} = ${f}×${m} et ${f * n} = ${f}×${n}.`,
      `Forme factorisée : ${correct}.`
    ],
    solutionText: `${expr} = ${correct}`
  };
}

// ---------- 02: NOMBRES & CALCULS ----------

function genFractions() {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const k = pick([2, 3, 4, 5]);
    const a = pick([5, 7, 8, 9, 11]);
    const b = pick([2, 3, 4]);
    const g = gcd(a, b);
    const num = (a / g) * k;
    const den = (b / g) * k;
    const ansText = b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`;
    return {
      chapterId: 'nombres',
      levelId: 'num-1',
      type: 'numeric',
      badge: 'Simplification de fraction',
      context: 'Divise numérateur et dénominateur par un même diviseur commun.',
      prompt: 'Donne la fraction irréductible (ex. 5/2) ou sa valeur décimale :',
      expression: `${num} / ${den}`,
      expectedValue: num / den,
      tolerance: 0.01,
      hints: [
        `Cherche un diviseur commun à ${num} et ${den}.`,
        `Les deux sont divisibles par ${k}.`,
        `${num}/${den} = ${ansText}.`
      ],
      solutionText: `${num}/${den} = ${ansText}`
    };
  }
  const d1 = pick([2, 3, 4, 5]);
  const mult = pick([2, 3]);
  const d2 = d1 * mult;
  const n1 = randInt(1, d1 - 1);
  const n2 = randInt(1, d2 - 1);
  const sumNum = n1 * mult + n2;
  const g = gcd(sumNum, d2);
  const ansStr = `${sumNum / g}/${d2 / g}`;
  return {
    chapterId: 'nombres',
    levelId: 'num-1',
    type: 'numeric',
    badge: 'Addition de fractions',
    context: 'Mets d’abord les deux fractions au même dénominateur.',
    prompt: 'Calcule et écris le résultat (ex. 5/6) :',
    expression: `${n1}/${d1} + ${n2}/${d2}`,
    expectedValue: sumNum / d2,
    tolerance: 0.01,
    hints: [
      `Le dénominateur commun est ${d2}.`,
      `${n1}/${d1} = ${n1 * mult}/${d2}.`,
      `${n1 * mult}/${d2} + ${n2}/${d2} = ${sumNum}/${d2} = ${ansStr}.`
    ],
    solutionText: `${n1}/${d1} + ${n2}/${d2} = ${n1 * mult}/${d2} + ${n2}/${d2} = ${sumNum}/${d2}${g > 1 ? ` = ${ansStr}` : ''}`
  };
}

function genPowers() {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const a = pick([2, 3, 4, 5, -2, -3]);
    const b = pick([2, 3, 4, -1, -2]);
    const sum = a + b;
    const correct = `10^${sum}`;
    const choices = shuffle([correct, `10^${a * b}`, `10^${a - b}`, `20^${sum}`].filter((v, i, arr) => arr.indexOf(v) === i));
    while (choices.length < 4) choices.push(`10^${sum + choices.length + 1}`);
    return {
      chapterId: 'nombres',
      levelId: 'num-2',
      type: 'mcq',
      badge: 'Puissances de 10',
      context: 'Règle : 10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ.',
      prompt: `Simplifie 10^${a} × 10^${b} :`,
      expression: `10^${a} × 10^${b}`,
      choices: shuffle(choices),
      correctChoice: correct,
      hints: [
        'Additionne les deux exposants.',
        `(${a}) + (${b}) = ${sum}.`,
        `Résultat : 10^${sum}.`
      ],
      solutionText: `10^${a} × 10^${b} = 10^${sum}`
    };
  }
  const lead = pick([2.4, 3.5, 4.8, 7.2, 1.5]);
  const exp = pick([3, 4, 5, 6]);
  const val = Math.round(lead * Math.pow(10, exp));
  const correct = `${String(lead).replace('.', ',')} × 10^${exp}`;
  return {
    chapterId: 'nombres',
    levelId: 'num-2',
    type: 'mcq',
    badge: 'Écriture scientifique',
    context: 'Un seul chiffre non nul avant la virgule, multiplié par une puissance de 10.',
    prompt: `Quelle est l’écriture scientifique de ${val.toLocaleString('fr-FR')} ?`,
    expression: val.toLocaleString('fr-FR'),
    choices: shuffle([
      correct,
      `${String(lead * 10).replace('.', ',')} × 10^${exp - 1}`,
      `${String(lead).replace('.', ',')} × 10^${exp + 1}`,
      `0,${String(lead).replace('.', '')} × 10^${exp + 1}`
    ]),
    correctChoice: correct,
    hints: [
      'Le nombre devant 10ⁿ doit être compris entre 1 et 10.',
      `On décale la virgule de ${exp} rangs vers la gauche.`,
      `Réponse : ${correct}.`
    ],
    solutionText: `${val.toLocaleString('fr-FR')} = ${correct}`
  };
}

function genArithmetic() {
  const g = pick([6, 8, 12, 15]);
  const a = pick([2, 3, 5]);
  const b = a === 3 ? 4 : 3;
  const n1 = g * a;
  const n2 = g * b;
  const realGcd = gcd(n1, n2);
  return {
    chapterId: 'nombres',
    levelId: 'num-3',
    type: 'numeric',
    badge: 'PGCD (Plus Grand Diviseur Commun)',
    context: `On veut répartir exactement ${n1} pièces A et ${n2} pièces B dans des lots identiques sans reste.`,
    prompt: 'Quel est le nombre maximum de lots identiques ?',
    expression: `PGCD(${n1} ; ${n2})`,
    expectedValue: realGcd,
    tolerance: 0.01,
    hints: [
      `Cherche le plus grand entier qui divise à la fois ${n1} et ${n2}.`,
      `${n1} = ${realGcd}×${n1 / realGcd} et ${n2} = ${realGcd}×${n2 / realGcd}.`,
      `PGCD = ${realGcd}.`
    ],
    solutionText: `PGCD(${n1} ; ${n2}) = ${realGcd}`
  };
}

// ---------- 03: ÉQUATIONS ----------

function genEqSimple() {
  const a = pick([2, 3, 4, 5, 6]);
  const xSol = pick([2, 3, 4, 5, 6, 7, -2, -3]);
  const b = pick([3, 4, 5, 7, -3, -5, -6]);
  const c = a * xSol + b;
  const expr = `${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = ${c}`;
  return {
    chapterId: 'equations',
    levelId: 'eq-1',
    type: 'numeric',
    badge: 'Équation du 1er degré',
    context: 'Isole le terme en x puis divise des deux côtés.',
    prompt: 'Résous pour trouver x :',
    expression: expr,
    expectedValue: xSol,
    tolerance: 0.01,
    hints: [
      `Fais ${b >= 0 ? '-' + b : '+' + Math.abs(b)} des deux côtés.`,
      `${a}x = ${c - b}. Divise maintenant par ${a}.`,
      `x = ${xSol}.`
    ],
    solutionText: `${expr} ⇒ ${a}x = ${c - b} ⇒ x = ${xSol}`
  };
}

function genEqTwoSides() {
  const xSol = pick([2, 3, 4, 5, -2, -3]);
  const c = pick([2, 3, 4]);
  const diff = pick([2, 3, 4]);
  const a = c + diff;
  const b = pick([-5, -3, 2, 4, 6]);
  const d = diff * xSol + b;
  const expr = `${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = ${c}x ${d >= 0 ? '+ ' + d : '- ' + Math.abs(d)}`;
  return {
    chapterId: 'equations',
    levelId: 'eq-2',
    type: 'numeric',
    badge: 'Inconnue des deux côtés',
    context: 'Regroupe les x à gauche et les constantes à droite.',
    prompt: 'Trouve la valeur de x :',
    expression: expr,
    expectedValue: xSol,
    tolerance: 0.01,
    hints: [
      `Soustrais ${c}x des deux côtés.`,
      `${diff}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = ${d}, donc ${diff}x = ${d - b}.`,
      `x = ${xSol}.`
    ],
    solutionText: `${diff}x = ${d - b} ⇒ x = ${xSol}`
  };
}

function genEqProductAndIneq() {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const r1 = pick([2, 3, 4, 5, 6]);
    const r2 = pick([1, 2, 3, 4, 5]);
    const correct = `x = ${r1} ou x = -${r2}`;
    return {
      chapterId: 'equations',
      levelId: 'eq-3',
      type: 'mcq',
      badge: 'Équation produit nul',
      context: 'Un produit est nul si l’un de ses facteurs est nul.',
      prompt: `Quelles sont les solutions de (x - ${r1})(x + ${r2}) = 0 ?`,
      expression: `(x - ${r1})(x + ${r2}) = 0`,
      choices: shuffle([correct, `x = -${r1} ou x = ${r2}`, `x = ${r1} ou x = ${r2}`, 'x = 0']),
      correctChoice: correct,
      hints: [
        `Résous séparément x - ${r1} = 0 et x + ${r2} = 0.`,
        `x = ${r1} ou x = -${r2}.`,
        `Solutions : ${correct}.`
      ],
      solutionText: `x - ${r1} = 0 ⇒ x = ${r1} ; x + ${r2} = 0 ⇒ x = -${r2}.`
    };
  }
  const fixed = pick([35, 40, 45]);
  const unit = pick([12, 15, 18]);
  const maxQty = pick([3, 4, 5]);
  const budget = fixed + unit * maxQty + randInt(2, unit - 2);
  return {
    chapterId: 'equations',
    levelId: 'eq-3',
    type: 'numeric',
    badge: 'Inéquation',
    context: `Avec un budget de ${budget} €, on paie un forfait fixe de ${fixed} € plus ${unit} € par unité.`,
    prompt: 'Combien d’unités entières peut-on prendre au maximum ?',
    expression: `${fixed} + ${unit}x ≤ ${budget}`,
    expectedValue: maxQty,
    tolerance: 0.01,
    hints: [
      `Retire ${fixed} des deux côtés : ${unit}x ≤ ${budget - fixed}.`,
      `Divise ${budget - fixed} par ${unit} ≈ ${((budget - fixed) / unit).toFixed(2)}.`,
      `Plus grand entier possible : ${maxQty}.`
    ],
    solutionText: `${unit}x ≤ ${budget - fixed} ⇒ x ≤ ${((budget - fixed) / unit).toFixed(2)}, donc max ${maxQty}.`
  };
}

// ---------- 04: PROPORTIONNALITÉ & FONCTIONS ----------

function genSpeedPercent() {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const speed = pick([24, 30, 36, 40, 60]);
    const mins = pick([15, 20, 30, 45]);
    const dist = (speed * mins) / 60;
    return {
      chapterId: 'fonctions',
      levelId: 'fn-1',
      type: 'numeric',
      badge: 'Vitesse & Distance',
      context: `À une vitesse moyenne de ${speed} km/h pendant ${mins} minutes.`,
      prompt: 'Quelle distance (en km) est parcourue ?',
      expression: `v = ${speed} km/h  ·  t = ${mins} min`,
      expectedValue: dist,
      tolerance: 0.05,
      hints: [
        `Convertis ${mins} min en heures : ${mins} / 60 = ${(mins / 60).toFixed(2)} h.`,
        `d = v × t = ${speed} × (${mins}/60).`,
        `d = ${dist} km.`
      ],
      solutionText: `d = ${speed} × (${mins}/60) = ${dist} km`
    };
  }
  const price = pick([180, 200, 250, 300, 400]);
  const pct = pick([10, 15, 20, 25, 30]);
  const finalPrice = price * (1 - pct / 100);
  return {
    chapterId: 'fonctions',
    levelId: 'fn-1',
    type: 'numeric',
    badge: 'Pourcentage de réduction',
    context: `Un article à ${price} € est réduit de ${pct} %.`,
    prompt: 'Quel est le prix final (en €) ?',
    expression: `${price} €  avec  −${pct} %`,
    expectedValue: finalPrice,
    tolerance: 0.05,
    hints: [
      `Réduire de ${pct} % revient à multiplier par ${(1 - pct / 100).toFixed(2)}.`,
      `Remise = ${(price * pct) / 100} €.`,
      `Prix final = ${finalPrice} €.`
    ],
    solutionText: `${price} × ${(1 - pct / 100).toFixed(2)} = ${finalPrice} €`
  };
}

function genFuncImages() {
  const a = pick([2, 3, 4, -2, 5]);
  const b = pick([3, -4, 5, -2, 10]);
  const x = pick([2, 3, 4, 5, -2]);
  const y = a * x + b;
  const fStr = `f(x) = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}`;
  if (Math.random() < 0.6) {
    return {
      chapterId: 'fonctions',
      levelId: 'fn-2',
      type: 'numeric',
      badge: 'Image par une fonction',
      context: `Soit la fonction ${fStr}.`,
      prompt: `Calcule f(${x}) :`,
      expression: `${fStr}  →  f(${x}) = ?`,
      expectedValue: y,
      tolerance: 0.01,
      hints: [
        `Remplace x par ${x} dans l’expression.`,
        `f(${x}) = ${a} × (${x}) ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = ${a * x} ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}.`,
        `f(${x}) = ${y}.`
      ],
      solutionText: `f(${x}) = ${y}`
    };
  }
  return {
    chapterId: 'fonctions',
    levelId: 'fn-2',
    type: 'numeric',
    badge: 'Antécédent',
    context: `Soit ${fStr}. On cherche x tel que f(x) = ${y}.`,
    prompt: `Quel est l’antécédent de ${y} ?`,
    expression: `${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = ${y}`,
    expectedValue: x,
    tolerance: 0.01,
    hints: [
      `Résous l’équation f(x) = ${y}.`,
      `${a}x = ${y - b}.`,
      `x = ${x}.`
    ],
    solutionText: `${a}x = ${y - b} ⇒ x = ${x}`
  };
}

function genFuncAffine() {
  const b = pick([20, 25, 30]);
  const a = pick([4, 5, 6]);
  const x = pick([4, 5, 6, 8]);
  const total = b + a * x;
  return {
    chapterId: 'fonctions',
    levelId: 'fn-3',
    type: 'numeric',
    badge: 'Fonction affine',
    context: `Un abonnement coûte ${b} € de départ puis ${a} € par séance : f(x) = ${a}x + ${b}.`,
    prompt: `Calcule le coût total pour ${x} séances :`,
    expression: `f(x) = ${a}x + ${b}   pour x = ${x}`,
    expectedValue: total,
    tolerance: 0.01,
    svgDiagram: { type: 'affine', a, b, xMark: x },
    hints: [
      `Remplace x par ${x} dans f(x) = ${a}x + ${b}.`,
      `${a} × ${x} + ${b} = ${a * x} + ${b}.`,
      `Total = ${total} €.`
    ],
    solutionText: `f(${x}) = ${a}×${x} + ${b} = ${total} €`
  };
}

// ---------- 05: TRIANGLES & GÉOMÉTRIE ----------

function halfSquareTip(val) {
  if (Math.abs((val % 1) - 0.5) < 1e-6) {
    const n = Math.floor(val);
    return ` Astuce calcul mental pour ${String(val).replace('.', ',')}² : fais ${n} × ${n + 1} = ${n * (n + 1)}, puis colle « ,25 » → ${(val * val).toFixed(2).replace('.', ',')} ! (Calculatrice aussi autorisée au collège.)`;
  }
  return '';
}

function genPythagore() {
  const triples = [
    [3, 4, 5],
    [6, 8, 10],
    [1.5, 2, 2.5],
    [2.4, 1.8, 3],
    [4.5, 6, 7.5],
    [5, 12, 13]
  ];
  const [h, base, hyp] = pick(triples);
  const tipStr = halfSquareTip(h) || halfSquareTip(base) || halfSquareTip(hyp) || ' Tu peux utiliser la calculatrice pour les carrés et la racine carrée (autorisée au collège).';
  if (Math.random() < 0.7) {
    return {
      chapterId: 'geometrie',
      levelId: 'geo-1',
      type: 'numeric',
      badge: 'Pythagore (Hypoténuse)',
      context: `Dans un triangle rectangle, les deux côtés de l’angle droit mesurent ${String(base).replace('.', ',')} m et ${String(h).replace('.', ',')} m.`,
      prompt: 'Calcule la longueur de l’hypoténuse (en m) :',
      expression: `c² = ${String(base).replace('.', ',')}² + ${String(h).replace('.', ',')}²`,
      expectedValue: hyp,
      tolerance: 0.05,
      svgDiagram: { type: 'ramp', base, height: h, hyp: '?', angle: null },
      hints: [
        `Hypoténuse² = côté₁² + côté₂².${tipStr}`,
        `c² = ${(base * base).toFixed(2).replace(/\.00$/, '').replace('.', ',')} + ${(h * h).toFixed(2).replace(/\.00$/, '').replace('.', ',')} = ${(hyp * hyp).toFixed(2).replace(/\.00$/, '').replace('.', ',')}.`,
        `c = √${(hyp * hyp).toFixed(2).replace(/\.00$/, '').replace('.', ',')} = ${String(hyp).replace('.', ',')} m.`
      ],
      solutionText: `c = √(${String(base).replace('.', ',')}² + ${String(h).replace('.', ',')}²) = ${String(hyp).replace('.', ',')} m`
    };
  }
  return {
    chapterId: 'geometrie',
    levelId: 'geo-1',
    type: 'numeric',
    badge: 'Pythagore (Côté de l’angle droit)',
    context: `Dans un triangle rectangle, l’hypoténuse mesure ${String(hyp).replace('.', ',')} m et un côté de l’angle droit mesure ${String(base).replace('.', ',')} m.`,
    prompt: 'Calcule l’autre côté (en m) :',
    expression: `h² = ${String(hyp).replace('.', ',')}² − ${String(base).replace('.', ',')}²`,
    expectedValue: h,
    tolerance: 0.05,
    svgDiagram: { type: 'ramp', base, height: '?', hyp, angle: null },
    hints: [
      `On connaît l’hypoténuse, donc on soustrait : h² = hyp² − base².${tipStr}`,
      `h² = ${(hyp * hyp - base * base).toFixed(2).replace(/\.00$/, '').replace('.', ',')}.`,
      `h = ${String(h).replace('.', ',')} m.`
    ],
    solutionText: `h = √(${String(hyp).replace('.', ',')}² − ${String(base).replace('.', ',')}²) = ${String(h).replace('.', ',')} m`
  };
}

function genThales() {
  const smallBase = pick([2, 3, 4]);
  const scale = pick([2, 2.5, 3]);
  const bigBase = smallBase * scale;
  const smallH = pick([1.2, 1.5, 1.8, 2]);
  const bigH = Number((smallH * scale).toFixed(2));
  return {
    chapterId: 'geometrie',
    levelId: 'geo-2',
    type: 'numeric',
    badge: 'Théorème de Thalès',
    context: `Deux segments verticaux sont parallèles : le petit mesure ${smallH} m à ${smallBase} m du sommet, le grand est à ${bigBase} m.`,
    prompt: 'Calcule la longueur H du grand segment (en m) :',
    expression: `${smallBase} / ${bigBase} = ${smallH} / H`,
    expectedValue: bigH,
    tolerance: 0.05,
    svgDiagram: { type: 'thales', smallBase, bigBase, smallH, bigH: '?' },
    hints: [
      'Les triangles sont proportionnels : rapport d’agrandissement = grand côté ÷ petit côté.',
      `Rapport = ${bigBase} ÷ ${smallBase} = ${scale}.`,
      `H = ${smallH} × ${scale} = ${bigH} m.`
    ],
    solutionText: `H = ${smallH} × (${bigBase}/${smallBase}) = ${bigH} m`
  };
}

function genTrigo() {
  const presets = [
    { angle: 30, hypVal: 4, ans: 2, fn: 'sin', text: 'Angle = 30° (sin 30° = 0,5) et hypoténuse = 4 m. Calcule le côté opposé :', formula: 'sin(30°) = Opp / 4' },
    { angle: 45, baseVal: 3.5, ans: 3.5, fn: 'tan', text: 'Angle = 45° (tan 45° = 1) et côté adjacent = 3,5 m. Calcule le côté opposé :', formula: 'tan(45°) = Opp / 3,5' },
    { angle: 60, hypVal: 5, ans: 2.5, fn: 'cos', text: 'Angle = 60° (cos 60° = 0,5) et hypoténuse = 5 m. Calcule le côté adjacent :', formula: 'cos(60°) = Adj / 5' },
    { angle: 30, hypVal: 6, ans: 3, fn: 'sin', text: 'Angle = 30° (sin 30° = 0,5) et hypoténuse = 6 m. Calcule le côté opposé :', formula: 'sin(30°) = Opp / 6' }
  ];
  const p = pick(presets);
  return {
    chapterId: 'geometrie',
    levelId: 'geo-3',
    type: 'numeric',
    badge: `Trigonométrie (${p.fn.toUpperCase()})`,
    context: 'SOH-CAH-TOA : sin = Opp/Hyp · cos = Adj/Hyp · tan = Opp/Adj.',
    prompt: p.text,
    expression: p.formula,
    expectedValue: p.ans,
    tolerance: 0.05,
    svgDiagram: {
      type: 'ramp',
      base: p.fn === 'tan' ? p.baseVal : p.fn === 'cos' ? '?' : '',
      height: p.fn === 'cos' ? '' : '?',
      hyp: p.hypVal || '',
      angle: `${p.angle}°`
    },
    hints: [
      `Utilise ${p.fn}(${p.angle}°).`,
      `${p.formula}.`,
      `Résultat = ${p.ans} m.`
    ],
    solutionText: `${p.formula} ⇒ ${p.ans} m`
  };
}

// ---------- 06: TRANSFORMATIONS & VOLUMES ----------

function genTransformations() {
  const k = pick([2, 3, 4]);
  const mode = randInt(0, 2);
  if (mode === 0) {
    const area = pick([5, 8, 10, 12]);
    return {
      chapterId: 'espace',
      levelId: 'esp-1',
      type: 'numeric',
      badge: 'Agrandissement (Aires × k²)',
      context: `Une figure d’aire ${area} m² subit un agrandissement de rapport k = ${k}.`,
      prompt: 'Quelle est sa nouvelle aire (en m²) ?',
      expression: `Aire × k²   (k = ${k})`,
      expectedValue: area * k * k,
      tolerance: 0.01,
      hints: [
        'Les aires sont multipliées par k².',
        `k² = ${k * k}.`,
        `${area} × ${k * k} = ${area * k * k} m².`
      ],
      solutionText: `${area} × ${k}² = ${area * k * k} m²`
    };
  }
  if (mode === 1) {
    const vol = pick([2, 3, 5]);
    return {
      chapterId: 'espace',
      levelId: 'esp-1',
      type: 'numeric',
      badge: 'Agrandissement (Volumes × k³)',
      context: `Un solide de volume ${vol} m³ est agrandi par un rapport k = ${k}.`,
      prompt: 'Quel est le nouveau volume (en m³) ?',
      expression: `Volume × k³   (k = ${k})`,
      expectedValue: vol * k * k * k,
      tolerance: 0.01,
      hints: [
        'Les volumes sont multipliés par k³.',
        `k³ = ${k * k * k}.`,
        `${vol} × ${k * k * k} = ${vol * k * k * k} m³.`
      ],
      solutionText: `${vol} × ${k}³ = ${vol * k * k * k} m³`
    };
  }
  const items = [
    { q: 'Une figure glisse de 4 cm dans une direction donnée sans tourner. Quelle transformation ?', a: 'Translation', d: ['Rotation', 'Symétrie axiale', 'Homothétie'] },
    { q: 'Une figure tourne de 90° autour d’un point fixe O. Quelle transformation ?', a: 'Rotation', d: ['Translation', 'Symétrie axiale', 'Homothétie'] },
    { q: 'Une figure est réduite à l’échelle 1/5 depuis un centre O. Quelle transformation ?', a: 'Homothétie', d: ['Translation', 'Rotation', 'Symétrie centrale'] }
  ];
  const item = pick(items);
  return {
    chapterId: 'espace',
    levelId: 'esp-1',
    type: 'mcq',
    badge: 'Transformations',
    context: 'Identifier la transformation géométrique.',
    prompt: item.q,
    expression: 'Quelle transformation ?',
    choices: shuffle([item.a, ...item.d]),
    correctChoice: item.a,
    hints: [
      'Glisser = translation · Tourner = rotation · Agrandir/réduire = homothétie.',
      `Réponse : ${item.a}.`,
      `Réponse : ${item.a}.`
    ],
    solutionText: item.a
  };
}

function genVolumes() {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const b = pick([2, 3, 4]);
    const h = pick([1, 2]);
    const L = pick([3, 4, 5]);
    const vol = (b * h / 2) * L;
    return {
      chapterId: 'espace',
      levelId: 'esp-2',
      type: 'numeric',
      badge: 'Volume d’un prisme droit',
      context: `Prisme à base triangulaire (base ${b} m, hauteur ${h} m) et de longueur ${L} m.`,
      prompt: 'Calcule le volume (en m³) :',
      expression: 'V = Aire(base) × Longueur',
      expectedValue: vol,
      tolerance: 0.05,
      hints: [
        'Aire du triangle = (base × hauteur) / 2.',
        `Aire = (${b}×${h})/2 = ${(b * h) / 2} m², puis × ${L}.`,
        `V = ${vol} m³.`
      ],
      solutionText: `V = (${b}×${h}/2) × ${L} = ${vol} m³`
    };
  }
  const r = pick([10, 20]);
  const h = pick([20, 30, 40]);
  const volLiters = Number(((Math.PI * r * r * h) / 1000).toFixed(1));
  return {
    chapterId: 'espace',
    levelId: 'esp-2',
    type: 'numeric',
    badge: 'Volume d’un cylindre',
    context: `Cylindre de rayon r = ${r} cm et hauteur h = ${h} cm (π ≈ 3,14 et 1000 cm³ = 1 L).`,
    prompt: 'Calcule le volume en litres (arrondi à 0,1 L) :',
    expression: 'V = π × r² × h',
    expectedValue: volLiters,
    tolerance: 0.2,
    hints: [
      `V = 3,14 × ${r}² × ${h} en cm³.`,
      `≈ ${Math.round(Math.PI * r * r * h)} cm³, puis divise par 1000.`,
      `≈ ${volLiters} L.`
    ],
    solutionText: `V = π × ${r}² × ${h} ≈ ${volLiters} L`
  };
}

// ---------- 07: STATISTIQUES & PROBABILITÉS ----------

function genStats() {
  const runs = Array.from({ length: 5 }, () => randInt(12, 48));
  const sorted = [...runs].sort((a, b) => a - b);
  const ask = pick(['mediane', 'etendue', 'moyenne']);
  const listStr = runs.join(' ; ');

  if (ask === 'mediane') {
    const med = sorted[2];
    return {
      chapterId: 'stats',
      levelId: 'st-1',
      type: 'numeric',
      badge: 'Médiane',
      context: `Série de 5 valeurs : ${listStr}.`,
      prompt: 'Quelle est la médiane ?',
      expression: listStr,
      expectedValue: med,
      tolerance: 0.01,
      hints: [
        'Range d’abord les valeurs par ordre croissant.',
        `Série ordonnée : ${sorted.join(' ; ')}. Prends la 3e valeur.`,
        `Médiane = ${med}.`
      ],
      solutionText: `${sorted.join(' < ')} ⇒ médiane = ${med}`
    };
  }
  if (ask === 'etendue') {
    const et = sorted[4] - sorted[0];
    return {
      chapterId: 'stats',
      levelId: 'st-1',
      type: 'numeric',
      badge: 'Étendue',
      context: `Série de valeurs : ${listStr}.`,
      prompt: 'Calcule l’étendue (max − min) :',
      expression: listStr,
      expectedValue: et,
      tolerance: 0.01,
      hints: [
        'Étendue = plus grande valeur − plus petite valeur.',
        `${sorted[4]} − ${sorted[0]}.`,
        `Étendue = ${et}.`
      ],
      solutionText: `${sorted[4]} − ${sorted[0]} = ${et}`
    };
  }
  const baseMean = randInt(20, 45);
  const niceRuns = shuffle([-4, -2, 0, 2, 4].map((o) => baseMean + o));
  const niceStr = niceRuns.join(' ; ');
  return {
    chapterId: 'stats',
    levelId: 'st-1',
    type: 'numeric',
    badge: 'Moyenne',
    context: `Série de 5 valeurs : ${niceStr}.`,
    prompt: 'Calcule la moyenne :',
    expression: niceStr,
    expectedValue: baseMean,
    tolerance: 0.05,
    hints: [
      'Additionne les 5 valeurs puis divise par 5.',
      `Somme = ${niceRuns.reduce((s, v) => s + v, 0)}.`,
      `Moyenne = ${baseMean}.`
    ],
    solutionText: `(${niceRuns.join(' + ')}) ÷ 5 = ${baseMean}`
  };
}

function genProba() {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const fav = pick([3, 4, 5]);
    const other = pick([2, 3]);
    const total = fav + other;
    const g = gcd(fav, total);
    const frac = `${fav / g}/${total / g}`;
    return {
      chapterId: 'stats',
      levelId: 'st-2',
      type: 'numeric',
      badge: 'Probabilité simple',
      context: `On tire au hasard parmi ${total} éléments dont ${fav} favorables.`,
      prompt: 'Quelle est la probabilité (en fraction, ex. 3/5) ?',
      expression: `${fav} sur ${total}`,
      expectedValue: fav / total,
      tolerance: 0.01,
      hints: [
        'Probabilité = cas favorables ÷ cas possibles.',
        `P = ${fav}/${total}.`,
        `Résultat : ${frac}.`
      ],
      solutionText: `P = ${fav}/${total}${g > 1 ? ` = ${frac}` : ''}`
    };
  }
  const p = pick([0.2, 0.25, 0.3, 0.35, 0.4]);
  const comp = Number((1 - p).toFixed(2));
  return {
    chapterId: 'stats',
    levelId: 'st-2',
    type: 'numeric',
    badge: 'Événement contraire',
    context: `Un événement A a une probabilité P(A) = ${String(p).replace('.', ',')}.`,
    prompt: 'Calcule la probabilité de l’événement contraire P(non A) :',
    expression: `1 − ${String(p).replace('.', ',')}`,
    expectedValue: comp,
    tolerance: 0.01,
    hints: [
      'P(non A) = 1 − P(A).',
      `1 − ${String(p).replace('.', ',')}.`,
      `Résultat = ${String(comp).replace('.', ',')}.`
    ],
    solutionText: `1 − ${String(p).replace('.', ',')} = ${String(comp).replace('.', ',')}`
  };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
