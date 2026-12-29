// "Hacks & Super-pouvoirs Maths" (Hook/Wow factor) + "00 · Les Bases" (Zero-judgment foundation review)

export const MATH_HACKS = [
  {
    tag: 'Dehors · Thalès',
    title: 'Mesurer la hauteur d’un building ou d’un arbre sans mètre',
    wow: 'Un bâton de 1 m + son ombre au soleil suffisent pour mesurer la tour Eiffel ou un immeuble de 40 m.',
    how: 'Plante un bâton de 1 m verticalement et mesure son ombre (ex. 1,5 m). Mesure ensuite l’ombre du building en pas (ex. 45 m). Divise l’ombre du building par celle du bâton : 45 ÷ 1,5 = 30 m de haut !',
    bonus: 'Technique bûcheron (même sans soleil) : tiens un bâton vertical à bout de bras, recule jusqu’à ce qu’il cache exactement l’immeuble de bas en haut, puis tourne le bâton à 90° à l’horizontale. L’endroit où pointe le bout du bâton au sol = la hauteur exacte de l’immeuble !'
  },
  {
    tag: 'Pourcentages · Magique',
    title: 'Le hack interdit des pourcentages : x % de y = y % de x',
    wow: 'Combien fait 8 % de 50 ? Pas besoin de calculette : c’est pareil que 50 % de 8 = 4 !',
    how: 'Parce que (x/100) × y = (y/100) × x, tu peux TOUJOURS inverser les deux nombres quand c’est plus facile dans l’autre sens !',
    examples: [
      '16 % de 25  =  25 % de 16  =  un quart de 16  =  4',
      '12 % de 50  =  50 % de 12  =  la moitié de 12  =  6',
      '18 % de 50  =  50 % de 18  =  9',
      '40 % de 25  =  25 % de 40  =  10'
    ]
  },
  {
    tag: 'Chez soi · Aires & Volumes',
    title: 'Calculer l’espace d’une chambre (et si un meuble passe en diagonale)',
    wow: 'Une chambre standard de 3,5 m × 4 m contient 35 000 litres d’air — et Pythagore te dit si un bureau ou une télé passe.',
    how: 'Sol (aire en m²) = Longueur × largeur. Volume d’air (en m³) = Aire × hauteur sous plafond (× 1 000 pour avoir les litres). Et la plus grande longueur possible dans la pièce, c’est la diagonale : √(L² + l²).',
    bonus: 'Astuce télé / écran : une télé « 55 pouces » se mesure en diagonale (1 pouce ≈ 2,54 cm → 140 cm de diagonale). Grâce à Pythagore, ça fait environ 122 cm de large sur 68 cm de haut.'
  },
  {
    tag: 'Météo · Vitesse',
    title: 'Savoir à quelle distance exacte tombe un éclair',
    wow: 'Compte les secondes entre l’éclair et le tonnerre, puis divise par 3 : tu as la distance en kilomètres !',
    how: 'La lumière arrive instantanément (300 000 km/s), mais le son voyage à 340 m/s, soit environ 1 km toutes les 3 secondes. Si tu comptes 6 secondes → l’orage est à 6 ÷ 3 = 2 km.',
    bonus: 'Si tu comptes moins de 3 secondes, l’impact est à moins d’1 km : il est temps de rentrer !'
  },
  {
    tag: 'Calcul mental · Bluffant',
    title: 'Multiplier n’importe quel nombre de 2 chiffres par 11 en 1 seconde',
    wow: '35 × 11 = 385 · 42 × 11 = 462 · 63 × 11 = 693 — sans poser l’opération !',
    how: 'Écarte les deux chiffres (3 _ 5) et glisse leur somme (3 + 5 = 8) pile au milieu → 385 ! Si la somme dépasse 9 (ex. 75 × 11 : 7 + 5 = 12), tu gardes le 2 au milieu et tu ajoutes la retenue +1 au chiffre de gauche → 825.',
    examples: [
      '26 × 11 → 2 (2+6) 6 = 286',
      '53 × 11 → 5 (5+3) 3 = 583',
      '84 × 11 → 8 (12) 4 → 924'
    ]
  },
  {
    tag: 'Puissances · Vertige',
    title: 'Plier une feuille de papier 42 fois atteint la Lune',
    wow: 'Une feuille fait 0,1 mm d’épaisseur. Pliée 42 fois sur elle-même, elle dépasse 384 000 km !',
    how: 'À chaque pli, l’épaisseur double (× 2) : après 10 plis c’est × 1 024 (10 cm), après 20 plis c’est × 1 million (100 m), après 42 plis c’est 0,1 mm × 2⁴² ≈ 440 000 km ! C’est la puissance folle des exposants (croissance exponentielle).',
    bonus: 'Pareil en finances avec la « règle de 72 » : divise 72 par le taux d’intérêt annuel (ex. 6 %) → tu sais en combien d’années une somme double (72 ÷ 6 = 12 ans).'
  },
  {
    tag: 'Divisibilité · Scanner',
    title: 'Savoir en 2 secondes si un énorme nombre se divise par 3, 4 ou 9',
    wow: 'Est-ce que 471 se divise par 3 ? Additionne ses chiffres : 4 + 7 + 1 = 12 (table de 3) → OUI !',
    how: 'Par 3 : somme des chiffres dans la table de 3. Par 9 : somme des chiffres dans la table de 9 (ex. 7 821 → 7+8+2+1 = 18 → OUI). Par 4 : regarde juste les 2 derniers chiffres (ex. 5 316 → 16 se divise par 4 → OUI).',
    bonus: 'Ultra pratique pour simplifier n’importe quelle fraction en un clin d’œil !'
  }
];

export const BASES_MODULES = [
  {
    num: 'B1',
    title: 'Priorités de calcul (dans quel ordre calculer ?)',
    summary: 'En maths, on ne lit pas toujours bêtement de gauche à droite : il y a un ordre de priorité fixe.',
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
// INTERACTIVE MINI-SIMULATORS FOR HACKS VIEW (Building Shadow + Room Space)
// ============================================================================
export function mountBuildingHack(container) {
  let stickShadow = 1.5;
  let buildingShadow = 36;

  function draw() {
    const height = buildingShadow / stickShadow;
    const floors = Math.max(1, Math.round(height / 3));

    container.innerHTML = `
      <div class="hack-sim-box">
        <div class="prof-section-lbl" style="color:#4ADE80">Simulateur live · Mesure un building par son ombre</div>
        <svg class="lab-svg" viewBox="0 0 320 132">
          <!-- Sun -->
          <circle cx="34" cy="24" r="10" fill="#F59E0B" opacity="0.85"/>
          <!-- Ground -->
          <line x1="16" y1="108" x2="306" y2="108" stroke="#334155" stroke-width="2"/>
          <!-- Building -->
          <rect x="76" y="24" width="38" height="84" rx="2" fill="#1E293B" stroke="#60A5FA" stroke-width="2"/>
          <!-- Windows -->
          <rect x="84" y="34" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
          <rect x="98" y="34" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
          <rect x="84" y="50" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
          <rect x="98" y="50" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
          <rect x="84" y="66" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
          <rect x="98" y="66" width="8" height="8" fill="#60A5FA" opacity="0.5"/>
          <!-- Building sun ray & shadow -->
          <line x1="114" y1="24" x2="210" y2="108" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="114" y1="108" x2="210" y2="108" stroke="#38BDF8" stroke-width="4"/>
          <text x="162" y="123" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono">Ombre : ${buildingShadow} m</text>
          <text x="69" y="68" text-anchor="end" fill="#4ADE80" font-size="12" font-family="JetBrains Mono" font-weight="700">${height.toFixed(1)} m</text>
          <!-- 1m stick -->
          <line x1="246" y1="84" x2="246" y2="108" stroke="#F4F4F6" stroke-width="3"/>
          <line x1="246" y1="84" x2="286" y2="108" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="246" y1="108" x2="286" y2="108" stroke="#F59E0B" stroke-width="3.5"/>
          <text x="242" y="96" text-anchor="end" fill="#F4F4F6" font-size="9.5" font-family="JetBrains Mono">1m</text>
          <text x="268" y="123" text-anchor="middle" fill="#FCD34D" font-size="10" font-family="JetBrains Mono">${stickShadow.toFixed(1)} m</text>
        </svg>

        <div class="slider-group">
          <label><span>Ombre du bâton de 1 m</span><strong class="mono txt-amber">${stickShadow.toFixed(1)} m</strong></label>
          <input type="range" id="sim-stick" min="0.5" max="3" step="0.5" value="${stickShadow}" />
        </div>
        <div class="slider-group">
          <label><span>Ombre du building au sol</span><strong class="mono txt-cyan">${buildingShadow} m</strong></label>
          <input type="range" id="sim-bldg" min="10" max="90" step="2" value="${buildingShadow}" />
        </div>
        <div class="final-result-bar" style="padding-top:6px">
          <span class="mono muted">${buildingShadow} ÷ ${stickShadow.toFixed(1)} =</span>
          <span class="mono txt-green" style="font-size:17px; font-weight:800">${height.toFixed(1)} m</span>
          <span class="muted" style="font-size:12px">(≈ ${floors} étages)</span>
        </div>
      </div>
    `;

    container.querySelector('#sim-stick').addEventListener('input', (e) => { stickShadow = Number(e.target.value); draw(); });
    container.querySelector('#sim-bldg').addEventListener('input', (e) => { buildingShadow = Number(e.target.value); draw(); });
  }
  draw();
}

export function mountRoomHack(container) {
  let L = 4.0;
  let l = 3.5;
  let h = 2.5;

  function draw() {
    const perim = 2 * (L + l);
    const area = L * l;
    const vol = area * h;
    const diag = Math.hypot(L, l);
    const liters = Math.round(vol * 1000);

    container.innerHTML = `
      <div class="hack-sim-box">
        <div class="prof-section-lbl" style="color:var(--accent-light)">Simulateur live · Calcule une chambre (m, m², m³ &amp; diagonale)</div>
        <div class="room-metrics">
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
        </div>
        <div class="slider-group">
          <label><span>Longueur L</span><strong class="mono">${L.toFixed(1)} m</strong></label>
          <input type="range" id="rm-L" min="2" max="8" step="0.5" value="${L}" />
        </div>
        <div class="slider-group">
          <label><span>Largeur l</span><strong class="mono">${l.toFixed(1)} m</strong></label>
          <input type="range" id="rm-l" min="2" max="6" step="0.5" value="${l}" />
        </div>
        <div class="slider-group">
          <label><span>Hauteur plafond h</span><strong class="mono">${h.toFixed(1)} m</strong></label>
          <input type="range" id="rm-h" min="2" max="4" step="0.1" value="${h}" />
        </div>
      </div>
    `;

    container.querySelector('#rm-L').addEventListener('input', (e) => { L = Number(e.target.value); draw(); });
    container.querySelector('#rm-l').addEventListener('input', (e) => { l = Number(e.target.value); draw(); });
    container.querySelector('#rm-h').addEventListener('input', (e) => { h = Number(e.target.value); draw(); });
  }
  draw();
}
