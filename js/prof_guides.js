// Deep Courses, "À quoi ça sert", Mental Math Tips, Mnemonics & Cheat-Sheets for all 7 Chapters

export const PROF_GUIDES = {
  algebre: {
    title: 'Calcul littéral : distributivité & réduction',
    shortHook: 'Comment piger (x − 2)(3x + 3) et ne plus jamais se planter de signe',
    whyUseful: [
      'En programmation et jeux vidéo : une seule formule avec x permet de calculer la trajectoire, les dégâts ou le prix pour 10 000 situations sans rien réécrire.',
      'Dans un tableur (Excel/Sheets), un devis ou en physique : on écrit une règle générale une fois pour toutes, puis on remplace x par la valeur voulue.',
      'C’est le langage de base du lycée et des sciences : savoir manipuler x, c’est comme savoir accorder des verbes.'
    ],
    concreteTitle: 'L’image concrète : calculer 18 × 23 de tête',
    concreteText:
      'Quand tu calcules 18 × 23 de tête, tu découpes naturellement : 18 = (20 − 2) et 23 = (20 + 3). Tu fais 4 petits produits (20×20 = 400, 20×3 = 60, −2×20 = −40, −2×3 = −6) puis tu regroupes : 400 + 60 − 40 − 6 = 414. Avec (x − 2)(3x + 3), c’est exactement le même geste — on laisse juste la lettre x à la place de 20.',
    secondImage:
      'Image des « 4 poignées de main » : dans (a + b)(c + d), chaque élément de la 1re parenthèse doit se multiplier avec chaque élément de la 2e → 2 × 2 = 4 produits, puis on rassemble les familles.',
    rules: [
      'Distributivité simple : k(a + b) = k×a + k×b. Le facteur devant multiplie TOUS les termes dedans.',
      'Double distributivité : (a + b)(c + d) = ac + ad + bc + bd (toujours 4 flèches).',
      'Réduction : on regroupe séparément les x², les x, et les nombres seuls. On n’additionne JAMAIS des x² avec des x.'
    ],
    tips: [
      {
        title: 'Le signe est collé à son nombre',
        text: 'Dans (2x − 3)(x − 5), lis les 4 termes comme : (+2x), (−3), (+x) et (−5). Ne laisse jamais le « − » orphelin.'
      },
      {
        title: 'Le « − » tout seul devant une parenthèse',
        text: '−(3x − 4) signifie (−1)×(3x − 4) : ça inverse TOUS les signes à l’intérieur → −3x + 4.'
      },
      {
        title: 'Astuce anti-erreur : vérifie avec x = 1',
        text: 'Si tu doutes de ton résultat, remplace x par 1 dans l’expression de départ et dans ta réponse : tu dois tomber sur le même nombre ! Ex : (1 − 2)(3×1 + 3) = (−1)×6 = −6, et 3(1)² − 3(1) − 6 = 3 − 3 − 6 = −6 ✓.'
      }
    ],
    tables: [
      {
        title: 'Récap : Identités remarquables (Cap Brevet)',
        headers: ['Forme factorisée', 'Forme développée', 'Exemple'],
        rows: [
          ['(a + b)²', 'a² + 2ab + b²', '(x + 3)² = x² + 6x + 9'],
          ['(a − b)²', 'a² − 2ab + b²', '(x − 5)² = x² − 10x + 25'],
          ['(a − b)(a + b)', 'a² − b²', '(x − 4)(x + 4) = x² − 16']
        ]
      }
    ],
    traps: [
      { bad: '(x + 3)² = x² + 9', good: '(x + 3)² = x² + 6x + 9 (ne pas oublier le double produit 2ab !)' },
      { bad: 'x × x = 2x', good: 'x × x = x²  |  x + x = 2x' },
      { bad: '3x² + 2x = 5x³', good: '3x² + 2x ne se réduit pas : on laisse tel quel.' }
    ],
    workedExample: {
      expr: '(x - 2)(3x + 3)',
      steps: [
        '1. Distribue x :  x × 3x = 3x²   et   x × (+3) = +3x',
        '2. Distribue −2 :  (−2) × 3x = −6x   et   (−2) × (+3) = −6',
        '3. Regroupe les x :  +3x − 6x = −3x',
        'Résultat :  3x² − 3x − 6   (Vérif avec x = 1 : −1×6 = −6 et 3−3−6 = −6 ✓)'
      ]
    },
    mindset: 'C’est un jeu d’adresse mentale à 3 règles fixes. Après quelques séries, ton cerveau enchaîne les 4 produits tout seul.'
  },

  nombres: {
    title: 'Fractions, Puissances & Calcul mental',
    shortHook: 'Parts de gâteau, zooms de puissance 10 et astuces de calcul mental',
    whyUseful: [
      'Fractions : recettes de cuisine, musique (noires, croches, doubles croches), rapports mécaniques/engrenages, partage de coûts.',
      'Puissances de 10 : informatique (Ko = 10³, Mo = 10⁶, Go = 10⁹), distances spatiales, taille d’un virus (10⁻⁷ m).',
      'PGCD / diviseurs : découper un espace ou répartir du matériel en lots parfaitement identiques sans chutes.'
    ],
    concreteTitle: 'L’image concrète : le gâteau & le zoom',
    concreteText:
      'Une fraction a/b, c’est un gâteau coupé en b parts égales dont tu prends a parts. Pour additionner 1/2 + 1/4, les parts n’ont pas la même taille : tu recoupes la moitié en deux quarts → 2/4 + 1/4 = 3/4. Pour les puissances de 10, pense aux crans de zoom : 10² × 10³ enchaîne 2 crans puis 3 crans = 10⁵.',
    secondImage:
      'Et pour les puissances négatives : 10⁻³ ce n’est PAS un nombre négatif ! C’est un zoom arrière : 1 / 10³ = 0,001.',
    rules: [
      'Additionner des fractions : même dénominateur obligatoire (puis on additionne uniquement les numérateurs).',
      'Multiplier des fractions : super simple, haut × haut et bas × bas (pas besoin de même dénominateur !).',
      'Puissances : 10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ  |  10ᵃ / 10ᵇ = 10ᵃ⁻ᵇ  |  (10ᵃ)ᵇ = 10ᵃˣᵇ.'
    ],
    tips: [
      {
        title: 'Astuce magique : le carré d’un nombre qui finit par 5 (ou ,5)',
        text: 'Pour 4,5² : prends le chiffre avant le 5 (4), multiplie-le par le nombre juste après (4 × 5 = 20), et colle « ,25 » → 20,25 ! Pareil : 2,5² → 2×3 = 6 → 6,25 ; 3,5² → 3×4 = 12 → 12,25 ; 7,5² → 7×8 = 56 → 56,25 !'
      },
      {
        title: 'Calculatrice : quand l’utiliser ?',
        text: 'Au collège (4e, 3e et Brevet), la calculatrice est autorisée ! Utilise ta tête pour les calculs simples et pour vérifier l’ordre de grandeur (ex. 4,5² doit être entre 4²=16 et 5²=25), et la calculatrice pour les racines carrées ou décimaux complexes.'
      },
      {
        title: 'Diviser par une fraction',
        text: 'Diviser par 2/3, c’est multiplier par son inverse 3/2 (on retourne la deuxième fraction).'
      }
    ],
    tables: [
      {
        title: 'Préfixes & Puissances de 10 (à connaître pour les sciences)',
        headers: ['Puissance', 'Valeur', 'Préfixe courant'],
        rows: [
          ['10⁹', '1 000 000 000', 'Giga (Go)'],
          ['10⁶', '1 000 000', 'Méga (Mo)'],
          ['10³', '1 000', 'Kilo (km, kg)'],
          ['10⁻²', '0,01', 'Centi (cm)'],
          ['10⁻³', '0,001', 'Milli (mm, ms)'],
          ['10⁻⁶', '0,000 001', 'Micro (µm)']
        ]
      }
    ],
    traps: [
      { bad: '1/2 + 1/3 = 2/5', good: 'On n’additionne JAMAIS les dénominateurs ! 1/2 + 1/3 = 3/6 + 2/6 = 5/6.' },
      { bad: '10⁻² = −100', good: '10⁻² = 1/100 = 0,01 (positif mais très petit !).' }
    ],
    workedExample: {
      expr: 'Calculer 4,5² sans calculatrice',
      steps: [
        '1. Le nombre avant « ,5 » est 4.',
        '2. On multiplie par l’entier suivant : 4 × 5 = 20.',
        '3. On colle « ,25 » à la fin → 4,5² = 20,25 !'
      ]
    },
    mindset: 'Quelques raccourcis de calcul mental suffisent pour ne plus jamais subir les chiffres.'
  },

  equations: {
    title: 'Équations & Inéquations',
    shortHook: 'Retrouver une inconnue comme une énigme d’équilibre',
    whyUseful: [
      'Comparer deux offres (ex. à partir de combien de séances un abonnement devient rentable par rapport au tarif à l’unité ?).',
      'Retrouver un prix caché, une durée ou une quantité manquante dans un budget ou un mélange.',
      'En physique, chimie, économie ou informatique : presque tous les problèmes reviennent à isoler une inconnue dans une formule.'
    ],
    concreteTitle: 'L’image concrète : le ticket de caisse effacé',
    concreteText:
      'Tu achètes 3 articles au même prix + 4 € de frais = 19 € (3x + 4 = 19). Pour retrouver le prix x, tu fais le film à l’envers : tu enlèves les 4 € (il reste 15 € pour les 3 articles), puis tu divises par 3 → x = 5 €.',
    secondImage:
      'Une équation est une balance : toute opération faite à gauche doit être faite à droite pour garder le « = » vrai.',
    rules: [
      'Priorité 1 : regrouper tous les x d’un côté, et tous les nombres seuls de l’autre.',
      'Priorité 2 : utiliser l’opération inverse (+ ↔ −, × ↔ ÷) pour isoler x.',
      'Équation produit nul : (A)(B) = 0  ⇔  A = 0  OU  B = 0 (un produit vaut 0 dès qu’un facteur vaut 0).'
    ],
    tips: [
      {
        title: 'Le super-pouvoir des équations : l’auto-vérification',
        text: 'Tu n’as jamais à deviner si tu as bon : remplace x par ta valeur dans l’équation de départ. Si gauche = droite, c’est 100 % juste.'
      },
      {
        title: 'Le piège des inéquations avec un nombre négatif',
        text: 'Si tu divises ou multiplies une inéquation par un nombre NÉGATIF (ex. −2x < 10), le sens du signe s’inverse : x > −5 !'
      }
    ],
    tables: [
      {
        title: 'Opérations inverses pour isoler x',
        headers: ['Ce qui gêne autour de x', 'Action des deux côtés', 'Exemple'],
        rows: [
          ['x + 7 = 12', '− 7', 'x = 5'],
          ['x − 4 = 9', '+ 4', 'x = 13'],
          ['3x = 18', '÷ 3', 'x = 6'],
          ['x / 5 = 4', '× 5', 'x = 20']
        ]
      }
    ],
    traps: [
      { bad: '3x = 12  ⇒  x = 12 − 3 = 9', good: '3x veut dire 3 × x, donc on DIVISE par 3 : x = 12 / 3 = 4.' },
      { bad: 'Développer (x − 3)(x + 2) = 0', good: 'Ne développe PAS ! En produit nul, lis directement x = 3 ou x = −2.' }
    ],
    workedExample: {
      expr: '5x − 3 = 2x + 12',
      steps: [
        '1. On enlève 2x des deux côtés :  3x − 3 = 12',
        '2. On ajoute 3 des deux côtés :  3x = 15',
        '3. On divise par 3 :  x = 5',
        'Vérif : 5×5 − 3 = 22  et  2×5 + 12 = 22 ✓'
      ]
    },
    mindset: 'Une équation, c’est un cadenas qu’on démonte dans l’ordre inverse du montage.'
  },

  fonctions: {
    title: 'Vitesses, Pourcentages & Fonctions',
    shortHook: 'Relier deux grandeurs qui varient ensemble',
    whyUseful: [
      'GPS & trajets : calculer l’heure d’arrivée, une vitesse moyenne ou la consommation sur une distance.',
      'Vie courante & argent : soldes, TVA, inflation, intérêts, comparaison de forfaits.',
      'Graphiques (météo, sport, finance, batterie) : lire d’un coup d’œil une tendance, un pic ou un croisement.'
    ],
    concreteTitle: 'L’image concrète : une machine entrée → sortie',
    concreteText:
      'Une fonction f(x) = 5x + 20 est une règle fixe : tu rentres un nombre x (ex. 4 séances), la machine multiplie par 5 puis ajoute 20, et sort f(4) = 40 €. Sur un graphique, b = 20 est le point de départ sur l’axe vertical, et a = 5 est la pente (de combien ça monte quand tu avances de 1).',
    secondImage:
      'Pour les pourcentages : « augmenter de 15 % » = garder 100 % + ajouter 15 % = 115 % = × 1,15. « Réduire de 20 % » = garder 80 % = × 0,80.',
    rules: [
      'Vitesse : v = d / t  ⇔  d = v × t  ⇔  t = d / v (toujours accorder les unités : km/h avec heures !).',
      'Image : on connaît x (axe horizontal), on calcule f(x) (axe vertical).',
      'Antécédent : on connaît le résultat y (axe vertical), on cherche x (axe horizontal).'
    ],
    tips: [
      {
        title: 'Mnémotechnique Image vs Antécédent',
        text: 'Antécédent commence par « A » comme « Avant » (le nombre de départ x). Image = le résultat après la fonction.'
      },
      {
        title: 'Convertir les minutes en heures sans erreur',
        text: '15 min = 0,25 h (un quart) · 20 min = 1/3 h · 30 min = 0,5 h · 45 min = 0,75 h. Attention : 1 h 30 = 1,5 h (et PAS 1,30 h !).'
      },
      {
        title: 'Passer de km/h à m/s',
        text: 'Divise par 3,6 ! Ex : 36 km/h = 10 m/s. Inversement, m/s × 3,6 = km/h.'
      }
    ],
    tables: [
      {
        title: 'Coefficients multiplicateurs (Pourcentages express)',
        headers: ['Variation', 'Calcul', 'Multiplier par'],
        rows: [
          ['+10 %', '1 + 0,10', '× 1,10'],
          ['+20 %', '1 + 0,20', '× 1,20'],
          ['−10 %', '1 − 0,10', '× 0,90'],
          ['−25 %', '1 − 0,25', '× 0,75'],
          ['−50 %', '1 − 0,50', '× 0,50 (moitié)']
        ]
      }
    ],
    traps: [
      { bad: '+20 % puis −20 % revient au prix de départ', good: 'FAUX ! 100 × 1,20 × 0,80 = 96 € (on perd 4 %). Les pourcentages ne s’additionnent pas.' },
      { bad: '1 h 30 = 1,3 h', good: '1 h 30 = 1,5 h (30 min = moitié d’une heure = 0,5).' }
    ],
    workedExample: {
      expr: '20 % de remise sur 250 €',
      steps: [
        '1. Réduire de 20 % = garder 80 % = × 0,80.',
        '2. Astuce mentale : 10 % de 250 = 25 €, donc 20 % = 50 €.',
        '3. 250 − 50 = 200 €.'
      ]
    },
    mindset: 'Une fois les 3 réflexes acquis (0,80 pour −20 %, minutes ÷ 60, antécédent = avant), tout roule.'
  },

  geometrie: {
    title: 'Pythagore, Thalès & Trigonométrie (Angles, sin, cos, tan)',
    shortHook: 'Comprendre enfin sin, cos, tan, CAH SOH TOA, cos 30° = sin 60° et les carrés',
    whyUseful: [
      'Jeux vidéo 3D & graphisme : chaque rotation de caméra, tir ou déplacement en diagonale utilise sin, cos et Pythagore des milliers de fois par seconde.',
      'Architecture, charpente & bricolage : vérifier un angle droit parfait (règle du 3-4-5), calculer une longueur de poutre ou une pente de toit/rampe.',
      'Navigation, aviation, GPS & topographie : calculer des distances et hauteurs inaccessibles (montagne, arbre, immeuble) juste avec un angle.'
    ],
    concreteTitle: 'C’est quoi sin, cos et tan concrètement ?',
    concreteText:
      'sin, cos et tan ne sont PAS des touches magiques ! Ce sont juste 3 divisions entre les côtés d’un triangle rectangle. Imagine un triangle rectangle avec un angle de 30° : qu’il fasse 10 cm ou 100 m de grand, le côté en face (Opposé) mesure TOUJOURS exactement la moitié de la grande diagonale (Hypoténuse) → donc sin(30°) = 0,5, tout le temps !',
    secondImage:
      'Pourquoi cos(30°) = sin(60°) ? Parce que dans un triangle rectangle, les deux angles aigus font toujours 90° ensemble (30° + 60° = 90°). Le côté ADJACENT à 30° est exactement le même segment que le côté OPPOSÉ à 60° ! « Co-sinus » veut littéralement dire « sinus de l’angle complémentaire » : cos(α) = sin(90° − α).',
    svgTrigDiagram: true,
    rules: [
      'Repérer les 3 côtés (toujours dans cet ordre) : 1) Hypoténuse = le plus grand côté (en face du 90°). 2) Opposé = en face de l’angle étudié. 3) Adjacent = le côté qui touche l’angle.',
      'Mnémotechnique CAH · SOH · TOA (« Casse-toi ! ») : Cos = Adj/Hyp · Sin = Opp/Hyp · Tan = Opp/Adj.',
      'Pythagore : Hyp² = côté₁² + côté₂² (on additionne pour trouver l’hypoténuse, on soustrait pour un petit côté).'
    ],
    tips: [
      {
        title: 'Mnémotechnique imbattable : la règle √0, √1, √2, √3, √4 sur 2',
        text: 'Pour sin(0°, 30°, 45°, 60°, 90°), écris simplement √0/2, √1/2, √2/2, √3/2, √4/2 ! Et pour cos, tu lis exactement la même ligne À L’ENVERS (de 90° vers 0°). C’est pour ça que cos(30°) = sin(60°) = √3/2 et cos(60°) = sin(30°) = 1/2 !'
      },
      {
        title: 'L’astuce des 5 doigts de la main gauche (toujours sur toi !)',
        text: 'Assigne 0° (auriculaire), 30° (annulaire), 45° (majeur), 60° (index), 90° (pouce). Plie le doigt de ton angle : sin = √(doigts EN BAS) / 2, et cos = √(doigts EN HAUT) / 2 ! Ex. plie 30° : 1 doigt en bas → sin 30° = √1/2 = 0,5 ; 3 doigts en haut → cos 30° = √3/2.'
      },
      {
        title: 'Comment calculer 4,5² + 6² pour Pythagore ?',
        text: 'Astuce « ,5 » : 4,5² → 4×5 = 20, on colle ,25 → 20,25 ! Puis 20,25 + 36 = 56,25. Et 56 = 7×8 → donc √56,25 = 7,5 ! (Et sinon : la calculatrice est 100 % normale et autorisée au collège pour les carrés et racines !)'
      },
      {
        title: 'Reconnaître la famille 3-4-5 en 2 secondes',
        text: 'Les triangles rectangles (3 ; 4 ; 5), (1,5 ; 2 ; 2,5), (4,5 ; 6 ; 7,5) et (6 ; 8 ; 10) sont tous des multiples de 3-4-5 !'
      }
    ],
    tables: [
      {
        title: 'Tableau récapitulatif des angles remarquables (sin, cos, tan)',
        headers: ['Angle', 'sin (↑)', 'cos (↓)', 'tan (sin/cos)'],
        rows: [
          ['0°', '√0/2 = 0', '√4/2 = 1', '0'],
          ['30°', '√1/2 = 0,5', '√3/2 ≈ 0,87', '≈ 0,58'],
          ['45°', '√2/2 ≈ 0,71', '√2/2 ≈ 0,71', '1'],
          ['60°', '√3/2 ≈ 0,87', '√1/2 = 0,5', '≈ 1,73'],
          ['90°', '√4/2 = 1', '√0/2 = 0', '—']
        ]
      },
      {
        title: 'Carrés parfaits utiles (de tête pour Pythagore)',
        headers: ['n', 'n²', 'n (suite)', 'n² (suite)'],
        rows: [
          ['1 à 5', '1 · 4 · 9 · 16 · 25', '11', '121'],
          ['6', '36', '12', '144'],
          ['7', '49', '13', '169'],
          ['8', '64', '14', '196'],
          ['9', '81', '15', '225'],
          ['10', '100', '2,5 / 3,5 / 4,5', '6,25 / 12,25 / 20,25']
        ]
      }
    ],
    traps: [
      { bad: 'Calculatrice en mode Radians (RAD)', good: 'Vérifie toujours que ta calculatrice affiche « DEG » (degrés) avant de faire sin, cos ou tan !' },
      { bad: 'Oublier la racine carrée à la fin de Pythagore', good: 'c² = 25 ne veut pas dire c = 25, mais c = √25 = 5 !' },
      { bad: 'cos(angle) > 1', good: 'Impossible ! sin et cos sont TOUJOURS entre 0 et 1 (car l’hypoténuse est le plus grand côté).' }
    ],
    workedExample: {
      expr: 'Angle 30°, Hypoténuse = 6 m → trouver le côté Opposé',
      steps: [
        '1. On a l’Hypoténuse (H) et on cherche l’Opposé (O) → dans CAH SOH TOA, c’est SOH (sin) !',
        '2. sin(30°) = Opposé / 6',
        '3. On sait que sin(30°) = 0,5 → Opposé = 6 × 0,5 = 3 m.'
      ]
    },
    mindset: 'CAH SOH TOA + les 5 doigts : une fois ces deux astuces en poche, la trigonométrie devient l’un des chapitres les plus faciles du Brevet.'
  },

  espace: {
    title: 'Transformations & Volumes (k, k², k³)',
    shortHook: 'Pourquoi doubler une pizza donne 4 fois plus à manger',
    whyUseful: [
      'Impression 3D, modélisme, plans d’architecte et maquettes à l’échelle.',
      'Calculer la quantité de béton, de terre, de peinture (aire) ou de liquide dans un réservoir (volume en litres).',
      'Comprendre pourquoi les petits animaux (fourmis) supportent des poids énormes par rapport à leur taille : la force suit la surface (k²) mais le poids suit le volume (k³) !'
    ],
    concreteTitle: 'L’image concrète : la pizza et le cube doublés',
    concreteText:
      'Si tu doubles le diamètre d’une pizza (×2), tu ne manges pas 2 fois plus : tu manges 4 fois plus (2² = 4), parce qu’elle grandit dans 2 directions (largeur et hauteur). Pour une boîte en 3D dont tu doubles longueur, largeur et hauteur, le volume est multiplié par 2 × 2 × 2 = 8 (2³ = 8) !',
    secondImage:
      'Pour les volumes : presque tous les solides droits (cube, pavé, prisme, cylindre) suivent la même règle : Aire de la base × hauteur. Et les solides « pointus » (pyramide, cône) valent exactement 1/3 de la même formule !',
    rules: [
      'Effet d’un agrandissement/réduction de rapport k : Longueurs × k · Aires × k² · Volumes × k³.',
      'Solides droits (prisme, cylindre) : V = Aire(base) × hauteur.',
      'Solides pointus (pyramide, cône) : V = (Aire(base) × hauteur) ÷ 3.'
    ],
    tips: [
      {
        title: 'Mnémotechnique « Droit vs Pointu »',
        text: 'Tout ce qui est droit = Base × h. Tout ce qui finit en pointe (pyramide, cône) = tu divises par 3 !'
      },
      {
        title: 'Passer des cm³ ou m³ aux Litres',
        text: 'Retiens juste 2 repères concrets : 1 litre = 1 dm³ = 1 000 cm³ (une brique de lait) ; et 1 m³ = 1 000 litres (une grosse cuve).'
      }
    ],
    tables: [
      {
        title: 'Formulaire des volumes (4e → Brevet)',
        headers: ['Solide', 'Formule du volume', 'Repère'],
        rows: [
          ['Pavé droit', 'L × l × h', 'Base rectangle × h'],
          ['Prisme droit', 'Aire(base) × h', 'Ex. base triangle = (b×h)/2'],
          ['Cylindre', 'π × r² × h', 'Base disque (πr²) × h'],
          ['Pyramide / Cône', '(Aire(base) × h) ÷ 3', 'Solide pointu → ÷ 3'],
          ['Boule (sphère)', '(4/3) × π × r³', 'Cap Brevet (3e)']
        ]
      }
    ],
    traps: [
      { bad: 'Multiplier l’aire par k au lieu de k²', good: 'Aire = en m² (exposant 2) → on multiplie par k². Volume = en m³ (exposant 3) → k³ !' },
      { bad: 'Confondre rayon r et diamètre d dans πr²', good: 'Divise toujours le diamètre par 2 avant d’utiliser r !' }
    ],
    workedExample: {
      expr: 'Cylindre de rayon 10 cm, hauteur 20 cm → volume en litres',
      steps: [
        '1. V = π × r² × h ≈ 3,14 × 10² × 20 = 3,14 × 100 × 20 = 6 280 cm³.',
        '2. Comme 1 000 cm³ = 1 L, on divise par 1 000 → 6,3 L.'
      ]
    },
    mindset: 'Regarde l’unité (m, m², m³) : l’exposant te souffle directement si tu dois utiliser k, k² ou k³.'
  },

  stats: {
    title: 'Statistiques & Probabilités',
    shortHook: 'Lire les chiffres sans se faire piéger et évaluer ses chances',
    whyUseful: [
      'Esprit critique dans la vie réelle : comprendre pourquoi un « salaire moyen » ou une « note moyenne » peut être trompeur dans les médias.',
      'Sport, jeux vidéo & météo : analyser sa régularité (étendue/médiane) et évaluer les risques (probabilités).',
      'Base de la data science et de l’intelligence artificielle.'
    ],
    concreteTitle: 'L’image concrète : le piège de la moyenne',
    concreteText:
      'Imagine 4 personnes qui gagnent 2 000 € et 1 milliardaire dans la même pièce : le salaire MOYEN explose et ne représente personne. La MÉDIANE (celle du milieu une fois rangée dans l’ordre) reste à 2 000 € : elle décrit la vraie réalité du groupe.',
    secondImage:
      'En probabilités, tout se résume à compter proprement : P = (nombre de cas favorables) ÷ (nombre total de cas). Un résultat est toujours entre 0 (impossible) et 1 (certain), ou entre 0 % et 100 %.',
    rules: [
      'Moyenne = somme de toutes les valeurs ÷ nombre de valeurs.',
      'Médiane = valeur centrale APRÈS avoir rangé la série dans l’ordre croissant.',
      'Étendue = valeur maximum − valeur minimum. Probabilité contraire : P(non A) = 1 − P(A).'
    ],
    tips: [
      {
        title: 'Médiane quand il y a un nombre PAIR de valeurs',
        text: 'S’il y a 6 valeurs rangées, il n’y a pas une seule valeur centrale : on prend la moyenne entre la 3e et la 4e valeur !'
      },
      {
        title: 'Vérification express en probabilités',
        text: 'Si tu trouves une probabilité de 1,4 ou −0,2, c’est forcément une erreur : une proba est TOUJOURS entre 0 et 1.'
      }
    ],
    tables: [
      {
        title: 'Les 3 indicateurs statistiques en un coup d’œil',
        headers: ['Indicateur', 'Comment le trouver', 'Ce qu’il mesure'],
        rows: [
          ['Moyenne', 'Somme ÷ effectif total', 'Le partage équitable'],
          ['Médiane', 'Ranger → prendre le milieu', 'Le vrai centre (insensible aux extrêmes)'],
          ['Étendue', 'Max − Min', 'La dispersion / régularité']
        ]
      }
    ],
    traps: [
      { bad: 'Prendre le nombre du milieu sans trier la liste', good: 'TOUJOURS trier par ordre croissant avant de chercher la médiane !' },
      { bad: 'Croire qu’après 5 « Pile », « Face » a plus de chances de tomber', good: 'Une pièce n’a pas de mémoire : au lancer suivant, c’est toujours 1/2 (50 %).' }
    ],
    workedExample: {
      expr: 'Série : 18 ; 10 ; 14 ; 20 ; 12',
      steps: [
        '1. On trie : 10 ; 12 ; 14 ; 18 ; 20.',
        '2. Médiane (3e valeur) = 14 · Étendue = 20 − 10 = 10.',
        '3. Moyenne = (10+12+14+18+20) ÷ 5 = 74 ÷ 5 = 14,8.'
      ]
    },
    mindset: 'C’est le chapitre où la méthode compte plus que le calcul : trier, compter, vérifier que la proba est entre 0 et 1.'
  }
};

// Reusable clean SVG diagram showing Hypoténuse, Opposé, Adjacent & Complementary angles 30° / 60°
export function renderTrigCheatSheetSvg() {
  return `
    <svg class="trig-sheet-svg" viewBox="0 0 340 165" aria-label="Schéma Hypoténuse, Opposé, Adjacent et angles 30° / 60°">
      <!-- Right triangle -->
      <polygon points="44,132 270,132 270,32" fill="#3B82F6" fill-opacity="0.11" stroke="#60A5FA" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Right angle box -->
      <polyline points="256,132 256,118 270,118" fill="none" stroke="#949BA8" stroke-width="1.6"/>
      <!-- 30° angle arc at left -->
      <path d="M 80 132 A 36 36 0 0 0 77 117" fill="none" stroke="#22C55E" stroke-width="2.4"/>
      <text x="88" y="125" fill="#4ADE80" font-size="12" font-family="JetBrains Mono" font-weight="700">30°</text>
      <!-- 60° angle arc at top -->
      <path d="M 270 60 A 28 28 0 0 1 245 43" fill="none" stroke="#F59E0B" stroke-width="2.4"/>
      <text x="234" y="69" fill="#FCD34D" font-size="12" font-family="JetBrains Mono" font-weight="700">60°</text>
      <!-- Side labels relative to 30° -->
      <text x="142" y="68" text-anchor="middle" fill="#F4F4F6" font-size="11.5" font-family="Inter" font-weight="700" transform="rotate(-24 142 68)">HYPOTÉNUSE (le plus grand)</text>
      <text x="157" y="151" text-anchor="middle" fill="#38BDF8" font-size="11.5" font-family="Inter" font-weight="700">ADJACENT à 30° (= Opposé à 60°)</text>
      <text x="278" y="86" fill="#C084FC" font-size="11" font-family="Inter" font-weight="700">OPP.</text>
      <text x="278" y="99" fill="#C084FC" font-size="10" font-family="Inter">à 30°</text>
      <text x="278" y="112" fill="#FCD34D" font-size="9.5" font-family="Inter">(= Adj 60°)</text>
    </svg>
  `;
}
