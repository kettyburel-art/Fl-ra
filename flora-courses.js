/* ================================================================
   FLŌRA — LISTE DE COURSES À PARTIR DE L'AGENDA
   Lit les repas prévus, additionne les ingrédients, met de côté ce qui
   est déjà coché dans le placard et range le reste par rayon.
   À charger APRÈS app.js. Compatible WebView (pas de backticks).
   ================================================================ */

// Produits reconnus : [rayon, 'Nom affiché = expression à trouver', …]
// L'ordre compte : la première expression trouvée l'emporte (du plus précis au plus général).
var COURSES_REGLES = [
  ['epicerie', 'Pâtes=coquillette|linguine', 'Pesto=pesto', 'Sauce nuoc-mâm=nuoc', 'Ketchup=ketchup', 'Coquilles à tacos=coquilles? a tacos', 'Corn flakes=corn flakes', 'Ras el hanout=ras el hanout', 'Maïs à pop-corn=pop.corn', 'Algue nori=\\bnori\\b|algues?.*sushi', 'Vinaigre de riz=vinaigre.*sushi', 'Wasabi=wasabi', 'Gingembre mariné=gingembre.*(marine|rose|sushi)', 'Oignons frits=oignons? frit', 'Mirin=mirin', 'Mayonnaise=kewpie', 'Chapelure=panko', 'Edamames=edamame.*(boite|bocal)'],
  ['frais', 'Pâte feuilletée=pates? feuillete', 'Pâte brisée=pates? brise', 'Surimi=surimi', 'Fromage frais=philadelphia|cream cheese', 'Cheddar=cheddar', 'Reblochon=reblochon'],
  ['legumes', 'Pousses de soja=pousses? de soja'],
  ['surgele', 'Frites surgelées=frites surgelees'],
  ['viande', 'Thon frais=thon (cru|rouge)|pave.*thon', 'Sardines fraîches=sardines? fraiche', 'Maquereaux frais=maquereaux?.*frais'],
  ['pain', 'Pain=(^|de )pains?\\b(?!.*epice)'],
  ['epicerie', 'Pâte à tartiner=tartiner', 'Biscuits=biscuit|cookie|gaufrette|madeleine', 'Céréales=\\bcereales\\b|muesli', 'Jus de fruits=pur jus|jus de fruits|multifruit|nectar', 'Sodas=soda|limonade|\\bcola\\b'],
  ['frais', 'Desserts=creme dessert|liegeois|\\bflan'],
  ['surgele', 'Glaces=\\bglaces?\\b(?!.*(eau|sucre))|sorbet'],
  ['base', 'Épices à pain d\'épices=pain d.epice', 'Bouquet garni=^garni|bouquet garni', 'Eau=^eau\\b(?!.*(coco|fleur))|glacons', 'Sel=^(gros |fleur de )?sel\\b|sel sante', 'Poivre=poivre\\b'],
  ['frais', 'Lait végétal=(lait|boisson).*(amande|avoine|soja|\\briz|noisette|millet|vegetal)'],
  ['epicerie', 'Huile essentielle=huile essentielle', 'Tomates séchées=tomates? sechee', 'Beurre de coco=beurre de coco', 'Confiture=confiture', 'Jus de pomme=jus de pomme', 'Jus d\'orange=jus d.orange pur', 'Pétales de maïs=petales? de mais', 'Beurre de cacahuète=beurre de caca', 'Purée d\'amande=(puree|beurre) d.amande', 'Beurre de cajou=(beurre|puree) de (noix de )?cajou', 'Tahini=tahin', 'Lait de coco=(lait|creme) de coco', 'Eau de coco=eau de coco',
    'Farine de pois chiche=farine.*pois chiche', 'Farine de riz=farine.*riz', 'Farine de coco=farine.*coco', 'Farine de sarrasin=farine.*(sarrasin|ble noir)', 'Farine de teff=farine.*teff', 'Poudre d\'amande=(poudre|farine) d.amande', 'Farine=\\bfarines?\\b', 'Fécule de maïs=fecule|maizena|arrow',
    'Huile d\'olive=huile.*olive|^huile$', 'Huile de sésame=huile.*sesame', 'Huile de coco=huile.*coco', 'Huile=huile',
    'Vinaigre de cidre=vinaigre.*cidre', 'Vinaigre de riz=vinaigre.*riz', 'Vinaigre balsamique=balsamique', 'Vinaigre=vinaigre',
    'Sauce soja=tamari|soja sucree|sauce soja', 'Sriracha=sriracha', 'Moutarde=moutarde', 'Mayonnaise=mayonnaise', 'Miso=miso', 'Bouillon=bouillon',
    'Coulis de tomate=(coulis|sauce|puree|passata).*tomate|sauce tomate', 'Concentré de tomate=concentre.*tomate', 'Tomates concassées=tomates? (concassee|pelee)|concassee.*tomate',
    'Sucre de coco=sucre.*coco', 'Sucre vanillé=sucre vanille', 'Cassonade=cassonade', 'Sucre=sucre', 'Sirop d\'érable=erable', 'Sirop d\'agave=agave', 'Miel=^miel', 'Chocolat noir=chocolat', 'Cacao en poudre=cacao', 'Coco râpée=(coco rapee|copeaux de coco|noix de coco)',
    'Dattes=datte', 'Raisins secs=raisins? sec', 'Cranberries=cranberr', 'Abricots secs=abricots? sec', 'Pruneaux=pruneau', 'Compote=compote', 'Gélifiant (agar-agar)=agar', 'Levure=levure (chimique|sans gluten|sg|boulang)|^levure$', 'Levure maltée=levure', 'Bicarbonate=bicarbonate', 'Vanille=vanille', 'Eau de fleur d\'oranger=fleur d.orange',
    'Pois chiches=pois chiche', 'Lentilles corail=lentilles? corail', 'Lentilles=lentille', 'Haricots rouges=haricots? rouge', 'Haricots blancs=haricots? blanc', 'Haricots noirs=haricots? noir', 'Olives=olive', 'Câpres=capre', 'Cornichons=cornichon', 'Thon en boîte=thon.*(naturel|huile|boite|miette)', 'Sardines=sardine', 'Maquereaux=maquereau', 'Anchois=anchois',
    'Noix de cajou=cajou', 'Noix du Brésil=noix du bresil', 'Noix de muscade=muscade', 'Noix de pécan=pecan', 'Amandes=amande', 'Noisettes=noisette', 'Pistaches=pistache', 'Pignons de pin=\\bpignon', 'Cacahuètes=cacahuete', 'Noix=^(cerneaux? de )?noix', 'Châtaignes=chataigne', 'Granola=granola', 'Vin blanc=vin blanc', 'Vin rouge=vin rouge',
    'Graines de chia=chia', 'Graines de lin=\\blin\\b', 'Graines de courge=graines? de courge', 'Graines de sésame=sesame', 'Graines de tournesol=tournesol', 'Protéines de chanvre=chanvre', 'Mélange de graines=graines? (mix|melang)|^graines(?!.*grenade)',
    'Vermicelles de riz=vermicelle', 'Nouilles de riz=nouille', 'Feuilles de riz=(feuille|galette)s? de riz', 'Crème de riz=creme de riz', 'Flocons d\'avoine=flocons?.*avoine', 'Flocons de sarrasin=flocons?.*sarrasin', 'Flocons de millet=flocons?.*millet', 'Riz=\\briz\\b', 'Quinoa=quinoa', 'Sarrasin=sarrasin|kasha', 'Millet=millet', 'Polenta=polenta', 'Semoule=semoule|couscous', 'Pâtes=\\bpates\\b|penne|spaghetti|tagliatelle|fusilli|macaroni|lasagne', 'Nori=nori', 'Algues wakamé=wakame|algue', 'Kit fajitas=fajita', 'Tortillas=tortilla|wrap', 'Chips de maïs=chips', 'Crackers=cracker', 'Spiruline=spiruline', 'Chapelure=chapelure', 'Café=^cafe', 'Thé, infusions=^the |^the$|infusion|matcha|valeriane|passiflore|tilleul|melisse|rooibos'],
  ['frais', 'Lait=^lait', 'Yaourts de soja=yaourt.*soja', 'Yaourts de coco=yaourt.*coco', 'Yaourts à la grecque=yaourt.*(grec|grecque)|skyr', 'Yaourts=yaourt', 'Crème d\'avoine=creme.*avoine', 'Crème de soja=creme.*soja', 'Crème végétale=creme.*vegetal', 'Crème=creme',
    'Œufs=\\boeufs?\\b|jaunes? d.oeuf|blancs? d.oeuf', 'St Môret=moret', 'Fromage ail et fines herbes=ail et fines', 'Fromage à raclette=raclette', 'Emmental=emmental', 'Parmesan=parmesan', 'Mozzarella=mozza', 'Feta=\\bfe?ta\\b|feta', 'Fromage de chèvre=chevre', 'Comté=comte', 'Ricotta=ricotta', 'Mascarpone=mascarpone', 'Fromage frais=fromage (frais|blanc)', 'Fromage râpé=fromages?.*rape', 'Fromage=fromage', 'Beurre=beurre|\\bghee\\b|margarine',
    'Tofu soyeux=tofu soyeux', 'Tofu fumé=tofu fume', 'Tofu=tofu', 'Tempeh=tempeh', 'Houmous=houmous|hummus', 'Pâte feuilletée=pate feuillete', 'Pâte brisée=pate brise', 'Pâte à pizza=pate a pizza', 'Galettes de blé noir=galettes? de (ble noir|sarrasin)', 'Blinis=blini', 'Gnocchis=gnocchi'],
  ['viande', 'Saumon fumé=saumon fume', 'Truite fumée=truite', 'Saumon=saumon', 'Cabillaud=cabillaud|dos de|colin|merlu|lieu', 'Crevettes=crevette', 'Gambas=gambas', 'Moules=moule', 'Poulpe=poulpe', 'Daurade=daurade|dorade', 'Hareng=hareng', 'Thon frais=thon', 'Poisson blanc=poisson',
    'Lardons=lardon', 'Jambon=jambon', 'Charcuterie=charcuterie', 'Bœuf haché=(hache.*boeuf|boeuf.*hache|viande hachee|steaks? hache)', 'Bœuf=boeuf|steak', 'Veau=\\bveau\\b', 'Agneau=agneau', 'Porc=porc', 'Dinde=dinde', 'Poulet=poulet|volaille', 'Canard=canard', 'Saucisses=saucisse|chorizo|merguez'],
  ['surgele', 'Pizzas surgelées=pizza', 'Edamames=edamame', 'Petits pois=petits pois', 'Fruits rouges=fruits rouges', 'Açaï=acai'],
  ['legumes', 'Patates douces=patates? douce', 'Pommes de terre=pommes? de terre', 'Potimarron=potimarron|potiron|butternut|courge\\b', 'Courgettes=courgette', 'Aubergines=aubergine', 'Poivrons=poivron', 'Carottes=carotte', 'Betterave=betterave', 'Fenouil=fenouil', 'Poireaux=poireau', 'Champignons=champignon|shiitake', 'Oignons nouveaux=(oignons? (nouveau|vert)|cebette|ciboule\\b)', 'Oignons rouges=oignons? rouge', 'Oignons=oignon', 'Échalotes=echalote', 'Ail=\\bail\\b', 'Gingembre frais=gingembre (frais|rape)|cm.*gingembre', 'Céleri=celeri', 'Épinards=epinard', 'Brocoli=brocoli', 'Chou-fleur=chou.fleur', 'Chou=\\bchoux?\\b|kale', 'Haricots verts=haricots? vert', 'Asperges=asperge', 'Tomates cerises=tomates? cerise', 'Tomates=tomate', 'Concombre=concombre', 'Radis=radis', 'Navets=navet|panais', 'Artichauts=artich', 'Maïs=(^|de )mais\\b', 'Avocats=avocat', 'Salade=salade|laitue|mesclun|roquette|mache|jeunes pousses', 'Légumes au choix=legume',
    'Citronnelle=citronnelle', 'Citrons verts=citrons? vert|\\blime\\b', 'Citrons=citron', 'Bananes=banane', 'Pommes=\\bpommes?\\b', 'Poires=poire', 'Oranges=orange', 'Clémentines=clementine|mandarine', 'Mangue=mangue', 'Ananas=ananas', 'Pêches=\\bpeches?\\b', 'Abricots=abricot', 'Kiwis=kiwi', 'Grenade=grenade', 'Myrtilles=myrtille', 'Framboises=framboise', 'Fraises=fraise', 'Cerises=cerise', 'Raisin=raisin', 'Figues=figue', 'Fruits de la passion=passion', 'Fruits frais=fruit',
    'Persil=persil', 'Coriandre fraîche=(coriandre(?!.*(moulue|poudre|graine)))', 'Basilic=basilic', 'Menthe=menthe', 'Aneth=aneth', 'Ciboulette=ciboulette', 'Herbes fraîches=herbes? fraiche'],
  ['pain', 'Baguette=baguette', 'Pain=\\bpains?\\b|toast', 'Brioche=brioche'],
  ['base', 'Curcuma=curcuma', 'Cumin=cumin', 'Cannelle=cannelle', 'Cardamome=cardamome', 'Gingembre en poudre=gingembre', 'Coriandre moulue=coriandre', 'Paprika=paprika', 'Piment=piment|cayenne|chili', 'Curry=curry|garam|colombo', 'Origan=origan', 'Thym=thym', 'Romarin=romarin', 'Laurier=laurier', 'Herbes de Provence=herbes|epices', 'Clou de girofle=girofle', 'Anis=anis|badiane', 'Sauge=sauge', 'Safran=safran', 'Zaatar=zaatar|sumac']
];

var COURSES_RAYONS = [
  ['legumes', '🥬 Fruits et légumes'], ['frais', '🥛 Frais et crèmerie'], ['viande', '🍗 Viande et poisson'],
  ['pain', '🥖 Boulangerie'], ['epicerie', '🥫 Épicerie'], ['surgele', '❄️ Surgelés'], ['autre', '🛒 Autres']
];
// Produits qu'on a presque toujours : à vérifier, pas à acheter d'office
var COURSES_FONDS = /^(Huile|Vinaigre|Sucre|Farine|Moutarde|Sauce soja|Bicarbonate|Levure|Fécule|Vanille|Bouillon|Miel|Noix de muscade)/;

var _coursesRegles = null;
function coursesRegles() {
  if (_coursesRegles) return _coursesRegles;
  _coursesRegles = [];
  COURSES_REGLES.forEach(function(g) {
    g.slice(1).forEach(function(x) {
      var i = x.indexOf('=');
      _coursesRegles.push({ rayon: g[0], nom: x.slice(0, i), re: new RegExp(x.slice(i + 1)) });
    });
  });
  return _coursesRegles;
}

function coursesSansAccent(s) {
  return String(s).toLowerCase().replace(/œ/g, 'oe').replace(/[’']/g, '.').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// « jus de citron bio (option) » → { nom: 'Citrons', rayon: 'legumes' }
// Plats et produits tout prêts : « Nems au poulet » est un paquet de nems, pas du poulet
var COURSES_PREPARES = [
  [/^nems?\b/, 'Nems', 'surgele'], [/^gyozas?\b/, 'Gyoza', 'surgele'], [/^samou?ss?as?\b/, 'Samoussas', 'surgele'], [/^ha kao\b/, 'Ha kao', 'surgele'], [/^siu mai\b/, 'Siu mai', 'surgele'],
  [/^(nouilles )?udon\b/, 'Nouilles udon', 'epicerie'], [/^ramen\b/, 'Ramen', 'epicerie'], [/^dal makhani\b/, 'Dal makhani', 'epicerie'], [/^dal palak\b/, 'Dal palak', 'epicerie'], [/^rajma pulao\b/, 'Rajma pulao', 'epicerie'],
  [/^soupe miso\b/, 'Soupe miso', 'epicerie'], [/^ssamjang\b/, 'Ssamjang', 'epicerie'], [/^papadums?\b/, 'Papadums', 'epicerie']
];

function coursesProduit(texte) {
  var brut = String(texte).replace(/\([^)]*\)?/g, ' ').replace(/\s+/g, ' ').trim();
  var s = coursesSansAccent(brut).replace(/^\W+/, '');
  if (!s) return null;
  for (var k = 0; k < COURSES_PREPARES.length; k++) {
    if (COURSES_PREPARES[k][0].test(s)) return { nom: COURSES_PREPARES[k][1], rayon: COURSES_PREPARES[k][2], pret: true };
  }
  var R = coursesRegles(), i, choix = s.split(/ ou /);
  for (var c = 0; c < choix.length; c++) { // « St Môret ou crème » : le premier produit reconnu
    for (i = 0; i < R.length; i++) {
      if (R[i].re.test(choix[c])) {
        var surg = R[i].rayon === 'legumes' && /surgele|congele/.test(coursesSansAccent(texte));
        return { nom: R[i].nom + (surg ? ' (surgelé)' : ''), rayon: surg ? 'surgele' : R[i].rayon };
      }
    }
  }
  return { nom: brut.charAt(0).toUpperCase() + brut.slice(1), rayon: 'autre' };
}

function coursesNombre(s) {
  var n = 0;
  s = s.replace(/½/g, ' 1/2').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4').trim();
  s.split(/\s+/).forEach(function(p) {
    var f = p.split('/');
    n += f.length === 2 ? parseFloat(f[0]) / parseFloat(f[1]) : parseFloat(p.replace(',', '.'));
  });
  return isFinite(n) ? n : 0;
}

var COURSES_UNITES = [
  [/^kg\b/i, 'g', 1000], [/^(g|gr|grammes?)\b/i, 'g', 1], [/^ml\b/i, 'ml', 1], [/^cl\b/i, 'ml', 10], [/^dl\b/i, 'ml', 100], [/^(l|litres?)\b/i, 'ml', 1000],
  [/^(c\.?\s*[àa]\.?\s*s\.?(oupe)?|cs\b|cuill[eè]res?\s+[àa]\s+soupe)/i, 'c. à s.', 1], [/^(c\.?\s*[àa]\.?\s*c\.?(af[ée])?|cc\b|cuill[eè]res?\s+[àa]\s+caf[ée])/i, 'c. à c.', 1],
  [/^tasses?\b/i, 'tasse', 1], [/^verres?\b/i, 'verre', 1], [/^gousses?\b/i, 'gousse', 1], [/^tranches?\b/i, 'tranche', 1], [/^filets?\b/i, 'filet', 1],
  [/^(petite?s?|grosses?|gros|belles?|grande?s?|bonnes?)?\s*poign[ée]+es?/i, 'poignée', 1], [/^pinc[ée]+es?/i, '', 0], [/^cm\b/i, 'cm', 1], [/^bouquets?\b/i, 'bouquet', 1], [/^(brins?|branches?|tiges?)(?=\s)/i, 'brin', 1],
  [/^feuilles?\b/i, 'feuille', 1], [/^bo[iî]tes?\b/i, 'boîte', 1], [/^(sachets?|paquets?)\b/i, 'sachet', 1], [/^pots?\b/i, 'pot', 1], [/^plateaux?\b/i, 'plateau', 1], [/^kits?\b(?=\s)/i, '', 1], [/^pav[ée]s?/i, 'pavé', 1], [/^filet\b/i, '', 0]
];

// Une ligne de recette → un ou plusieurs { nom, rayon, q, u }
function coursesLire(ligne) {
  var s = String(ligne).trim();
  if (!s || /^[—–-]/.test(s) || /restant/i.test(s)) return [];
  s = s.replace(/^[^:()\d]{3,25}:\s*/, ''); // « Herbes : ciboulette, persil »
  // Découpe aux virgules et aux « + », sauf entre parenthèses
  var morceaux = [], prof = 0, cur = '';
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i);
    if (c === '(') prof++;
    if (c === ')') prof = Math.max(0, prof - 1);
    if (!prof && ((c === ',' && !/\d/.test(s.charAt(i + 1))) || (c === '+' && s.charAt(i + 1) === ' '))) { morceaux.push(cur); cur = ''; }
    else cur += c;
  }
  morceaux.push(cur);
  var sortie = [];
  morceaux.forEach(function(m, k) {
    m = m.trim();
    if (!m) return;
    var q = 0, u = '';
    var n = m.match(/^((?:\d+\s+)?\d+\/\d+|\d+(?:[.,]\d+)?\s*[½¼¾]?|[½¼¾])(?:\s*(?:à|ou|-)\s*(\d+(?:[.,]\d+)?|[½¼¾]))?\s*/);
    if (n) {
      q = Math.max(coursesNombre(n[1]), n[2] ? coursesNombre(n[2]) : 0);
      m = m.slice(n[0].length);
      for (var j = 0; j < COURSES_UNITES.length; j++) {
        var t = !/^feuilles? de riz/i.test(m) && m.match(COURSES_UNITES[j][0]);
        if (!t) t = m.match(/^(petite?s?|gros(?:ses?)?|belles?|grande?s?)\s+/i) && m.replace(/^\S+\s+/, '').match(COURSES_UNITES[j][0]) ? [m.match(/^\S+\s+/)[0] + m.replace(/^\S+\s+/, '').match(COURSES_UNITES[j][0])[0]] : null;
        if (t) { u = COURSES_UNITES[j][1]; q *= COURSES_UNITES[j][2]; m = m.slice(t[0].length); break; }
      }
      m = m.replace(/^\.?\s*(de la |de l['’]|de |d['’ ])?/i, '');
    }
    var p = coursesProduit(u === 'cm' ? 'cm ' + m : m);
    if (!p) return;
    // Suite d'une énumération sans quantité et non reconnue : c'est une précision, pas un produit
    if (k > 0 && !n && p.rayon === 'autre') return;
    // Jus, zeste, feuilles : la quantité ne se compte pas en fruits entiers
    if (/^(jus|zeste)/i.test(m) && u) { q = u === 'ml' ? Math.ceil(q / 40) : 1; u = ''; }
    sortie.push({ nom: p.nom, rayon: p.rayon, q: q, u: u });
  });
  return sortie;
}

function coursesQuantite(par) {
  var t = [];
  Object.keys(par).forEach(function(u) {
    if (u === 'flou') return;
    var q = par[u];
    if (!q) return;
    if (u === 'g') t.push(q >= 1000 ? String(Math.round(q / 100) / 10).replace('.', ',') + ' kg' : Math.round(q) + ' g');
    else if (u === 'ml') t.push(q >= 1000 ? String(Math.round(q / 100) / 10).replace('.', ',') + ' L' : Math.round(q / 10) + ' cl');
    else {
      var n = Math.ceil(q - 0.001);
      t.push(u ? n + ' ' + u + (n > 1 && !/^(c\.|cm)/.test(u) ? (u === 'plateau' ? 'x' : 's') : '') : '× ' + n);
    }
  });
  if (t.length > 1) t = t.map(function(x) { return x.replace('× ', ''); });
  return t.join(' + ') + (t.length && par.flou ? ' et +' : '');
}

// ---------- état : période, articles cochés, « il m'en manque » ----------
function coursesEtat() {
  var e = {};
  try { e = JSON.parse(localStorage.getItem('flora_courses') || '{}') || {}; } catch (x) {}
  if ([3, 7, 14].indexOf(e.jours) < 0) e.jours = 7;
  // Au bout de 7 jours sans y toucher, on repart d'une liste neuve
  if (!e.coches || !e.manque || !e.ts || Date.now() - e.ts > 7 * 864e5) { e.coches = {}; e.manque = {}; }
  return e;
}
function coursesGarder(e) {
  e.ts = Date.now();
  try { localStorage.setItem('flora_courses', JSON.stringify(e)); } catch (x) {}
}

function coursesCalculer(jours) {
  var produits = {}, repas = [], d = new Date(), h = d.getHours();
  d.setHours(12, 0, 0, 0);
  for (var i = 0; i < jours; i++) {
    var jour = agenda[dateKey(d)] || {};
    ['petitdej', 'dejeuner', 'snack', 'diner'].forEach(function(slug) {
      if (i === 0 && ((h >= 11 && slug === 'petitdej') || (h >= (window.floraRepas && floraRepas.actif() ? 21 : 15) && slug === 'dejeuner') || (h >= 18 && slug === 'snack') || (h >= 22 && slug === 'diner'))) return;
      var r = trouverRepas(jour[slug]);
      if (!r) return;
      repas.push({ jour: d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }), r: r });
      // Deuxième repas d'un plat cuisiné d'avance : ingrédients déjà comptés
      if (window.floraBatchReste && floraBatchReste(dateKey(d), slug, r.id)) return;
      (r.ingredients || []).forEach(function(l) {
        coursesLire(l).forEach(function(p) {
          var x = produits[p.nom] || (produits[p.nom] = { nom: p.nom, rayon: p.rayon, par: {}, pour: [] });
          if (p.q) x.par[p.u] = (x.par[p.u] || 0) + p.q;
          else x.par.flou = true; // recette sans quantité : « et + »
          if (x.pour.indexOf(r.nom) < 0) x.pour.push(r.nom);
        });
      });
    });
    d.setDate(d.getDate() + 1);
  }
  // Placard : on compare les produits reconnus, pas les libellés exacts
  var chezMoi = {};
  // Plats préparés, desserts, boissons : « Nems au poulet » ne veut pas dire qu'il y a du poulet à cuisiner
  var prepares = {};
  Object.keys(floraPlacardCustom).forEach(function(cat) {
    if (/plats|épicerie asiatique|desserts|boissons préparées/i.test(cat)) floraPlacardCustom[cat].forEach(function(x) { prepares[x] = true; });
  });
  Object.keys(placardItems).forEach(function(k) {
    if (placardItems[k]) { var p = coursesProduit(k); if (p && (p.pret || !prepares[k])) chezMoi[p.nom.replace(' (surgelé)', '')] = true; }
  });
  var e = coursesEtat(), res = { repas: repas, acheter: [], maison: [], verifier: [], etat: e };
  Object.keys(produits).forEach(function(k) {
    var x = produits[k];
    if (x.nom === 'Eau') return;
    x.quantite = coursesQuantite(x.par);
    if (e.manque[k]) { if (x.rayon === 'base') x.rayon = 'epicerie'; res.acheter.push(x); }
    else if (chezMoi[k.replace(' (surgelé)', '')]) res.maison.push(x);
    else if (x.rayon === 'base' || COURSES_FONDS.test(k)) res.verifier.push(x);
    else res.acheter.push(x);
  });
  ['acheter', 'maison', 'verifier'].forEach(function(l) { res[l].sort(function(a, b) { return a.nom.localeCompare(b.nom, 'fr'); }); });
  return res;
}

function coursesLigne(x, coche) {
  return '<button type="button" class="shopping-item' + (coche ? ' done' : '') + '" aria-pressed="' + (coche ? 'true' : 'false') + '" data-courses="cocher" data-nom="' + escapeHtml(x.nom) + '">' +
    '<span class="shopping-check" aria-hidden="true">✓</span>' +
    '<span class="shopping-text">' + escapeHtml(x.nom) + '<small>' + escapeHtml(x.pour.slice(0, 2).join(', ') + (x.pour.length > 2 ? ' +' + (x.pour.length - 2) : '')) + '</small></span>' +
    '<span class="shopping-price">' + escapeHtml(x.quantite) + '</span></button>';
}
function coursesRepli(titre, aide, liste) {
  if (!liste.length) return '';
  return '<details class="courses-repli"><summary>' + titre + ' (' + liste.length + ')</summary><p>' + aide + '</p>' +
    liste.map(function(x) {
      return '<div class="courses-maison"><span>' + escapeHtml(x.nom) + (x.quantite ? ' <small>' + escapeHtml(x.quantite) + '</small>' : '') + '</span>' +
        '<button type="button" data-courses="manque" data-nom="' + escapeHtml(x.nom) + '" aria-label="Ajouter ' + escapeHtml(x.nom) + ' à la liste">+ Ajouter</button></div>';
    }).join('') + '</details>';
}

function generateShoppingList(sansDefiler) {
  var zone = document.getElementById('shopping-list-content'), res = document.getElementById('shopping-result');
  if (!zone || !res) return;
  var menus = document.getElementById('shopping-menus');
  if (menus) menus.classList.add('hidden');
  var L = coursesCalculer(coursesEtat().jours), e = L.etat;
  var faits = L.acheter.filter(function(x) { return e.coches[x.nom]; }).length;
  var badge = document.getElementById('budget-total-badge');
  if (badge) badge.textContent = L.acheter.length ? faits + ' / ' + L.acheter.length : '';

  var html = '<div class="courses-periode" role="group" aria-label="Période">' + [3, 7, 14].map(function(n) {
    return '<button type="button" class="courses-chip' + (e.jours === n ? ' active' : '') + '" aria-pressed="' + (e.jours === n) + '" data-courses="jours" data-nom="' + n + '">' + (n === 14 ? '2 semaines' : n + ' jours') + '</button>';
  }).join('') + '</div>';

  if (!L.repas.length) {
    html += '<div class="shopping-empty"><div class="shopping-empty-icon">📅</div><div class="shopping-empty-title">Aucun repas prévu sur cette période</div>' +
      '<div class="shopping-empty-sub">Ajoute des repas dans l\'agenda : la liste se fera toute seule.</div></div>' +
      '<button type="button" class="btn-primary full-width" data-courses="agenda">📅 Ouvrir l\'agenda</button>' +
      '<button type="button" class="btn-link full-width" style="text-align:center;padding:14px;" data-courses="type">Voir plutôt une liste type selon mon budget</button>';
  } else {
    html += '<details class="courses-repli"><summary>D\'après ' + L.repas.length + ' repas de l\'agenda</summary>' + L.repas.map(function(x) {
      return '<div class="courses-maison"><span><small>' + escapeHtml(x.jour) + '</small> ' + x.r.emoji + ' ' + escapeHtml(x.r.nom) + '</span></div>';
    }).join('') + '</details>';
    if (!L.acheter.length) {
      html += '<div class="shopping-empty"><div class="shopping-empty-icon">✨</div><div class="shopping-empty-title">Tout est déjà dans le placard</div><div class="shopping-empty-sub">Vérifie quand même les quantités ci-dessous.</div></div>';
    }
    COURSES_RAYONS.forEach(function(r) {
      var l = L.acheter.filter(function(x) { return x.rayon === r[0]; });
      if (l.length) html += '<div class="shopping-category"><div class="shopping-cat-title">' + r[1] + '</div>' + l.map(function(x) { return coursesLigne(x, !!e.coches[x.nom]); }).join('') + '</div>';
    });
    html += coursesRepli('🗄️ Déjà dans le placard', 'Vérifie qu\'il en reste assez. Sinon, ajoute-le à la liste.', L.maison) +
      coursesRepli('🧂 Épices et bases à vérifier', 'On en a souvent d\'avance.', L.verifier);
    if (L.acheter.length) {
      html += '<div class="courses-actions"><button type="button" class="btn-secondary" data-courses="partager">📤 Envoyer la liste</button>' +
        '<button type="button" class="btn-primary" data-courses="ranger"' + (faits ? '' : ' disabled') + '>🗄️ Ranger les achats cochés</button></div>';
    }
  }
  zone.innerHTML = html;
  res.classList.remove('hidden');
  if (sansDefiler !== true) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function ouvrirCourses() {
  showPage('placard');
  setTimeout(generateShoppingList, 60);
}

function coursesTexte() {
  var L = coursesCalculer(coursesEtat().jours), t = '🛒 Liste de courses\n';
  COURSES_RAYONS.forEach(function(r) {
    var l = L.acheter.filter(function(x) { return x.rayon === r[0] && !L.etat.coches[x.nom]; });
    if (l.length) t += '\n' + r[1] + '\n' + l.map(function(x) { return '- ' + x.nom + (x.quantite ? ' : ' + x.quantite : ''); }).join('\n') + '\n';
  });
  return t;
}
function coursesPartager() {
  var t = coursesTexte();
  if (navigator.share) { navigator.share({ text: t }).catch(function() {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(function() { showFloraDataToast('📋 Liste copiée', 'Colle-la dans un message', 'success'); }, function() { window.prompt('Copie la liste :', t); });
  else window.prompt('Copie la liste :', t);
}

// Courses faites : les achats cochés passent dans le placard et quittent la liste
function coursesRanger() {
  var L = coursesCalculer(coursesEtat().jours), e = L.etat, n = 0, divers = '🛒 Autres achats';
  L.acheter.forEach(function(x) {
    if (!e.coches[x.nom]) return;
    var nom = x.nom.replace(' (surgelé)', ''), trouve = null;
    Object.keys(PLACARD_CATEGORIES).forEach(function(c) {
      PLACARD_CATEGORIES[c].concat(floraPlacardCustom[c] || []).forEach(function(it) {
        var p = !trouve && coursesProduit(it);
        if (p && p.nom.replace(' (surgelé)', '') === nom) trouve = it;
      });
    });
    if (!trouve) {
      trouve = nom;
      if (!PLACARD_CATEGORIES[divers]) PLACARD_CATEGORIES[divers] = [];
      if (!floraPlacardCustom[divers]) floraPlacardCustom[divers] = [];
      floraPlacardCustom[divers].push(nom);
    }
    placardItems[trouve] = true;
    delete e.coches[x.nom]; delete e.manque[x.nom];
    n++;
  });
  if (!n) return;
  var enregistre = savePlacardCustom();
  if (enregistre) enregistre = saveState();
  if (enregistre) coursesGarder(e); // les produits restent dans la liste si le placard n'est pas enregistré
  initPlacard();
  generateShoppingList(true);
  if (enregistre) showFloraDataToast('🗄️ Placard à jour', n + ' produit' + (n > 1 ? 's' : '') + ' rangé' + (n > 1 ? 's' : ''), 'success');
}

document.addEventListener('click', function(ev) {
  var b = ev.target.closest && ev.target.closest('[data-courses]');
  if (!b) return;
  var e = coursesEtat(), nom = b.getAttribute('data-nom');
  switch (b.getAttribute('data-courses')) {
    case 'cocher': if (e.coches[nom]) delete e.coches[nom]; else e.coches[nom] = 1; break;
    case 'manque': e.manque[nom] = 1; break;
    case 'jours': e.jours = parseInt(nom, 10); break;
    case 'agenda': showPage('agenda'); return;
    case 'type': generateShoppingListType(); return;
    case 'partager': coursesPartager(); return;
    case 'ranger': coursesRanger(); return;
  }
  coursesGarder(e);
  var ouverts = [].map.call(document.querySelectorAll('.courses-repli'), function(x) { return x.open; });
  generateShoppingList(true);
  if (b.getAttribute('data-courses') !== 'jours') [].forEach.call(document.querySelectorAll('.courses-repli'), function(x, i) { x.open = !!ouverts[i]; });
});
