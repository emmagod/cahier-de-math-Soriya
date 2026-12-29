// "Hacks & Cas concrets" (Real-world visual cases + interactive simulators)
// + "00 · Les Bases" (Zero-judgment foundation review)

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
    title: 'Périmètre (m) vs Aire (m²) vs Volume (m³) — Exemple d’une chambre',
    summary: 'La confusion n°1 au collège, réglée définitivement avec une chambre de 4 m sur 3 m (hauteur 2,5 m) :',
    points: [
      'Périmètre (en m) = la longueur des PLINTHES qui font le tour des murs → 4 + 3 + 4 + 3 = 14 m.',
      'Aire (en m²) = la surface de PARQUET / SOL à recouvrir → 4 × 3 = 12 m².',
      'Volume (en m³) = tout l’AIR contenu dans la pièce → 4 × 3 × 2,5 = 30 m³ (soit 30 000 litres !).'
    ],
    example: 'Tour = m (on additionne) · Surface = m² (2 dimensions) · Espace = m³ (3 dimensions).'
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
        <div><strong>C’est quoi les pouces (") ?</strong> C’est l’unité américaine/anglaise (<em>inch</em>, autrefois la largeur d’un pouce). Exactement <strong>1 pouce = 2,54 cm</strong>. En vélo, 20" ou 26" indique le <strong>diamètre</strong> total de la roue (pas le rayon !).</div>
        <div><strong>C’est quoi π (Pi ≈ 3,14) ?</strong> Prends <em>n’importe quel cercle</em> (une pièce, un BMX 20", un VTT 26", la Terre) : si tu déroules son contour par terre sur un tour complet, la trace mesure <strong>TOUJOURS 3,14159… fois son diamètre</strong>. C’est ce rapport magique fixe qu’on appelle <strong>π</strong>.</div>
        <div><strong>Pourquoi l’aire vaut π × r² ?</strong> Si tu découpes la roue en fines parts de pizza et que tu les ranges tête-bêche, elles forment un rectangle de hauteur <strong>r</strong> et de largeur la moitié du tour (<strong>π × r</strong>) → aire = <strong>r × π × r = π × r²</strong> !</div>
      </div>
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
}

export function mountRoomHack(container) {
  let L = 4.0;
  let l = 3.5;
  let h = 2.5;

  container.innerHTML = `
    <div class="hack-sim-box">
      <div style="display:flex; justify-content:space-between; align-items:center">
        <span class="hack-tag">Cas concret #5 · m, m², m³</span>
        <span class="mono muted" style="font-size:11.5px">Espace d’une pièce</span>
      </div>
      <h3 class="hack-title">Calculer sa chambre : plinthes, sol, volume d’air &amp; diagonale</h3>
      <div class="room-metrics" data-room-metrics></div>
      <div class="slider-group">
        <label><span>Longueur L</span><strong class="mono" data-rm-L></strong></label>
        <input type="range" id="rm-L" min="2" max="8" step="0.1" value="${L}" />
      </div>
      <div class="slider-group">
        <label><span>Largeur l</span><strong class="mono" data-rm-l></strong></label>
        <input type="range" id="rm-l" min="2" max="6" step="0.1" value="${l}" />
      </div>
      <div class="slider-group">
        <label><span>Hauteur plafond h</span><strong class="mono" data-rm-h></strong></label>
        <input type="range" id="rm-h" min="2" max="4" step="0.1" value="${h}" />
      </div>
    </div>
  `;

  const metricsEl = container.querySelector('[data-room-metrics]');
  const lOut = container.querySelector('[data-rm-L]');
  const wOut = container.querySelector('[data-rm-l]');
  const hOut = container.querySelector('[data-rm-h]');

  function update() {
    const perim = 2 * (L + l);
    const area = L * l;
    const vol = area * h;
    const diag = Math.hypot(L, l);
    const liters = Math.round(vol * 1000);

    lOut.textContent = `${L.toFixed(1)} m`;
    wOut.textContent = `${l.toFixed(1)} m`;
    hOut.textContent = `${h.toFixed(1)} m`;

    metricsEl.innerHTML = `
      <div class="rm-tile">
        <span class="rm-lbl">Plinthes (Périmètre)</span>
        <span class="mono rm-val">${perim.toFixed(1)} m</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Sol (Aire)</span>
        <span class="mono rm-val txt-accent">${area.toFixed(1)} m²</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Air (Volume)</span>
        <span class="mono rm-val txt-cyan">${vol.toFixed(1)} m³</span>
        <span class="rm-sub">${liters.toLocaleString('fr-FR')} litres</span>
      </div>
      <div class="rm-tile">
        <span class="rm-lbl">Diagonale max</span>
        <span class="mono rm-val txt-green">${diag.toFixed(2)} m</span>
        <span class="rm-sub">Pythagore √(L²+l²)</span>
      </div>
    `;
  }

  container.querySelector('#rm-L').addEventListener('input', (e) => { L = Number(e.target.value); update(); });
  container.querySelector('#rm-l').addEventListener('input', (e) => { l = Number(e.target.value); update(); });
  container.querySelector('#rm-h').addEventListener('input', (e) => { h = Number(e.target.value); update(); });
  update();
}
