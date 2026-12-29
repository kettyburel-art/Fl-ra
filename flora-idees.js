/* ================================================================
   FLŌRA — RECETTES CRÉÉES À PARTIR DU PLACARD
   Un produit scanné ou coché → des recettes composées sur l'appareil,
   complétées avec ce qu'il y a dans le placard. Sans Internet ni IA.
   - PRODUITS : quantité, nom et cuisson de chaque ingrédient
   - PLATS : façons de les assembler, avec les associations permises
   - une idée a un numéro provisoire (900000001…) ; elle n'est enregistrée dans
     « Mes recettes » que si on la garde ou si on la met dans l'agenda
   À charger EN DERNIER. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  if (typeof coursesProduit !== 'function' || typeof openRecette !== 'function') return;

  // clé (nom reconnu par la liste de courses) : [ligne, dans le titre, « le … », cuisson, minutes, spécial]
  // spécial : fin = s'ajoute à la fin, déjà cuit
  var PRODUITS = {
    // protéines
    'Poulet': ['300 g de poulet', 'poulet', 'le poulet', 'Coupe le poulet en morceaux et fais-le dorer 8 à 10 minutes dans l\'huile, jusqu\'à ce qu\'il ne soit plus rose au centre.', 10],
    'Dinde': ['300 g d\'escalopes de dinde', 'dinde', 'la dinde', 'Coupe la dinde en morceaux et fais-la dorer 8 à 10 minutes dans l\'huile, jusqu\'à ce qu\'elle ne soit plus rose au centre.', 10],
    'Bœuf haché': ['250 g de bœuf haché', 'bœuf haché', 'la viande', 'Fais cuire la viande dans l\'huile en l\'émiettant, jusqu\'à ce qu\'elle soit bien brune.', 8],
    'Bœuf': ['300 g de bœuf à griller', 'bœuf', 'le bœuf', 'Coupe le bœuf en fines lamelles et saisis-le 3 minutes à feu vif dans l\'huile.', 4],
    'Porc': ['300 g de filet mignon de porc', 'porc', 'le porc', 'Coupe le porc en petits morceaux et fais-le dorer 10 minutes dans l\'huile, jusqu\'à ce qu\'il soit cuit à cœur.', 10],
    'Saucisses': ['2 saucisses', 'saucisses', 'les saucisses', 'Coupe les saucisses en rondelles et fais-les dorer 10 minutes dans l\'huile, jusqu\'à ce qu\'elles soient cuites à cœur.', 10],
    'Crevettes': ['250 g de crevettes décortiquées', 'crevettes', 'les crevettes', 'Fais cuire les crevettes 3 à 4 minutes dans l\'huile, jusqu\'à ce qu\'elles soient bien roses.', 4],
    'Gambas': ['300 g de gambas décortiquées', 'gambas', 'les gambas', 'Fais cuire les gambas 4 à 5 minutes dans l\'huile, jusqu\'à ce qu\'elles soient bien roses.', 5],
    'Saumon': ['2 pavés de saumon', 'saumon', 'le saumon', 'Coupe le saumon en gros cubes et fais-le cuire 5 à 6 minutes dans l\'huile, jusqu\'à ce qu\'il se détache facilement.', 6],
    'Cabillaud': ['300 g de cabillaud', 'cabillaud', 'le cabillaud', 'Coupe le cabillaud en gros morceaux et fais-le cuire 6 minutes dans l\'huile, jusqu\'à ce qu\'il se détache facilement.', 6],
    'Lardons': ['150 g de lardons', 'lardons', 'les lardons', 'Fais dorer les lardons 6 minutes dans la poêle, sans huile.', 6],
    'Jambon': ['2 tranches de jambon', 'jambon', 'le jambon en morceaux', '', 0, 'fin'],
    'Thon en boîte': ['1 boîte de thon au naturel', 'thon', 'le thon égoutté', '', 0, 'fin'],
    'Saumon fumé': ['150 g de saumon fumé', 'saumon fumé', 'le saumon fumé en lanières', '', 0, 'fin'],
    'Surimi': ['200 g de surimi', 'surimi', 'le surimi', '', 0, 'fin'],
    'Pois chiches': ['1 boîte de pois chiches', 'pois chiches', 'les pois chiches rincés', '', 0, 'fin'],
    'Haricots rouges': ['1 boîte de haricots rouges', 'haricots rouges', 'les haricots rouges rincés', '', 0, 'fin'],
    'Tofu': ['200 g de tofu ferme', 'tofu', 'le tofu', 'Coupe le tofu en dés et fais-le dorer 8 minutes dans l\'huile.', 8],
    // légumes
    'Courgettes': ['2 courgettes', 'courgettes', 'les courgettes', 'les courgettes en rondelles 8 minutes', 8],
    'Carottes': ['2 carottes', 'carottes', 'les carottes', 'les carottes en fines rondelles 12 minutes, avec un petit verre d\'eau et un couvercle', 12],
    'Brocoli': ['1/2 brocoli', 'brocoli', 'le brocoli', 'le brocoli en petits morceaux 8 minutes, avec un petit verre d\'eau et un couvercle', 8],
    'Poivrons': ['1 poivron', 'poivron', 'le poivron', 'le poivron en lamelles 8 minutes', 8],
    'Champignons': ['200 g de champignons', 'champignons', 'les champignons', 'les champignons en lamelles 6 minutes', 6],
    'Épinards': ['3 poignées d\'épinards', 'épinards', 'les épinards', 'les épinards 3 minutes', 3],
    'Petits pois': ['150 g de petits pois surgelés', 'petits pois', 'les petits pois', 'les petits pois 7 minutes, avec un petit verre d\'eau', 7],
    'Haricots verts': ['200 g de haricots verts surgelés', 'haricots verts', 'les haricots verts', 'les haricots verts 10 minutes, avec un petit verre d\'eau et un couvercle', 10],
    'Aubergines': ['1 aubergine', 'aubergine', 'l\'aubergine', 'l\'aubergine en dés 12 minutes', 12],
    'Chou-fleur': ['1/2 chou-fleur', 'chou-fleur', 'le chou-fleur', 'le chou-fleur en petits morceaux 12 minutes, avec un petit verre d\'eau et un couvercle', 12],
    'Poireaux': ['2 poireaux', 'poireaux', 'les poireaux', 'les poireaux émincés 10 minutes à feu doux', 10],
    'Tomates': ['2 tomates', 'tomates', 'les tomates', 'les tomates en morceaux 5 minutes', 5],
    'Maïs': ['1 petite boîte de maïs', 'maïs', 'le maïs égoutté', 'le maïs égoutté 2 minutes', 2],
    'Concombre': ['1/2 concombre', 'concombre', 'le concombre en dés', '', 0],
    'Avocats': ['1 avocat', 'avocat', 'l\'avocat en tranches', '', 0],
    // féculents
    'Riz': ['150 g de riz', 'riz', 'le riz', 'Fais cuire le riz comme indiqué sur le paquet.', 12],
    'Pâtes': ['200 g de pâtes', 'pâtes', 'les pâtes', 'Fais cuire les pâtes comme indiqué sur le paquet.', 10],
    'Nouilles de riz': ['150 g de nouilles de riz', 'nouilles', 'les nouilles', 'Prépare les nouilles comme indiqué sur le paquet.', 6],
    'Nouilles udon': ['400 g de nouilles udon', 'udon', 'les udon', 'Prépare les udon comme indiqué sur le paquet.', 5],
    'Semoule': ['150 g de semoule', 'semoule', 'la semoule', 'Prépare la semoule comme indiqué sur le paquet.', 6],
    'Quinoa': ['150 g de quinoa', 'quinoa', 'le quinoa', 'Rince le quinoa et fais-le cuire comme indiqué sur le paquet.', 14],
    'Gnocchis': ['400 g de gnocchis', 'gnocchis', 'les gnocchis', 'Fais cuire les gnocchis comme indiqué sur le paquet.', 4],
    'Pommes de terre': ['500 g de pommes de terre', 'pommes de terre', 'les pommes de terre', 'Fais cuire les pommes de terre en morceaux 18 minutes à l\'eau salée, puis égoutte-les.', 18],
    'Patates douces': ['1 grosse patate douce', 'patate douce', 'la patate douce', 'Fais cuire la patate douce en morceaux 15 minutes à l\'eau salée, puis égoutte-la.', 15],
    // fromages
    'Emmental': ['80 g d\'emmental râpé', 'fromage', 'l\'emmental', '', 0], 'Mozzarella': ['1 boule de mozzarella', 'mozzarella', 'la mozzarella en morceaux', '', 0],
    'Feta': ['80 g de feta', 'feta', 'la feta émiettée', '', 0], 'Cheddar': ['80 g de cheddar', 'cheddar', 'le cheddar', '', 0]
  };
  var VIANDES = ['Poulet', 'Bœuf haché', 'Dinde', 'Porc', 'Saucisses'], MER = ['Crevettes', 'Saumon', 'Gambas', 'Cabillaud'];
  var FROMAGES = ['Emmental', 'Mozzarella', 'Cheddar', 'Feta'];

  // ---------- petites phrases ----------
  function P(k) { return PRODUITS[k]; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function au(k) { // « au poulet », « aux crevettes », « à l'aubergine »
    var n = P(k)[1], l = P(k)[2];
    return l.indexOf('les ') === 0 ? 'aux ' + n : l.indexOf('l\'') === 0 ? 'à l\'' + n : l.indexOf('la ') === 0 && k !== 'Bœuf haché' ? 'à la ' + n : 'au ' + n;
  }
  function cuire(v) { return 'Dans la même poêle, fais cuire ' + P(v)[3] + '.'; }
  function poele(c, sauce) { // féculent, protéine, légume, puis sauce
    var fin = P(c.p)[5] === 'fin', E = [P(c.f)[3]];
    if (!fin) E.push(P(c.p)[3] + ' Mets-' + (/^les /.test(P(c.p)[2]) ? 'les' : /^la /.test(P(c.p)[2]) ? 'la' : 'le') + ' de côté.');
    E.push(fin ? 'Dans une poêle huilée, fais cuire ' + P(c.v)[3] + '.' : cuire(c.v));
    E.push(sauce.replace('{p}', P(c.p)[2]));
    return E;
  }
  function duree(c) { var t = 0; Object.keys(c).forEach(function(s) { if (P(c[s]) && s !== 'f') t += P(c[s])[4]; }); return Math.max(t + 7, (c.f ? P(c.f)[4] : 0) + 5); }

  // ---------- les sushis ----------
  var SUSHI = /sushi|vinaigre de riz|maki|\bnori\b|wasabi|surimi|riz.*(rond|japonais)/;
  var RIZ = ['200 g de riz à sushi', '3 c. à s. de vinaigre de riz', '1 c. à s. de sucre'];
  var RIZ_CUIT = 'Rince le riz jusqu\'à ce que l\'eau soit claire et fais-le cuire comme indiqué sur le paquet. Mélange-le chaud avec le vinaigre et le sucre, puis laisse tiédir.';
  var JOUR = 'Mange-les le jour même et garde-les au frigo en attendant.';
  var BATON = { 'Avocats': 'l\'avocat en lamelles', 'Concombre': 'le concombre en bâtonnets', 'Carottes': 'les carottes râpées' };
  function prep(p) { return P(p)[3] || (p === 'Thon en boîte' ? 'Égoutte bien le thon.' : ''); }

  // ---------- les plats ----------
  // cases : p protéine, v légume, f féculent, g fromage ; le premier choix sert si rien n'est au placard
  var PLATS = [
    { id: 'coco', emoji: '🍛', cases: { p: ['Poulet', 'Crevettes', 'Gambas', 'Dinde', 'Cabillaud', 'Saumon', 'Pois chiches', 'Tofu'], v: ['Courgettes', 'Carottes', 'Poivrons', 'Épinards', 'Brocoli', 'Petits pois', 'Haricots verts', 'Aubergines', 'Chou-fleur'], f: ['Riz', 'Semoule', 'Nouilles de riz', 'Quinoa'] }, avec: ['Lait de coco', 'Curry'],
      nom: function(c) { return 'Curry coco ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['200 ml de lait de coco', '2 c. à c. de curry en poudre', '1 oignon', '1 c. à s. d\'huile'], mot: 'Doux, crémeux, avec de la sauce pour tout le monde.',
      etapes: function(c) { return poele(c, 'Ajoute l\'oignon émincé et le curry, remue 2 minutes, puis verse le lait de coco. Remets {p}, sale et laisse mijoter 6 minutes.').concat(['Sers avec ' + P(c.f)[2] + '.']); } },
    { id: 'soja', emoji: '🥢', cases: { p: ['Poulet', 'Bœuf', 'Crevettes', 'Porc', 'Saumon', 'Dinde', 'Gambas', 'Tofu'], v: ['Brocoli', 'Carottes', 'Poivrons', 'Champignons', 'Courgettes', 'Haricots verts', 'Petits pois'], f: ['Riz', 'Nouilles de riz', 'Nouilles udon'] }, avec: ['Sauce soja', 'Miel'],
      nom: function(c) { return maj(P(c.f)[1]) + ' ' + au(c.p) + ' soja-miel et ' + P(c.v)[1]; }, plus: ['3 c. à s. de sauce soja', '1 c. à s. de miel', '1 gousse d\'ail', '1 c. à s. d\'huile'], mot: 'Sucré-salé et brillant, comme chez le traiteur.',
      etapes: function(c) { return poele(c, 'Remets {p}, ajoute l\'ail, la sauce soja et le miel, puis remue 2 minutes jusqu\'à ce que ça brille.').concat(['Sers avec ' + P(c.f)[2] + '.']); } },
    { id: 'tomate', emoji: '🍅', cases: { p: ['Bœuf haché', 'Poulet', 'Saucisses', 'Thon en boîte', 'Dinde', 'Crevettes', 'Cabillaud', 'Pois chiches', 'Haricots rouges'], v: ['Courgettes', 'Poivrons', 'Champignons', 'Aubergines', 'Carottes', 'Épinards'], f: ['Pâtes', 'Riz', 'Semoule', 'Gnocchis', 'Quinoa'] }, avec: ['Tomates concassées', 'Coulis de tomate'],
      nom: function(c) { return maj(P(c.f)[1]) + ' ' + au(c.p) + ', tomate et ' + P(c.v)[1]; }, plus: ['400 g de tomates concassées', '1 oignon', '1 gousse d\'ail', '1 c. à c. d\'origan', '1 c. à s. d\'huile d\'olive'], mot: 'Une bonne sauce tomate qui mijote, et tout le monde se ressert.',
      etapes: function(c) { return poele(c, 'Ajoute l\'oignon et l\'ail hachés, 3 minutes, puis les tomates et l\'origan. Remets {p}, sale et laisse mijoter 10 minutes.').concat(['Sers avec ' + P(c.f)[2] + '.']); } },
    { id: 'creme', emoji: '🍄', cases: { p: ['Poulet', 'Lardons', 'Saumon', 'Jambon', 'Dinde', 'Porc', 'Saucisses', 'Saumon fumé'], v: ['Champignons', 'Épinards', 'Brocoli', 'Poireaux', 'Petits pois', 'Courgettes'], f: ['Pâtes', 'Gnocchis', 'Riz', 'Pommes de terre'] }, avec: ['Crème', 'Moutarde'],
      nom: function(c) { return maj(P(c.f)[1]) + ' ' + au(c.p) + ', crème et ' + P(c.v)[1]; }, plus: ['15 cl de crème liquide', '1 c. à c. de moutarde', '1 oignon', '1 c. à s. d\'huile'], mot: 'Crémeux et réconfortant, sans rien de compliqué.',
      etapes: function(c) { return poele(c, 'Ajoute l\'oignon émincé 3 minutes, puis la crème et la moutarde. Remets {p} et réchauffe 3 minutes à feu doux.').concat(['Mélange avec ' + P(c.f)[2] + ', poivre et sers.']); } },
    { id: 'four', emoji: '🍗', cases: { p: ['Poulet', 'Saucisses', 'Saumon', 'Cabillaud', 'Dinde'], v: ['Carottes', 'Courgettes', 'Poivrons', 'Brocoli', 'Chou-fleur', 'Aubergines', 'Tomates'], f: ['Pommes de terre', 'Patates douces'] }, avec: ['Paprika', 'Huile d\'olive'],
      nom: function(c) { return maj(P(c.p)[1]) + ' au four, ' + P(c.f)[1] + ' et ' + P(c.v)[1]; }, plus: ['2 c. à s. d\'huile d\'olive', '1 c. à c. de paprika', '1/2 citron'], mot: 'Une seule plaque, et le four s\'occupe de tout.', temps: function() { return 50; },
      etapes: function(c) { var mer = MER.indexOf(c.p) >= 0; return ['Préchauffe le four à 200 °C.', 'Coupe ' + P(c.f)[2] + ' et ' + P(c.v)[2] + ' en petits morceaux. Mélange-les sur une plaque avec l\'huile, le paprika et du sel, puis enfourne ' + (mer ? 25 : 20) + ' minutes.', 'Ajoute ' + P(c.p)[2] + (c.p === 'Poulet' || c.p === 'Dinde' ? ' en morceaux' : '') + ' et remets au four ' + (mer ? '12 à 15 minutes, jusqu\'à ce que le poisson se détache facilement.' : '20 à 25 minutes. Vérifie que la viande est bien cuite au centre.'), 'Arrose de citron et sers.']; } },
    { id: 'salade', emoji: '🥗', cases: { p: ['Thon en boîte', 'Poulet', 'Crevettes', 'Jambon', 'Saumon', 'Pois chiches', 'Surimi', 'Saumon fumé'], v: ['Concombre', 'Avocats', 'Tomates', 'Maïs'], f: ['Riz', 'Pâtes', 'Semoule', 'Quinoa', 'Pommes de terre'] }, avec: ['Carottes', 'Citrons'],
      nom: function(c) { return 'Salade de ' + P(c.f)[1] + ' ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['1 carotte', '1/2 citron', '2 c. à s. d\'huile d\'olive'], mot: 'Fraîche, complète, et facile à emporter.',
      etapes: function(c) { var E = [P(c.f)[3] + ' Rince à l\'eau froide et égoutte bien.']; if (P(c.p)[3]) E.push(P(c.p)[3]); return E.concat(['Râpe la carotte. Mélange-la avec ' + P(c.f)[2] + ', ' + P(c.p)[2] + ' et ' + P(c.v)[2] + '.', 'Assaisonne avec l\'huile, le citron, du sel et du poivre. Garde au frigo jusqu\'au repas.']); } },
    { id: 'rizsaute', emoji: '🍚', cases: { p: ['Jambon', 'Crevettes', 'Poulet', 'Lardons', 'Porc'], v: ['Petits pois', 'Carottes', 'Poivrons', 'Courgettes', 'Champignons'], f: ['Riz'] }, avec: ['Œufs', 'Sauce soja'],
      nom: function(c) { return 'Riz sauté ' + au(c.p) + ', œuf et ' + P(c.v)[1]; }, plus: ['2 œufs', '2 c. à s. de sauce soja', '1 c. à s. d\'huile'], mot: 'Tout dans la même poêle, très peu de vaisselle.',
      etapes: function(c) { return poele(c, 'Pousse les légumes sur le côté, casse les œufs et brouille-les jusqu\'à ce qu\'ils soient pris.').concat(['Ajoute le riz, ' + P(c.p)[2] + ' et la sauce soja. Fais sauter 3 minutes à feu vif.']); } },
    { id: 'gratin', emoji: '🧀', cases: { p: ['Jambon', 'Lardons', 'Thon en boîte', 'Poulet'], v: ['Brocoli', 'Courgettes', 'Chou-fleur', 'Épinards', 'Poireaux'], f: ['Pâtes', 'Pommes de terre'], g: ['Emmental', 'Mozzarella', 'Cheddar'] }, avec: ['Crème'],
      nom: function(c) { return 'Gratin de ' + P(c.f)[1] + ' ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['20 cl de crème liquide', '1 c. à s. d\'huile'], mot: 'Doré dessus, fondant dessous.', temps: function(c) { return duree(c) + 15; },
      etapes: function(c) { return poele(c, 'Mélange tout dans un plat avec {p}, la crème, du sel et du poivre.').concat(['Ajoute ' + P(c.g)[2] + ' et enfourne 15 minutes à 200 °C.']); } },
    { id: 'omelette', emoji: '🍳', cases: { v: ['Champignons', 'Pommes de terre', 'Courgettes', 'Épinards', 'Poivrons', 'Tomates'], g: ['Emmental', 'Feta', 'Mozzarella', 'Cheddar'] }, avec: ['Œufs'],
      nom: function(c) { return 'Omelette ' + au(c.v) + ' et ' + P(c.g)[1]; }, plus: ['5 œufs', '1 c. à s. d\'huile', '1/2 salade verte'], mot: 'Prête en un rien de temps, avec une salade à côté.',
      etapes: function(c) { return [c.v === 'Pommes de terre' ? 'Coupe les pommes de terre en petits dés et fais-les dorer 15 minutes dans l\'huile, jusqu\'à ce qu\'elles soient tendres.' : 'Dans une poêle huilée, fais cuire ' + P(c.v)[3] + '.', 'Bats les œufs avec du sel et du poivre, puis verse-les dans la poêle.', 'Ajoute ' + P(c.g)[2] + ' et laisse cuire à feu doux jusqu\'à ce que l\'omelette soit prise. Sers avec la salade.']; } },
    { id: 'wrap', emoji: '🌯', cases: { p: ['Poulet', 'Bœuf haché', 'Jambon', 'Thon en boîte', 'Haricots rouges', 'Dinde'], v: ['Poivrons', 'Tomates', 'Maïs', 'Champignons'], g: ['Cheddar', 'Emmental', 'Mozzarella'] }, avec: ['Tortillas'],
      nom: function(c) { return 'Quesadillas ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['4 tortillas de blé', '1 c. à c. de paprika', '1 c. à s. d\'huile'], mot: 'Croustillant, fondant, ça se mange avec les doigts.',
      etapes: function(c) { return (P(c.p)[3] ? [P(c.p)[3], cuire(c.v)] : ['Dans une poêle huilée, fais cuire ' + P(c.v)[3] + '.']).concat(['Mélange avec ' + P(c.p)[2] + ' et le paprika. Étale sur une moitié de chaque tortilla, ajoute ' + P(c.g)[2] + ' et replie.', 'Fais dorer 2 à 3 minutes de chaque côté dans une poêle sèche.']); } },
    { id: 'quiche', emoji: '🥧', cases: { p: ['Lardons', 'Jambon', 'Thon en boîte', 'Saumon', 'Poulet'], v: ['Poireaux', 'Courgettes', 'Champignons', 'Épinards', 'Brocoli', 'Tomates'], g: ['Emmental', 'Feta', 'Mozzarella'] }, avec: ['Pâte brisée', 'Pâte feuilletée', 'Œufs', 'Crème'], portion: '4 portions',
      nom: function(c) { return 'Quiche ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['1 pâte brisée', '3 œufs', '20 cl de crème liquide', '1 c. à s. d\'huile'], mot: 'Bonne chaude ou froide, donc parfaite pour deux jours.', temps: function() { return 55; },
      etapes: function(c) { return ['Préchauffe le four à 180 °C. Mets la pâte dans un moule et pique le fond.'].concat(P(c.p)[3] ? [P(c.p)[3], cuire(c.v)] : ['Dans une poêle huilée, fais cuire ' + P(c.v)[3] + '.'], ['Bats les œufs et la crème, sale un peu et poivre.', 'Répartis ' + P(c.p)[2] + ' et ' + P(c.v)[2] + ' sur la pâte, verse la crème, ajoute ' + P(c.g)[2] + ' et enfourne 35 minutes.']); } },
    { id: 'tartine', emoji: '🥪', cases: { p: ['Jambon', 'Thon en boîte', 'Poulet', 'Lardons'], v: ['Tomates', 'Champignons', 'Courgettes', 'Avocats'], g: ['Emmental', 'Mozzarella', 'Cheddar', 'Feta'] }, avec: ['Pain', 'Baguette'],
      nom: function(c) { return 'Tartines gratinées ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['4 tranches de pain', '1/2 salade verte', '1 c. à s. d\'huile'], mot: 'Pour les jours sans courage, mais avec faim.',
      etapes: function(c) { var cru = c.v === 'Avocats' || c.v === 'Tomates'; return (P(c.p)[3] ? [P(c.p)[3]] : []).concat(cru ? [] : ['Dans une poêle huilée, fais cuire ' + P(c.v)[3] + '.'], ['Répartis ' + P(c.p)[2] + (c.v === 'Avocats' ? '' : ' et ' + (c.v === 'Tomates' ? 'les tomates en tranches' : P(c.v)[2])) + ' sur le pain, puis ajoute ' + P(c.g)[2] + '.', 'Enfourne 8 à 10 minutes à 200 °C, jusqu\'à ce que ce soit doré.', (c.v === 'Avocats' ? 'Ajoute l\'avocat en tranches et sers' : 'Sers') + ' avec la salade.']); } },
    { id: 'lentilles', emoji: '🥘', cases: { p: ['Saucisses', 'Lardons', 'Poulet'], v: ['Carottes', 'Poireaux', 'Champignons'] }, avec: ['Lentilles'],
      nom: function(c) { return 'Lentilles mijotées ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['150 g de lentilles vertes', '1 oignon', '1 c. à c. de thym', '1 c. à s. de moutarde', '1 c. à s. d\'huile'], mot: 'Un plat de bistrot, complet et pas cher.', temps: function(c) { return duree(c) + 28; },
      etapes: function(c) { return [P(c.p)[3] + ' Mets de côté.', 'Dans la même cocotte, fais cuire l\'oignon émincé avec ' + P(c.v)[3] + '.', 'Ajoute les lentilles rincées, le thym et 60 cl d\'eau. Laisse mijoter 25 à 30 minutes, jusqu\'à ce que les lentilles soient tendres.', 'Remets ' + P(c.p)[2] + ', réchauffe 3 minutes, sale et sers avec la moutarde.']; } },
    // ---------- riz à sushi ----------
    { id: 'california', emoji: '🍣', si: SUSHI, cases: { p: ['Surimi', 'Crevettes', 'Saumon fumé', 'Thon en boîte', 'Saumon', 'Poulet'], v: ['Avocats', 'Concombre'] }, avec: [],
      nom: function(c) { return 'California rolls ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: RIZ.concat(['3 feuilles de nori', '4 c. à s. de fromage frais', '3 c. à s. de graines de sésame', '2 c. à s. de sauce soja', '1 c. à s. d\'huile']), mot: 'Le riz à l\'extérieur, le croquant du sésame, et tout est cuit ou fumé.', temps: function() { return 45; },
      etapes: function(c) { return [RIZ_CUIT, prep(c.p), 'Pose une feuille de nori sur du film alimentaire. Étale le riz dessus avec les mains mouillées et parsème de sésame.', 'Retourne le tout : le riz est dessous. Tartine un peu de fromage frais, puis ajoute ' + P(c.p)[2] + ' et ' + BATON[c.v] + '.', 'Roule bien serré en t\'aidant du film, sans l\'enfermer dedans. Retire le film, coupe en 6 à 8 morceaux avec un couteau mouillé et sers avec la sauce soja.']; }, conseil: JOUR },
    { id: 'chirashi', emoji: '🍣', si: SUSHI, cases: { p: ['Saumon fumé', 'Crevettes', 'Surimi', 'Saumon', 'Gambas', 'Thon en boîte'], v: ['Avocats', 'Carottes'] }, avec: [],
      nom: function(c) { return 'Chirashi ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: RIZ.concat(['2 œufs', '1/2 concombre', '2 c. à s. de sauce soja', '1 c. à s. de graines de sésame', '1 c. à s. d\'huile']), mot: 'Un bol de riz vinaigré couvert de bonnes choses. Rien à rouler.', temps: function() { return 35; },
      etapes: function(c) { return [RIZ_CUIT, 'Bats les œufs, fais-en une omelette fine et bien prise, puis coupe-la en lanières.', prep(c.p), 'Répartis le riz dans deux bols. Dispose dessus ' + P(c.p)[2] + ', ' + BATON[c.v] + ', le concombre en tranches et l\'omelette.', 'Termine avec la sauce soja et le sésame.']; }, conseil: 'Mange-le le jour même.' },
    { id: 'temaki', emoji: '🍙', si: SUSHI, cases: { p: ['Crevettes', 'Saumon fumé', 'Surimi', 'Poulet', 'Thon en boîte', 'Saumon'], v: ['Concombre', 'Avocats', 'Carottes'] }, avec: [],
      nom: function(c) { return 'Temakis ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: RIZ.concat(['4 feuilles de nori', '2 c. à s. de mayonnaise', '4 feuilles de salade', '2 c. à s. de sauce soja', '1 c. à s. d\'huile']), mot: 'Des cornets que chacun roule à table.', temps: function() { return 35; },
      etapes: function(c) { return [RIZ_CUIT, prep(c.p), 'Coupe les feuilles de nori en deux. Mets sur la table le riz, la salade, la mayonnaise, ' + P(c.p)[2] + ' et ' + BATON[c.v] + '.', 'Pose un peu de riz et de garniture sur un coin de nori, puis roule en cornet. Mange aussitôt, tant que c\'est croustillant.']; } },
    { id: 'poke', emoji: '🥗', si: SUSHI, cases: { p: ['Crevettes', 'Saumon', 'Poulet', 'Saumon fumé', 'Surimi', 'Thon en boîte'], v: ['Avocats', 'Concombre'] }, avec: [],
      nom: function(c) { return 'Poke bowl ' + au(c.p) + ', mangue et ' + P(c.v)[1]; }, plus: ['150 g de riz à sushi', '1 c. à s. de vinaigre de riz', '1 mangue', '1 carotte', '2 c. à s. de sauce soja', '1/2 citron vert', '1 c. à s. de graines de sésame', '1 c. à s. d\'huile'], mot: 'Frais, sucré-salé, très coloré.', temps: function() { return 30; },
      etapes: function(c) { return ['Rince le riz, fais-le cuire comme indiqué sur le paquet, puis mélange-le avec le vinaigre.', prep(c.p), 'Coupe la mangue en dés et râpe la carotte.', 'Répartis le riz dans deux bols, puis ajoute ' + P(c.p)[2] + ', ' + P(c.v)[2] + ', la mangue et la carotte.', 'Arrose de sauce soja et de citron vert, puis parsème de sésame.']; } },
    { id: 'burrito', emoji: '🌯', si: SUSHI, cases: { p: ['Poulet', 'Crevettes', 'Surimi', 'Thon en boîte', 'Saumon fumé', 'Saumon'], v: ['Avocats', 'Concombre', 'Carottes'] }, avec: [],
      nom: function(c) { return 'Sushi burrito ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: RIZ.concat(['4 feuilles de nori', '4 feuilles de salade', '2 c. à s. de mayonnaise', '1 c. à s. d\'huile']), mot: 'Un énorme maki qu\'on mange comme un wrap.', temps: function() { return 40; },
      etapes: function(c) { return [RIZ_CUIT, prep(c.p) && prep(c.p) + (P(c.p)[3] ? ' Laisse tiédir.' : ''), 'Colle deux feuilles de nori ensemble en mouillant le bord et étale le riz dessus.', 'Ajoute la mayonnaise, la salade, ' + P(c.p)[2] + ' et ' + BATON[c.v] + '.', 'Roule bien serré, laisse reposer 2 minutes et coupe en deux. Fais pareil pour le deuxième.']; }, conseil: JOUR },
    { id: 'nigiri', emoji: '🍣', si: SUSHI, cases: { p: ['Saumon fumé', 'Crevettes'] }, avec: [],
      nom: function(c) { return 'Nigiris ' + au(c.p) + ' et à l\'omelette'; }, plus: RIZ.concat(['3 œufs', '1/2 concombre', '2 c. à s. de sauce soja', '1 c. à s. d\'huile']), mot: 'Des petites bouchées, sans feuille d\'algue et sans rien rouler.', temps: function() { return 35; },
      etapes: function(c) { return [RIZ_CUIT, 'Bats les œufs et fais-en une omelette épaisse, bien prise. Coupe-la en rectangles.', prep(c.p), 'Mouille tes mains et forme des petits boudins de riz, bien tassés.', 'Pose dessus ' + P(c.p)[2] + ' ou l\'omelette et appuie doucement. Sers avec le concombre et la sauce soja.']; }, conseil: JOUR },
    { id: 'sushibowl', emoji: '🍣', si: SUSHI, cases: { p: ['Saumon', 'Crevettes', 'Thon en boîte', 'Poulet', 'Gambas', 'Surimi', 'Saumon fumé'], v: ['Avocats', 'Concombre'] }, avec: ['Riz', 'Sauce soja', 'Vinaigre de riz'],
      nom: function(c) { return 'Sushi bowl ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['150 g de riz à sushi', '2 c. à s. de vinaigre de riz', '1 c. à c. de sucre', '1 carotte', '2 c. à s. de sauce soja', '1 c. à s. de graines de sésame', '1 c. à s. d\'huile'], mot: 'Le goût des sushis, sans avoir à rouler quoi que ce soit.', temps: function() { return 30; },
      etapes: function(c) { return ['Rince le riz jusqu\'à ce que l\'eau soit claire, puis fais-le cuire comme indiqué sur le paquet.', 'Mélange le riz chaud avec le vinaigre et le sucre. Laisse tiédir.', prep(c.p), 'Râpe la carotte. Mets le riz dans deux bols, puis ajoute ' + P(c.p)[2] + ', ' + P(c.v)[2] + ' et la carotte.', 'Termine avec la sauce soja et le sésame.']; } },
    { id: 'onigiri', emoji: '🍙', si: SUSHI, cases: { p: ['Thon en boîte', 'Saumon', 'Poulet', 'Crevettes'] }, avec: ['Riz', 'Mayonnaise', 'Algue nori'],
      nom: function(c) { return 'Onigiris ' + au(c.p) + ' et mayonnaise'; }, plus: ['200 g de riz à sushi', '2 c. à s. de mayonnaise', '2 feuilles de nori', '1/2 concombre', '1 c. à s. de sauce soja', '1 c. à s. d\'huile'], mot: 'Des boules de riz fourrées, à manger avec les mains.', temps: function() { return 40; },
      etapes: function(c) { return ['Rince le riz et fais-le cuire comme indiqué sur le paquet. Laisse-le tiédir avec une pincée de sel.', (P(c.p)[3] ? P(c.p)[3] + ' Écrase-' + (/^les/.test(P(c.p)[2]) ? 'les' : 'le') + ' ou coupe en tout petits morceaux, puis mélange' : 'Égoutte bien le thon et mélange-le') + ' avec la mayonnaise.', 'Mouille tes mains. Prends une poignée de riz, creuse le milieu, mets un peu de garniture, puis referme en triangle.', 'Entoure d\'une bande de nori et sers avec le concombre et la sauce soja.']; }, conseil: 'Mange-les le jour même, et garde-les au frigo en attendant.' },
    { id: 'maki', emoji: '🍣', si: SUSHI, cases: { p: ['Saumon fumé', 'Thon en boîte', 'Surimi', 'Crevettes', 'Saumon', 'Poulet'], v: ['Concombre', 'Avocats'] }, avec: ['Riz', 'Algue nori', 'Vinaigre de riz'],
      nom: function(c) { return 'Makis maison ' + au(c.p) + ' et ' + P(c.v)[1]; }, plus: ['200 g de riz à sushi', '3 c. à s. de vinaigre de riz', '1 c. à s. de sucre', '4 feuilles de nori', '2 c. à s. de sauce soja', '1 c. à s. d\'huile'], mot: 'Une activité à faire à deux. Aucun poisson cru à préparer.', temps: function() { return 45; },
      etapes: function(c) { return ['Rince le riz, fais-le cuire comme indiqué sur le paquet, puis mélange-le au vinaigre et au sucre. Laisse tiédir.', prep(c.p), 'Coupe la garniture en bâtonnets. Étale une fine couche de riz sur chaque feuille de nori, en laissant 2 cm libres en haut.', 'Pose ' + P(c.p)[2] + ' et ' + (c.v === 'Avocats' ? 'l\'avocat' : 'le concombre') + ', roule bien serré et mouille le bord pour coller.', 'Coupe en 6 à 8 morceaux avec un couteau humide. Sers avec la sauce soja.']; }, conseil: 'Pas de natte en bambou ? Un torchon propre recouvert de film alimentaire fait l\'affaire.' },
    { id: 'rizaulait', emoji: '🍮', cat: 'snack', si: /riz.*(sushi|rond|japonais|dessert)|sushi/, cases: {}, avec: ['Riz', 'Lait'],
      nom: function() { return 'Riz au lait à la vanille'; }, plus: ['100 g de riz à sushi', '60 cl de lait', '50 g de sucre', '1 sachet de sucre vanillé'], mot: 'Le riz à sushi est parfait pour ça : il devient tout crémeux.', temps: function() { return 40; },
      etapes: function() { return ['Rince le riz. Fais chauffer le lait avec le sucre vanillé.', 'Verse le riz et laisse cuire 30 à 35 minutes à feu très doux, en remuant souvent.', 'Ajoute le sucre à la fin et mélange. Mange-le tiède ou froid.']; }, conseil: 'Garde-le au frigo et mange-le sous 2 jours.' }
  ];

  // ---------- placard ----------
  function net(n) { return n.replace(' (surgelé)', ''); }
  function reconnu(nom) { // produit préparé non reconnu (« Yopokki au poulet ») : pas un ingrédient
    var p = coursesProduit(nom);
    if (!p) return null;
    var prep = Object.keys(floraPlacardCustom).some(function(c) { return /plats|desserts|boissons préparées/i.test(c) && floraPlacardCustom[c].indexOf(nom) >= 0; });
    if (prep && !p.pret) return null;
    return p.nom === 'St Môret' ? 'Fromage frais' : net(p.nom);
  }
  function chezMoi() {
    var o = {};
    Object.keys(placardItems).forEach(function(k) { var n = placardItems[k] && reconnu(k); if (n) o[n] = true; });
    return o;
  }

  // Sans gluten, sans lactose, végétarien : étiquette posée seulement si aucun ingrédient ne pose question
  function etiquettes(L) {
    var t = coursesSansAccent(L.join(' | ')), T = [];
    if (!/pates|semoule|udon|gnocchi|tortilla|pain|pate |sauce soja|saucisse|farine|mayonnaise|surimi/.test(t)) T.push('sg');
    if (!/creme|fromage|surimi|emmental|mozza|feta|cheddar|lait(?! de coco)|beurre|saucisse|jambon|pate |pain|gnocchi|tortilla/.test(t)) T.push('sl');
    if (!/poulet|dinde|boeuf|porc|saucisse|crevette|gambas|surimi|saumon|cabillaud|lardon|jambon|thon/.test(t)) T.push('vg');
    return T;
  }

  function composer(plat, c, moi, nomBrut, cle) {
    var L = Object.keys(c).map(function(s) { return P(c[s])[0]; }).concat(plat.plus);
    if (cle === 'Riz' && /^riz [a-zà-ÿ ]{3,18}$/i.test(nomBrut)) L = L.map(function(x) { return x.replace(/^(\d+ g) de riz$/, '$1 de ' + nomBrut.toLowerCase()); });
    var nom = plat.nom(c), n = plat.temps ? plat.temps(c) : duree(c);
    n = Math.ceil(n / 5) * 5;
    var manque = L.filter(function(l) { return !aLaMaison(l, moi); });
    return { id: 0, cat: plat.cat || 'dejeuner', premium: false, emoji: plat.emoji, nom: nom, temps: n >= 60 ? '1 h' + (n > 60 ? ' ' + (n - 60) : '') : n + ' min', portion: plat.portion || '2 personnes', calories: 0, diff: 'Facile',
      tags: etiquettes(L), benefices: plat.mot, ingredients: L, etapes: plat.etapes(c).filter(Boolean), conseil: plat.conseil || '', isMyRecipe: true, plat: plat.id, manque: manque, bases: L.filter(function(l) { return aLaMaison(l, moi) === 1; }) };
  }
  // 2 : au placard ; 1 : une base (sel, huile, sauce soja…) à vérifier ; 0 : à acheter
  function aLaMaison(ligne, moi) {
    var p = coursesProduit(ligne.replace(/^[\d\/.,]+\s*(g|kg|ml|cl|c\. à [sc]\.)?\s*(petite |grosse )?(boîte |boule |gousse |sachet |tranches? |pavés? |poignées? |feuilles? )?(de |d')?/, ''));
    if (!p) return 0;
    var n = net(p.nom);
    return moi[n] ? 2 : p.rayon === 'base' || COURSES_FONDS.test(n) ? 1 : 0;
  }

  // Toutes les idées possibles avec ce produit, les plus faisables d'abord
  function idees(produit) {
    var cle = reconnu(produit), moi = chezMoi(), s = coursesSansAccent(produit), R = [], vus = {};
    // De quoi faire des sushis à la maison : le saumon, l'avocat ou les crevettes en donnent aussi
    var sushis = Object.keys(placardItems).some(function(k) { return placardItems[k] && /riz.*(sushi|rond|japonais)|\bnori\b/.test(coursesSansAccent(k)); });
    if (!cle) return [];
    moi[cle] = true;
    PLATS.forEach(function(plat, rang) {
      var special = plat.si && plat.si.test(s), slot = '';
      Object.keys(plat.cases).forEach(function(k) { if (plat.cases[k].indexOf(cle) >= 0) slot = k; });
      if (plat.si && !special && !(sushis && plat.cat !== 'snack' && (slot || plat.plus.some(function(l) { return coursesLire(l).some(function(p) { return net(p.nom) === cle && p.rayon !== 'base' && !COURSES_FONDS.test(cle) && cle !== 'Œufs' && cle !== 'Riz'; }); })))) return;
      if (!plat.si) {
        if (!slot && plat.avec.indexOf(cle) < 0) return;
      }
      for (var v = 0; v < 4; v++) {
        var c = {};
        Object.keys(plat.cases).forEach(function(k, i) {
          if (k === slot) { c[k] = cle; return; }
          var O = plat.cases[k].filter(function(x) { return x !== 'Tofu'; }), la = O.filter(function(x) { return moi[x]; });
          O = la.concat(O.filter(function(x) { return !moi[x]; }));
          c[k] = O[(i % 2 ? v : (v + (v > 1 ? 1 : 0)) % O.length) % O.length];
        });
        var r = composer(plat, c, moi, produit, cle);
        if (vus[r.nom]) continue;
        vus[r.nom] = true;
        r.note = r.manque.length + v * 0.6 + rang * 0.01 - (special ? 3 : 0) + (plat.cat ? 1.5 : 0);
        R.push(r);
      }
    });
    R = applyProfileFilter(R).sort(function(a, b) { return a.note - b.note; });
    // Une seule fois chaque sorte de plat par groupe de trois
    var S = [], reste = R.slice(), pris, i;
    while (reste.length) {
      pris = {};
      for (i = 0; i < reste.length && Object.keys(pris).length < 3;) {
        if (pris[reste[i].plat]) { i++; continue; }
        pris[reste[i].plat] = 1;
        S.push(reste.splice(i, 1)[0]);
      }
    }
    // Recettes déjà dans Flōra avec ce produit : elles complètent la liste
    var deja = applyProfileFilter(RECETTES).filter(function(r) {
      return !vus[r.nom] && (r.ingredients || []).some(function(l) { return coursesLire(l).some(function(p) { return net(p.nom) === cle; }); });
    });
    if (!COURSES_FONDS.test(cle) && cle !== 'Sel' && cle !== 'Poivre') S = S.concat(deja);
    return S.slice(0, 36);
  }

  // ---------- idées affichées ----------
  var gardees = {}, numero = 0; // numéro provisoire → idée
  function numeroter(r) {
    if (r.id) return r;
    var x = Object.keys(gardees).map(function(k) { return gardees[k]; }).filter(function(y) { return y.nom === r.nom && y.ingredients.join() === r.ingredients.join(); })[0];
    if (x) { x.manque = r.manque; x.bases = r.bases; return x; }
    r.id = 900000000 + (++numero);
    gardees[r.id] = r;
    return r;
  }
  function texteManque(r) {
    if (!r.manque) return 'Déjà dans Flōra';
    if (!r.manque.length) return 'Tu as l\'essentiel';
    var N = r.manque.map(function(l) { var p = coursesLire(l)[0]; return p ? net(p.nom).toLowerCase() : l; });
    return 'À acheter : ' + (N.length > 3 ? N.slice(0, 2).join(', ') + ' et ' + (N.length - 2) + ' autres' : N.join(', '));
  }
  function cartes(L) {
    return '<div class="id-liste">' + L.map(numeroter).map(function(r) {
      return '<button type="button" class="id-carte" data-idee="' + r.id + '"><span class="id-image">' + recetteVisuel(r) + '</span><span class="id-texte"><strong>' + escapeHtml(r.nom) + '</strong><small>' + escapeHtml(r.temps || '') + '</small><small' + (r.manque && !r.manque.length ? ' class="id-tout"' : '') + '>' + escapeHtml(texteManque(r)) + '</small></span></button>';
    }).join('') + '</div>';
  }

  // Dans le placard
  var choisi = '', page = 0;
  function peindre() {
    var z = document.getElementById('pl-idees');
    if (!z) return;
    var P0 = Object.keys(placardItems).filter(function(k) { return placardItems[k]; }).reverse(), O = P0.filter(reconnu);
    if (choisi && O.indexOf(choisi) < 0) { choisi = ''; page = 0; }
    var L = [], x = choisi;
    if (x) L = idees(x);
    else for (var i = 0; i < O.length && i < 12; i++) { L = idees(O[i]); if (L.length) { x = O[i]; break; } }
    if (!x) { z.innerHTML = ''; return; }
    if (page * 3 >= L.length) page = 0;
    z.innerHTML = '<h3>Recettes créées pour toi</h3><label class="id-choix" for="id-produit">Avec <select id="id-produit" class="field">' + O.map(function(k) { return '<option value="' + escAttr(k) + '"' + (k === x ? ' selected' : '') + '>' + escapeHtml(k) + '</option>'; }).join('') + '</select></label>' +
      (L.length ? cartes(L.slice(page * 3, page * 3 + 3)) + (L.length > 3 ? '<div class="pl-liens"><button type="button" data-idee="autres">Proposer d\'autres recettes</button></div>' : '') : '<p class="pl-vide">Pas encore d\'idée de plat avec ce produit. Choisis-en un autre.</p>');
  }
  document.addEventListener('change', function(e) {
    if (e.target.id === 'id-produit') { choisi = e.target.value; page = 0; peindre(); }
  });

  // Après un scan
  function pourScan(nom) {
    choisi = nom; page = 0;
    var L = idees(nom).slice(0, 3);
    return L.length ? '<p class="id-titre">' + (L.length > 1 ? L.length + ' recettes' : 'Une recette') + ' avec « ' + escapeHtml(nom) + ' »</p>' + cartes(L) : '';
  }

  // ---------- ouvrir, garder ----------
  function garder(id) { // renvoie le vrai numéro dans « Mes recettes »
    var r = gardees[id];
    if (!r) return id;
    var x = RECETTES.filter(function(y) { return y.nom === r.nom; })[0];
    if (x) return x.id;
    var n = { id: generateMyRecipeId(), isMyRecipe: true, createdAt: Date.now() };
    ['cat', 'premium', 'emoji', 'nom', 'temps', 'portion', 'calories', 'diff', 'tags', 'benefices', 'ingredients', 'etapes', 'conseil'].forEach(function(k) { n[k] = r[k]; });
    floraMyRecettes.push(n);
    if (!saveMyRecettes()) { floraMyRecettes.pop(); return 0; }
    mergeMyRecettesIntoGlobal();
    updateRecipeCounters();
    return n.id;
  }
  var chercherAvant = window.recetteParId, ouvrirAvant = window.openRecette, agendaAvant = window.addToAgenda, favoriAvant = window.toggleFavori;
  window.recetteParId = function(id) { return gardees[id] || chercherAvant(id); };
  window.addToAgenda = function(id) { var n = garder(id); if (n) agendaAvant(n); };
  window.toggleFavori = function(id, ev) {
    var n = garder(id);
    if (!n) return;
    favoriAvant(n, ev);
    if (n !== id) window.openRecette(n);
  };
  window.openRecette = function(id) {
    ouvrirAvant(id);
    var r = gardees[id], z = document.getElementById('modal-content');
    if (!r || !z) return;
    [].forEach.call(z.querySelectorAll('.recipe-ingredient-list li'), function(li, i) {
      var non = r.manque.indexOf(r.ingredients[i]) >= 0, base = r.bases.indexOf(r.ingredients[i]) >= 0;
      li.insertAdjacentHTML('beforeend', '<small class="id-etat' + (non || base ? '' : ' id-tout') + '">' + (non ? 'à acheter' : base ? 'à vérifier' : 'chez toi') + '</small>');
    });
    var a = z.querySelector('.recipe-actions');
    // Déjà dans la bibliothèque de Flōra : rien à garder
    if (a && !RECETTES.some(function(x) { return x.nom === r.nom; })) a.insertAdjacentHTML('beforebegin', '<button type="button" class="btn-secondary full-width id-garder" data-idee="garder" data-id="' + id + '">Garder dans Mes recettes</button>');
  };

  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-idee]');
    if (!b) return;
    var q = b.getAttribute('data-idee');
    if (q === 'autres') { page++; peindre(); }
    else if (q === 'garder') {
      var n = garder(+b.getAttribute('data-id'));
      if (n) { window.openRecette(n); showFloraDataToast('Recette gardée', 'Tu la retrouves dans Mes recettes', 'success'); }
    } else {
      if (document.getElementById('scan-modal')) closeScan();
      window.openRecette(+q);
    }
  });

  window.floraIdees = { peindre: peindre, pourScan: pourScan, chercher: idees, PRODUITS: PRODUITS, PLATS: PLATS };
  peindre();
})();
