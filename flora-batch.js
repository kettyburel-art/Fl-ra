/* ================================================================
   FLŌRA — BATCH COOKING : CUISINER UNE FOIS, MANGER PLUSIEURS JOURS
   Des plats du quotidien de flora_recettes.js (4 portions = 2 repas à deux).
   1 h : un plat · 2 h : un plat + un mijoté · 3 h : deux plats + un mijoté
   à congeler. Le mijoté est lancé d'abord, les autres se font pendant
   qu'il cuit. Une seule étape à l'écran.
   Ordre de consommation : 3 jours au frigo au plus, le reste au congélateur.
   Données : flora_batch (session en cours), flora_batch_restes (jours où
   l'on mange un reste : la liste de courses ne recompte pas les ingrédients).
   À charger APRÈS app.js et flora-repas.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  var zone = document.getElementById('batch-contenu');
  if (!zone || typeof recetteParId !== 'function') return;

  var CLE = 'flora_batch', RESTES = 'flora_batch_restes';
  var MIJOTE = 'Vérifie que la viande est fondante, puis coupe le feu. Sinon, laisse encore 15 minutes.';
  // e : étapes (numéro dans la recette, ou texte quand la recette mélange cuisson et service)
  // jj : ce qui reste à faire le jour du repas · soir : ingrédients gardés pour ce jour-là
  var COURTS = {
    215: { e: [0, 1, 2], jj: 'Fais cuire le riz.', soir: /riz/ },
    276: { e: [0, 1, 2, 3, 'Ajoute la crème et réchauffe 2 minutes.'], jj: 'Fais cuire le riz.', soir: /\briz\b/ },
    281: { e: [0, 1, 2, 3], jj: 'Fais cuire le riz et réchauffe les haricots rouges.', soir: /\briz\b|haricots/ },
    227: { e: [0, 1, 2, 'Enfourne 15 minutes à 200 °C.'], jj: 'Prépare la salade.', soir: /salade/ },
    239: { e: [0, 1, 2, 'Enfourne 35 minutes à 180 °C.'], jj: 'Prépare la salade et la tomate.', soir: /salade|tomate/ },
    277: { e: [0, 1, 2, 3, 'Vérifie que le poulet est cuit jusqu\'à l\'os.'], jj: 'Fais cuire le riz.', soir: /\briz\b/ },
    279: { e: [0, 1, 2, 3], jj: 'Fais cuire les pommes de terre à l\'eau.', soir: /pommes de terre/ },
    203: { e: [0, 1, 2, 3], jj: 'Rien à ajouter, ou une salade si tu en as envie.', soir: null }
  };
  // avant : étapes jusqu'au feu doux · suite : [minutes d'attente, geste à faire]
  var LONGS = {
    270: { h: 2, avant: [0, 1, 2], suite: [[60, 'Ajoute les carottes en rondelles et laisse cuire encore 40 minutes.'], [40, MIJOTE]], jj: 'Fais cuire le riz.', soir: /\briz\b/ },
    273: { h: 2, avant: [0, 1, 'Remets la viande, ajoute les tomates, du sel et un verre d\'eau.'], suite: [[75, 'Vérifie que la viande est fondante. Ajoute les épinards 3 minutes, puis coupe le feu et mélange le yaourt à la sauce.']], jj: 'Fais cuire le riz.', soir: /\briz\b/ },
    271: { h: 2, avant: [0, 1], suite: [[75, 'Ajoute les pruneaux et le miel. Laisse cuire encore 25 minutes.'], [25, MIJOTE]], jj: 'Prépare la semoule et fais dorer les amandes à la poêle.', soir: /semoule|amandes/ },
    282: { h: 2, avant: [0, 'Ajoute l\'oignon, les carottes et les poireaux en morceaux, et le bouquet garni.'], suite: [[75, 'Ajoute les champignons et laisse cuire encore 15 minutes.'], [15, 'Vérifie que la viande est fondante. Garde 60 cl de bouillon et égoutte le reste.'], [0, 3], [0, 'Ajoute la crème et le citron, puis remets la viande et les légumes dans la sauce.']], jj: 'Fais cuire le riz.', soir: /\briz\b/ },
    265: { h: 3, avant: [0, 1, 2], suite: [[120, 'Ajoute les champignons et laisse cuire encore 30 minutes.'], [30, MIJOTE]], jj: 'Fais cuire les pommes de terre à l\'eau.', soir: /pommes de terre/ },
    266: { h: 3, avant: [0, 1, 'Couvre d\'eau, ajoute le bouquet garni et du sel.'], suite: [[75, 'Ajoute les carottes en rondelles et laisse cuire encore 45 minutes.'], [45, MIJOTE]], jj: 'Réchauffe, avec du pain ou des pommes de terre.', soir: null },
    267: { h: 3, avant: [0, 1, 'Remets la viande, ajoute les tomates et un grand verre d\'eau.'], suite: [[90, 'Ajoute les poivrons en lamelles et laisse cuire encore 30 minutes.'], [30, MIJOTE]], jj: 'Fais cuire les tagliatelles et ajoute une cuillère de crème.', soir: /tagliatelles|crème/ }
  };
  var TEMPS = [[1, '1 h', '1 plat, 2 jours'], [2, '2 h', '2 plats, 4 jours'], [3, '3 h', '3 plats, 6 jours']];

  var S = lire(), message = '', veille = null, dernier = '';

  function lire() {
    try { var x = JSON.parse(localStorage.getItem(CLE) || '{}'); if (x && typeof x === 'object' && Array.isArray(x.plats) && x.plats.every(fiche)) return x; } catch (e) {}
    return { h: 2, jour: '', plats: [], phase: '' };
  }
  function garder() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} }
  function fiche(id) { return COURTS[id] || LONGS[id]; }
  function estLong(id) { return !!LONGS[id]; }
  function min(id) { return minutesRecette(recetteParId(id).temps); }
  function jourPlus(k, n) { var d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return d; }
  function nomJour(d, court) { return d.toLocaleDateString('fr-FR', court ? { weekday: 'short', day: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long' }); }
  function heure(ms) { var d = new Date(ms); return d.getHours() + ' h ' + ('0' + d.getMinutes()).slice(-2); }
  function creneau() { return window.floraRepas && floraRepas.actif() ? 'dejeuner' : 'diner'; }
  function trait() { return '<svg class="bc-fleche" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.500 5.500 16 12l-6.500 6.500"/></svg>'; }

  // ---------- choix des plats ----------
  function compatibles(table) {
    return applyProfileFilter(Object.keys(table).map(Number).map(recetteParId).filter(Boolean)).map(function(r) { return r.id; });
  }
  function valide(plats) {
    var t = plats.filter(function(x) { return !estLong(x); }).reduce(function(a, x) { return a + min(x); }, 0);
    return t <= (S.h === 1 ? 60 : S.h === 2 ? 50 : 110);
  }
  function candidats(place) { // plats possibles à cette place, sans toucher aux autres
    var autres = S.plats.filter(function(x, i) { return i !== place; }), dernierPlat = S.h > 1 && place === S.h - 1;
    return compatibles(dernierPlat ? LONGS : COURTS).filter(function(id) {
      if (autres.indexOf(id) >= 0 || (dernierPlat && LONGS[id].h !== S.h)) return false;
      var p = S.plats.slice(); p[place] = id;
      return valide(p.filter(Boolean));
    });
  }
  function melange(l) { return l.map(function(x) { return [Math.random(), x]; }).sort(function(a, b) { return a[0] - b[0]; }).map(function(x) { return x[1]; }); }
  function proposer() {
    var courts = melange(compatibles(COURTS)), longs = melange(compatibles(LONGS).filter(function(id) { return LONGS[id].h === S.h; }));
    var n = S.h === 3 ? 2 : 1, essais = [];
    if (S.h > 1 && !longs.length) { S.plats = []; return; }
    courts.forEach(function(a, i) {
      if (n === 1) { if (valide([a])) essais.push([a]); }
      else courts.slice(i + 1).forEach(function(b) { if (valide([a, b])) essais.push([a, b]); });
    });
    if (S.h > 1) essais = essais.map(function(x, i) { return x.concat(longs[i % longs.length]); });
    // De préférence, pas deux fois la même viande
    function doublons(p) { var v = {}, d = 0; p.forEach(function(id) { var t = viande(id); if (v[t]) d++; v[t] = 1; }); return d; }
    essais.sort(function(a, b) { return doublons(a) - doublons(b); });
    S.plats = essais[0] || [];
  }
  function viande(id) { var t = recetteParId(id).ingredients.join(' '); return /haché/.test(t) ? 'hache' : /poulet/.test(t) ? 'poulet' : /agneau/.test(t) ? 'agneau' : /saucisse|lardons/.test(t) && !estLong(id) ? 'porc' : /veau/.test(t) ? 'veau' : 'boeuf'; }

  // ---------- les jours ----------
  function departs() {
    var a = new Date(), L = [['Aujourd\'hui', 0], ['Demain', 1]], s = (6 - a.getDay() + 7) % 7, d = (7 - a.getDay()) % 7;
    if (s > 1) L.push(['', s]);
    if (d > 1) L.push(['', d]);
    return L.map(function(x) { var j = jourPlus(dateKey(a), x[1]); return [dateKey(j), x[0] || nomJour(j, true)]; }).sort(function(p, q) { return p[0] < q[0] ? -1 : 1; });
  }
  function ordreRepas() { // chaque plat : deux jours de suite
    return S.plats.map(function(id, i) { return { id: id, j: [jourPlus(S.jour, i * 2), jourPlus(S.jour, i * 2 + 1)], congel: i === 2 }; });
  }
  function mettreAgenda() {
    var c = creneau(), P = [];
    ordreRepas().forEach(function(o) { o.j.forEach(function(d) { var r = {}; r[c] = o.id; P.push({ dk: dateKey(d), repas: r }); }); });
    rangerRepas(P);
    var R = {}, limite = dateKey(jourPlus(dateKey(new Date()), -14)), avant = {};
    try { avant = JSON.parse(localStorage.getItem(RESTES) || '{}') || {}; } catch (e) {}
    Object.keys(avant).forEach(function(k) { if (k >= limite) R[k] = avant[k]; });
    var mis = 0;
    ordreRepas().forEach(function(o) {
      var k1 = dateKey(o.j[0]), k2 = dateKey(o.j[1]);
      [k1, k2].forEach(function(k) { delete R[k]; if (agenda[k] && agenda[k][c] === o.id) mis++; });
      if (agenda[k1] && agenda[k1][c] === o.id) R[k2] = { id: o.id, de: k1, c: c };
    });
    try { localStorage.setItem(RESTES, JSON.stringify(R)); } catch (e) {}
    if (!saveState()) return;
    if (typeof checkBadges === 'function') checkBadges();
    S.agenda = true;
    message = mis === P.length ? 'C\'est dans l\'agenda.' : mis + ' repas sur ' + P.length + ' ajouté' + (mis > 1 ? 's' : '') + ', les autres jours étaient déjà prévus.';
  }

  // ---------- les étapes ----------
  function texte(id, e) { return typeof e === 'number' ? recetteParId(id).etapes[e] : e; }
  function ingredients(id) { var f = fiche(id); return recetteParId(id).ingredients.filter(function(x) { return !f.soir || !f.soir.test(x); }); }
  function sortir(id) { return { id: id, t: 'Sors les ingrédients', l: ingredients(id) }; }
  function boites(id) {
    return { id: id, t: 'Mets en boîtes', c: 'Partage en 2 : une moitié par repas. Laisse tiédir, puis mets au ' + (S.plats.indexOf(id) === 2 ? 'congélateur' : 'frigo') + ' dans les 2 heures.' };
  }
  function principal() {
    var M = [], L = S.plats.filter(estLong)[0];
    if (L) {
      M.push(sortir(L));
      LONGS[L].avant.forEach(function(e) { M.push({ id: L, c: texte(L, e) }); });
      M.push({ id: L, t: 'Lance la cuisson', c: 'Couvre et laisse mijoter à feu doux. Flōra te dira quand y revenir.', lance: true });
    }
    S.plats.filter(function(x) { return !estLong(x); }).forEach(function(id) {
      M.push(sortir(id));
      COURTS[id].e.forEach(function(e) { M.push({ id: id, c: texte(id, e) }); });
      M.push(boites(id));
    });
    return M;
  }
  function suite() {
    var L = S.plats.filter(estLong)[0];
    return L ? LONGS[L].suite.map(function(x) { return { id: L, c: texte(L, x[1]), attente: x[0], retour: true }; }).concat([{ id: L, t: boites(L).t, c: boites(L).c, attente: 0, retour: true }]) : [];
  }
  function echeance(R) { return S.t0 && S.r < R.length ? S.t0 + R[S.r].attente * 60000 : 0; }
  function courante() {
    var M = principal(), R = suite(), q = echeance(R), e;
    if (q && Date.now() >= q) e = R[S.r];
    else if (S.i < M.length) e = M[S.i];
    else if (S.r < R.length) e = { id: R[S.r].id, pause: true, quand: q, retour: true };
    else return null;
    return { e: e, n: S.i + S.r + 1, total: M.length + R.length, q: q, prochain: R[S.r] };
  }
  function faire() {
    var x = courante();
    if (!x) return;
    S.h_ = (S.h_ || []).concat([[S.i, S.r, S.t0]]).slice(-40);
    if (x.e.pause) S.t0 = Date.now() - x.prochain.attente * 60000; // on n'attend plus : le geste suivant s'affiche
    else if (x.e.retour) { S.r++; S.t0 = Date.now(); }
    else { S.i++; if (x.e.lance) S.t0 = Date.now(); }
    if (!courante()) { S.phase = 'fini'; eveil(false); }
  }
  function revenir() {
    var a = (S.h_ || []).pop();
    if (a) { S.i = a[0]; S.r = a[1]; S.t0 = a[2]; S.phase = 'cuisine'; }
  }
  // L'écran reste allumé pendant qu'on cuisine, si le téléphone le permet
  function eveil(oui) {
    if (!oui) { if (veille) veille.release().catch(function() {}); veille = null; return; }
    if (!veille && navigator.wakeLock) navigator.wakeLock.request('screen').then(function(w) { veille = w; w.addEventListener('release', function() { veille = null; }); }, function() {});
  }

  // ---------- affichage ----------
  function illu(id) { return '<span class="bc-illu" aria-hidden="true">' + recetteVisuel(recetteParId(id)) + '</span>'; }
  function choixHTML() {
    var D = departs();
    if (!D.some(function(d) { return d[0] === S.jour; })) { S.jour = D[0][0]; S.agenda = false; }
    var h = '<p class="bc-intro">Tu cuisines une fois, et les repas des jours suivants sont prêts. Chaque plat donne 4 portions : deux repas à deux.</p>' +
      '<h3>Combien de temps as-tu ?</h3><div class="bc-choix" role="group" aria-label="Temps disponible">' + TEMPS.map(function(t) {
        return '<button type="button" data-bc="temps" data-v="' + t[0] + '" aria-pressed="' + (S.h === t[0]) + '"><strong>' + t[1] + '</strong><small>' + t[2] + '</small></button>';
      }).join('') + '</div>' +
      '<h3>Quel jour cuisines-tu ?</h3><div class="bc-choix bc-jours" role="group" aria-label="Jour de cuisine">' + D.map(function(d) {
        return '<button type="button" data-bc="jour" data-v="' + d[0] + '" aria-pressed="' + (S.jour === d[0]) + '"><strong>' + d[1] + '</strong></button>';
      }).join('') + '</div>';
    if (!S.plats.length) return h + '<p class="bc-note">Aucun plat ne correspond à ton régime alimentaire pour cette durée. Essaie une autre durée, ou modifie ton régime dans Profil.</p>';
    h += '<h3>Au menu</h3>' + ordreRepas().map(function(o, i) {
      var r = recetteParId(o.id);
      return '<article class="bc-plat"><button type="button" class="bc-voir" onclick="openRecette(' + o.id + ')" aria-label="Voir la recette : ' + escapeHtml(r.nom) + '">' + illu(o.id) + '</button><div><p class="bc-quand">' + nomJour(o.j[0], true) + ' et ' + nomJour(o.j[1], true) + '</p><h4>' + escapeHtml(r.nom) + '</h4>' +
        '<p>Le jour du repas : ' + fiche(o.id).jj.charAt(0).toLowerCase() + fiche(o.id).jj.slice(1) + (o.congel ? ' Ce plat va au congélateur : passe-le au frigo la veille.' : '') + '</p>' +
        (candidats(i).length > 1 ? '<button type="button" class="bc-lien" data-bc="changer" data-v="' + i + '">Changer ce plat</button>' : '') + '</div></article>';
    }).join('');
    h += '<p class="bc-message" role="status">' + escapeHtml(message) + '</p>';
    h += S.agenda ? '<button type="button" class="btn-primary full-width" data-bc="cuisiner">Commencer à cuisiner</button><button type="button" class="btn-secondary full-width" data-bc="courses">Voir la liste de courses</button>'
      : '<button type="button" class="btn-primary full-width" data-bc="agenda">Mettre ces repas dans l\'agenda</button><button type="button" class="btn-secondary full-width" data-bc="cuisiner">Commencer à cuisiner</button>';
    return h;
  }
  function etapeHTML() {
    var x = courante(), e = x.e, r = recetteParId(e.id), h = '', retourId = S.plats.filter(estLong)[0];
    h += '<div class="bc-avance"><div role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="' + x.total + '" aria-valuenow="' + (x.n - 1) + '"><i style="width:' + Math.round((x.n - 1) / x.total * 100) + '%"></i></div><span>Étape ' + x.n + ' sur ' + x.total + '</span></div>';
    if (x.q && !e.retour) h += '<p class="bc-feu">' + escapeHtml(recetteParId(retourId).nom) + ' mijote. On y revient à ' + heure(x.q) + '.</p>';
    h += '<section class="bc-etape" aria-live="polite">' + illu(e.id) + '<p class="bc-quand">' + escapeHtml(r.nom) + '</p>';
    if (e.pause) h += '<h3 tabindex="-1">Rien à faire avant ' + heure(e.quand) + '</h3><p class="bc-consigne">Ça mijote tout seul. Tu peux t\'asseoir, ou ranger un peu la cuisine. Garde un œil sur la casserole.</p>';
    else {
      h += e.t ? '<h3 tabindex="-1">' + e.t + '</h3>' : '<h3 tabindex="-1" class="bc-cache">Étape ' + x.n + '</h3>';
      if (e.l) h += '<ul>' + e.l.map(function(i) { return '<li>' + escapeHtml(i) + '</li>'; }).join('') + '</ul>';
      if (e.c) h += '<p class="bc-consigne">' + escapeHtml(e.c) + '</p>';
    }
    h += '<button type="button" class="btn-primary full-width" data-bc="fait">' + (e.pause ? 'Continuer maintenant' : 'C\'est fait') + '</button></section>';
    return h + '<div class="bc-pied">' + ((S.h_ || []).length ? '<button type="button" class="bc-lien" data-bc="revenir">Étape précédente</button>' : '') + '<button type="button" class="bc-lien bc-discret" data-bc="arreter">Arrêter la session</button></div>';
  }
  function finHTML() {
    return '<section class="bc-etape"><h3 tabindex="-1">C\'est prêt !</h3><p class="bc-consigne">Tu as ' + S.plats.length * 2 + ' repas d\'avance. Réchauffe-les jusqu\'à ce qu\'ils soient bien fumants.</p></section>' +
      '<h3>Tes prochains repas</h3><ul class="bc-liste">' + ordreRepas().map(function(o) {
        return '<li><strong>' + nomJour(o.j[0], true) + ' et ' + nomJour(o.j[1], true) + '</strong> ' + escapeHtml(recetteParId(o.id).nom) + (o.congel ? ' (au congélateur)' : '') + '<small>' + fiche(o.id).jj + '</small></li>';
      }).join('') + '</ul><p class="bc-message" role="status">' + escapeHtml(message) + '</p>' +
      (S.agenda ? '' : '<button type="button" class="btn-primary full-width" data-bc="agenda">Mettre ces repas dans l\'agenda</button>') +
      '<button type="button" class="btn-secondary full-width" data-bc="nouveau">Préparer une autre session</button>';
  }
  function rendre(focus) {
    if (S.phase === 'cuisine' && !courante()) S.phase = 'fini';
    if (!S.phase && !S.plats.length) proposer();
    zone.innerHTML = S.phase === 'cuisine' ? etapeHTML() : S.phase === 'fini' ? finHTML() : choixHTML();
    dernier = clef();
    garder();
    if (focus) { var t = zone.querySelector('h3[tabindex]'), m = document.getElementById('main-content'); if (m) m.scrollTop = 0; if (t) t.focus({ preventScroll: true }); }
  }
  function clef() { var x = S.phase === 'cuisine' ? courante() : null; return x ? x.n + (x.e.retour ? 'r' : '') + (x.e.pause ? 'p' : '') : S.phase; }

  zone.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-bc]');
    if (!b) return;
    var q = b.getAttribute('data-bc'), v = b.getAttribute('data-v'), haut = false, garde = q + '|' + v;
    message = '';
    if (q === 'temps') { if (S.h !== +v) { S.h = +v; S.agenda = false; proposer(); } }
    else if (q === 'jour') { if (S.jour !== v) { S.jour = v; S.agenda = false; } }
    else if (q === 'changer') { var C = candidats(+v), n = C.indexOf(S.plats[+v]); S.plats[+v] = C[(n + 1) % C.length]; S.agenda = false; }
    else if (q === 'agenda') mettreAgenda();
    else if (q === 'courses') { ouvrirCourses(); return; }
    else if (q === 'cuisiner') { S.phase = 'cuisine'; S.i = 0; S.r = 0; S.t0 = 0; S.h_ = []; eveil(true); haut = true; }
    else if (q === 'fait') { faire(); eveil(S.phase === 'cuisine'); haut = true; }
    else if (q === 'revenir') { revenir(); haut = true; }
    else if (q === 'arreter') { if (!confirm('Arrêter cette session ? Ton avancement sera perdu, mais pas les repas de l\'agenda.')) return; S.phase = ''; eveil(false); haut = true; }
    else if (q === 'nouveau') { S = { h: S.h, jour: '', plats: [], phase: '' }; haut = true; }
    rendre(haut);
    if (!haut) [].some.call(zone.querySelectorAll('[data-bc]'), function(x) { if (x.getAttribute('data-bc') + '|' + x.getAttribute('data-v') !== garde) return false; x.focus({ preventScroll: true }); return true; });
  });
  function visible() { var p = document.getElementById('page-batch'); return p && !p.classList.contains('hidden'); }
  setInterval(function() { // l'heure de revenir au mijoté est arrivée
    if (S.phase !== 'cuisine' || !visible() || document.hidden || clef() === dernier) return;
    if (navigator.vibrate) { try { navigator.vibrate([200, 100, 200]); } catch (e) {} }
    rendre(true);
  }, 5000);
  document.addEventListener('visibilitychange', function() { if (!document.hidden && visible() && S.phase === 'cuisine') { eveil(true); if (clef() !== dernier) rendre(true); } });

  window.renderBatch = function() { message = ''; rendre(); if (S.phase === 'cuisine') eveil(true); };
  // Liste de courses : ce repas est-il le reste d'un plat déjà compté ?
  window.floraBatchReste = function(k, creneauRepas, id) {
    var R = {};
    try { R = JSON.parse(localStorage.getItem(RESTES) || '{}') || {}; } catch (e) {}
    var x = R[k];
    return !!(x && x.id === id && x.c === creneauRepas && agenda[x.de] && agenda[x.de][x.c] === id);
  };
})();
