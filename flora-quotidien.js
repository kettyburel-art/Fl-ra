/* ================================================================
   FLŌRA — MON QUOTIDIEN
   Une seule petite mission à la fois, choisie selon l'énergie du jour.
   - Maintenant : la mission, son minuteur, la prairie du jour
   - Ma journée : trois priorités au plus, ce qui revient, point du soir
   - Mes idées  : déposer sans devoir agir, trier plus tard
   Données : flora_quotidien = {
     jours: { 'AAAA-MM-JJ': { e: énergie 1 à 3, fini, p: priorités, m: missions faites, r: habitudes cochées, x: passées } },
     idees: [{ id, t, k }], rec: [{ id, t, j: jours de semaine }], masq: [clés], cours: mission en cours,
     remise: { on, fini: { clé: date } } }  (remise en état, avant l'entretien)
   Une journée va jusqu'à 5 h du matin. Aucune donnée personnelle dans
   ce fichier public. À charger APRÈS app.js et AVANT flora-accueil.js.
   Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  var CLE = 'flora_quotidien', onglet = 'maintenant', forme = '', zoneOuverte = '', depot = false, annuler = null, message = '', erreur = false, minuterie = null, bravo = null, resteQ = '', choixCat = 'U', editer = '';

  // ---------- les missions ----------
  // n : niveau (1 minimum, 2 normal, 3 grand nettoyage) · d : minutes · doux : possible un jour difficile
  // t : titre · c : consigne · p : la version minuscule · tous : revient au bout de x jours
  var ZONES = [
    ['cuisine', 'Cuisine'], ['salon', 'Salon'], ['chambre', 'Chambre'], ['bain', 'Salle de bain'], ['wc', 'Toilettes'],
    ['entree', 'Entrée'], ['linge', 'Linge'], ['sols', 'Sols et poussière'], ['rangement', 'Rangement général'], ['papiers', 'Papiers et démarches'], ['soin', 'Prendre soin de moi']
  ];
  var MISSIONS = [
    { k: 'cui1', z: 'cuisine', n: 1, d: 5, doux: 1, tous: 1, t: 'Faire une petite vaisselle', c: 'Lave cinq pièces, pas plus. Le reste trempe dans l\'eau chaude et attend la prochaine fois.', p: 'Fais couler de l\'eau chaude sur ce qui est dans l\'évier. C\'est tout.' },
    { k: 'cui2', z: 'cuisine', n: 1, d: 5, tous: 1, t: 'Libérer le plan de travail', c: 'Range ou jette ce qui traîne sur le plan de travail, puis passe un coup d\'éponge. Pas la table, pas les placards.', p: 'Range trois objets du plan de travail.' },
    { k: 'cui3', z: 'cuisine', n: 2, d: 10, tous: 7, t: 'Nettoyer les plaques', c: 'Plaques froides : une éponge humide, un peu de produit, tu essuies. Seulement les plaques.', p: 'Passe une éponge humide sur une seule plaque froide.' },
    { k: 'cui4', z: 'cuisine', n: 2, d: 10, tous: 7, t: 'Faire le tri du frigo', c: 'Regarde les dates étagère par étagère et sors ce qui est périmé. Tu ne laves pas le frigo.', p: 'Regarde une seule étagère du frigo.' },
    { k: 'cui5', z: 'cuisine', n: 3, d: 15, tous: 90, t: 'Vider un placard de cuisine', c: 'Un seul placard : tu sors tout, tu essuies, tu remets ce que tu gardes. Les autres attendent.', p: 'Ouvre un placard et sors une chose que tu n\'utilises plus.' },
    { k: 'cui6', z: 'cuisine', n: 3, d: 15, tous: 60, t: 'Laver l\'intérieur du frigo', c: 'Une étagère après l\'autre, éponge et eau savonneuse. Arrête-toi quand le temps est écoulé.', p: 'Lave une seule étagère.' },

    { k: 'sal1', z: 'salon', n: 1, d: 5, doux: 1, tous: 1, t: 'Chasser les déchets', c: 'Prends un sac et ramasse uniquement ce qui va à la poubelle dans le salon. Tu ne ranges rien d\'autre.', p: 'Jette une seule chose.' },
    { k: 'sal2', z: 'salon', n: 1, d: 5, doux: 1, tous: 2, t: 'Dégager la table basse', c: 'Seulement la table basse : ce qui n\'a rien à y faire repart à sa place. Pas le reste du salon.', p: 'Enlève les verres et les tasses de la table basse.' },
    { k: 'sal3', z: 'salon', n: 2, d: 10, tous: 7, t: 'Remettre le canapé en état', c: 'Secoue le plaid, regonfle les coussins, passe l\'aspirateur ou la main sur l\'assise.', p: 'Plie le plaid.' },
    { k: 'sal4', z: 'salon', n: 2, d: 10, tous: 10, t: 'Essuyer les meubles du salon', c: 'Un chiffon humide sur les meubles à ta hauteur. Laisse ce qui est en hauteur.', p: 'Passe le chiffon sur un seul meuble.' },
    { k: 'sal5', z: 'salon', n: 3, d: 15, tous: 90, t: 'Faire une vitre du salon', c: 'Une seule vitre, à l\'intérieur, sans monter sur une chaise.', p: 'Nettoie les traces de doigts sur une vitre.' },

    { k: 'cha1', z: 'chambre', n: 1, d: 5, doux: 1, tous: 1, t: 'Aérer et tirer la couette', c: 'Ouvre la fenêtre, remets la couette et les oreillers en place. Pas besoin que ce soit parfait.', p: 'Ouvre la fenêtre.' },
    { k: 'cha2', z: 'chambre', n: 1, d: 5, tous: 2, t: 'Ramasser les vêtements', c: 'Deux tas : le sale va au panier, le propre va sur une chaise. Tu ne plies rien maintenant.', p: 'Mets un vêtement sale au panier.' },
    { k: 'cha3', z: 'chambre', n: 2, d: 15, tous: 10, t: 'Changer les draps', c: 'Enlève les draps et mets les propres. La machine, ce sera une autre mission.', p: 'Change seulement les taies d\'oreiller.' },
    { k: 'cha4', z: 'chambre', n: 2, d: 5, tous: 7, t: 'Vider la table de nuit', c: 'Tout ce qui n\'est pas utile la nuit repart. Un coup de chiffon et c\'est fini.', p: 'Rapporte les verres à la cuisine.' },
    { k: 'cha5', z: 'chambre', n: 3, d: 15, tous: 90, t: 'Trier un tiroir de vêtements', c: 'Un seul tiroir : garder, donner, jeter. Le reste de l\'armoire attend.', p: 'Sors un vêtement que tu ne portes plus.' },

    { k: 'bai1', z: 'bain', n: 1, d: 5, doux: 1, tous: 2, t: 'Rafraîchir le lavabo', c: 'Un coup d\'éponge dans le lavabo et sur le robinet. Pas la douche.', p: 'Rince le lavabo à l\'eau.' },
    { k: 'bai2', z: 'bain', n: 1, d: 5, tous: 5, t: 'Changer les serviettes', c: 'Les serviettes utilisées vont au panier, des propres prennent leur place.', p: 'Change une serviette.' },
    { k: 'bai3', z: 'bain', n: 2, d: 10, tous: 7, t: 'Nettoyer la douche ou la baignoire', c: 'Porte ouverte ou aération en marche, un seul produit à la fois : ne mélange jamais deux produits. Tu frottes, tu rinces.', p: 'Rince les parois à l\'eau chaude.' },
    { k: 'bai4', z: 'bain', n: 2, d: 5, tous: 7, t: 'Faire briller le miroir', c: 'Un chiffon, un peu de produit à vitres ou de l\'eau. Seulement le miroir.', p: 'Essuie les traces au centre du miroir.' },
    { k: 'bai5', z: 'bain', n: 3, d: 15, tous: 90, t: 'Trier les produits de beauté', c: 'Une étagère ou un tiroir : ce qui est vide ou périmé s\'en va.', p: 'Jette un flacon vide.' },

    { k: 'wc1', z: 'wc', n: 1, d: 5, tous: 3, t: 'Nettoyer la cuvette', c: 'Un seul produit, jamais mélangé à un autre. Tu brosses, tu tires la chasse.', p: 'Verse le produit et laisse-le agir.' },
    { k: 'wc2', z: 'wc', n: 2, d: 10, tous: 7, t: 'Nettoyer tous les WC', c: 'Du plus propre au plus sale : bouton, abattant, extérieur, puis le sol autour.', p: 'Essuie l\'abattant.' },

    { k: 'ent1', z: 'entree', n: 1, d: 5, doux: 1, tous: 2, t: 'Aligner les chaussures', c: 'Garde une paire par personne à portée de main, range les autres.', p: 'Range une paire de chaussures.' },
    { k: 'ent2', z: 'entree', n: 1, d: 5, tous: 2, t: 'Préparer les poubelles', c: 'Ferme les sacs pleins et pose-les près de la porte. Tu les descendras en sortant.', p: 'Ferme un sac et pose-le près de la porte.' },
    { k: 'ent3', z: 'entree', n: 2, d: 10, tous: 14, t: 'Désencombrer l\'entrée', c: 'Manteaux sur les crochets, sacs vidés, clés à leur place.', p: 'Vide un seul sac.' },

    { k: 'lin1', z: 'linge', n: 1, d: 5, doux: 1, tous: 2, t: 'Lancer une machine', c: 'Un seul tas, un seul programme. Règle une alarme sur ton téléphone pour ne pas l\'oublier.', p: 'Rassemble le linge devant la machine.' },
    { k: 'lin2', z: 'linge', n: 1, d: 10, tous: 2, t: 'Étendre le linge', c: 'Uniquement ce qui est dans la machine. S\'il n\'y a rien, choisis une autre mission.', p: 'Étends cinq pièces.' },
    { k: 'lin3', z: 'linge', n: 2, d: 10, doux: 1, tous: 4, t: 'Plier assise', c: 'Installe-toi confortablement avec le linge sec et plie jusqu\'à la fin du minuteur. Le reste attendra.', p: 'Plie les serviettes seulement.' },
    { k: 'lin4', z: 'linge', n: 2, d: 5, tous: 4, t: 'Ranger la pile pliée', c: 'Le linge déjà plié va dans l\'armoire. Rien d\'autre.', p: 'Range la moitié de la pile.' },

    { k: 'sol1', z: 'sols', n: 1, d: 5, tous: 2, t: 'Balayer là où ça se voit', c: 'Seulement la cuisine ou l\'entrée, au choix. Pas tout l\'appartement.', p: 'Balaie devant l\'évier.' },
    { k: 'sol2', z: 'sols', n: 2, d: 15, tous: 7, t: 'Aspirer deux pièces', c: 'Choisis deux pièces. Tu contournes les meubles, tu ne déplaces rien.', p: 'Aspire une seule pièce.' },
    { k: 'sol3', z: 'sols', n: 2, d: 15, tous: 10, t: 'Laver le sol de la cuisine', c: 'Seulement la cuisine, du fond vers la porte.', p: 'Lave autour de la gazinière et de l\'évier.' },
    { k: 'sol4', z: 'sols', n: 3, d: 15, tous: 90, t: 'Aspirer sous les meubles d\'une pièce', c: 'Une pièce, et seulement les meubles faciles à déplacer. Rien de lourd.', p: 'Passe sous le canapé avec le tuyau.' },

    { k: 'ran1', z: 'rangement', n: 1, d: 5, doux: 1, tous: 1, t: 'Le panier des égarés', c: 'Prends un panier et mets-y ce qui n\'est pas à sa place dans la pièce où tu es. Tu ne ranges pas encore.', p: 'Mets trois objets dans le panier.' },
    { k: 'ran2', z: 'rangement', n: 1, d: 10, tous: 2, t: 'Vider le panier des égarés', c: 'Une pièce après l\'autre, chaque objet retrouve sa place.', p: 'Range trois objets du panier.' },
    { k: 'ran3', z: 'rangement', n: 3, d: 15, tous: 30, t: 'Remplir un sac à donner', c: 'Un sac, un quart d\'heure : ce qui ne sert plus depuis longtemps. Pas d\'hésitation sur les souvenirs, ils restent.', p: 'Trouve une seule chose à donner.' },

    { k: 'pap1', z: 'papiers', n: 1, d: 5, doux: 1, tous: 3, t: 'Ouvrir le courrier', c: 'Ouvre tout et fais deux piles : à traiter, à classer. Tu ne traites rien maintenant.', p: 'Ouvre une seule enveloppe.' },
    { k: 'pap2', z: 'papiers', n: 2, d: 10, tous: 5, t: 'Traiter un seul papier', c: 'Prends le plus urgent de la pile et fais juste la prochaine étape : appeler, répondre ou payer.', p: 'Choisis le papier et pose-le devant toi.' },
    { k: 'pap3', z: 'papiers', n: 2, d: 15, tous: 14, t: 'Classer la pile', c: 'Chaque papier va dans sa pochette, jusqu\'à la fin du minuteur.', p: 'Classe trois papiers.' },
    { k: 'emp1', z: 'papiers', n: 1, d: 10, emploi: 1, tous: 2, t: 'Regarder les offres', c: 'Dix minutes, un seul site. Enregistre au maximum trois offres, sans y répondre maintenant.', p: 'Ouvre le site et enregistre une offre.' },
    { k: 'emp2', z: 'papiers', n: 2, d: 15, emploi: 1, tous: 3, t: 'Avancer une candidature', c: 'Une seule offre : adapte le CV ou écris les trois premières phrases du message.', p: 'Écris une phrase du message.' },

    { k: 'soi1', z: 'soin', n: 1, d: 2, doux: 1, tous: 1, t: 'Boire un verre d\'eau', c: 'Un grand verre d\'eau, tranquillement. Rien d\'autre à faire pendant ce temps.', p: 'Trois gorgées suffisent.' },
    { k: 'soi2', z: 'soin', n: 1, d: 10, doux: 1, tous: 1, t: 'Dix minutes de vrai repos', c: 'Installe-toi dans la position qui te soulage, téléphone posé. Si tes jambes ont besoin de bouger, marche doucement : c\'est aussi du repos.', p: 'Pose le téléphone deux minutes.' },
    { k: 'soi3', z: 'soin', n: 1, d: 10, doux: 1, tous: 1, t: 'Manger quelque chose de simple', c: 'Ce qui est déjà prêt convient très bien. Assieds-toi pour le manger.', p: 'Prends un fruit ou un yaourt.' }
  ];
  // Remise en état : dans l'ordre, chaque étape revient tant qu'il en reste
  var REMISE = [
    { k: 'r01', z: 'cuisine', d: 5, doux: 1, t: 'Faire tremper un bac', c: 'Un seul bac de l\'évier : vide les restes à la poubelle, mets le bouchon, de l\'eau chaude et du produit vaisselle. Tu ne frottes rien.', p: 'Fais couler de l\'eau chaude sur la vaisselle.' },
    { k: 'r02', z: 'cuisine', d: 5, doux: 1, t: 'Libérer l\'égouttoir', c: 'Range ce qui est propre et sec dans l\'égouttoir. Il faut de la place avant de laver.', p: 'Range trois choses sèches.' },
    { k: 'r03', z: 'cuisine', d: 10, t: 'Laver dix pièces', c: 'Dix pièces, comptées. Commence par les verres et les assiettes, les casseroles trempent.', p: 'Lave trois verres.' },
    { k: 'r04', z: 'cuisine', d: 5, t: 'Remplir un sac-poubelle', c: 'Dans la cuisine, uniquement les emballages, les restes et ce qui est vide. Ferme le sac et pose-le près de la porte.', p: 'Jette trois emballages.' },
    { k: 'r05', z: 'cuisine', d: 10, t: 'Dégager un bout de plan de travail', c: 'Un seul morceau, large comme tes deux bras. Range, puis passe l\'éponge. Le reste du plan attend.', p: 'Libère la place d\'une assiette.' },
    { k: 'r06', z: 'salon', d: 5, doux: 1, t: 'Débarrasser la table basse', c: 'Les verres et les couverts vont à la cuisine, les emballages à la poubelle. S\'il y a un cendrier, vide-le seulement quand il est bien froid.', p: 'Rapporte un verre à la cuisine.' },
    { k: 'r07', z: 'chambre', d: 10, t: 'Libérer le lit', c: 'Tout ce qui n\'est pas fait pour dormir quitte le lit : les vêtements dans un sac ou un panier, les objets dans leur pièce. Tu ne plies rien.', p: 'Enlève une seule chose du lit.' },
    { k: 'r08', z: 'linge', d: 5, t: 'Remplir un sac de linge sale', c: 'Prends ce qui est par terre, sur le dessus du tas. Au moindre doute, c\'est sale. Tu t\'arrêtes quand le sac est plein.', p: 'Mets cinq vêtements dans le sac.' },
    { k: 'r09', z: 'linge', d: 5, doux: 1, t: 'Lancer une machine', c: 'Le contenu d\'un seul sac. Mets une alarme sur ton téléphone pour l\'étendre.', p: 'Pose le sac devant la machine.' },
    { k: 'r10', z: 'linge', d: 10, doux: 1, t: 'Ranger dix vêtements propres', c: 'Dix, comptés. Plie-les assise si tu préfères, puis mets-les dans un tiroir. Pas besoin que ce soit joli.', p: 'Range trois vêtements.' },
    { k: 'r11', z: 'papiers', d: 5, t: 'Mettre tous les papiers ensemble', c: 'Une boîte ou un grand sac : tous les papiers et les enveloppes dedans, sans les lire.', p: 'Mets une seule pile dans la boîte.' },
    { k: 'r12', z: 'papiers', d: 10, doux: 1, t: 'Trier dix papiers', c: 'Assise, avec la boîte. Trois tas : à traiter, à garder, à jeter. Dix papiers et tu refermes.', p: 'Trie trois papiers.' },
    { k: 'r13', z: 'rangement', d: 10, t: 'Vider un dessus de meuble', c: 'Un seul meuble. Jette les emballages, remets le reste à sa place, garde trois objets au maximum dessus.', p: 'Jette trois choses de ce meuble.' },
    { k: 'r14', z: 'sols', d: 10, t: 'Balayer une pièce dégagée', c: 'Une pièce où le sol est libre, pas les autres. Ramasse ce qui traîne, puis balaie.', p: 'Balaie seulement le passage.' }
  ];
  var ENERGIES = [[1, 'Difficile', 'Le minimum et du repos'], [2, 'Moyenne', 'Un peu d\'entretien, une priorité'], [3, 'Bonne', 'Les tâches habituelles']];
  var ASSEZ = { 1: 2, 2: 4, 3: 6 };
  var CATS = [['I', 'Indispensable'], ['U', 'Utile'], ['B', 'Bonus']];
  var TRIS = [['vite', 'À faire rapidement'], ['plan', 'À planifier'], ['etude', 'À étudier plus tard'], ['garde', 'À conserver']];
  var SEMAINE = [[1, 'L', 'lundi'], [2, 'M', 'mardi'], [3, 'M', 'mercredi'], [4, 'J', 'jeudi'], [5, 'V', 'vendredi'], [6, 'S', 'samedi'], [0, 'D', 'dimanche']];
  var BRAVOS = ['C\'est fait. Une chose de moins.', 'Terminé, et jusqu\'au bout.', 'Voilà, c\'est réglé.', 'Fait. Ça se voit déjà.'];

  // ---------- outils ----------
  function $(id) { return document.getElementById(id); }
  function esc(x) { return escapeHtml(x); }
  function objet(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function liste(v) { return Array.isArray(v) ? v : []; }
  function s(n) { return n > 1 ? 's' : ''; }
  function nid() { return Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); }
  function valide(k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); }
  function auj() { return dateKey(new Date(Date.now() - 5 * 3600000)); }
  function decale(k, n) { var d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dateKey(d); }
  function soir() { var h = new Date().getHours(); return h >= 18 || h < 5; }
  function insecable(h) { return h.replace(/ ([?:!])(?=[ <])/g, '\u00a0$1'); }
  function bouton(a, texte, cl, v) { return '<button type="button" class="' + cl + '" data-q="' + a + '"' + (v !== undefined ? ' data-v="' + esc(v) + '"' : '') + '>' + texte + '</button>'; }

  function propre(v) { // chaque partie abîmée est ignorée sans toucher aux autres
    var R = { jours: {}, idees: [], rec: [], masq: [], cours: null, remise: null };
    if (!objet(v)) return R;
    function garde(l) { return liste(l).filter(function(x) { return objet(x) && typeof x.id === 'string' && typeof x.t === 'string'; }); }
    Object.keys(objet(v.jours) ? v.jours : {}).forEach(function(k) {
      var j = v.jours[k];
      if (!valide(k) || !objet(j)) return;
      R.jours[k] = { e: [1, 2, 3].indexOf(j.e) >= 0 ? j.e : 0, fini: !!j.fini, p: garde(j.p), m: liste(j.m).filter(objet), r: liste(j.r), x: liste(j.x) };
    });
    R.idees = garde(v.idees);
    R.rec = garde(v.rec).filter(function(x) { return Array.isArray(x.j); });
    R.masq = liste(v.masq);
    if (objet(v.remise)) R.remise = { on: v.remise.on ? 1 : 0, fini: objet(v.remise.fini) ? v.remise.fini : {} };
    if (objet(v.cours) && typeof v.cours.t === 'string' && typeof v.cours.debut === 'number') R.cours = v.cours;
    return R;
  }
  function lire() {
    var brut = localStorage.getItem(CLE);
    try { return propre(JSON.parse(brut || '{}')); }
    catch (e) { try { localStorage.setItem(CLE + '_secours', brut); } catch (x) {} return propre({}); }
  }
  function ecrire(D) {
    try { localStorage.setItem(CLE, JSON.stringify(D)); return true; }
    catch (e) { message = 'Non enregistré : la mémoire du téléphone est pleine.'; erreur = true; annuler = null; return false; }
  }
  function jour(D, k) { return D.jours[k] || (D.jours[k] = { e: 0, fini: false, p: [], m: [], r: [], x: [] }); }
  function change(f, texte, defaire) { // modifie, enregistre, redessine
    var D = lire(), avant = localStorage.getItem(CLE);
    message = texte || ''; erreur = false; annuler = null;
    f(D, jour(D, auj()));
    if (ecrire(D) && defaire) annuler = avant;
  }

  // ---------- choisir la mission ----------
  function emploi() {
    try { return liste(JSON.parse(localStorage.getItem('flora_sans_emploi') || '[]')).some(function(x) { return x && x.du && !x.au; }); } catch (e) { return false; }
  }
  function retard(D, m) { // 1 = c'est le moment ; jamais faite = c'est le moment
    var K = Object.keys(D.jours).sort().reverse(), i;
    for (i = 0; i < K.length; i++) if (D.jours[K[i]].m.some(function(x) { return x.k === m.k && !x.moitie; }))
      return Math.round((new Date(auj() + 'T12:00:00') - new Date(K[i] + 'T12:00:00')) / 86400000) / m.tous;
    return 1;
  }
  function possibles(D, zone, niveau) {
    var J = jour(D, auj()), sans = emploi(), sem = new Date(auj() + 'T12:00:00').getDay();
    return MISSIONS.filter(function(m) {
      if (D.masq.indexOf(m.k) >= 0 || J.m.some(function(x) { return x.k === m.k; })) return false;
      if (m.emploi && (!sans || sem === 0 || sem === 6)) return false;
      if (J.e === 1 && !m.doux) return false;
      if (m.n === 3 && (J.e !== 3 || niveau !== 3)) return false; // le grand nettoyage ne se propose jamais tout seul
      return (!zone || m.z === zone) && (!niveau || m.n === niveau);
    });
  }
  function etapes(D) { return D.remise && D.remise.on ? REMISE.filter(function(m) { return !D.remise.fini[m.k]; }) : []; }
  function estRemise(k) { return REMISE.some(function(m) { return m.k === k; }); }
  function proposer(D) {
    var J = jour(D, auj()), P = J.p.filter(function(p) { return !p.f && (p.c === 'I' || (p.c === 'U' && J.e > 1)) && J.x.indexOf(p.id) < 0; });
    P.sort(function(a, b) { return (a.c + (a.h || '99')).localeCompare(b.c + (b.h || '99')); });
    if (P.length) return priorite(P[0]);
    var E = etapes(D).filter(function(m) { return J.x.indexOf(m.k) < 0 && (J.e > 1 || m.doux); });
    if (E.length) return E[0];
    var der = J.m[J.m.length - 1], suite = der && der.z ? J.m.filter(function(x) { return x.z === der.z; }).length : 0;
    var L = possibles(D).filter(function(m) { return J.x.indexOf(m.k) < 0; }).map(function(m, i) {
      var r = Math.min(retard(D, m), 3);
      return { m: m, r: r, note: r - i * .001 - (m.n - 1) * .3 - (m.z === 'soin' ? (J.e === 1 ? -.5 : .6) : 0) + (der && der.z === m.z && suite < 3 && m.z !== 'soin' ? 2 : 0) };
    }).filter(function(x) { return x.r >= 1; });
    L.sort(function(a, b) { return b.note - a.note; });
    return L.length ? L[0].m : null;
  }
  function priorite(p) {
    return { k: 'p:' + p.id, id: p.id, d: 5, t: p.t, h: p.h, c: p.g ? 'Commence par : ' + p.g : 'Cinq minutes, juste pour démarrer. Prépare ce qu\'il te faut et fais le tout premier geste.', p: 'Sors seulement ce qu\'il te faut et pose-le devant toi.', perso: 1 };
  }
  function trouver(D, k) {
    if (String(k).indexOf('p:') === 0) { var p = jour(D, auj()).p.filter(function(x) { return 'p:' + x.id === k; })[0]; return p ? priorite(p) : null; }
    return MISSIONS.concat(REMISE).filter(function(m) { return m.k === k; })[0] || null;
  }
  function nomZone(z) { var x = ZONES.filter(function(a) { return a[0] === z; })[0]; return x ? x[1] : ''; }

  // ---------- la prairie du jour : une fleur par mission ----------
  function fleur(x, y, r, f) {
    var h = '', i, a;
    for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.57; h += '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + (r * .72).toFixed(1) + '" fill="' + f + '"/>'; }
    return h + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .62).toFixed(1) + '" fill="#f2c35e"/>';
  }
  function prairie(J) {
    var n = J.m.length, C = ['#fffaf0', '#f0a8a0', '#fbe08f', '#c3b1e8'], h = '', i, x, y, vus = Math.min(n, 12);
    for (i = 0; i < vus; i++) {
      x = Math.round(160 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 25); y = 24 + (i * 7) % 15;
      h += '<path d="M' + x + ' ' + (y + 5) + 'Q' + (x + (i % 2 ? 3 : -3)) + ' 52 ' + x + ' 70" class="q-tige"/>' + fleur(x, y, 5.5, C[i % 4]);
    }
    return '<figure class="q-prairie"><svg viewBox="0 0 320 76" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><path d="M0 52C60 40 120 46 180 52S280 44 320 50V76H0Z" fill="#a8cf86"/>' + h + '<path d="M0 64C70 56 150 66 220 62S290 58 320 62V76H0Z" fill="#7eab5c"/></svg><figcaption>' +
      (n ? n + ' mission' + s(n) + ' aujourd\'hui, ' + n + ' fleur' + s(n) + '.' : 'Chaque mission fait pousser une fleur.') + '</figcaption></figure>';
  }

  // ---------- Maintenant ----------
  function choixEnergie(J) {
    var e = null, so, h = '';
    try { e = journal[auj()]; so = e ? sommeilNote(e) : undefined; } catch (x) {}
    if (!J.e && typeof so === 'number' && so > 0 && so < 300) h = '<p class="q-aide">Tu as noté ' + Math.floor(so / 60) + ' h ' + ('0' + Math.round(so % 60)).slice(-2) + ' de sommeil. Une journée douce est tout à fait valable.</p>';
    return h + '<div class="q-energies" role="group" aria-label="Mon énergie aujourd\'hui">' + ENERGIES.map(function(x) {
      return '<button type="button" class="q-energie' + (J.e === x[0] ? ' q-choisi' : '') + '" aria-pressed="' + (J.e === x[0]) + '" data-q="energie" data-v="' + x[0] + '"><strong>' + x[1] + '</strong><small>' + x[2] + '</small></button>';
    }).join('') + '</div>';
  }
  function reste(c) { return c.duree * 60000 - (c.pause ? c.pause - c.debut : Date.now() - c.debut); }
  function horloge(ms) { var t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function pousse(part) { // la tige monte avec le temps, la fleur s'ouvre à la fin
    var haut = 108 - 74 * part, r = part < .75 ? 3 : 3 + (part - .75) * 36;
    return '<path d="M0 104C30 94 70 98 120 103V120H0Z" fill="#7eab5c"/><path d="M60 108Q' + (60 + 6 * Math.sin(part * 5)).toFixed(1) + ' ' + ((108 + haut) / 2).toFixed(1) + ' 60 ' + haut.toFixed(1) + '" class="q-tige q-tige-grande"/>' +
      (part > .3 ? '<path d="M60 88c-14 0-18-8-18-13 10 0 18 4 18 13z" fill="#9cc27a"/>' : '') + (part > .55 ? '<path d="M60 74c14 0 18-8 18-13-10 0-18 4-18 13z" fill="#9cc27a"/>' : '') +
      (part < .75 ? '<circle cx="60" cy="' + haut.toFixed(1) + '" r="5" fill="#f0a8a0"/>' : fleur(60, +haut.toFixed(1), r, '#f0a8a0'));
  }
  function deposer() {
    return depot ? '<form class="q-forme" data-q-forme="idee"><label for="q-idee">Ce qui te passe par la tête</label><input class="field" id="q-idee" maxlength="200" autocomplete="off" /><div class="q-duo"><button type="submit" class="btn-primary">Déposer</button>' + bouton('depot', 'Fermer', 'btn-secondary') + '</div></form>'
      : bouton('depot', 'J\'ai une idée, je la dépose', 'q-lien');
  }
  function enCours(c) {
    var r = reste(c), part = Math.min(1, Math.max(0, 1 - r / (c.duree * 60000)));
    return '<section class="q-mission q-encours"><h3 tabindex="-1" data-q-focus>' + esc(c.t) + '</h3><p class="q-consigne">' + esc(c.c) + '</p>' +
      '<div class="q-minuteur"><svg viewBox="0 0 120 120" id="q-pousse" aria-hidden="true" focusable="false">' + pousse(part) + '</svg><div><div class="q-temps" id="q-temps" role="timer">' + horloge(r) + '</div><p id="q-temps-texte">' + texteTemps(c) + '</p></div></div>' +
      bouton('fait', 'C\'est fait', 'btn-primary full-width') + '<div class="q-duo">' + bouton('pause', c.pause ? 'Reprendre' : 'Pause', 'btn-secondary') + bouton('moitie', 'J\'arrête là', 'btn-secondary') + '</div>' + deposer() + '</section>';
  }
  function texteTemps(c) { return c.pause ? 'En pause. Prends ton temps.' : reste(c) <= 0 ? 'Le temps est écoulé. Tu peux t\'arrêter là, même si ce n\'est pas fini.' : 'Seulement ça. Le reste attend.'; }
  function carteMission(m, titre) {
    return '<section class="q-mission"><p class="q-sur">' + titre + (m.z ? ' · ' + nomZone(m.z) : '') + '</p><h3 tabindex="-1" data-q-focus>' + esc(m.t) + '</h3><p class="q-consigne">' + esc(m.c) + '</p><p class="q-duree">' + m.d + ' minutes' + (m.h ? ' pour démarrer · à faire avant ' + esc(m.h.replace(':', '\u00a0h\u00a0')) : '') + '</p>' +
      bouton('go', 'Je commence', 'btn-primary full-width', m.k) + '<div class="q-duo">' + bouton('mini', 'Plus petit', 'btn-secondary', m.k) + bouton('autre', 'Une autre', 'btn-secondary', m.id || m.k) + '</div>' +
      (m.perso ? '' : estRemise(m.k) ? bouton('degage', 'C\'est déjà en ordre', 'q-lien q-discret', m.k) : bouton('masquer', 'Ne plus me la proposer', 'q-lien q-discret', m.k)) + '</section>';
  }
  function maintenant(D) {
    var J = jour(D, auj()), h = '', m, n = J.m.length;
    if (D.cours) return enCours(D.cours);
    if (!J.e) return '<section class="q-bloc"><h3 tabindex="-1" data-q-focus>Comment est ton énergie ?</h3>' + choixEnergie(J) + '</section>' + deposer();
    if (bravo && resteQ) return '<section class="q-mission"><h3 tabindex="-1" data-q-focus>' + esc(bravo) + '</h3><p class="q-consigne">« ' + esc(trouver(D, resteQ).t) + ' » : est-ce qu\'il en reste ?</p>' + bouton('reste', 'Oui, il en reste', 'btn-secondary full-width') + bouton('degage', 'Non, c\'est en ordre', 'btn-primary full-width', resteQ) + '</section>';
    if (bravo) {
      return '<section class="q-mission"><h3 tabindex="-1" data-q-focus>' + esc(bravo) + '</h3>' + prairie(J) + (n >= ASSEZ[J.e] ? '<p class="q-consigne">' + (J.e === 1 ? 'Pour une journée difficile, c\'est assez. Le repos compte aussi.' : 'Tu as bien avancé. T\'arrêter maintenant est un bon choix.') + '</p>' +
        bouton('stop', 'Je m\'arrête là', 'btn-primary full-width') + bouton('suite', 'Encore une petite', 'btn-secondary full-width')
        : bouton('suite', 'Mission suivante', 'btn-primary full-width') + bouton('stop', 'Je m\'arrête là', 'btn-secondary full-width')) + '</section>' + deposer();
    }
    if (J.fini) return '<section class="q-mission"><h3 tabindex="-1" data-q-focus>Tu peux te reposer.</h3><p class="q-consigne">' + (n ? 'Ce que tu as fait aujourd\'hui suffit.' : 'Une journée de repos est une vraie journée.') + '</p>' + prairie(J) + bouton('suite', 'Reprendre une mission', 'btn-secondary full-width') + '</section>' + deposer();
    if (!D.remise) return '<section class="q-bloc"><h3 tabindex="-1" data-q-focus>Où en est l\'appartement ?</h3><div class="q-energies"><button type="button" class="q-energie" data-q="remise" data-v="1"><strong>À remettre en état</strong><small>On rattrape d\'abord le retard, une étape à la fois</small></button><button type="button" class="q-energie" data-q="remise" data-v="0"><strong>À entretenir</strong><small>Il est à peu près en ordre, on le garde comme ça</small></button></div></section>' + deposer();
    m = proposer(D);
    if (m) h += carteMission(m, m.perso ? 'Ta priorité' : estRemise(m.k) ? 'Remise en état' : 'Ta mission');
    else h += '<section class="q-mission"><h3 tabindex="-1" data-q-focus>Rien d\'urgent pour le moment.</h3><p class="q-consigne">L\'essentiel est à jour. Tu peux t\'arrêter, ou choisir une zone plus bas.</p>' + (J.x.length ? bouton('revoir', 'Revoir les missions passées', 'btn-secondary full-width') : '') + '</section>';
    if (n) h += prairie(J);
    h += deposer();
    h += '<section class="q-bloc"><button type="button" class="q-deplier" data-q="zones" aria-expanded="' + (forme === 'zones') + '">Choisir moi-même une zone</button>' + (forme === 'zones' ? zones(D, J) : '') + '</section>';
    var ne = REMISE.length - etapes(D).length;
    h += '<section class="q-bloc"><button type="button" class="q-deplier" data-q="etat" aria-expanded="' + (forme === 'etat') + '">' + (D.remise.on ? 'Remise en état : ' + (ne ? ne + ' étape' + s(ne) + ' en ordre' : 'en route') : 'L\'appartement a pris du retard ?') + '</button>' + (forme === 'etat' ? (D.remise.on ? '<p class="q-aide">Les étapes reviennent tant que tu dis qu\'il en reste.</p>' + bouton('remise', 'Passer à l\'entretien', 'btn-secondary full-width', '0') : '<p class="q-aide">Je te propose d\'abord de quoi rattraper le retard, une étape à la fois.</p>' + bouton('remise', 'Commencer la remise en état', 'btn-secondary full-width', '1')) : '') + '</section>';
    return h + '<section class="q-bloc"><button type="button" class="q-deplier" data-q="energies" aria-expanded="' + (forme === 'energie') + '">Énergie : ' + ENERGIES[J.e - 1][1].toLowerCase() + '. La changer</button>' + (forme === 'energie' ? choixEnergie(J) : '') + '</section>';
  }
  function zones(D, J) {
    var h = '<div class="q-puces">' + ZONES.map(function(z) {
      return '<button type="button" class="chip' + (zoneOuverte === z[0] ? ' active' : '') + '" aria-pressed="' + (zoneOuverte === z[0]) + '" data-q="zone" data-v="' + z[0] + '">' + z[1] + '</button>';
    }).join('') + '</div>', vide = true;
    if (zoneOuverte) {
      [[1, 'Entretien minimum'], [2, 'Entretien normal'], [3, 'Grand nettoyage']].forEach(function(n) {
        var L = possibles(D, zoneOuverte, n[0]);
        if (!L.length) return;
        vide = false;
        h += '<h4>' + (zoneOuverte === 'soin' ? 'À ton rythme' : n[1]) + '</h4>' + L.map(function(m) { return '<button type="button" class="q-ligne" data-q="go" data-v="' + m.k + '"><span>' + m.t + '</span><small>' + m.d + ' min</small></button>'; }).join('');
      });
      if (vide) h += '<p class="q-aide">Rien à faire ici aujourd\'hui.</p>';
      if (J.e < 3 && MISSIONS.some(function(m) { return m.z === zoneOuverte && m.n === 3; })) h += '<p class="q-aide">Le grand nettoyage est gardé pour les journées de bonne énergie.</p>';
    }
    if (D.masq.length) h += bouton('demasquer', 'Remettre les missions écartées (' + D.masq.length + ')', 'q-lien');
    return h;
  }

  // ---------- Ma journée ----------
  function ligneP(p, k) {
    var c = CATS.filter(function(x) { return x[0] === p.c; })[0] || CATS[1];
    return '<li class="q-tache' + (p.f ? ' q-faite' : '') + '"><button type="button" class="q-coche" role="checkbox" aria-checked="' + !!p.f + '" aria-label="' + esc(p.t) + '" data-q="coche" data-v="' + esc(p.id) + '"></button><div><strong>' + esc(p.t) + '</strong><small>' + c[1] + (p.h ? ' · avant ' + esc(p.h.replace(':', '\u00a0h\u00a0')) : '') + '</small></div>' +
      (p.f ? '' : bouton('go', 'Démarrer', 'q-lien', 'p:' + p.id)) + '<button type="button" class="q-croix" aria-label="Retirer ' + esc(p.t) + '" data-q="retirer" data-v="' + esc(p.id) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button></li>';
  }
  function avantHier(D) { // dernier jour (7 jours au plus) avec des priorités en attente
    for (var i = 1; i <= 7; i++) { var k = decale(auj(), -i); if (D.jours[k] && D.jours[k].p.some(function(p) { return !p.f; })) return k; }
    return '';
  }
  function reporter(k, D, vers, oui, non) {
    return '<ul class="q-liste">' + D.jours[k].p.filter(function(p) { return !p.f; }).map(function(p) {
      return '<li class="q-report"><strong>' + esc(p.t) + '</strong><div class="q-duo">' + bouton('report', oui, 'btn-secondary', k + '|' + vers + '|' + p.id) + bouton('lacher', non, 'btn-secondary', k + '|' + p.id) + '</div></li>';
    }).join('') + '</ul>';
  }
  function journee(D) {
    var a = auj(), J = jour(D, a), h = '', v = avantHier(D), sem = new Date(a + 'T12:00:00').getDay(), R = D.rec.filter(function(r) { return r.j.indexOf(sem) >= 0; }), L = J.p.slice(), restant = J.p.filter(function(p) { return !p.f; }).length;
    if (v) h += '<section class="q-bloc q-papier"><h3>Il restait ceci</h3>' + reporter(v, D, 'auj', 'Aujourd\'hui', 'Laisser tomber') + '</section>';
    L.sort(function(x, y) { return 'IUB'.indexOf(x.c) - 'IUB'.indexOf(y.c); });
    h += '<section class="q-bloc"><h3 tabindex="-1" data-q-focus>Mes priorités</h3>';
    if (L.length) h += '<ul class="q-liste">' + L.map(ligneP).join('') + '</ul>';
    else h += '<p class="q-aide">Trois au maximum. Une seule, c\'est déjà bien.</p>';
    if (J.e === 1 && restant > 1) h += '<div class="q-note"><p>' + restant + ' priorités pour une journée difficile, c\'est beaucoup. Garde la plus importante.</p>' + bouton('alleger', 'Reporter les autres à demain', 'btn-secondary') + '</div>';
    if (J.p.length < 3) h += forme === 'priorite' ? formeP() : bouton('ouvrirP', 'Ajouter une priorité', 'btn-secondary full-width');
    h += '</section><section class="q-bloc"><h3>Ce qui revient</h3>';
    if (R.length) h += '<ul class="q-liste">' + R.map(function(r) {
      var f = J.r.indexOf(r.id) >= 0;
      return '<li class="q-tache' + (f ? ' q-faite' : '') + '"><button type="button" class="q-coche" role="checkbox" aria-checked="' + f + '" aria-label="' + esc(r.t) + '" data-q="habitude" data-v="' + esc(r.id) + '"></button><div><strong>' + esc(r.t) + '</strong></div></li>';
    }).join('') + '</ul>';
    else h += '<p class="q-aide">' + (D.rec.length ? 'Rien de prévu aujourd\'hui.' : 'Les gestes de tous les jours ou de certains jours : sortir le chien, descendre les poubelles…') + '</p>';
    if (forme === 'rec') h += formeR(D); else h += bouton('ouvrirR', D.rec.length ? 'Ajouter ou modifier' : 'Ajouter un geste', 'btn-secondary full-width');
    h += '</section>';
    if (soir()) h += '<section class="q-bloc q-papier"><h3>Le point du soir</h3>' + (J.m.length || J.r.length || L.length > restant ? '<p class="q-consigne">Ce que tu as fait aujourd\'hui :</p><ul class="q-bilan">' +
      J.m.filter(function(m) { return !m.p; }).map(function(m) { return '<li>' + esc(m.t) + (m.moitie ? ' (commencé)' : '') + '</li>'; }).join('') + L.filter(function(p) { return p.f; }).map(function(p) { return '<li>' + esc(p.t) + '</li>'; }).join('') +
      D.rec.filter(function(r) { return J.r.indexOf(r.id) >= 0; }).map(function(r) { return '<li>' + esc(r.t) + '</li>'; }).join('') + '</ul>' : '<p class="q-consigne">Rien de noté aujourd\'hui, et ce n\'est pas grave. Demain est une autre journée.</p>') +
      (restant ? '<p class="q-consigne">Ce qui peut attendre :</p>' + reporter(a, D, 'demain', 'Demain', 'Laisser tomber') : '') + '<p class="q-consigne">Quelque chose tourne encore dans ta tête ?</p>' + deposer() + '</section>';
    return h;
  }
  function formeP() {
    return '<form class="q-forme" data-q-forme="priorite"><label for="q-p-t">Quoi ?</label><input class="field" id="q-p-t" maxlength="120" autocomplete="off" required /><label for="q-p-g">Le tout premier geste (facultatif)</label><input class="field" id="q-p-g" maxlength="160" autocomplete="off" placeholder="Ex. : sortir le dossier" />' +
      '<div class="q-puces" role="group" aria-label="Importance">' + CATS.map(function(c) { return '<button type="button" class="chip' + (choixCat === c[0] ? ' active' : '') + '" aria-pressed="' + (choixCat === c[0]) + '" data-q="cat" data-v="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<label for="q-p-h">À faire avant (facultatif)</label><input type="time" class="field" id="q-p-h" /><div class="q-duo"><button type="submit" class="btn-primary">Ajouter</button>' + bouton('fermer', 'Annuler', 'btn-secondary') + '</div></form>';
  }
  function formeR(D) {
    return (D.rec.length ? '<h4>Tous mes gestes</h4><ul class="q-liste">' + D.rec.map(function(r) {
      return '<li class="q-tache"><div><strong>' + esc(r.t) + '</strong><small>' + (r.j.length === 7 ? 'Tous les jours' : SEMAINE.filter(function(x) { return r.j.indexOf(x[0]) >= 0; }).map(function(x) { return x[2]; }).join(', ')) + '</small></div>' + bouton('oterR', 'Retirer', 'q-lien', r.id) + '</li>';
    }).join('') + '</ul>' : '') + '<form class="q-forme" data-q-forme="rec"><label for="q-r-t">Nouveau geste</label><input class="field" id="q-r-t" maxlength="80" autocomplete="off" required /><fieldset class="q-jours"><legend>Quels jours ?</legend>' + SEMAINE.map(function(x) {
      return '<label><input type="checkbox" value="' + x[0] + '" checked aria-label="' + x[2] + '" /><span aria-hidden="true">' + x[1] + '</span></label>';
    }).join('') + '</fieldset><div class="q-duo"><button type="submit" class="btn-primary">Ajouter</button>' + bouton('fermer', 'Terminé', 'btn-secondary') + '</div></form>';
  }

  // ---------- Mes idées ----------
  function carteIdee(i) {
    var ouvert = editer === i.id;
    return '<li class="q-idee"><button type="button" class="q-idee-texte" aria-expanded="' + ouvert + '" data-q="idee" data-v="' + esc(i.id) + '">' + esc(i.t) + '</button>' + (ouvert ? '<div class="q-puces">' + TRIS.map(function(t) {
      return '<button type="button" class="chip' + (i.k === t[0] ? ' active' : '') + '" aria-pressed="' + (i.k === t[0]) + '" data-q="trier" data-v="' + esc(i.id) + '|' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div><div class="q-duo">' + bouton('ideeJour', 'Mettre dans ma journée', 'btn-secondary', i.id) + bouton('ideeOter', 'Supprimer', 'btn-secondary', i.id) + '</div>' : '') + '</li>';
  }
  function idees(D) {
    var h = '<form class="q-forme" data-q-forme="idee"><label for="q-idee">Dépose ton idée. Tu n\'as pas à t\'en occuper maintenant.</label><input class="field" id="q-idee" maxlength="200" autocomplete="off" /><button type="submit" class="btn-primary full-width">Déposer</button></form>';
    [['', 'À trier, un autre jour']].concat(TRIS).forEach(function(t) {
      var L = D.idees.filter(function(i) { return (i.k || '') === t[0]; });
      if (L.length) h += '<section class="q-bloc"><h3>' + t[1] + '</h3><ul class="q-liste">' + L.map(carteIdee).join('') + '</ul></section>';
    });
    return h;
  }

  // ---------- dessin ----------
  function dessiner(focus) {
    var z = $('quotidien-corps'), D = lire();
    if (!z) return;
    [].forEach.call(document.querySelectorAll('[data-q-onglet]'), function(b) {
      var ok = b.getAttribute('data-q-onglet') === onglet;
      b.classList.toggle('active', ok); b.setAttribute('aria-pressed', ok);
    });
    z.innerHTML = insecable(onglet === 'journee' ? journee(D) : onglet === 'idees' ? idees(D) : maintenant(D));
    var et = $('quotidien-etat');
    et.innerHTML = message ? '<span>' + esc(message) + '</span>' + (annuler !== null ? bouton('annuler', 'Annuler', 'q-lien') : '') : '';
    et.className = 'q-etat' + (message ? '' : ' q-vide') + (erreur ? ' q-erreur' : '');
    var f = focus && z.querySelector(focus);
    if (f) { f.focus({ preventScroll: true }); if (focus === '[data-q-focus]') { var m = $('main-content'); if (m) m.scrollTop = 0; } }
    battre(D);
    accueil();
  }
  function battre(D) {
    clearInterval(minuterie); minuterie = null;
    var c = D.cours, fini;
    if (!c || c.pause || reste(c) <= 0) return;
    minuterie = setInterval(function() {
      var r = reste(c), t = $('q-temps');
      fini = r <= 0;
      if (t && !document.hidden && $('page-quotidien').classList.contains('active')) {
        t.textContent = horloge(r);
        $('q-pousse').innerHTML = pousse(Math.min(1, 1 - r / (c.duree * 60000)));
        if (fini) $('q-temps-texte').textContent = texteTemps(c);
      }
      if (fini) {
        clearInterval(minuterie); minuterie = null;
        if (navigator.vibrate) try { navigator.vibrate([120, 80, 120]); } catch (e) {}
        accueil();
      }
    }, 1000);
  }
  // Carte de l'accueil : une seule ligne utile
  function accueil() {
    var z = $('fl-quotidien'), D, J, m, t, p, b;
    if (!z) return;
    D = lire(); J = jour(D, auj());
    if (D.cours) { t = D.cours.t; p = D.cours.pause ? 'En pause' : reste(D.cours) <= 0 ? 'Le temps est écoulé' : 'Mission en cours'; b = 'Y revenir'; }
    else if (!J.e) { t = 'Par quoi commencer ?'; p = 'Dis ton énergie, je te donne une seule petite mission.'; b = 'Commencer'; }
    else if (J.fini) { t = 'Tu peux te reposer'; p = J.m.length ? J.m.length + ' mission' + s(J.m.length) + ' aujourd\'hui' : 'Le repos compte aussi'; b = 'Ouvrir'; }
    else if ((m = proposer(D))) { t = m.t; p = (m.perso ? 'Ta priorité' : (estRemise(m.k) ? 'Remise en état, ' : '') + nomZone(m.z)) + ' · ' + m.d + ' minutes'; b = 'Voir la mission'; }
    else { t = 'L\'essentiel est à jour'; p = 'Rien d\'urgent pour le moment'; b = 'Ouvrir'; }
    z.innerHTML = insecable('<h2>Mon quotidien</h2><div class="q-accueil"><div><strong>' + esc(t) + '</strong><small>' + esc(p) + '</small></div><button type="button" class="btn-primary" data-q-ouvrir>' + b + '</button></div>');
  }

  // ---------- actions ----------
  function terminer(moitie) {
    change(function(D, J) {
      var c = D.cours, p;
      if (!c) return;
      if (c.perso && !moitie) { p = J.p.filter(function(x) { return x.id === c.id; })[0]; if (p) p.f = Date.now(); }
      J.m.push({ k: c.k, z: c.z || '', t: c.t, ts: Date.now(), moitie: moitie ? 1 : 0, p: c.perso ? 1 : 0 });
      if (moitie) J.x.push(c.perso ? c.id : c.k);
      D.cours = null;
      resteQ = !moitie && estRemise(c.k) ? c.k : '';
      bravo = moitie ? 'Tu as commencé, et ça compte.' : BRAVOS[J.m.length % BRAVOS.length];
    });
  }
  function demarrer(k, mini) {
    change(function(D, J) {
      var m = trouver(D, k);
      if (!m) return;
      if (D.cours) { message = 'Une mission est déjà en cours. Termine-la ou arrête-la d\'abord.'; return; }
      J.fini = false;
      D.cours = { k: m.k, id: m.id || '', z: m.z || '', t: m.t, c: mini ? m.p : m.c, duree: mini ? 2 : m.d, debut: Date.now(), pause: 0, perso: m.perso ? 1 : 0 };
    });
    bravo = null; resteQ = ''; depot = false; forme = ''; onglet = 'maintenant';
  }
  var ACTIONS = {
    energie: function(v) { change(function(D, J) { J.e = +v; J.fini = false; }); forme = ''; return '[data-q-focus]'; },
    energies: function() { forme = forme === 'energie' ? '' : 'energie'; return '[data-q="energies"]'; },
    zones: function() { forme = forme === 'zones' ? '' : 'zones'; return '[data-q="zones"]'; },
    zone: function(v) { zoneOuverte = zoneOuverte === v ? '' : v; return '[data-q="zone"][data-v="' + v + '"]'; },
    go: function(v) { demarrer(v); return '[data-q-focus]'; },
    mini: function(v) { demarrer(v, true); return '[data-q-focus]'; },
    autre: function(v) { change(function(D, J) { J.x.push(v); }); return '[data-q-focus]'; },
    revoir: function() { change(function(D, J) { J.x = []; }); return '[data-q-focus]'; },
    remise: function(v) {
      change(function(D) { // recommencer après une remise terminée repart du début
        var on = +v, f = D.remise ? D.remise.fini : {};
        if (on && REMISE.every(function(m) { return f[m.k]; })) f = {};
        D.remise = { on: on, fini: f };
      });
      forme = ''; return '[data-q-focus]';
    },
    etat: function() { forme = forme === 'etat' ? '' : 'etat'; return '[data-q="etat"]'; },
    reste: function() { resteQ = ''; return '[data-q-focus]'; },
    degage: function(v) {
      change(function(D) {
        if (!D.remise) return;
        D.remise.fini[v] = auj();
        if (!etapes(D).length) { D.remise.on = 0; message = 'La remise en état est terminée. On passe à l\'entretien.'; }
      }, 'C\'est noté, cette étape ne reviendra pas.', true);
      resteQ = ''; return '[data-q-focus]';
    },
    masquer: function(v) { change(function(D) { D.masq.push(v); }, 'Cette mission ne sera plus proposée.', true); return '[data-q-focus]'; },
    demasquer: function() { change(function(D) { D.masq = []; }, 'Missions remises.'); return '[data-q="zones"]'; },
    fait: function() { terminer(false); depot = false; return '[data-q-focus]'; },
    moitie: function() { terminer(true); depot = false; return '[data-q-focus]'; },
    pause: function() {
      change(function(D) { var c = D.cours; if (!c) return; if (c.pause) { c.debut += Date.now() - c.pause; c.pause = 0; } else c.pause = Date.now(); });
      return '[data-q="pause"]';
    },
    suite: function() { bravo = null; change(function(D, J) { J.fini = false; }); return '[data-q-focus]'; },
    stop: function() { bravo = null; change(function(D, J) { J.fini = true; }); return '[data-q-focus]'; },
    depot: function() { depot = !depot; return depot ? '#q-idee' : '[data-q="depot"]'; },
    ouvrirP: function() { forme = 'priorite'; choixCat = jour(lire(), auj()).p.some(function(p) { return p.c === 'I'; }) ? 'U' : 'I'; return '#q-p-t'; },
    ouvrirR: function() { forme = 'rec'; return '#q-r-t'; },
    fermer: function() { var f = forme; forme = ''; return f === 'rec' ? '[data-q="ouvrirR"]' : '[data-q="ouvrirP"]'; },
    coche: function(v) { change(function(D, J) { J.p.forEach(function(p) { if (p.id === v) p.f = p.f ? 0 : Date.now(); }); if (D.cours && D.cours.id === v) D.cours = null; }); return '[data-q="coche"][data-v="' + v + '"]'; },
    habitude: function(v) { change(function(D, J) { var i = J.r.indexOf(v); if (i < 0) J.r.push(v); else J.r.splice(i, 1); }); return '[data-q="habitude"][data-v="' + v + '"]'; },
    retirer: function(v) { change(function(D, J) { J.p = J.p.filter(function(p) { return p.id !== v; }); if (D.cours && D.cours.id === v) D.cours = null; }, 'Priorité retirée.', true); return '[data-q-focus]'; },
    oterR: function(v) { change(function(D) { D.rec = D.rec.filter(function(r) { return r.id !== v; }); }, 'Geste retiré.', true); return '#q-r-t'; },
    report: function(v) {
      var x = v.split('|'), vers = x[1] === 'demain' ? decale(auj(), 1) : auj();
      if (jour(lire(), vers).p.length >= 3) { message = (x[1] === 'demain' ? 'Demain' : 'Aujourd\'hui') + ' a déjà trois priorités. Laisse tomber celle-ci ou retires-en une.'; erreur = true; annuler = null; return ''; }
      change(function(D) { deplacer(D, x[0], vers, x[2]); }, 'Reporté.', true); return '[data-q-focus]';
    },
    lacher: function(v) { var x = v.split('|'); change(function(D) { D.jours[x[0]].p = D.jours[x[0]].p.filter(function(p) { return p.id !== x[1]; }); }, 'Laissé de côté.', true); return '[data-q-focus]'; },
    alleger: function() {
      var trop = 0;
      change(function(D, J) {
        var L = J.p.filter(function(p) { return !p.f; }), dem = decale(auj(), 1);
        L.sort(function(a, b) { return 'IUB'.indexOf(a.c) - 'IUB'.indexOf(b.c); });
        L.slice(1).forEach(function(p) { if (jour(D, dem).p.length < 3) deplacer(D, auj(), dem, p.id); else trop++; });
      }, 'Reporté à demain.', true);
      if (trop) message = 'Demain est déjà plein : ' + trop + ' reste' + (trop > 1 ? 'nt' : '') + ' ici.';
      return '[data-q-focus]';
    },
    idee: function(v) { editer = editer === v ? '' : v; return '[data-q="idee"][data-v="' + v + '"]'; },
    trier: function(v) { var x = v.split('|'); change(function(D) { D.idees.forEach(function(i) { if (i.id === x[0]) i.k = i.k === x[1] ? '' : x[1]; }); }); editer = ''; return '[data-q="idee"][data-v="' + x[0] + '"]'; },
    ideeOter: function(v) { change(function(D) { D.idees = D.idees.filter(function(i) { return i.id !== v; }); }, 'Idée supprimée.', true); return '#q-idee'; },
    ideeJour: function(v) {
      if (jour(lire(), auj()).p.length >= 3) { message = 'Tu as déjà trois priorités aujourd\'hui. L\'idée reste ici, au chaud.'; erreur = false; annuler = null; return ''; }
      change(function(D, J) { var i = D.idees.filter(function(x) { return x.id === v; })[0]; if (!i) return; J.p.push({ id: i.id, c: 'B', t: i.t, g: '', h: '', f: 0 }); D.idees = D.idees.filter(function(x) { return x.id !== v; }); }, 'Ajoutée à ta journée, en bonus.', true);
      return '#q-idee';
    },
    annuler: function() { if (annuler !== null) try { localStorage.setItem(CLE, annuler); message = 'Annulé.'; } catch (e) { message = 'Non annulé : la mémoire est pleine.'; } annuler = null; return '[data-q-focus]'; }
  };
  function deplacer(D, de, vers, id) {
    var p = jour(D, de).p.filter(function(x) { return x.id === id; })[0];
    if (!p) return;
    D.jours[de].p = D.jours[de].p.filter(function(x) { return x.id !== id; });
    p.h = ''; jour(D, vers).p.push(p); // l'heure limite ne valait que pour ce jour-là
    if (D.cours && D.cours.id === id) D.cours = null;
  }

  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-q],[data-q-onglet],[data-q-ouvrir]'), a, f;
    if (!b) return;
    if (b.hasAttribute('data-q-ouvrir')) { onglet = 'maintenant'; message = ''; showPage('quotidien'); return; }
    if (b.hasAttribute('data-q-onglet')) { onglet = b.getAttribute('data-q-onglet'); message = ''; annuler = null; forme = ''; depot = false; dessiner(); return; }
    a = b.getAttribute('data-q');
    if (a === 'cat') { // sans redessiner : le texte tapé reste
      choixCat = b.getAttribute('data-v');
      [].forEach.call(b.parentNode.children, function(x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
      return;
    }
    if (!ACTIONS[a]) return;
    if (a !== 'annuler') { message = ''; erreur = false; annuler = null; }
    f = ACTIONS[a](b.getAttribute('data-v'));
    dessiner(f);
  });
  document.addEventListener('submit', function(ev) {
    var f = ev.target, q = f.getAttribute && f.getAttribute('data-q-forme'), t, J, avant = {};
    if (!q) return;
    ev.preventDefault();
    if (q === 'idee') {
      t = $('q-idee').value.trim();
      if (!t) { $('q-idee').focus(); return; }
      change(function(D) { D.idees.unshift({ id: nid(), t: t, k: '', ts: Date.now() }); }, lire().cours ? 'C\'est noté. Tu peux revenir à ta mission.' : 'C\'est noté. Tu peux l\'oublier.');
      depot = false;
      dessiner(onglet === 'idees' ? '#q-idee' : '[data-q="depot"]');
    } else if (q === 'priorite') {
      t = $('q-p-t').value.trim();
      if (!t) { $('q-p-t').focus(); return; }
      avant = { g: $('q-p-g').value.trim(), h: $('q-p-h').value };
      J = jour(lire(), auj());
      if (J.p.length < 3) change(function(D, j) { j.p.push({ id: nid(), c: choixCat, t: t, g: avant.g, h: /^\d\d:\d\d$/.test(avant.h) ? avant.h : '', f: 0 }); }, 'Priorité ajoutée.');
      forme = '';
      dessiner('[data-q-focus]');
    } else if (q === 'rec') {
      t = $('q-r-t').value.trim();
      J = [].filter.call(f.querySelectorAll('input[type="checkbox"]'), function(c) { return c.checked; }).map(function(c) { return +c.value; });
      if (!t) { $('q-r-t').focus(); return; }
      if (!J.length) { f.querySelector('legend').textContent = 'Choisis au moins un jour'; f.querySelector('input[type="checkbox"]').focus(); return; }
      change(function(D) { D.rec.push({ id: nid(), t: t, j: J }); }, 'Geste ajouté.');
      dessiner('#q-r-t');
    }
  });
  // Retour dans l'app : l'heure et le jour ont pu changer. On ne redessine pas si un texte est en cours d'écriture.
  document.addEventListener('visibilitychange', function() {
    var p = $('page-quotidien'), a = document.activeElement;
    if (!document.hidden && p && p.classList.contains('active') && !(a && p.contains(a) && a.tagName === 'INPUT')) dessiner();
  });

  window.renderQuotidien = function() { message = ''; annuler = null; bravo = null; resteQ = ''; dessiner(); };
  window.floraQuotidien = {
    accueil: accueil,
    // Import : ce qui est sur l'appareil est gardé, le reste est ajouté
    fusion: function(ici, fichier) {
      var A = propre(ici), B = propre(fichier);
      function union(a, b) { var v = {}; a.forEach(function(x) { v[x.id || x] = 1; }); return a.concat(b.filter(function(x) { return !v[x.id || x]; })); }
      Object.keys(B.jours).forEach(function(k) { if (!A.jours[k]) A.jours[k] = B.jours[k]; });
      A.idees = union(A.idees, B.idees); A.rec = union(A.rec, B.rec); A.masq = union(A.masq, B.masq);
      A.remise = A.remise || B.remise;
      return A;
    }
  };
  accueil();
})();
