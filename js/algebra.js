// Symbolic Polynomial Parser, Diagnostic Coach & Expression Decomposer ("Décomposer mon exo")

export function polyAdd(p, q) {
  return { a: p.a + q.a, b: p.b + q.b, c: p.c + q.c };
}

export function polySub(p, q) {
  return { a: p.a - q.a, b: p.b - q.b, c: p.c - q.c };
}

export function polyMul(p, q) {
  return {
    a: p.a * q.c + p.b * q.b + p.c * q.a,
    b: p.b * q.c + p.c * q.b,
    c: p.c * q.c
  };
}

export function formatTerm(coeff, deg, isFirst = false) {
  if (coeff === 0) return '';
  const sign = coeff < 0 ? (isFirst ? '-' : ' - ') : (isFirst ? '' : ' + ');
  const abs = Math.abs(coeff);
  if (deg === 0) return `${sign}${abs}`;
  const numPart = abs === 1 ? '' : String(abs);
  const varPart = deg === 2 ? 'x²' : 'x';
  return `${sign}${numPart}${varPart}`;
}

export function formatPoly(p) {
  const parts = [];
  if (p.a !== 0) parts.push(formatTerm(p.a, 2, parts.length === 0));
  if (p.b !== 0) parts.push(formatTerm(p.b, 1, parts.length === 0));
  if (p.c !== 0) parts.push(formatTerm(p.c, 0, parts.length === 0));
  return parts.length === 0 ? '0' : parts.join('');
}

export function formatSignedTerm(coeff, deg) {
  if (coeff === 0) return '0';
  const sign = coeff < 0 ? '-' : '+';
  const abs = Math.abs(coeff);
  if (deg === 0) return `${sign}${abs}`;
  const numPart = abs === 1 ? '' : String(abs);
  const varPart = deg === 2 ? 'x²' : 'x';
  return `${sign}${numPart}${varPart}`;
}

export function formatLinearFactor(b, c) {
  return formatPoly({ a: 0, b, c });
}

export function normalizeMathInput(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/−|–|—/g, '-')
    .replace(/×|·|\*/g, '*')
    .replace(/²/g, '^2')
    .replace(/,/g, '.')
    // Expand (expr)^2 into (expr)*(expr) for parsing
    .replace(/\(([^()]+)\)\^2/g, '($1)*($1)')
    .replace(/x2(?![0-9])/g, 'x^2');
}

function tokenize(s) {
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '+' || ch === '-' || ch === '*' || ch === '(' || ch === ')') {
      tokens.push({ type: ch, val: ch });
      i++;
    } else if (ch === 'x') {
      if (s.slice(i, i + 3) === 'x^2') {
        tokens.push({ type: 'VAR', deg: 2 });
        i += 3;
      } else if (s[i + 1] === '^') {
        return null;
      } else {
        tokens.push({ type: 'VAR', deg: 1 });
        i++;
      }
    } else if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const num = Number(s.slice(i, j));
      if (Number.isNaN(num)) return null;
      tokens.push({ type: 'NUM', val: num });
      i = j;
    } else {
      return null;
    }
  }
  const out = [];
  for (let k = 0; k < tokens.length; k++) {
    const cur = tokens[k];
    const prev = out[out.length - 1];
    if (prev) {
      const prevEndsAtom = prev.type === 'NUM' || prev.type === 'VAR' || prev.type === ')';
      const curStartsAtom = cur.type === 'VAR' || cur.type === '(' || (cur.type === 'NUM' && prev.type === ')');
      if (prevEndsAtom && curStartsAtom) {
        out.push({ type: '*', val: '*' });
      }
    }
    out.push(cur);
  }
  return out;
}

export function parsePolyExpression(raw) {
  const s = normalizeMathInput(raw);
  if (!s) return { ok: false, reason: 'empty' };

  const hasParens = s.includes('(') || s.includes(')');
  const tokens = tokenize(s);
  if (!tokens || tokens.length === 0) return { ok: false, reason: 'syntax' };

  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseExpr() {
    let left = parseTerm();
    if (!left) return null;
    while (peek() && (peek().type === '+' || peek().type === '-')) {
      const op = consume().type;
      const right = parseTerm();
      if (!right) return null;
      left = op === '+' ? polyAdd(left, right) : polySub(left, right);
    }
    return left;
  }

  function parseTerm() {
    let left = parseUnary();
    if (!left) return null;
    while (peek() && peek().type === '*') {
      consume();
      const right = parseUnary();
      if (!right) return null;
      const degL = left.a !== 0 ? 2 : left.b !== 0 ? 1 : 0;
      const degR = right.a !== 0 ? 2 : right.b !== 0 ? 1 : 0;
      if (degL + degR > 2) return null;
      left = polyMul(left, right);
    }
    return left;
  }

  function parseUnary() {
    if (peek() && peek().type === '+') {
      consume();
      return parseUnary();
    }
    if (peek() && peek().type === '-') {
      consume();
      const inner = parseUnary();
      if (!inner) return null;
      return { a: -inner.a, b: -inner.b, c: -inner.c };
    }
    return parsePrimary();
  }

  function parsePrimary() {
    const t = peek();
    if (!t) return null;
    if (t.type === 'NUM') {
      consume();
      return { a: 0, b: 0, c: t.val };
    }
    if (t.type === 'VAR') {
      consume();
      return t.deg === 2 ? { a: 1, b: 0, c: 0 } : { a: 0, b: 1, c: 0 };
    }
    if (t.type === '(') {
      consume();
      const inner = parseExpr();
      if (!inner || !peek() || peek().type !== ')') return null;
      consume();
      return inner;
    }
    return null;
  }

  const poly = parseExpr();
  if (!poly || pos !== tokens.length) {
    return { ok: false, reason: 'syntax' };
  }

  let isReduced = !hasParens && !s.includes('*');
  let redundantOne = false;
  if (isReduced) {
    const termStrings = s.replace(/(?!^)[+-]/g, (m) => `|${m}`).split('|');
    const seenDegrees = new Set();
    for (const ts of termStrings) {
      if (!ts) { isReduced = false; break; }
      const deg = ts.includes('x^2') ? 2 : ts.includes('x') ? 1 : 0;
      if (seenDegrees.has(deg)) {
        isReduced = false;
        break;
      }
      seenDegrees.add(deg);
      const parsedT = parseSingleSimpleTerm(ts);
      if (parsedT && parsedT.coeff === 0 && termStrings.length > 1) {
        isReduced = false;
        break;
      }
      if (parsedT && Math.abs(parsedT.coeff) === 1 && deg > 0 && /1x/.test(ts)) {
        redundantOne = true;
      }
    }
  }

  return {
    ok: true,
    poly,
    hasParens,
    hasMul: s.includes('*'),
    isReduced,
    redundantOne
  };
}

function parseSingleSimpleTerm(ts) {
  const m = ts.match(/^([+-]?)(\d*(?:\.\d+)?)(x\^2|x)?$/);
  if (!m) return null;
  const sign = m[1] === '-' ? -1 : 1;
  const hasVar = Boolean(m[3]);
  const numStr = m[2];
  const coeff = numStr === '' ? (hasVar ? sign : 0) : sign * Number(numStr);
  const deg = m[3] === 'x^2' ? 2 : m[3] === 'x' ? 1 : 0;
  return { coeff, deg };
}

/**
 * Evaluate a student's polynomial answer against expected {a, b, c}
 * Clear, direct, respectful coaching — zero childishness
 */
export function evaluatePolyAnswer(rawInput, expected, options = {}) {
  const { requireReduced = true } = options;
  const res = parsePolyExpression(rawInput);

  if (!res.ok) {
    if (res.reason === 'empty') {
      return { status: 'invalid', message: 'Saisis une expression avant de valider.' };
    }
    return { status: 'invalid', message: 'Écriture non reconnue. Format attendu : ex. 2x² + 5x - 3.' };
  }

  const u = res.poly;
  const sameValue =
    Math.abs(u.a - expected.a) < 1e-9 &&
    Math.abs(u.b - expected.b) < 1e-9 &&
    Math.abs(u.c - expected.c) < 1e-9;

  if (sameValue) {
    if (res.hasParens) {
      return {
        status: 'unreduced',
        message: 'La valeur est équivalente, mais il reste des parenthèses : développe pour les supprimer.'
      };
    }
    if (res.hasMul) {
      return {
        status: 'unreduced',
        message: 'Effectue les multiplications restantes pour terminer la simplification.'
      };
    }
    if (requireReduced && !res.isReduced) {
      return {
        status: 'unreduced',
        message: 'Développement juste. Il ne reste plus qu’à réduire en regroupant les termes de même degré (les x² ensemble, les x ensemble, les constantes ensemble).'
      };
    }
    if (res.redundantOne) {
      return {
        status: 'correct',
        message: `Exact. Note : on écrit simplement ${formatPoly(expected)} sans le « 1 » devant x.`
      };
    }
    return {
      status: 'correct',
      message: 'Exact. Développement et réduction propres.'
    };
  }

  if (expected.a !== 0 && u.a === 0 && (u.b === expected.b + expected.a || u.b === expected.a)) {
    return {
      status: 'close',
      message: 'Attention : x × x donne x², pas x.'
    };
  }
  if (u.a === expected.a && u.b === expected.b && u.c === -expected.c && expected.c !== 0) {
    return {
      status: 'close',
      message: 'Les x² et les x sont justes. Vérifie le signe de la constante à la fin (+ × - = -, et - × - = +).'
    };
  }
  if (u.a === expected.a && u.c === expected.c && u.b === -expected.b && expected.b !== 0) {
    return {
      status: 'close',
      message: 'Les x² et la constante sont justes. Vérifie le signe devant les x.'
    };
  }
  if (u.a === expected.a && u.c === expected.c && u.b !== expected.b) {
    return {
      status: 'close',
      message: `${expected.a !== 0 ? 'Les x² et la constante' : 'La constante'} sont justes. Revérifie l’addition des termes en x.`
    };
  }
  if (u.a === expected.a && u.b === expected.b && u.c !== expected.c) {
    return {
      status: 'close',
      message: 'Les termes en x sont justes. Vérifie le dernier produit (constante).'
    };
  }
  if (u.a !== expected.a && u.b === expected.b && u.c === expected.c) {
    return {
      status: 'close',
      message: 'Les x et la constante sont justes. Vérifie le coefficient devant x².'
    };
  }
  if (u.a === -expected.a && u.b === -expected.b && u.c === -expected.c) {
    return {
      status: 'close',
      message: 'Tous les signes sont inversés : vérifie le signe « - » devant la parenthèse.'
    };
  }

  return {
    status: 'wrong',
    message: 'Pas encore ça. Ouvre un indice ou passe en mode Pas à Pas pour vérifier chaque produit.'
  };
}

// ============================================================================
// EXPRESSION DECOMPOSER ("Décomposer mon exo")
// ============================================================================
function splitTopLevelAddends(s) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if ((ch === '+' || ch === '-') && depth === 0 && i > start) {
      parts.push(s.slice(start, i));
      start = i;
    }
  }
  if (start < s.length) parts.push(s.slice(start));
  return parts;
}

function fmtMonomial(coeff, deg) {
  if (coeff === 0) return '0';
  const sign = coeff < 0 ? '-' : '';
  const abs = Math.abs(coeff);
  if (deg === 0) return `${sign}${abs}`;
  return `${sign}${abs === 1 ? '' : abs}${deg === 2 ? 'x²' : 'x'}`;
}

function fmtSignedMonomial(coeff, deg) {
  if (coeff === 0) return '+ 0';
  const sign = coeff < 0 ? '- ' : '+ ';
  const abs = Math.abs(coeff);
  if (deg === 0) return `${sign}${abs}`;
  return `${sign}${abs === 1 ? '' : abs}${deg === 2 ? 'x²' : 'x'}`;
}

function extractLinearTerms(poly) {
  // Returns array of non-zero {coeff, deg} terms in descending degree order
  const out = [];
  if (poly.a !== 0) out.push({ coeff: poly.a, deg: 2 });
  if (poly.b !== 0) out.push({ coeff: poly.b, deg: 1 });
  if (poly.c !== 0) out.push({ coeff: poly.c, deg: 0 });
  if (out.length === 0) out.push({ coeff: 0, deg: 0 });
  return out;
}

/**
 * Decompose an arbitrary 4e/3e literal expression typed by the student
 * Supports:
 *  - Simple distributivity: 3(2x - 4), -2x(x + 5), -(x - 3)
 *  - Double distributivity: (2x - 3)(x + 5), (x + 4)²
 *  - Compound sums: 2(x + 3) - 3(2x - 1), (x + 2)(x - 1) + 3x
 *  - Pure reduction: 3x² + 5x - x² - 8x + 4
 */
export function decomposeExpression(raw) {
  const parsedFull = parsePolyExpression(raw);
  if (!parsedFull.ok) {
    return {
      ok: false,
      error: parsedFull.reason === 'empty'
        ? 'Tape une expression (ex. (2x - 3)(x + 5) ou -3(2x - 4)).'
        : 'Impossible de lire cette expression. Utilise uniquement x, x², +, -, parenthèses et nombres.'
    };
  }

  const norm = normalizeMathInput(raw);
  const finalPoly = parsedFull.poly;
  const finalStr = formatPoly(finalPoly);
  const addends = splitTopLevelAddends(norm);

  // Case A: Single double-distributivity product (A)(B)
  if (addends.length === 1) {
    const single = addends[0];
    // Match optional leading sign + (expr1)*(expr2) or (expr1)(expr2)
    const mDouble = single.match(/^([+-]?)\(([^()]+)\)\*?\(([^()]+)\)$/);
    if (mDouble) {
      const leadSign = mDouble[1] === '-' ? -1 : 1;
      const p1Res = parsePolyExpression(mDouble[2]);
      const p2Res = parsePolyExpression(mDouble[3]);
      if (p1Res.ok && p2Res.ok) {
        const p1 = leadSign === -1
          ? { a: -p1Res.poly.a, b: -p1Res.poly.b, c: -p1Res.poly.c }
          : p1Res.poly;
        const p2 = p2Res.poly;
        const leftTerms = extractLinearTerms(p1);
        const rightTerms = extractLinearTerms(p2);
        if (leftTerms.length === 2 && rightTerms.length === 2) {
          const products = [];
          for (const lt of leftTerms) {
            for (const rt of rightTerms) {
              const coeff = lt.coeff * rt.coeff;
              const deg = lt.deg + rt.deg;
              products.push({
                left: fmtMonomial(lt.coeff, lt.deg),
                right: fmtMonomial(rt.coeff, rt.deg),
                calc: `(${fmtMonomial(lt.coeff, lt.deg)}) × (${fmtMonomial(rt.coeff, rt.deg)})`,
                coeff,
                deg,
                result: fmtMonomial(coeff, deg)
              });
            }
          }
          return {
            ok: true,
            kind: 'double',
            inputClean: raw.trim(),
            leftTerms,
            rightTerms,
            products,
            finalPoly,
            finalStr
          };
        }
      }
    }

    // Match simple distributivity: k(expr) or -(expr)
    const mSimple = single.match(/^([+-]?(?:\d*(?:\.\d+)?)(?:x)?)\*?\(([^()]+)\)$/);
    if (mSimple) {
      const kRaw = mSimple[1] === '-' ? '-1' : (mSimple[1] === '+' || mSimple[1] === '') ? '1' : mSimple[1];
      const kRes = parsePolyExpression(kRaw);
      const innerRes = parsePolyExpression(mSimple[2]);
      if (kRes.ok && innerRes.ok) {
        const kTerm = extractLinearTerms(kRes.poly)[0];
        const innerTerms = extractLinearTerms(innerRes.poly);
        if (innerTerms.length >= 2) {
          const products = innerTerms.map((it) => {
            const coeff = kTerm.coeff * it.coeff;
            const deg = kTerm.deg + it.deg;
            return {
              left: fmtMonomial(kTerm.coeff, kTerm.deg),
              right: fmtMonomial(it.coeff, it.deg),
              calc: `(${fmtMonomial(kTerm.coeff, kTerm.deg)}) × (${fmtMonomial(it.coeff, it.deg)})`,
              coeff,
              deg,
              result: fmtMonomial(coeff, deg)
            };
          });
          return {
            ok: true,
            kind: 'simple',
            inputClean: raw.trim(),
            kTerm,
            innerTerms,
            products,
            finalPoly,
            finalStr
          };
        }
      }
    }
  }

  // Case B: Multi-block expression or pure reduction
  const blocks = addends.map((chunk) => {
    const r = parsePolyExpression(chunk);
    return {
      raw: chunk.replace(/\*/g, '×').replace(/\^2/g, '²'),
      poly: r.ok ? r.poly : { a: 0, b: 0, c: 0 },
      expanded: r.ok ? formatPoly(r.poly) : '0'
    };
  });

  // Collect individual terms for family grouping
  const x2Terms = [];
  const xTerms = [];
  const cTerms = [];
  blocks.forEach((bl) => {
    if (bl.poly.a !== 0) x2Terms.push(bl.poly.a);
    if (bl.poly.b !== 0) xTerms.push(bl.poly.b);
    if (bl.poly.c !== 0) cTerms.push(bl.poly.c);
  });

  return {
    ok: true,
    kind: parsedFull.hasParens ? 'compound' : 'reduce',
    inputClean: raw.trim(),
    blocks,
    groups: { x2Terms, xTerms, cTerms },
    finalPoly,
    finalStr
  };
}

export function parseNumericAnswer(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const s = raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/−|–/g, '-')
    .replace(/,/g, '.');
  if (!s) return null;
  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2) return null;
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (Number.isNaN(num) || Number.isNaN(den) || den === 0) return null;
    return { value: num / den, isFraction: true, num, den, text: s };
  }
  const val = Number(s);
  if (Number.isNaN(val)) return null;
  return { value: val, isFraction: false, text: s };
}

export function evaluateNumericAnswer(raw, expectedValue, tolerance = 0.05) {
  const parsed = parseNumericAnswer(raw);
  if (!parsed) {
    return { status: 'invalid', message: 'Entre un nombre (ex. 12, 4.5 ou 3/4).' };
  }
  if (Math.abs(parsed.value - expectedValue) <= tolerance) {
    return { status: 'correct', message: 'Exact.' };
  }
  if (Math.abs(parsed.value + expectedValue) <= tolerance && expectedValue !== 0) {
    return { status: 'close', message: 'La valeur absolue est bonne, vérifie juste le signe (+ ou -).' };
  }
  return { status: 'wrong', message: 'Pas encore ça. Consulte un indice pour voir la méthode.' };
}

export { fmtMonomial, fmtSignedMonomial };
