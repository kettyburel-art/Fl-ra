// ============================
// FLŌRA — Recettes de tous les jours
// Des plats simples, à partager à deux. Nouveaux numéros à partir de 201 :
// ne pas réutiliser ceux des anciennes recettes (flora_recettes_anciennes.js).
// tags : sg sans gluten, sl sans lactose, vg végétarien
// À charger AVANT app.js. Pas de backticks.
// ============================
const RECETTES = [
  {
    id: 201, cat: 'dejeuner', premium: false,
    emoji: '🍝', nom: 'Pâtes carbonara',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'La vraie, sans crème, avec une salade verte à côté pour l\'équilibre.',
    ingredients: [
      '200 g de spaghetti',
      '120 g de lardons',
      '2 œufs',
      '50 g de parmesan râpé',
      'Poivre',
      '1/2 salade verte',
      '1 c. à s. d\'huile d\'olive',
      '1 c. à c. de vinaigre'
    ],
    etapes: [
      'Fais cuire les spaghetti. Garde un petit verre d\'eau de cuisson avant de les égoutter.',
      'Pendant ce temps, fais dorer les lardons à sec dans une poêle.',
      'Bats les œufs avec le parmesan et beaucoup de poivre.',
      'Hors du feu, mélange les pâtes bien chaudes, les lardons et les œufs. Ajoute un peu d\'eau de cuisson jusqu\'à ce que la sauce soit crémeuse.',
      'Sers avec la salade, assaisonnée d\'huile et de vinaigre.'
    ],
    conseil: 'Coupe bien le feu avant d\'ajouter les œufs, sinon ils tournent en omelette.'
  },
  {
    id: 202, cat: 'dejeuner', premium: false,
    emoji: '🍝', nom: 'Spaghetti bolognaise',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Le classique qui plaît à tout le monde. Les carottes se fondent dans la sauce.',
    ingredients: [
      '200 g de spaghetti',
      '250 g de bœuf haché',
      '400 g de tomates concassées',
      '1 oignon',
      '1 carotte',
      '1 gousse d\'ail',
      '1 c. à s. d\'huile d\'olive',
      '1 c. à c. d\'origan',
      '30 g de parmesan râpé'
    ],
    etapes: [
      'Coupe l\'oignon et la carotte en tout petits dés. Fais-les revenir 5 minutes dans l\'huile.',
      'Ajoute la viande et l\'ail. Fais cuire jusqu\'à ce que la viande soit bien brune.',
      'Verse les tomates et l\'origan, sale, puis laisse mijoter 20 minutes à feu doux.',
      'Fais cuire les spaghetti et sers avec la sauce et le parmesan.'
    ],
    conseil: 'Double la sauce : elle se congèle très bien pour un soir sans énergie.'
  },
  {
    id: 203, cat: 'diner', premium: false,
    emoji: '🍝', nom: 'Lasagnes au bœuf',
    temps: '1 h 10', portion: '4 portions', diff: 'Facile, un peu long',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Un peu plus long, mais il y en a pour deux jours.',
    ingredients: [
      '9 feuilles de lasagnes',
      '400 g de bœuf haché',
      '700 g de coulis de tomate',
      '1 oignon',
      '2 carottes',
      '40 g de beurre',
      '40 g de farine',
      '500 ml de lait',
      '100 g d\'emmental râpé',
      '1 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Fais revenir l\'oignon et les carottes en petits dés dans l\'huile, puis la viande jusqu\'à ce qu\'elle soit bien cuite. Ajoute le coulis et laisse mijoter 15 minutes.',
      'Pour la béchamel, fais fondre le beurre, ajoute la farine, remue 1 minute, puis verse le lait petit à petit en fouettant jusqu\'à ce que ça épaississe.',
      'Dans un plat, alterne sauce tomate, béchamel et feuilles de lasagnes. Termine par la béchamel et l\'emmental.',
      'Enfourne 35 minutes à 180 °C.'
    ],
    conseil: 'Pas le courage pour la béchamel ? Prends-la toute faite en brique.'
  },
  {
    id: 204, cat: 'dejeuner', premium: false,
    emoji: '🍝', nom: 'Pâtes au saumon et citron',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { omega3: '++', proteines: '++' },
    benefices: 'Crémeux et rapide, prêt le temps que les pâtes cuisent.',
    ingredients: [
      '200 g de tagliatelles',
      '2 pavés de saumon',
      '15 cl de crème fraîche',
      '1/2 citron',
      '2 poignées d\'épinards',
      '1 c. à s. d\'huile d\'olive',
      'Poivre'
    ],
    etapes: [
      'Fais cuire les pâtes.',
      'Fais cuire le saumon 4 minutes de chaque côté dans l\'huile, puis émiette-le.',
      'Baisse le feu, ajoute les épinards, la crème et le jus du citron. Remue 2 minutes.',
      'Mélange avec les pâtes et poivre.'
    ]
  },
  {
    id: 205, cat: 'dejeuner', premium: false,
    emoji: '🍝', nom: 'Pâtes au thon et à la tomate',
    temps: '15 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++', omega3: '+' },
    benefices: 'Tout sort du placard. Le plat de secours quand le frigo est vide.',
    ingredients: [
      '200 g de penne',
      '1 boîte de thon au naturel',
      '400 g de tomates concassées',
      '1 oignon',
      '1 gousse d\'ail',
      '10 olives noires',
      '1 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Fais cuire les pâtes.',
      'Fais revenir l\'oignon et l\'ail hachés 4 minutes dans l\'huile.',
      'Ajoute les tomates et laisse mijoter 8 minutes.',
      'Ajoute le thon égoutté et les olives, réchauffe 1 minute, puis mélange avec les pâtes.'
    ]
  },
  {
    id: 206, cat: 'diner', premium: false,
    emoji: '🧀', nom: 'Gratin de pâtes jambon-brocoli',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++', vitC: '++' },
    benefices: 'Gratiné, fondant, et le brocoli passe tout seul.',
    ingredients: [
      '200 g de coquillettes',
      '2 tranches de jambon',
      '1/2 brocoli',
      '20 cl de crème liquide',
      '80 g d\'emmental râpé',
      'Noix de muscade'
    ],
    etapes: [
      'Fais cuire les pâtes. Ajoute le brocoli en petits morceaux 5 minutes avant la fin.',
      'Égoutte, puis mélange avec le jambon en morceaux, la crème, la moitié du fromage et un peu de muscade.',
      'Verse dans un plat, ajoute le reste du fromage et enfourne 15 minutes à 200 °C.'
    ]
  },
  {
    id: 207, cat: 'dejeuner', premium: false,
    emoji: '🍝', nom: 'Pâtes poulet-pesto',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Du poulet doré, du pesto et des tomates qui éclatent.',
    ingredients: [
      '200 g de penne',
      '2 blancs de poulet',
      '3 c. à s. de pesto',
      '200 g de tomates cerises',
      '1 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Fais cuire les pâtes.',
      'Coupe le poulet en morceaux et fais-le dorer 8 minutes dans l\'huile, jusqu\'à ce qu\'il ne soit plus rose au centre.',
      'Ajoute les tomates coupées en deux, 3 minutes.',
      'Hors du feu, ajoute les pâtes et le pesto, puis mélange.'
    ]
  },
  {
    id: 208, cat: 'dejeuner', premium: false,
    emoji: '🍤', nom: 'Linguine aux crevettes et à l\'ail',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'De l\'ail, du citron, une pointe de piment.',
    ingredients: [
      '200 g de linguine',
      '250 g de crevettes décortiquées',
      '2 gousses d\'ail',
      '1/2 citron',
      '2 c. à s. d\'huile d\'olive',
      '1 pincée de piment',
      '1/2 bouquet de persil',
      '1 courgette'
    ],
    etapes: [
      'Fais cuire les pâtes et garde un petit verre d\'eau de cuisson.',
      'Fais dorer la courgette en petits dés 5 minutes dans l\'huile.',
      'Ajoute les crevettes, l\'ail haché et le piment. Fais cuire 3 à 4 minutes, jusqu\'à ce que les crevettes soient bien roses.',
      'Ajoute les pâtes, le jus de citron, un peu d\'eau de cuisson et le persil.'
    ]
  },
  {
    id: 209, cat: 'dejeuner', premium: false,
    emoji: '🍛', nom: 'Gambas curry-coco et riz',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Doux, parfumé, avec plein de sauce pour le riz.',
    ingredients: [
      '300 g de gambas décortiquées',
      '200 ml de lait de coco',
      '1 poivron rouge',
      '1 oignon',
      '2 c. à c. de curry en poudre',
      '1 gousse d\'ail',
      '1 c. à s. d\'huile',
      '150 g de riz basmati',
      '1/2 citron vert'
    ],
    etapes: [
      'Lance la cuisson du riz.',
      'Fais revenir l\'oignon et le poivron en lamelles 6 minutes dans l\'huile. Ajoute l\'ail et le curry, remue 30 secondes.',
      'Verse le lait de coco, sale et laisse mijoter 5 minutes.',
      'Ajoute les gambas et fais cuire 4 à 5 minutes, jusqu\'à ce qu\'elles soient roses.',
      'Termine par le jus de citron vert et sers avec le riz.'
    ]
  },
  {
    id: 210, cat: 'diner', premium: false,
    emoji: '🍛', nom: 'Poulet tikka express et riz',
    temps: '30 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg'],
    nutri: { proteines: '++' },
    benefices: 'Un indien maison, doux et crémeux.',
    ingredients: [
      '2 blancs de poulet',
      '1 yaourt nature',
      '1 c. à s. de garam masala',
      '200 g de coulis de tomate',
      '10 cl de crème liquide',
      '1 oignon',
      '1 gousse d\'ail',
      '1 c. à s. d\'huile',
      '150 g de riz basmati'
    ],
    etapes: [
      'Coupe le poulet en morceaux et mélange-le au yaourt et à la moitié des épices.',
      'Lance la cuisson du riz.',
      'Fais dorer l\'oignon dans l\'huile, ajoute le poulet et fais cuire 8 minutes.',
      'Ajoute l\'ail, le reste des épices et le coulis. Laisse mijoter 10 minutes, puis verse la crème.',
      'Vérifie que le poulet n\'est plus rose au centre et sers avec le riz.'
    ]
  },
  {
    id: 211, cat: 'diner', premium: false,
    emoji: '🍛', nom: 'Colombo de poulet',
    temps: '50 min', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Un plat complet dans une seule cocotte.',
    ingredients: [
      '4 hauts de cuisse de poulet',
      '2 c. à s. de colombo en poudre',
      '2 pommes de terre',
      '1 courgette',
      '1 oignon',
      '2 gousses d\'ail',
      '1/2 citron vert',
      '1 c. à s. d\'huile',
      '150 g de riz'
    ],
    etapes: [
      'Fais dorer le poulet dans l\'huile, 5 minutes de chaque côté. Ajoute l\'oignon, l\'ail et le colombo, puis remue 1 minute.',
      'Ajoute les pommes de terre en morceaux et de l\'eau à mi-hauteur. Sale, couvre et laisse mijoter 20 minutes.',
      'Ajoute la courgette et laisse cuire encore 15 minutes. Lance le riz.',
      'Vérifie que le poulet est bien cuit jusqu\'à l\'os. Ajoute le citron vert et sers.'
    ]
  },
  {
    id: 212, cat: 'dejeuner', premium: false,
    emoji: '🍚', nom: 'Riz cantonais maison',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Parfait pour finir un reste de riz.',
    ingredients: [
      '150 g de riz',
      '2 œufs',
      '2 tranches de jambon',
      '150 g de petits pois surgelés',
      '1 carotte',
      '1 oignon',
      '2 c. à s. de sauce soja',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Fais cuire le riz et égoutte-le bien.',
      'Bats les œufs, fais-en une omelette fine et coupe-la en lanières.',
      'Dans la même poêle, fais revenir l\'oignon, la carotte en petits dés et les petits pois 6 minutes dans l\'huile.',
      'Ajoute le riz, le jambon en dés et la sauce soja. Fais sauter 3 minutes, puis ajoute l\'omelette.'
    ],
    conseil: 'Avec un reste de riz, sors-le du frigo au dernier moment et réchauffe-le bien fumant.'
  },
  {
    id: 213, cat: 'dejeuner', premium: false,
    emoji: '🍗', nom: 'Poulet teriyaki, riz et brocoli',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++', vitC: '++' },
    benefices: 'Laqué, sucré-salé, comme au restaurant japonais.',
    ingredients: [
      '2 blancs de poulet',
      '4 c. à s. de sauce soja',
      '2 c. à s. de miel',
      '1 gousse d\'ail',
      '1 brocoli',
      '150 g de riz',
      '1 c. à s. de graines de sésame',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Lance le riz. Fais cuire le brocoli 6 minutes à la vapeur ou à l\'eau.',
      'Coupe le poulet en morceaux et fais-le dorer 7 minutes dans l\'huile.',
      'Mélange la sauce soja, le miel et l\'ail, puis verse sur le poulet. Laisse réduire 3 minutes, jusqu\'à ce que ça brille.',
      'Vérifie que le poulet n\'est plus rose au centre. Sers sur le riz avec le brocoli et le sésame.'
    ]
  },
  {
    id: 214, cat: 'dejeuner', premium: false,
    emoji: '🥩', nom: 'Bœuf aux oignons et riz',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Comme chez le traiteur, en 20 minutes.',
    ingredients: [
      '300 g de bœuf à fondue ou de rumsteck',
      '2 oignons',
      '1 poivron',
      '3 c. à s. de sauce soja',
      '1 c. à c. de miel',
      '1 c. à c. de fécule de maïs',
      '1 c. à s. d\'huile',
      '150 g de riz'
    ],
    etapes: [
      'Lance le riz. Coupe le bœuf en fines lamelles et mélange-le à la sauce soja, au miel et à la fécule.',
      'Fais sauter les oignons et le poivron en lamelles 6 minutes à feu vif dans l\'huile. Mets-les de côté.',
      'Saisis le bœuf 2 à 3 minutes à feu très vif.',
      'Remets les légumes avec 3 cuillères à soupe d\'eau, remue 1 minute et sers sur le riz.'
    ]
  },
  {
    id: 215, cat: 'diner', premium: false,
    emoji: '🌶️', nom: 'Chili con carne',
    temps: '40 min', portion: '4 portions', diff: 'Facile',
    tags: ['sg', 'sl'],
    nutri: { fer: '+++', magnesium: '+', proteines: '++' },
    benefices: 'Encore meilleur le lendemain.',
    ingredients: [
      '400 g de bœuf haché',
      '1 grande boîte de haricots rouges',
      '400 g de tomates concassées',
      '1 petite boîte de maïs',
      '1 oignon',
      '1 poivron',
      '2 c. à c. de cumin',
      '1 c. à c. de paprika',
      '1 pincée de piment',
      '1 c. à s. d\'huile',
      '300 g de riz'
    ],
    etapes: [
      'Fais revenir l\'oignon et le poivron 5 minutes dans l\'huile. Ajoute la viande et fais-la bien cuire.',
      'Ajoute les épices, les tomates et un petit verre d\'eau. Laisse mijoter 20 minutes.',
      'Ajoute les haricots rincés et le maïs, encore 10 minutes.',
      'Sers avec le riz.'
    ],
    conseil: 'Le reste se mange dans des tortillas avec un peu de fromage.'
  },
  {
    id: 216, cat: 'diner', premium: false,
    emoji: '🥘', nom: 'Riz façon paella',
    temps: '40 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Tout cuit dans la même poêle, on pose et on se sert.',
    ingredients: [
      '2 hauts de cuisse de poulet désossés',
      '150 g de crevettes décortiquées',
      '150 g de riz rond',
      '1 poivron rouge',
      '100 g de petits pois surgelés',
      '1 oignon',
      '1 c. à c. de curcuma',
      '1 c. à c. de paprika',
      '1/2 citron',
      '1 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Coupe le poulet en morceaux et fais-le dorer 6 minutes dans l\'huile, avec l\'oignon et le poivron.',
      'Ajoute le riz et les épices, remue 1 minute. Verse 45 cl d\'eau chaude et sale.',
      'Laisse cuire 18 minutes à feu doux sans remuer.',
      'Ajoute les crevettes et les petits pois, couvre et laisse cuire encore 5 minutes. Vérifie que le poulet est bien cuit et les crevettes roses. Sers avec du citron.'
    ]
  },
  {
    id: 217, cat: 'dejeuner', premium: false,
    emoji: '🍜', nom: 'Pad thaï aux crevettes',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Sucré, salé, croquant. À manger bien chaud.',
    ingredients: [
      '150 g de nouilles de riz',
      '200 g de crevettes décortiquées',
      '2 œufs',
      '100 g de pousses de soja',
      '2 c. à s. de sauce nuoc-mâm',
      '1 c. à s. de sauce soja',
      '1 c. à s. de sucre',
      '1 citron vert',
      '2 c. à s. de cacahuètes',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Trempe les nouilles dans l\'eau chaude le temps indiqué sur le paquet.',
      'Mélange le nuoc-mâm, la sauce soja, le sucre et le jus d\'un demi-citron vert.',
      'Fais cuire les crevettes 3 minutes dans l\'huile. Pousse-les sur le côté, casse les œufs et brouille-les jusqu\'à ce qu\'ils soient pris.',
      'Ajoute les nouilles, les pousses de soja et la sauce. Fais sauter 3 minutes à feu vif.',
      'Sers avec les cacahuètes concassées et le reste du citron vert.'
    ]
  },
  {
    id: 218, cat: 'diner', premium: false,
    emoji: '🍖', nom: 'Porc au caramel et riz',
    temps: '45 min', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Fondant et brillant, un vrai plat de traiteur.',
    ingredients: [
      '400 g d\'échine de porc',
      '3 c. à s. de sucre',
      '2 c. à s. de sauce nuoc-mâm',
      '1 oignon',
      '2 gousses d\'ail',
      '2 carottes',
      '150 g de riz',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Coupe le porc en dés et fais-le dorer dans l\'huile avec l\'oignon. Mets-le de côté.',
      'Dans la même poêle, fais fondre le sucre avec 2 cuillères à soupe d\'eau, jusqu\'à ce qu\'il soit ambré.',
      'Recule-toi un peu et verse doucement un verre d\'eau chaude : ça éclabousse. Ajoute le nuoc-mâm, l\'ail, le porc et les carottes en rondelles.',
      'Laisse mijoter 25 minutes à feu doux. Sers avec le riz.'
    ]
  },
  {
    id: 219, cat: 'diner', premium: false,
    emoji: '🍗', nom: 'Poulet yassa et riz',
    temps: '50 min', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Du citron, beaucoup d\'oignons confits, et c\'est tout.',
    ingredients: [
      '4 hauts de cuisse de poulet',
      '4 oignons',
      '2 citrons',
      '1 c. à s. de moutarde',
      '2 gousses d\'ail',
      '2 c. à s. d\'huile',
      '1 carotte',
      '150 g de riz'
    ],
    etapes: [
      'Mélange le poulet, le jus des citrons, la moutarde et l\'ail. Laisse mariner au frigo si tu as le temps.',
      'Fais dorer le poulet dans l\'huile, 5 minutes de chaque côté. Mets-le de côté.',
      'Fais fondre les oignons émincés 10 minutes dans la même cocotte.',
      'Remets le poulet et la marinade, la carotte en rondelles et un verre d\'eau. Laisse bouillir puis mijoter 30 minutes à couvert.',
      'Vérifie que le poulet est bien cuit jusqu\'à l\'os et sers avec le riz.'
    ]
  },
  {
    id: 220, cat: 'diner', premium: false,
    emoji: '🍔', nom: 'Burger maison et frites au four',
    temps: '40 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Meilleur qu\'au fast-food, et les frites cuisent toutes seules.',
    ingredients: [
      '2 pains à burger',
      '2 steaks hachés',
      '2 tranches de cheddar',
      '1 tomate',
      '2 feuilles de salade',
      '1/2 oignon',
      '4 pommes de terre',
      '1 c. à s. d\'huile',
      '2 c. à s. de ketchup'
    ],
    etapes: [
      'Coupe les pommes de terre en frites, mélange-les à l\'huile et enfourne 30 minutes à 210 °C. À l\'air fryer, compte environ 20 minutes à 190 °C.',
      'Fais cuire les steaks à la poêle, bien à cœur. Pose le cheddar dessus la dernière minute.',
      'Passe les pains 2 minutes au four.',
      'Monte les burgers avec la salade, la tomate, l\'oignon et le ketchup.'
    ]
  },
  {
    id: 221, cat: 'diner', premium: false,
    emoji: '🌯', nom: 'Fajitas au poulet',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++', vitC: '++' },
    benefices: 'Tout au milieu de la table, chacun garnit la sienne.',
    ingredients: [
      '6 tortillas de blé',
      '2 blancs de poulet',
      '2 poivrons',
      '1 oignon',
      '1 c. à c. de paprika',
      '1 c. à c. de cumin',
      '1 avocat',
      '60 g d\'emmental râpé',
      '4 c. à s. de crème fraîche',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Coupe le poulet, les poivrons et l\'oignon en lamelles.',
      'Fais dorer le poulet 6 minutes dans l\'huile avec les épices. Ajoute les légumes et fais cuire encore 8 minutes.',
      'Vérifie que le poulet n\'est plus rose au centre.',
      'Réchauffe les tortillas et garnis-les avec l\'avocat, le fromage et la crème.'
    ]
  },
  {
    id: 222, cat: 'diner', premium: false,
    emoji: '🌮', nom: 'Tacos au bœuf',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Croquant et rapide, à manger avec les doigts.',
    ingredients: [
      '6 coquilles à tacos',
      '250 g de bœuf haché',
      '1 oignon',
      '4 c. à s. de coulis de tomate',
      '1 c. à c. de cumin',
      '1 c. à c. de paprika',
      '1 petite boîte de maïs',
      '1 tomate',
      '4 feuilles de salade',
      '60 g de cheddar râpé',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Fais revenir l\'oignon dans l\'huile, puis la viande avec les épices jusqu\'à ce qu\'elle soit bien cuite.',
      'Ajoute le coulis et le maïs, 5 minutes à feu doux.',
      'Passe les coquilles 3 minutes au four.',
      'Garnis avec la viande, la salade, la tomate en dés et le cheddar.'
    ]
  },
  {
    id: 223, cat: 'diner', premium: false,
    emoji: '🍕', nom: 'Pizza maison jambon-champignons',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '+' },
    benefices: 'La pâte toute prête fait gagner du temps, le reste est à ton goût.',
    ingredients: [
      '1 pâte à pizza',
      '6 c. à s. de coulis de tomate',
      '2 tranches de jambon',
      '6 champignons',
      '1 boule de mozzarella',
      '1 c. à c. d\'origan',
      '1/2 salade verte'
    ],
    etapes: [
      'Préchauffe le four à 220 °C. Étale la pâte sur une plaque.',
      'Étale le coulis, puis répartis le jambon, les champignons en lamelles et la mozzarella bien égouttée. Ajoute l\'origan.',
      'Enfourne 12 à 15 minutes, jusqu\'à ce que les bords soient dorés.',
      'Sers avec la salade.'
    ],
    conseil: 'Fais une moitié à ton goût et l\'autre au goût de ton invité.'
  },
  {
    id: 224, cat: 'diner', premium: false,
    emoji: '🥙', nom: 'Kebab maison au poulet',
    temps: '30 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Avec sa sauce blanche, sans sortir de la maison.',
    ingredients: [
      '2 pains pita',
      '2 blancs de poulet',
      '1 c. à c. de cumin',
      '1 c. à c. de paprika',
      '1 yaourt à la grecque',
      '1 gousse d\'ail',
      '1/2 citron',
      '1 tomate',
      '1/2 oignon rouge',
      '4 feuilles de salade',
      '1 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Coupe le poulet en fines lamelles et mélange-le à l\'huile, au cumin et au paprika.',
      'Fais-le griller 8 à 10 minutes à feu vif, jusqu\'à ce qu\'il ne soit plus rose au centre.',
      'Pour la sauce blanche, mélange le yaourt, l\'ail écrasé, le jus de citron et du sel.',
      'Réchauffe les pitas et garnis-les avec le poulet, les crudités et la sauce.'
    ]
  },
  {
    id: 225, cat: 'diner', premium: false,
    emoji: '🍗', nom: 'Poulet croustillant et potatoes',
    temps: '45 min', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Des nuggets maison, au four ou à l\'air fryer.',
    ingredients: [
      '2 blancs de poulet',
      '1 œuf',
      '80 g de corn flakes',
      '4 pommes de terre',
      '1 c. à c. de paprika',
      '2 c. à s. d\'huile',
      '2 carottes',
      '2 c. à s. de ketchup'
    ],
    etapes: [
      'Coupe les pommes de terre en quartiers, mélange-les à l\'huile et au paprika, puis enfourne à 200 °C.',
      'Coupe le poulet en morceaux. Trempe-les dans l\'œuf battu, puis dans les corn flakes écrasés.',
      'Après 15 minutes, ajoute le poulet au four pour 18 à 20 minutes, jusqu\'à ce qu\'il ne soit plus rose au centre.',
      'Sers avec des bâtonnets de carotte et le ketchup.'
    ],
    conseil: 'Lave-toi les mains et la planche après le poulet cru, avant de couper les carottes.'
  },
  {
    id: 226, cat: 'dejeuner', premium: false,
    emoji: '🌯', nom: 'Wraps poulet-crudités',
    temps: '15 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Se prépare vite et s\'emporte facilement.',
    ingredients: [
      '4 tortillas de blé',
      '2 blancs de poulet',
      '1 tomate',
      '1 carotte',
      '4 feuilles de salade',
      '4 c. à s. de fromage ail et fines herbes',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Coupe le poulet en lamelles et fais-le dorer 8 minutes dans l\'huile, jusqu\'à ce qu\'il ne soit plus rose au centre.',
      'Tartine les tortillas de fromage.',
      'Ajoute la salade, la tomate, la carotte râpée et le poulet.',
      'Roule bien serré et coupe en deux.'
    ],
    conseil: 'Avec un reste de poulet rôti, c\'est prêt en 5 minutes.'
  },
  {
    id: 227, cat: 'diner', premium: false,
    emoji: '🥔', nom: 'Hachis parmentier',
    temps: '50 min', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Le plat réconfortant par excellence.',
    ingredients: [
      '1 kg de pommes de terre',
      '400 g de bœuf haché',
      '1 oignon',
      '2 carottes',
      '2 c. à s. de concentré de tomate',
      '15 cl de lait',
      '30 g de beurre',
      '60 g d\'emmental râpé',
      '1 c. à s. d\'huile',
      '1/2 salade verte'
    ],
    etapes: [
      'Fais cuire les pommes de terre en morceaux 20 minutes à l\'eau salée. Écrase-les avec le lait et le beurre.',
      'Fais revenir l\'oignon et les carottes râpées dans l\'huile, puis la viande jusqu\'à ce qu\'elle soit bien cuite. Ajoute le concentré et un peu d\'eau.',
      'Mets la viande dans un plat, la purée par-dessus, puis le fromage.',
      'Enfourne 15 minutes à 200 °C et sers avec la salade.'
    ]
  },
  {
    id: 228, cat: 'diner', premium: false,
    emoji: '🍗', nom: 'Poulet rôti et pommes de terre',
    temps: '1 h 30', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Le four fait tout, et les restes servent le lendemain.',
    ingredients: [
      '1 poulet entier',
      '1 kg de pommes de terre',
      '4 carottes',
      '2 oignons',
      '4 gousses d\'ail',
      '2 c. à s. d\'huile d\'olive',
      '1 c. à c. de thym'
    ],
    etapes: [
      'Préchauffe le four à 200 °C. Coupe les légumes en morceaux et mets-les dans un grand plat.',
      'Pose le poulet au milieu. Ajoute l\'ail, l\'huile, le thym et du sel.',
      'Enfourne 1 h 15 pour un poulet de 1,4 kg. Arrose-le de son jus de temps en temps.',
      'Pique la cuisse : le jus doit être clair, sans rose. Sinon, prolonge la cuisson.'
    ],
    conseil: 'Avec les restes : wraps, riz sauté ou pâtes.'
  },
  {
    id: 229, cat: 'dejeuner', premium: false,
    emoji: '🥩', nom: 'Steak haché, purée et haricots verts',
    temps: '30 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Simple, et ça marche toujours.',
    ingredients: [
      '2 steaks hachés',
      '500 g de pommes de terre',
      '300 g de haricots verts surgelés',
      '10 cl de lait',
      '20 g de beurre',
      '1 gousse d\'ail'
    ],
    etapes: [
      'Fais cuire les pommes de terre en morceaux 18 minutes à l\'eau salée.',
      'Fais cuire les haricots verts comme indiqué sur le paquet, puis ajoute l\'ail et une noisette de beurre.',
      'Écrase les pommes de terre avec le lait et le reste du beurre.',
      'Fais cuire les steaks à la poêle, bien à cœur, et sers.'
    ]
  },
  {
    id: 230, cat: 'diner', premium: false,
    emoji: '🍝', nom: 'Boulettes sauce tomate et semoule',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Des boulettes moelleuses qui mijotent dans la sauce.',
    ingredients: [
      '300 g de bœuf haché',
      '1 œuf',
      '3 c. à s. de chapelure',
      '1 oignon',
      '400 g de tomates concassées',
      '1 courgette',
      '1 c. à c. de cumin',
      '1 c. à s. d\'huile d\'olive',
      '150 g de semoule'
    ],
    etapes: [
      'Mélange la viande, l\'œuf, la chapelure, le cumin et la moitié de l\'oignon haché. Forme des boulettes.',
      'Fais-les dorer 5 minutes dans l\'huile avec le reste de l\'oignon.',
      'Ajoute la courgette en dés et les tomates. Laisse mijoter 20 minutes, jusqu\'à ce que les boulettes soient cuites à cœur.',
      'Prépare la semoule comme indiqué sur le paquet et sers.'
    ]
  },
  {
    id: 231, cat: 'diner', premium: false,
    emoji: '🌭', nom: 'Saucisses-lentilles',
    temps: '40 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { fer: '+++', magnesium: '+', proteines: '++' },
    benefices: 'Un plat de bistrot, complet et pas cher.',
    ingredients: [
      '2 saucisses de Toulouse',
      '150 g de lentilles vertes',
      '2 carottes',
      '1 oignon',
      '1 gousse d\'ail',
      '1 c. à c. de thym',
      '1 c. à s. de moutarde',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Fais dorer les saucisses 5 minutes dans l\'huile. Mets-les de côté.',
      'Dans la même cocotte, fais revenir l\'oignon et les carottes en rondelles.',
      'Ajoute les lentilles rincées, l\'ail, le thym et 60 cl d\'eau. Laisse mijoter 15 minutes.',
      'Remets les saucisses et laisse cuire encore 15 minutes, jusqu\'à ce qu\'elles soient cuites à cœur. Sale à la fin et sers avec la moutarde.'
    ],
    conseil: 'En boîte, les lentilles sont déjà cuites : compte 15 minutes avec les saucisses.'
  },
  {
    id: 232, cat: 'diner', premium: false,
    emoji: '🍲', nom: 'Blanquette de poulet',
    temps: '45 min', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Plus rapide que la version au veau, tout aussi douce.',
    ingredients: [
      '2 blancs de poulet',
      '3 carottes',
      '150 g de champignons',
      '1 oignon',
      '30 g de beurre',
      '2 c. à s. de farine',
      '10 cl de crème liquide',
      '1/2 citron',
      '150 g de riz'
    ],
    etapes: [
      'Coupe le poulet en morceaux. Mets-le dans une casserole avec les carottes en rondelles et l\'oignon, couvre d\'eau salée et laisse mijoter 20 minutes.',
      'Ajoute les champignons, encore 5 minutes. Garde 40 cl de bouillon et lance le riz.',
      'Fais fondre le beurre, ajoute la farine, puis le bouillon petit à petit en fouettant.',
      'Ajoute la crème, un peu de citron, le poulet et les légumes. Réchauffe doucement et sers avec le riz.'
    ]
  },
  {
    id: 233, cat: 'diner', premium: false,
    emoji: '🧀', nom: 'Tartiflette et salade verte',
    temps: '55 min', portion: '3 portions', diff: 'Facile, un peu long',
    tags: ['sg'],
    nutri: { proteines: '+' },
    benefices: 'Le plat d\'hiver à partager. La salade allège l\'ensemble.',
    ingredients: [
      '800 g de pommes de terre',
      '1/2 reblochon',
      '150 g de lardons',
      '2 oignons',
      '10 cl de crème fraîche',
      '1/2 salade verte',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Fais cuire les pommes de terre 20 minutes à l\'eau, puis coupe-les en rondelles.',
      'Fais revenir les oignons et les lardons 8 minutes.',
      'Dans un plat, alterne pommes de terre, oignons, lardons et crème.',
      'Pose le reblochon coupé en deux, croûte vers le haut, et enfourne 20 minutes à 200 °C.',
      'Sers avec une grosse salade.'
    ]
  },
  {
    id: 234, cat: 'dejeuner', premium: false,
    emoji: '🐟', nom: 'Poisson pané maison et riz',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Croustillant dehors, fondant dedans.',
    ingredients: [
      '2 filets de cabillaud',
      '1 œuf',
      '5 c. à s. de chapelure',
      '2 c. à s. de farine',
      '2 c. à s. d\'huile',
      '1 citron',
      '200 g de petits pois surgelés',
      '150 g de riz'
    ],
    etapes: [
      'Lance le riz et les petits pois.',
      'Passe le poisson dans la farine, puis dans l\'œuf battu, puis dans la chapelure.',
      'Fais-le dorer 4 minutes de chaque côté dans l\'huile. La chair doit se détacher facilement.',
      'Sers avec du citron.'
    ]
  },
  {
    id: 235, cat: 'dejeuner', premium: false,
    emoji: '🐟', nom: 'Saumon au four, riz et haricots verts',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'sl'],
    nutri: { omega3: '+++', proteines: '++' },
    benefices: 'Presque rien à faire : tout cuit pendant que tu te poses.',
    ingredients: [
      '2 pavés de saumon',
      '1 citron',
      '1 c. à s. d\'huile d\'olive',
      '300 g de haricots verts surgelés',
      '150 g de riz',
      '1 c. à s. de miel'
    ],
    etapes: [
      'Préchauffe le four à 200 °C et lance le riz.',
      'Pose le saumon dans un plat avec l\'huile, le miel, un peu de jus de citron et du sel.',
      'Enfourne 12 à 15 minutes. Pendant ce temps, fais cuire les haricots verts.',
      'Sers avec le reste du citron.'
    ]
  },
  {
    id: 236, cat: 'diner', premium: false,
    emoji: '🦪', nom: 'Moules-frites',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg'],
    nutri: { fer: '+++', proteines: '++' },
    benefices: 'L\'ambiance bord de mer à la maison.',
    ingredients: [
      '1,5 kg de moules',
      '1 oignon',
      '20 g de beurre',
      '1 verre de vin blanc',
      '1/2 bouquet de persil',
      '500 g de frites surgelées',
      '5 cl de crème liquide'
    ],
    etapes: [
      'Lance les frites au four ou à l\'air fryer, comme indiqué sur le paquet.',
      'Rince les moules. Jette celles qui sont cassées ou qui restent ouvertes quand tu les tapotes.',
      'Fais fondre l\'oignon dans le beurre, ajoute le vin et porte à ébullition.',
      'Ajoute les moules, couvre et fais cuire 5 minutes à feu vif, jusqu\'à ce qu\'elles s\'ouvrent. Jette celles qui restent fermées.',
      'Ajoute la crème et le persil, puis sers.'
    ],
    conseil: 'Le vin se remplace très bien par un verre d\'eau et un peu de citron.'
  },
  {
    id: 237, cat: 'dejeuner', premium: false,
    emoji: '🍄', nom: 'Escalopes à la crème et aux champignons',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Une poêle, une sauce, et des pâtes pour ne rien perdre.',
    ingredients: [
      '2 escalopes de dinde',
      '250 g de champignons',
      '1 oignon',
      '15 cl de crème liquide',
      '1 c. à c. de moutarde',
      '20 g de beurre',
      '200 g de tagliatelles'
    ],
    etapes: [
      'Fais cuire les pâtes.',
      'Fais dorer les escalopes dans le beurre, 4 à 5 minutes de chaque côté, jusqu\'à ce qu\'elles soient cuites à cœur. Mets-les de côté.',
      'Fais revenir l\'oignon et les champignons 6 minutes.',
      'Ajoute la crème et la moutarde, remets la viande 2 minutes et sers.'
    ]
  },
  {
    id: 238, cat: 'diner', premium: false,
    emoji: '🍲', nom: 'Couscous poulet-merguez',
    temps: '55 min', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sl'],
    nutri: { proteines: '++', fer: '+' },
    benefices: 'Pour un jour où on a le temps, avec des restes garantis.',
    ingredients: [
      '4 hauts de cuisse de poulet',
      '4 merguez',
      '4 carottes',
      '2 courgettes',
      '2 navets',
      '1 oignon',
      '1 boîte de pois chiches',
      '2 c. à s. de concentré de tomate',
      '1 c. à s. de ras el hanout',
      '2 c. à s. d\'huile d\'olive',
      '300 g de semoule'
    ],
    etapes: [
      'Fais dorer le poulet et l\'oignon dans l\'huile. Ajoute les épices et le concentré de tomate.',
      'Ajoute les carottes et les navets, couvre d\'eau, sale et laisse mijoter 25 minutes.',
      'Ajoute les courgettes et les pois chiches rincés, encore 15 minutes. Vérifie que le poulet est cuit jusqu\'à l\'os.',
      'Fais griller les merguez à part, bien à cœur. Prépare la semoule et sers.'
    ]
  },
  {
    id: 239, cat: 'diner', premium: false,
    emoji: '🥧', nom: 'Quiche lorraine et salade',
    temps: '50 min', portion: '4 portions', diff: 'Facile, un peu long',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Se mange chaude ou froide, donc parfaite pour deux jours.',
    ingredients: [
      '1 pâte brisée',
      '200 g de lardons',
      '3 œufs',
      '20 cl de crème liquide',
      '10 cl de lait',
      '60 g d\'emmental râpé',
      '1/2 salade verte',
      '1 tomate'
    ],
    etapes: [
      'Préchauffe le four à 180 °C. Mets la pâte dans un moule et pique le fond.',
      'Fais dorer les lardons à la poêle et répartis-les sur la pâte.',
      'Bats les œufs avec la crème et le lait, poivre, puis verse dessus. Ajoute le fromage.',
      'Enfourne 35 minutes et sers avec la salade et la tomate.'
    ]
  },
  {
    id: 240, cat: 'diner', premium: false,
    emoji: '🍗', nom: 'Poulet basquaise',
    temps: '50 min', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++', vitC: '+++' },
    benefices: 'Du poulet qui mijote dans les poivrons et la tomate.',
    ingredients: [
      '4 hauts de cuisse de poulet',
      '2 poivrons',
      '1 oignon',
      '400 g de tomates concassées',
      '2 gousses d\'ail',
      '1 c. à c. de thym',
      '1 c. à s. d\'huile d\'olive',
      '150 g de riz'
    ],
    etapes: [
      'Fais dorer le poulet dans l\'huile, 5 minutes de chaque côté. Mets-le de côté.',
      'Fais revenir l\'oignon et les poivrons en lamelles 8 minutes.',
      'Ajoute les tomates, l\'ail, le thym et le poulet. Laisse mijoter 30 minutes à couvert.',
      'Vérifie que le poulet est cuit jusqu\'à l\'os et sers avec le riz.'
    ]
  },
  {
    id: 241, cat: 'dejeuner', premium: false,
    emoji: '🥘', nom: 'Poêlée de gnocchis à la saucisse',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '+' },
    benefices: 'Des gnocchis dorés à la poêle, sans les faire bouillir.',
    ingredients: [
      '400 g de gnocchis à poêler',
      '2 saucisses de Toulouse',
      '200 g de tomates cerises',
      '2 poignées d\'épinards',
      '1 c. à s. d\'huile d\'olive',
      '30 g de parmesan râpé'
    ],
    etapes: [
      'Coupe les saucisses en rondelles et fais-les dorer 8 minutes dans l\'huile, jusqu\'à ce qu\'elles soient cuites à cœur.',
      'Ajoute les gnocchis et fais-les dorer 6 minutes.',
      'Ajoute les tomates coupées en deux et les épinards, 3 minutes.',
      'Sers avec le parmesan.'
    ]
  },
  {
    id: 242, cat: 'dejeuner', premium: false,
    emoji: '🥗', nom: 'Grande salade César au poulet',
    temps: '20 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Une salade qui cale vraiment, avec des croûtons bien dorés.',
    ingredients: [
      '2 blancs de poulet',
      '1 salade romaine',
      '2 œufs',
      '2 tranches de pain',
      '30 g de parmesan râpé',
      '1 yaourt nature',
      '1 c. à c. de moutarde',
      '1/2 citron',
      '2 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Fais cuire les œufs 10 minutes à l\'eau bouillante.',
      'Fais dorer le poulet dans la moitié de l\'huile, jusqu\'à ce qu\'il ne soit plus rose au centre. Fais griller le pain en dés dans la même poêle.',
      'Pour la sauce, mélange le yaourt, la moutarde, le jus de citron, le reste de l\'huile et la moitié du parmesan.',
      'Mélange la salade et la sauce, puis ajoute le poulet, les œufs, les croûtons et le reste du parmesan.'
    ]
  },
  {
    id: 243, cat: 'diner', premium: false,
    emoji: '🥣', nom: 'Soupe de légumes et tartines au fromage',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: ['vg'],
    nutri: { vitC: '+' },
    benefices: 'Une soupe toute simple, avec des tartines gratinées pour le côté gourmand.',
    ingredients: [
      '3 carottes',
      '2 pommes de terre',
      '1 poireau',
      '1 oignon',
      '4 tranches de pain',
      '80 g d\'emmental râpé',
      '2 c. à s. de crème fraîche'
    ],
    etapes: [
      'Coupe les légumes en morceaux, couvre-les d\'eau, sale et fais cuire 25 minutes.',
      'Mixe avec la crème.',
      'Mets le fromage sur le pain et passe 5 minutes sous le gril du four.',
      'Sers la soupe avec les tartines.'
    ]
  },
  {
    id: 244, cat: 'brunch', premium: false,
    emoji: '🥪', nom: 'Croque-monsieur et salade',
    temps: '15 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Doré, fondant, prêt en un quart d\'heure.',
    ingredients: [
      '4 tranches de pain de mie',
      '2 tranches de jambon',
      '80 g d\'emmental râpé',
      '4 c. à s. de crème fraîche',
      '1 c. à c. de moutarde',
      '1/2 salade verte',
      '1 tomate'
    ],
    etapes: [
      'Mélange la crème, la moutarde et la moitié du fromage. Tartine le pain.',
      'Mets le jambon au milieu, ferme et ajoute le reste du fromage dessus.',
      'Enfourne 10 minutes à 200 °C.',
      'Sers avec la salade et la tomate.'
    ],
    conseil: 'Avec un œuf au plat dessus, c\'est un croque-madame.'
  },
  {
    id: 245, cat: 'brunch', premium: false,
    emoji: '🍳', nom: 'Omelette pommes de terre-fromage',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'vg'],
    nutri: { proteines: '++' },
    benefices: 'Des œufs, des patates, du fromage. Rien de compliqué.',
    ingredients: [
      '5 œufs',
      '3 pommes de terre',
      '1 oignon',
      '60 g d\'emmental râpé',
      '2 c. à s. d\'huile',
      '1/2 salade verte'
    ],
    etapes: [
      'Coupe les pommes de terre en petits dés et fais-les dorer 15 minutes dans l\'huile avec l\'oignon.',
      'Bats les œufs, sale, poivre et verse-les dans la poêle.',
      'Ajoute le fromage et laisse cuire à feu doux jusqu\'à ce que l\'omelette soit prise.',
      'Sers avec la salade.'
    ]
  },
  {
    id: 246, cat: 'brunch', premium: false,
    emoji: '🍳', nom: 'Galettes complètes',
    temps: '15 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Jambon, œuf, fromage, comme à la crêperie.',
    ingredients: [
      '2 galettes de blé noir',
      '2 œufs',
      '2 tranches de jambon',
      '80 g d\'emmental râpé',
      '20 g de beurre',
      '1/2 salade verte'
    ],
    etapes: [
      'Fais chauffer une galette dans une poêle avec un peu de beurre.',
      'Casse l\'œuf au milieu et étale le blanc. Ajoute le jambon et le fromage autour.',
      'Laisse cuire jusqu\'à ce que le blanc soit pris, puis replie les bords.',
      'Fais la deuxième et sers avec la salade.'
    ]
  },
  {
    id: 247, cat: 'brunch', premium: false,
    emoji: '🥑', nom: 'Œufs brouillés, toasts et avocat',
    temps: '10 min', portion: '2 personnes', diff: 'Facile',
    tags: ['vg'],
    nutri: { proteines: '++' },
    benefices: 'Un vrai repas en dix minutes.',
    ingredients: [
      '4 œufs',
      '4 tranches de pain',
      '1 avocat',
      '15 g de beurre',
      '1 tomate',
      '1/2 citron'
    ],
    etapes: [
      'Fais griller le pain et écrase l\'avocat dessus avec un peu de citron et de sel.',
      'Fais fondre le beurre à feu doux, ajoute les œufs battus et remue jusqu\'à ce qu\'ils soient crémeux et pris.',
      'Sers avec la tomate en tranches.'
    ]
  },
  {
    id: 248, cat: 'petit-dejeuner', premium: false,
    emoji: '🥛', nom: 'Yaourt, banane et granola',
    temps: '5 min', portion: '2 personnes', diff: 'Facile',
    tags: ['vg'],
    nutri: { proteines: '+' },
    benefices: 'Rien à cuire. Marche aussi le soir pour une petite faim.',
    ingredients: [
      '2 yaourts à la grecque',
      '1 banane',
      '60 g de granola',
      '1 c. à s. de miel'
    ],
    etapes: [
      'Verse les yaourts dans deux bols.',
      'Ajoute la banane en rondelles et le granola.',
      'Termine avec le miel.'
    ]
  },
  {
    id: 249, cat: 'petit-dejeuner', premium: false,
    emoji: '🥞', nom: 'Crêpes maison',
    temps: '30 min', portion: '10 crêpes', diff: 'Facile',
    tags: ['vg'],
    benefices: 'À garnir comme tu veux : sucre, citron, chocolat ou confiture.',
    ingredients: [
      '250 g de farine',
      '3 œufs',
      '500 ml de lait',
      '30 g de beurre fondu',
      '1 pincée de sel'
    ],
    etapes: [
      'Mets la farine et le sel dans un saladier. Ajoute les œufs et mélange.',
      'Verse le lait petit à petit en fouettant, puis le beurre fondu.',
      'Fais cuire chaque crêpe 1 à 2 minutes par face dans une poêle bien chaude.'
    ],
    conseil: 'Des grumeaux ? Un coup de mixeur et c\'est réglé.'
  },
  {
    id: 250, cat: 'petit-dejeuner', premium: false,
    emoji: '🍞', nom: 'Pain perdu',
    temps: '15 min', portion: '2 personnes', diff: 'Facile',
    tags: ['vg'],
    benefices: 'Pour ne pas jeter le pain d\'hier.',
    ingredients: [
      '4 tranches de pain rassis',
      '2 œufs',
      '20 cl de lait',
      '2 c. à s. de sucre',
      '20 g de beurre',
      '1 fruit de saison'
    ],
    etapes: [
      'Bats les œufs avec le lait et le sucre.',
      'Trempe bien le pain des deux côtés.',
      'Fais dorer 3 minutes par face dans le beurre.',
      'Sers avec le fruit coupé en morceaux.'
    ]
  },
  {
    id: 251, cat: 'petit-dejeuner', premium: false,
    emoji: '🍓', nom: 'Smoothie banane-fruits rouges',
    temps: '5 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'vg'],
    nutri: { vitC: '++' },
    benefices: 'Quand tu n\'as pas faim mais envie de quelque chose de frais.',
    ingredients: [
      '1 banane',
      '150 g de fruits rouges surgelés',
      '30 cl de lait',
      '1 yaourt nature',
      '1 c. à c. de miel'
    ],
    etapes: [
      'Mets tout dans le mixeur.',
      'Mixe jusqu\'à ce que ce soit bien lisse et sers aussitôt.'
    ]
  },
  {
    id: 252, cat: 'snack', premium: false,
    emoji: '🍰', nom: 'Gâteau au yaourt',
    temps: '45 min', portion: '8 parts', diff: 'Facile',
    tags: ['vg'],
    benefices: 'Le pot de yaourt sert de mesure, impossible de se tromper.',
    ingredients: [
      '1 yaourt nature',
      '3 œufs',
      '200 g de sucre',
      '250 g de farine',
      '1 sachet de levure chimique',
      '8 cl d\'huile',
      '1 citron'
    ],
    etapes: [
      'Préchauffe le four à 180 °C.',
      'Mélange le yaourt, le sucre et les œufs. Ajoute la farine et la levure, puis l\'huile et le zeste du citron.',
      'Verse dans un moule beurré et enfourne 30 à 35 minutes.',
      'Plante un couteau : il doit ressortir sec.'
    ]
  },
  {
    id: 253, cat: 'snack', premium: false,
    emoji: '🍪', nom: 'Cookies aux pépites de chocolat',
    temps: '25 min', portion: '12 cookies', diff: 'Facile',
    tags: ['vg'],
    benefices: 'Moelleux au milieu, croustillants autour.',
    ingredients: [
      '150 g de farine',
      '100 g de beurre mou',
      '80 g de cassonade',
      '1 œuf',
      '120 g de chocolat noir',
      '1/2 sachet de levure chimique',
      '1 pincée de sel'
    ],
    etapes: [
      'Préchauffe le four à 180 °C.',
      'Mélange le beurre et la cassonade, puis l\'œuf. Ajoute la farine, la levure et le sel.',
      'Ajoute le chocolat coupé en morceaux.',
      'Forme des boules sur une plaque et enfourne 10 à 12 minutes. Ils durcissent en refroidissant.'
    ],
    conseil: 'Congèle des boules de pâte crue pour en cuire deux quand tu en as envie.'
  },
  {
    id: 254, cat: 'snack', premium: false,
    emoji: '🍫', nom: 'Mousse au chocolat',
    temps: '20 min + 3 h', portion: '4 pots', diff: 'Facile',
    tags: ['sg', 'vg'],
    nutri: { magnesium: '+' },
    benefices: 'Deux ingrédients et une pincée de sel.',
    ingredients: [
      '150 g de chocolat noir',
      '4 œufs très frais',
      '1 pincée de sel'
    ],
    etapes: [
      'Fais fondre le chocolat et laisse-le tiédir. Ajoute les jaunes d\'œufs.',
      'Monte les blancs en neige bien ferme avec le sel.',
      'Mélange-les au chocolat très doucement, en trois fois.',
      'Laisse au frigo au moins 3 heures et mange-la dans les 24 heures.'
    ],
    conseil: 'Les œufs sont crus : à éviter pour une femme enceinte, un jeune enfant ou une personne fragile.'
  },
  {
    id: 255, cat: 'snack', premium: false,
    emoji: '🍎', nom: 'Compote pomme-cannelle',
    temps: '25 min', portion: '4 portions', diff: 'Facile',
    tags: ['sg', 'sl', 'vg'],
    benefices: 'Toute douce, sans sucre ajouté.',
    ingredients: [
      '6 pommes',
      '1 c. à c. de cannelle',
      '1/2 citron'
    ],
    etapes: [
      'Épluche les pommes et coupe-les en morceaux.',
      'Mets-les dans une casserole avec le jus de citron, la cannelle et un petit verre d\'eau.',
      'Couvre et laisse cuire 20 minutes à feu doux, puis écrase à la fourchette.'
    ]
  },
  {
    id: 256, cat: 'snack', premium: false,
    emoji: '🍿', nom: 'Pop-corn maison',
    temps: '10 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'sl', 'vg'],
    benefices: 'Pour la soirée film.',
    ingredients: [
      '80 g de maïs à pop-corn',
      '2 c. à s. d\'huile',
      '1 pincée de sel'
    ],
    etapes: [
      'Fais chauffer l\'huile avec le maïs dans une grande casserole, couvercle fermé.',
      'Secoue la casserole de temps en temps quand ça commence à éclater.',
      'Coupe le feu quand il n\'y a plus que quelques « pop » espacés. Attends un peu avant d\'ouvrir, puis sale.'
    ]
  },
  {
    id: 257, cat: 'dejeuner', premium: false,
    emoji: '🍣', nom: 'Chirashi au saumon et avocat',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { omega3: '++', proteines: '++' },
    benefices: 'Un bol de riz vinaigré couvert de bonnes choses. Rien à rouler.',
    ingredients: [
      '200 g de riz à sushi',
      '3 c. à s. de vinaigre de riz',
      '1 c. à s. de sucre',
      '200 g de saumon pour sushi ou de saumon fumé',
      '1 avocat',
      '1/2 concombre',
      '2 œufs',
      '2 c. à s. de sauce soja',
      '1 c. à s. de graines de sésame',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.',
      'Bats les œufs, fais-en une omelette fine et bien prise, puis coupe-la en lanières.',
      'Coupe le saumon, l\'avocat et le concombre en fines tranches.',
      'Répartis le riz dans deux bols, dispose tout dessus, puis termine avec la sauce soja et le sésame.'
    ],
    conseil: 'Pour du poisson cru, demande au poissonnier s\'il peut se manger cru et s\'il a été congelé. Sinon, congèle-le 7 jours chez toi, ou prends du saumon fumé.'
  },
  {
    id: 258, cat: 'dejeuner', premium: false,
    emoji: '🍣', nom: 'California rolls au surimi et avocat',
    temps: '45 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '+' },
    benefices: 'Le riz à l\'extérieur, le croquant du sésame, et tout est déjà cuit.',
    ingredients: [
      '200 g de riz à sushi',
      '3 c. à s. de vinaigre de riz',
      '1 c. à s. de sucre',
      '3 feuilles de nori',
      '200 g de surimi',
      '1 avocat',
      '4 c. à s. de fromage frais',
      '3 c. à s. de graines de sésame',
      '2 c. à s. de sauce soja'
    ],
    etapes: [
      'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.',
      'Pose une feuille de nori sur du film alimentaire. Étale le riz dessus avec les mains mouillées et parsème de sésame.',
      'Retourne le tout : le riz est dessous. Tartine un peu de fromage frais, puis ajoute le surimi et l\'avocat en lamelles.',
      'Roule bien serré en t\'aidant du film, sans l\'enfermer dedans.',
      'Retire le film, coupe en 6 à 8 morceaux avec un couteau mouillé et sers avec la sauce soja.'
    ],
    conseil: 'Mange-les le jour même et garde-les au frigo en attendant.'
  },
  {
    id: 259, cat: 'dejeuner', premium: false,
    emoji: '🍣', nom: 'Makis maison au concombre et fromage frais',
    temps: '40 min', portion: '2 personnes', diff: 'Facile',
    tags: ['vg'],
    benefices: 'Les plus simples pour commencer, et ceux qui partent en premier.',
    ingredients: [
      '200 g de riz à sushi',
      '3 c. à s. de vinaigre de riz',
      '1 c. à s. de sucre',
      '4 feuilles de nori',
      '1 concombre',
      '6 c. à s. de fromage frais',
      '2 c. à s. de sauce soja'
    ],
    etapes: [
      'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.',
      'Coupe le concombre en longs bâtonnets, sans les graines.',
      'Étale une fine couche de riz sur chaque feuille de nori, en laissant 2 cm libres en haut.',
      'Ajoute le fromage frais et le concombre, roule bien serré et mouille le bord pour coller.',
      'Coupe en 6 à 8 morceaux avec un couteau mouillé et sers avec la sauce soja.'
    ],
    conseil: 'Un torchon propre recouvert de film alimentaire remplace la natte en bambou. Mange-les le jour même et garde-les au frigo en attendant.'
  },
  {
    id: 260, cat: 'dejeuner', premium: false,
    emoji: '🍙', nom: 'Temakis à garnir à table',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Tout au milieu de la table, et chacun roule son cornet.',
    ingredients: [
      '200 g de riz à sushi',
      '3 c. à s. de vinaigre de riz',
      '1 c. à s. de sucre',
      '6 feuilles de nori',
      '200 g de crevettes cuites décortiquées',
      '150 g de saumon fumé',
      '1 avocat',
      '1/2 concombre',
      '1 carotte',
      '2 c. à s. de mayonnaise',
      '2 c. à s. de sauce soja'
    ],
    etapes: [
      'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.',
      'Coupe l\'avocat, le concombre et la carotte en bâtonnets. Coupe les feuilles de nori en deux.',
      'Mets le riz et les garnitures dans des petits bols, au milieu de la table.',
      'Chacun pose un peu de riz et de garniture sur un coin de nori, puis roule en cornet. Mange aussitôt, tant que c\'est croustillant.'
    ]
  },
  {
    id: 261, cat: 'dejeuner', premium: false,
    emoji: '🥗', nom: 'Poke bowl aux crevettes et mangue',
    temps: '30 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++', vitC: '++' },
    benefices: 'Frais, sucré-salé, très coloré.',
    ingredients: [
      '150 g de riz à sushi',
      '1 c. à s. de vinaigre de riz',
      '250 g de crevettes cuites décortiquées',
      '1 mangue',
      '1 avocat',
      '100 g d\'edamames surgelés',
      '1 carotte',
      '2 c. à s. de sauce soja',
      '1 citron vert',
      '1 c. à s. de graines de sésame'
    ],
    etapes: [
      'Rince le riz, fais-le cuire comme indiqué sur le paquet, puis mélange-le avec le vinaigre.',
      'Fais cuire les edamames comme indiqué sur le paquet.',
      'Coupe la mangue et l\'avocat en dés, puis râpe la carotte.',
      'Répartis le riz dans deux bols et ajoute tout le reste. Arrose de sauce soja et de citron vert, puis parsème de sésame.'
    ]
  },
  {
    id: 262, cat: 'dejeuner', premium: false,
    emoji: '🌯', nom: 'Sushi burrito au poulet croustillant',
    temps: '45 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Un énorme maki qu\'on mange comme un wrap.',
    ingredients: [
      '200 g de riz à sushi',
      '3 c. à s. de vinaigre de riz',
      '1 c. à s. de sucre',
      '4 feuilles de nori',
      '2 blancs de poulet',
      '1 œuf',
      '6 c. à s. de chapelure',
      '1 avocat',
      '1 carotte',
      '4 feuilles de salade',
      '2 c. à s. de mayonnaise',
      '3 c. à s. d\'huile'
    ],
    etapes: [
      'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.',
      'Coupe le poulet en lanières. Passe-les dans l\'œuf battu, puis dans la chapelure.',
      'Fais-les dorer 8 à 10 minutes dans l\'huile, jusqu\'à ce que le poulet ne soit plus rose au centre. Laisse tiédir.',
      'Colle deux feuilles de nori ensemble en mouillant le bord. Étale le riz, puis ajoute la mayonnaise, la salade, la carotte râpée, l\'avocat et le poulet.',
      'Roule bien serré, laisse reposer 2 minutes et coupe en deux. Fais pareil pour le deuxième.'
    ],
    conseil: 'Mange-les le jour même et garde-les au frigo en attendant.'
  },
  {
    id: 263, cat: 'dejeuner', premium: false,
    emoji: '🍣', nom: 'Nigiris au saumon fumé et à l\'omelette',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { omega3: '++', proteines: '++' },
    benefices: 'Des petites bouchées, sans feuille d\'algue et sans rien rouler.',
    ingredients: [
      '200 g de riz à sushi',
      '3 c. à s. de vinaigre de riz',
      '1 c. à s. de sucre',
      '150 g de saumon fumé',
      '3 œufs',
      '2 c. à s. de sauce soja',
      '1 c. à s. d\'huile',
      '1/2 concombre'
    ],
    etapes: [
      'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.',
      'Bats les œufs avec un peu de sauce soja et fais-en une omelette épaisse, bien prise. Coupe-la en rectangles.',
      'Mouille tes mains et forme des petits boudins de riz, bien tassés.',
      'Pose dessus une tranche de saumon fumé ou d\'omelette et appuie doucement.',
      'Sers avec le concombre en rondelles et le reste de la sauce soja.'
    ],
    conseil: 'Mange-les le jour même et garde-les au frigo en attendant.'
  },
  {
    id: 264, cat: 'dejeuner', premium: false,
    emoji: '🍙', nom: 'Onigirazu thon-œuf',
    temps: '40 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Un sandwich de riz, parfait à emporter.',
    ingredients: [
      '200 g de riz à sushi',
      '4 feuilles de nori',
      '1 boîte de thon au naturel',
      '2 c. à s. de mayonnaise',
      '2 œufs',
      '1 carotte',
      '4 feuilles de salade',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Rince le riz et fais-le cuire comme indiqué sur le paquet. Laisse-le tiédir avec une pincée de sel.',
      'Fais cuire les œufs au plat des deux côtés, jusqu\'à ce qu\'ils soient bien pris. Mélange le thon égoutté et la mayonnaise.',
      'Pose une feuille de nori en losange. Mets un carré de riz au milieu, puis la salade, le thon, l\'œuf et la carotte râpée. Recouvre de riz.',
      'Replie les quatre coins comme une enveloppe, emballe dans du film et laisse reposer 5 minutes. Coupe en deux.'
    ],
    conseil: 'Mange-les le jour même et garde-les au frigo en attendant.'
  },
  {
    id: 265, cat: 'dejeuner', premium: false,
    emoji: '🍷', nom: 'Bœuf bourguignon',
    temps: '3 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Le grand classique. Dix minutes de préparation par étape, puis la cocotte travaille seule.',
    ingredients: [
      '800 g de bœuf à braiser',
      '150 g de lardons',
      '4 carottes',
      '2 oignons',
      '250 g de champignons',
      '2 gousses d\'ail',
      '2 c. à s. de farine',
      '50 cl de vin rouge',
      '1 bouquet garni',
      '2 c. à s. d\'huile d\'olive',
      '800 g de pommes de terre'
    ],
    etapes: [
      'Coupe la viande en gros cubes et fais-la dorer dans l\'huile, en plusieurs fois. Mets-la de côté.',
      'Fais revenir les lardons, les oignons et les carottes en rondelles 8 minutes.',
      'Remets la viande, saupoudre de farine et remue 2 minutes. Ajoute l\'ail, le vin, le bouquet garni et assez d\'eau pour couvrir.',
      'Couvre et laisse mijoter 2 h à feu très doux. Ajoute les champignons et laisse cuire encore 30 minutes, jusqu\'à ce que la viande soit fondante.',
      'Fais cuire les pommes de terre à l\'eau salée et sers avec la sauce.'
    ],
    conseil: 'Sans vin : remplace-le par de l\'eau, avec 2 c. à s. de concentré de tomate et un filet de vinaigre. Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 266, cat: 'diner', premium: false,
    emoji: '🥕', nom: 'Bœuf aux carottes',
    temps: '2 h 30', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Fondant, doux, et presque rien à surveiller.',
    ingredients: [
      '800 g de bœuf à braiser',
      '1 kg de carottes',
      '2 oignons',
      '2 gousses d\'ail',
      '2 c. à s. de concentré de tomate',
      '1 bouquet garni',
      '2 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Coupe la viande en gros cubes et fais-la dorer dans l\'huile, en plusieurs fois.',
      'Ajoute les oignons émincés, 5 minutes, puis l\'ail et le concentré de tomate.',
      'Couvre d\'eau, ajoute le bouquet garni et du sel. Laisse mijoter 1 h 15 à couvert, à feu très doux.',
      'Ajoute les carottes en rondelles et laisse cuire encore 45 minutes, jusqu\'à ce que la viande soit fondante.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 267, cat: 'diner', premium: false,
    emoji: '🌶️', nom: 'Goulasch de bœuf au paprika',
    temps: '2 h 30', portion: '4 portions', diff: 'Facile, un peu long',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Une sauce rouge et douce, à saucer jusqu\'au bout.',
    ingredients: [
      '800 g de bœuf à braiser',
      '3 oignons',
      '2 poivrons rouges',
      '2 c. à s. de paprika',
      '400 g de tomates concassées',
      '2 gousses d\'ail',
      '2 c. à s. d\'huile d\'olive',
      '4 c. à s. de crème fraîche',
      '300 g de tagliatelles'
    ],
    etapes: [
      'Coupe la viande en cubes et fais-la dorer dans l\'huile, en plusieurs fois. Mets-la de côté.',
      'Fais fondre les oignons 10 minutes. Hors du feu, ajoute le paprika et l\'ail.',
      'Remets la viande, ajoute les tomates et un grand verre d\'eau. Couvre et laisse mijoter 1 h 30.',
      'Ajoute les poivrons en lamelles et laisse cuire encore 30 minutes, jusqu\'à ce que la viande soit fondante.',
      'Sers avec les pâtes et une cuillère de crème.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 268, cat: 'dejeuner', premium: false,
    emoji: '🍲', nom: 'Pot-au-feu',
    temps: '3 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Un seul plat, une viande tendre, plein de légumes et un bouillon pour le soir.',
    ingredients: [
      '1 kg de bœuf à pot-au-feu',
      '4 carottes',
      '3 poireaux',
      '3 navets',
      '6 pommes de terre',
      '1 oignon',
      '1 bouquet garni',
      '1 c. à s. de moutarde'
    ],
    etapes: [
      'Mets la viande dans une grande casserole d\'eau froide salée. Porte doucement à ébullition et retire la mousse.',
      'Ajoute l\'oignon et le bouquet garni, puis laisse frémir 2 h.',
      'Ajoute les carottes, les navets et les poireaux en gros morceaux, 20 minutes, puis les pommes de terre, encore 25 minutes.',
      'Sers la viande et les légumes avec un peu de bouillon et la moutarde.'
    ],
    conseil: 'Garde le bouillon pour une soupe aux vermicelles. Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 269, cat: 'dejeuner', premium: false,
    emoji: '🍄', nom: 'Bœuf Stroganoff',
    temps: '30 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Le mijoté des jours pressés : crémeux et prêt en une demi-heure.',
    ingredients: [
      '300 g de rumsteck de bœuf',
      '250 g de champignons',
      '1 oignon',
      '1 c. à c. de paprika',
      '1 c. à s. de moutarde',
      '15 cl de crème fraîche',
      '20 g de beurre',
      '1 c. à s. d\'huile',
      '200 g de tagliatelles'
    ],
    etapes: [
      'Fais cuire les pâtes.',
      'Coupe le bœuf en fines lamelles et saisis-le 3 minutes à feu vif dans l\'huile. Mets-le de côté.',
      'Fais fondre l\'oignon dans le beurre, ajoute les champignons et fais cuire 8 minutes.',
      'Ajoute le paprika, la moutarde et la crème. Remets la viande 2 minutes, sans faire bouillir, et sers avec les pâtes.'
    ]
  },
  {
    id: 270, cat: 'diner', premium: false,
    emoji: '🍛', nom: 'Curry de bœuf coco',
    temps: '2 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Une viande qui fond dans une sauce coco bien parfumée.',
    ingredients: [
      '800 g de bœuf à braiser',
      '400 ml de lait de coco',
      '2 c. à s. de curry en poudre',
      '2 oignons',
      '2 gousses d\'ail',
      '1 cm de gingembre frais',
      '2 c. à s. de concentré de tomate',
      '3 carottes',
      '2 c. à s. d\'huile d\'olive',
      '300 g de riz'
    ],
    etapes: [
      'Coupe la viande en cubes et fais-la dorer dans l\'huile, en plusieurs fois. Mets-la de côté.',
      'Fais revenir les oignons 8 minutes. Ajoute l\'ail, le gingembre râpé et le curry, puis remue 1 minute.',
      'Remets la viande. Ajoute le lait de coco, le concentré de tomate et un verre d\'eau, puis sale.',
      'Couvre et laisse mijoter 1 h à feu doux. Ajoute les carottes en rondelles et laisse cuire encore 40 minutes, jusqu\'à ce que la viande soit fondante.',
      'Sers avec le riz.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 271, cat: 'diner', premium: false,
    emoji: '🥘', nom: 'Tajine d\'agneau aux pruneaux',
    temps: '2 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Sucré-salé, avec une viande qui se détache toute seule.',
    ingredients: [
      '800 g d\'épaule d\'agneau',
      '2 oignons',
      '200 g de pruneaux',
      '2 c. à s. de miel',
      '1 c. à c. de cannelle',
      '1 c. à c. de gingembre en poudre',
      '1 c. à c. de curcuma',
      '50 g d\'amandes',
      '2 c. à s. d\'huile d\'olive',
      '300 g de semoule'
    ],
    etapes: [
      'Coupe l\'agneau en gros morceaux et fais-le dorer dans l\'huile avec les oignons.',
      'Ajoute les épices et du sel, remue 1 minute, puis verse de l\'eau à mi-hauteur.',
      'Couvre et laisse mijoter 1 h 15 à feu doux.',
      'Ajoute les pruneaux et le miel. Laisse cuire encore 25 minutes, jusqu\'à ce que la viande soit fondante.',
      'Fais dorer les amandes à sec, parsème et sers avec la semoule.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 272, cat: 'dejeuner', premium: false,
    emoji: '🍲', nom: 'Navarin d\'agneau',
    temps: '2 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Un ragoût de légumes et d\'agneau, complet dans une seule cocotte.',
    ingredients: [
      '800 g d\'épaule d\'agneau',
      '4 carottes',
      '3 navets',
      '6 pommes de terre',
      '150 g de petits pois surgelés',
      '2 oignons',
      '2 gousses d\'ail',
      '2 c. à s. de concentré de tomate',
      '2 c. à s. de farine',
      '1 bouquet garni',
      '2 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Coupe l\'agneau en morceaux et fais-le dorer dans l\'huile avec les oignons.',
      'Saupoudre de farine et remue 2 minutes. Ajoute l\'ail, le concentré de tomate, le bouquet garni, du sel et de l\'eau pour couvrir.',
      'Couvre et laisse mijoter 45 minutes.',
      'Ajoute les carottes, les navets et les pommes de terre en morceaux, encore 40 minutes.',
      'Ajoute les petits pois et laisse cuire 10 minutes.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 273, cat: 'diner', premium: false,
    emoji: '🍛', nom: 'Curry d\'agneau doux',
    temps: '1 h 45', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Doux et crémeux, sans piquant. Libre à chacun d\'ajouter du piment.',
    ingredients: [
      '800 g d\'épaule d\'agneau',
      '2 oignons',
      '2 gousses d\'ail',
      '1 cm de gingembre frais',
      '2 c. à s. de garam masala',
      '400 g de tomates concassées',
      '1 yaourt nature',
      '3 poignées d\'épinards',
      '2 c. à s. d\'huile d\'olive',
      '300 g de riz'
    ],
    etapes: [
      'Coupe l\'agneau en morceaux et fais-le dorer dans l\'huile. Mets-le de côté.',
      'Fais fondre les oignons 10 minutes, puis ajoute l\'ail, le gingembre râpé et les épices, 1 minute.',
      'Remets la viande, ajoute les tomates, du sel et un verre d\'eau. Couvre et laisse mijoter 1 h 15, jusqu\'à ce qu\'elle soit fondante.',
      'Ajoute les épinards 3 minutes. Hors du feu, mélange le yaourt à la sauce et sers avec le riz.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 274, cat: 'diner', premium: false,
    emoji: '🍖', nom: 'Souris d\'agneau au miel et au thym',
    temps: '3 h', portion: '2 personnes', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Le plat du dimanche : 10 minutes de travail, puis le four fait tout.',
    ingredients: [
      '2 souris d\'agneau',
      '2 c. à s. de miel',
      '1 c. à s. de thym',
      '4 gousses d\'ail',
      '1 oignon',
      '3 carottes',
      '500 g de pommes de terre',
      '2 c. à s. d\'huile d\'olive'
    ],
    etapes: [
      'Préchauffe le four à 160 °C. Fais dorer les souris dans l\'huile, sur toutes les faces.',
      'Mets-les dans un plat avec l\'oignon, l\'ail, le thym, le miel, du sel et deux verres d\'eau. Couvre bien.',
      'Enfourne 1 h 30.',
      'Ajoute les carottes et les pommes de terre en morceaux, couvre et remets 1 h. La viande doit se détacher de l\'os.',
      'Découvre les 10 dernières minutes et arrose de jus.'
    ]
  },
  {
    id: 275, cat: 'diner', premium: false,
    emoji: '🥧', nom: 'Parmentier d\'agneau',
    temps: '1 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg'],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Le cousin anglais du hachis, avec des petits pois.',
    ingredients: [
      '500 g d\'agneau haché',
      '1 kg de pommes de terre',
      '1 oignon',
      '2 carottes',
      '150 g de petits pois surgelés',
      '2 c. à s. de concentré de tomate',
      '1 c. à c. de thym',
      '15 cl de lait',
      '30 g de beurre',
      '60 g de cheddar râpé',
      '1 c. à s. d\'huile'
    ],
    etapes: [
      'Fais cuire les pommes de terre 20 minutes à l\'eau salée, puis écrase-les avec le lait et le beurre.',
      'Fais revenir l\'oignon et les carottes en petits dés dans l\'huile, puis la viande jusqu\'à ce qu\'elle soit bien cuite.',
      'Ajoute les petits pois, le concentré, le thym et un petit verre d\'eau. Laisse mijoter 10 minutes.',
      'Mets la viande dans un plat, la purée par-dessus, puis le cheddar. Enfourne 15 minutes à 200 °C.'
    ]
  },
  {
    id: 276, cat: 'diner', premium: false,
    emoji: '🍛', nom: 'Butter chicken',
    temps: '45 min', portion: '4 portions', diff: 'Facile',
    tags: ['sg'],
    nutri: { proteines: '++' },
    benefices: 'Le curry indien crémeux que tout le monde aime.',
    ingredients: [
      '800 g de hauts de cuisse de poulet désossés',
      '1 yaourt nature',
      '2 c. à s. de garam masala',
      '1 c. à c. de paprika',
      '1 oignon',
      '2 gousses d\'ail',
      '1 cm de gingembre frais',
      '400 g de coulis de tomate',
      '15 cl de crème liquide',
      '40 g de beurre',
      '300 g de riz'
    ],
    etapes: [
      'Coupe le poulet en morceaux et mélange-le au yaourt, au paprika et à la moitié du garam masala.',
      'Fais fondre l\'oignon dans le beurre. Ajoute l\'ail, le gingembre râpé et le reste des épices, 1 minute.',
      'Ajoute le poulet et fais-le dorer 8 minutes.',
      'Verse le coulis, sale et laisse mijoter 20 minutes, jusqu\'à ce que le poulet ne soit plus rose au centre.',
      'Ajoute la crème, réchauffe 2 minutes et sers avec le riz.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 277, cat: 'diner', premium: false,
    emoji: '🥜', nom: 'Mafé de poulet',
    temps: '1 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Une sauce cacahuète onctueuse et des légumes qui mijotent dedans.',
    ingredients: [
      '8 hauts de cuisse de poulet',
      '5 c. à s. de beurre de cacahuète',
      '3 c. à s. de concentré de tomate',
      '2 oignons',
      '2 gousses d\'ail',
      '3 carottes',
      '1 patate douce',
      '2 c. à s. d\'huile d\'olive',
      '300 g de riz'
    ],
    etapes: [
      'Fais dorer le poulet dans l\'huile, 5 minutes de chaque côté. Mets-le de côté.',
      'Fais revenir les oignons, l\'ail et le concentré de tomate 5 minutes.',
      'Mélange le beurre de cacahuète avec 60 cl d\'eau chaude et verse. Remets le poulet, ajoute les carottes et la patate douce en morceaux, puis sale.',
      'Laisse mijoter 40 minutes à feu doux, en remuant de temps en temps.',
      'Vérifie que le poulet est cuit jusqu\'à l\'os et sers avec le riz.'
    ],
    conseil: 'Attention si un invité est allergique aux cacahuètes. Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 278, cat: 'diner', premium: false,
    emoji: '🍋', nom: 'Tajine de poulet citron-olives',
    temps: '1 h 10', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Du citron, des olives et des oignons fondants.',
    ingredients: [
      '8 hauts de cuisse de poulet',
      '2 citrons confits',
      '20 olives vertes',
      '3 oignons',
      '2 gousses d\'ail',
      '1 c. à c. de curcuma',
      '1 c. à c. de gingembre en poudre',
      '1/2 bouquet de coriandre',
      '2 c. à s. d\'huile d\'olive',
      '300 g de semoule'
    ],
    etapes: [
      'Fais dorer le poulet dans l\'huile, 5 minutes de chaque côté. Mets-le de côté.',
      'Fais fondre les oignons 10 minutes, puis ajoute l\'ail et les épices.',
      'Remets le poulet, ajoute deux verres d\'eau et laisse mijoter 30 minutes à couvert.',
      'Ajoute les olives et l\'écorce des citrons confits en lanières, encore 15 minutes. Goûte avant de saler.',
      'Vérifie que le poulet est cuit jusqu\'à l\'os. Ajoute la coriandre et sers avec la semoule.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 279, cat: 'dejeuner', premium: false,
    emoji: '🍗', nom: 'Poulet chasseur',
    temps: '1 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Poulet, champignons et tomate, comme chez grand-mère.',
    ingredients: [
      '8 hauts de cuisse de poulet',
      '300 g de champignons',
      '2 échalotes',
      '2 c. à s. de concentré de tomate',
      '1 c. à s. de farine',
      '15 cl de vin blanc',
      '1 c. à c. de thym',
      '2 c. à s. d\'huile d\'olive',
      '800 g de pommes de terre'
    ],
    etapes: [
      'Fais dorer le poulet dans l\'huile, 5 minutes de chaque côté. Mets-le de côté.',
      'Fais revenir les échalotes et les champignons 8 minutes. Ajoute la farine et remue 1 minute.',
      'Ajoute le vin, le concentré de tomate, le thym, du sel et deux verres d\'eau.',
      'Remets le poulet et laisse mijoter 35 minutes. Vérifie qu\'il est cuit jusqu\'à l\'os.',
      'Sers avec les pommes de terre cuites à l\'eau.'
    ],
    conseil: 'Sans vin : mets de l\'eau et un peu de citron. Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 280, cat: 'dejeuner', premium: false,
    emoji: '🍛', nom: 'Curry rouge thaï au poulet',
    temps: '30 min', portion: '2 personnes', diff: 'Facile',
    tags: ['sg', 'sl'],
    nutri: { proteines: '++' },
    benefices: 'Parfumé, un peu relevé, prêt en une demi-heure.',
    ingredients: [
      '2 blancs de poulet',
      '200 ml de lait de coco',
      '1 c. à s. de pâte de curry rouge',
      '1 poivron rouge',
      '150 g de haricots verts surgelés',
      '1 c. à s. de sauce nuoc-mâm',
      '1/2 citron vert',
      '1 c. à s. d\'huile',
      '150 g de riz'
    ],
    etapes: [
      'Lance le riz. Coupe le poulet en morceaux et fais-le dorer 6 minutes dans l\'huile.',
      'Ajoute la pâte de curry et remue 1 minute, puis verse le lait de coco et un demi-verre d\'eau.',
      'Ajoute le poivron en lamelles et les haricots verts. Laisse mijoter 12 minutes.',
      'Vérifie que le poulet n\'est plus rose au centre. Ajoute le nuoc-mâm et le citron vert, puis sers avec le riz.'
    ],
    conseil: 'La pâte de curry peut être forte : commence par une petite cuillère.'
  },
  {
    id: 281, cat: 'diner', premium: false,
    emoji: '🌭', nom: 'Rougail saucisses',
    temps: '50 min', portion: '4 portions', diff: 'Facile',
    tags: ['sl'],
    nutri: { proteines: '++' },
    benefices: 'Le plat réunionnais simple et généreux.',
    ingredients: [
      '6 saucisses de Toulouse',
      '400 g de tomates concassées',
      '3 oignons',
      '2 gousses d\'ail',
      '1 cm de gingembre frais',
      '1 c. à c. de curcuma',
      '1 c. à c. de thym',
      '1 pincée de piment',
      '1 c. à s. d\'huile',
      '1 boîte de haricots rouges',
      '300 g de riz'
    ],
    etapes: [
      'Pique les saucisses et fais-les cuire 10 minutes dans l\'eau bouillante. Égoutte et coupe-les en morceaux.',
      'Fais-les dorer dans l\'huile avec les oignons, 8 minutes.',
      'Ajoute l\'ail, le gingembre râpé, le curcuma, le thym et le piment, puis les tomates.',
      'Laisse mijoter 20 minutes, jusqu\'à ce que les saucisses soient cuites à cœur.',
      'Sers avec le riz et les haricots rouges réchauffés.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 282, cat: 'dejeuner', premium: false,
    emoji: '🍲', nom: 'Blanquette de veau',
    temps: '2 h', portion: '4 portions', diff: 'Facile, un peu long',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'La vraie, toute douce, avec sa sauce crème-citron.',
    ingredients: [
      '800 g de veau à blanquette',
      '4 carottes',
      '2 poireaux',
      '250 g de champignons',
      '1 oignon',
      '1 bouquet garni',
      '40 g de beurre',
      '40 g de farine',
      '15 cl de crème fraîche',
      '1/2 citron',
      '300 g de riz'
    ],
    etapes: [
      'Mets la viande dans une casserole d\'eau froide salée. Porte à ébullition et retire la mousse.',
      'Ajoute l\'oignon, les carottes et les poireaux en morceaux et le bouquet garni. Laisse frémir 1 h 15.',
      'Ajoute les champignons et laisse cuire 15 minutes. Garde 60 cl de bouillon.',
      'Fais fondre le beurre, ajoute la farine, puis le bouillon petit à petit en fouettant. Laisse épaissir 5 minutes.',
      'Ajoute la crème et le citron, remets la viande et les légumes, réchauffe doucement et sers avec le riz.'
    ],
    conseil: 'Encore meilleur le lendemain. Mets les restes au frigo dans les 2 heures et mange-les sous 3 jours, ou congèle-les.'
  },
  {
    id: 283, cat: 'diner', premium: false,
    emoji: '🥧', nom: 'Tourte au poulet et poireaux',
    temps: '1 h 05', portion: '4 portions', diff: 'Facile, un peu long',
    tags: [],
    nutri: { proteines: '++' },
    benefices: 'Une croûte dorée, un cœur crémeux.',
    ingredients: [
      '2 pâtes feuilletées',
      '500 g de blancs de poulet',
      '3 poireaux',
      '20 cl de crème fraîche',
      '1 c. à s. de moutarde',
      '30 g de beurre',
      '1 œuf',
      '1/2 salade verte'
    ],
    etapes: [
      'Fais fondre les poireaux émincés 12 minutes dans le beurre.',
      'Ajoute le poulet en petits dés et fais cuire 8 minutes, jusqu\'à ce qu\'il ne soit plus rose au centre.',
      'Ajoute la crème, la moutarde, du sel et du poivre. Laisse réduire 3 minutes, puis tiédir.',
      'Mets une pâte dans un moule, ajoute la garniture et couvre avec l\'autre pâte. Soude les bords, dore à l\'œuf et fais un petit trou au milieu.',
      'Enfourne 35 minutes à 190 °C et sers avec la salade.'
    ],
    conseil: 'Avec un reste de poulet rôti, c\'est encore plus rapide.'
  },
  {
    id: 284, cat: 'diner', premium: false,
    emoji: '🥧', nom: 'Tourte au bœuf et aux champignons',
    temps: '1 h 10', portion: '4 portions', diff: 'Facile, un peu long',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'Consistante et réconfortante, parfaite quand il fait froid.',
    ingredients: [
      '2 pâtes brisées',
      '500 g de bœuf haché',
      '250 g de champignons',
      '1 oignon',
      '2 carottes',
      '2 c. à s. de concentré de tomate',
      '1 c. à s. de farine',
      '1 c. à c. de thym',
      '1 c. à s. d\'huile',
      '1 œuf',
      '1/2 salade verte'
    ],
    etapes: [
      'Fais revenir l\'oignon et les carottes en petits dés 6 minutes dans l\'huile. Ajoute les champignons, 5 minutes.',
      'Ajoute la viande et fais-la bien cuire. Ajoute la farine, le concentré, le thym et un petit verre d\'eau, puis laisse épaissir.',
      'Laisse tiédir. Mets une pâte dans un moule, ajoute la garniture et couvre avec l\'autre pâte.',
      'Soude les bords, dore à l\'œuf et fais un petit trou au milieu.',
      'Enfourne 40 minutes à 190 °C et sers avec la salade.'
    ],
    conseil: 'Elle se congèle déjà cuite, en parts.'
  },
  {
    id: 285, cat: 'dejeuner', premium: false,
    emoji: '🍅', nom: 'Tarte à la tomate et à la moutarde',
    temps: '45 min', portion: '4 portions', diff: 'Facile',
    tags: ['vg'],
    benefices: 'Quatre ingrédients ou presque, et toujours du succès.',
    ingredients: [
      '1 pâte brisée',
      '5 tomates',
      '2 c. à s. de moutarde',
      '100 g d\'emmental râpé',
      '1 c. à c. d\'origan',
      '1 c. à s. d\'huile d\'olive',
      '1/2 salade verte'
    ],
    etapes: [
      'Préchauffe le four à 200 °C. Coupe les tomates en rondelles, sale-les et laisse-les égoutter 10 minutes.',
      'Mets la pâte dans un moule, étale la moutarde et ajoute le fromage.',
      'Dispose les tomates, l\'origan et l\'huile.',
      'Enfourne 30 minutes et sers avec la salade.'
    ]
  },
  {
    id: 286, cat: 'dejeuner', premium: false,
    emoji: '🐟', nom: 'Tarte saumon-poireaux',
    temps: '55 min', portion: '4 portions', diff: 'Facile',
    tags: [],
    nutri: { omega3: '++', proteines: '++' },
    benefices: 'Douce et crémeuse, bonne chaude ou froide.',
    ingredients: [
      '1 pâte brisée',
      '300 g de saumon',
      '3 poireaux',
      '3 œufs',
      '20 cl de crème liquide',
      '20 g de beurre',
      '1/2 salade verte'
    ],
    etapes: [
      'Préchauffe le four à 180 °C. Mets la pâte dans un moule et pique le fond.',
      'Fais fondre les poireaux émincés 12 minutes dans le beurre.',
      'Répartis les poireaux et le saumon en dés sur la pâte.',
      'Bats les œufs et la crème, sale, poivre et verse dessus.',
      'Enfourne 35 minutes, jusqu\'à ce que la tarte soit bien prise. Sers avec la salade.'
    ]
  },
  {
    id: 287, cat: 'diner', premium: false,
    emoji: '🥓', nom: 'Tarte flambée',
    temps: '25 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    benefices: 'Fine, croustillante, comme en Alsace.',
    ingredients: [
      '1 pâte à pizza',
      '15 cl de crème fraîche',
      '100 g de fromage blanc',
      '150 g de lardons',
      '2 oignons',
      '1/2 salade verte'
    ],
    etapes: [
      'Préchauffe le four à 240 °C. Étale la pâte le plus finement possible sur une plaque.',
      'Mélange la crème et le fromage blanc, poivre et étale sur la pâte.',
      'Ajoute les oignons en très fines lamelles et les lardons.',
      'Enfourne 12 à 15 minutes, jusqu\'à ce que les bords soient bien dorés et les lardons cuits. Sers avec la salade.'
    ]
  },
  {
    id: 288, cat: 'dejeuner', premium: false,
    emoji: '🐐', nom: 'Tarte chèvre, courgettes et miel',
    temps: '50 min', portion: '4 portions', diff: 'Facile',
    tags: ['vg'],
    benefices: 'Un peu sucrée, un peu salée.',
    ingredients: [
      '1 pâte feuilletée',
      '3 courgettes',
      '150 g de fromage de chèvre',
      '3 œufs',
      '20 cl de crème liquide',
      '1 c. à s. de miel',
      '1 c. à s. d\'huile d\'olive',
      '1/2 salade verte'
    ],
    etapes: [
      'Préchauffe le four à 180 °C. Mets la pâte dans un moule et pique le fond.',
      'Fais revenir les courgettes en rondelles 10 minutes dans l\'huile, puis égoutte-les.',
      'Bats les œufs et la crème, sale et poivre.',
      'Répartis les courgettes et le chèvre en rondelles sur la pâte, verse la crème et ajoute le miel.',
      'Enfourne 35 minutes et sers avec la salade.'
    ]
  },
  {
    id: 289, cat: 'petit-dejeuner', premium: false,
    emoji: '🫓', nom: 'Pâte à tout faire au skyr',
    temps: '20 min', portion: '1 grand pain ou 2 petits', diff: 'Facile',
    tags: ['vg'],
    nutri: { proteines: '++' },
    benefices: 'Quatre ingrédients, pas de temps de repos. Pour des pains, des wraps ou une petite pizza.',
    ingredients: [
      '120 g de skyr nature',
      '120 g de farine',
      '5 g de levure chimique',
      '1 pincée de sel'
    ],
    etapes: [
      'Mélange la farine, la levure et le sel. Ajoute le skyr et mélange à la cuillère, puis à la main, jusqu\'à former une boule.',
      'Si la pâte colle, ajoute un peu de farine. Si elle est trop sèche, ajoute une petite cuillère de skyr.',
      'Coupe-la en deux si tu veux deux petits pains. Étale-la sur un plan fariné, environ 5 mm d\'épaisseur.',
      'Fais-la cuire dans une poêle chaude, à feu moyen, 3 à 4 minutes de chaque côté. Elle doit être dorée et ne plus être pâteuse au milieu.'
    ],
    conseil: 'En pizza : étale-la finement, garnis-la et enfourne 12 à 15 minutes à 220 °C.'
  },
  {
    id: 290, cat: 'diner', premium: false,
    emoji: '🥙', nom: 'Pains farcis bœuf-cheddar',
    temps: '35 min', portion: '2 personnes', diff: 'Facile',
    tags: [],
    nutri: { fer: '++', proteines: '++' },
    benefices: 'La pâte au skyr, avec une garniture fondante. À manger avec les mains.',
    ingredients: [
      '240 g de skyr nature',
      '240 g de farine',
      '10 g de levure chimique',
      '1 pincée de sel',
      '250 g de bœuf haché',
      '1 oignon',
      '80 g de cheddar râpé',
      '2 c. à s. de coulis de tomate',
      '1 c. à c. de paprika',
      '1 c. à s. d\'huile',
      '1/2 salade verte',
      '2 tomates'
    ],
    etapes: [
      'Mélange la farine, la levure, le sel et le skyr jusqu\'à former une boule. Coupe-la en 4.',
      'Fais revenir l\'oignon haché dans l\'huile, puis la viande et le paprika, jusqu\'à ce qu\'elle soit bien cuite. Ajoute le coulis et le cheddar, mélange et laisse tiédir.',
      'Étale chaque morceau de pâte en rond, mets de la garniture au milieu, referme et soude bien les bords. Aplatis doucement.',
      'Fais cuire à la poêle, à feu moyen-doux, 4 à 5 minutes de chaque côté, jusqu\'à ce que la pâte soit dorée et cuite.',
      'Sers avec la salade et les tomates.'
    ],
    conseil: 'Ils se congèlent cuits. Réchauffe-les au four ou à l\'air fryer.'
  }
];
