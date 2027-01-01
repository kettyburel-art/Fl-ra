/* ================================================================
   FLŌRA — ACCUEIL : LA PRAIRIE SUIT LA JOURNÉE
   - ciel du matin, du jour, du soir ou de la nuit selon l'heure
   - prochain repas dans la prairie, repas du jour dessous
   - le soir tard et au réveil, « À noter » passe devant les repas
   Lit l'agenda et le journal existants : aucun nouveau stockage.
   À charger APRÈS app.js. Pas de backticks.
   ================================================================ */
(function () {
  'use strict';

  var CRENEAUX = [
    { cle: 'petitdej', nom: 'Matin', quand: 'Ce matin', demain: 'Demain matin', rien: 'pour ce matin', cat: 'petit-dejeuner', fin: 10.5 },
    { cle: 'dejeuner', nom: 'Midi', quand: 'Ce midi', demain: 'Demain midi', rien: 'pour ce midi', cat: 'dejeuner', fin: 14.5 },
    { cle: 'snack', nom: 'Goûter', quand: 'Au goûter', demain: 'Demain au goûter', rien: 'pour le goûter', cat: 'snack', fin: 17.5 },
    { cle: 'diner', nom: 'Soir', quand: 'Ce soir', demain: 'Demain soir', rien: 'pour ce soir', cat: 'diner', fin: 21 }
  ];
  var ciel = '';

  function $(id) { return document.getElementById(id); }
  function heure() { var d = new Date(); return d.getHours() + d.getMinutes() / 60; }
  function ico(n) { return typeof floraIcone === 'function' ? floraIcone(n) : ''; }

  // ---------- le ciel ----------
  function moment() {
    var h = heure();
    if (h < 5 || h >= 21) return 'nuit';
    return h < 11 ? 'matin' : h < 18 ? 'jour' : 'soir';
  }
  function peindreCiel() {
    var app = $('app'), m = moment();
    // En mode sombre, le paysage reste nocturne toute la journée
    ciel = document.documentElement.getAttribute('data-theme') === 'dark' ? 'nuit' : m;
    if (app && app.getAttribute('data-ciel') !== ciel) app.setAttribute('data-ciel', ciel);
    ordre(m);
  }
  // De 21 h à 10 h, ou si une nuit est en cours : « À noter » d'abord
  function ordre(m) {
    var noter = $('fl-noter'), repas = $('today-meals-block');
    if (!noter || !repas) return;
    var n = typeof nuitLire === 'function' ? nuitLire() : null;
    var avant = m === 'nuit' || heure() < 10 || !!(n && !n.sieste && n.etat !== 'finie');
    var estAvant = !!(noter.compareDocumentPosition(repas) & 4);
    if (avant === estAvant || noter.contains(document.activeElement)) return;
    if (avant) repas.parentNode.insertBefore(noter, repas);
    else repas.parentNode.insertBefore(repas, noter);
  }

  // ---------- les repas ----------
  function jourAffiche() { // après 21 h, on prépare demain
    var d = new Date(), demain = d.getHours() >= 21;
    if (demain) d.setDate(d.getDate() + 1);
    return { cle: dateKey(d), demain: demain };
  }
  function repasDe(jour, creneau) {
    return agenda[jour] ? trouverRepas(agenda[jour][creneau]) : null;
  }
  function ouvrir(r) { return r.libre ? 'showPage(\'agenda\')' : 'openRecette(' + r.id + ')'; }

  function idee(c) { // même idée toute la journée, selon le profil
    var L = RECETTES.filter(function (r) {
      var t = r.tags || [];
      return r.cat === c.cat && typeof r.id === 'number' && !(profile.sansGluten && t.indexOf('sg') < 0) &&
        !(profile.sansLactose && t.indexOf('sl') < 0) && !(profile.vegetarien && t.indexOf('vg') < 0);
    });
    var d = new Date();
    return L.length ? L[(d.getDate() * 7 + d.getMonth() * 31) % L.length] : null;
  }
  function prochain(J) {
    var h = J.demain ? 0 : heure(), i, c, r, vide = null;
    for (i = 0; i < CRENEAUX.length; i++) {
      c = CRENEAUX[i];
      if (h >= c.fin) continue;
      r = repasDe(J.cle, c.cle);
      if (r) { if (!vide || moment() === 'nuit') return { c: c, r: r }; break; }
      if (!vide && c.cle !== 'snack') vide = c;
    }
    if (!vide || moment() === 'nuit') return null; // la nuit, on ne propose rien
    r = idee(vide);
    return r ? { c: vide, r: r, idee: true } : null;
  }

  function peindrePlat(J) {
    var z = $('fl-plat'), x = prochain(J);
    if (!z) return;
    if (!x) { z.innerHTML = ''; z.className = 'fl-plat hidden'; return; }
    var quand = x.idee ? 'Une idée ' + x.c.rien : J.demain ? x.c.demain : x.c.quand;
    z.className = 'fl-plat';
    z.innerHTML = '<button type="button" class="fl-plat-voir" onclick="' + ouvrir(x.r) + '">' +
      '<span class="fl-tableau">' + recetteVisuel(x.r) + '</span>' +
      '<span class="fl-plat-texte"><span class="fl-plat-quand">' + quand + '</span>' +
      '<span class="fl-plat-nom">' + escapeHtml(x.r.nom) + '</span>' +
      (x.r.temps ? '<span class="fl-plat-temps">' + escapeHtml(x.r.temps) + '</span>' : '') + '</span></button>' +
      (x.idee ? '<div class="fl-plat-choix"><button type="button" class="fl-bouton" onclick="setAgendaMeal(\'' + J.cle + '\',\'' + x.c.cle + '\',' + x.r.id + ')">Mettre au menu</button>' +
        '<button type="button" class="fl-bouton fl-bouton-clair" onclick="editAgendaMeal(\'' + J.cle + '\',\'' + x.c.cle + '\')">Choisir un autre plat</button></div>' : '');
  }

  function peindreRepas(J) {
    var liste = $('today-meals-list'), titre = $('fl-repas-titre'), h = J.demain ? 0 : heure(), html = '', gouter = false;
    if (!liste) return;
    if (titre) titre.textContent = J.demain ? 'Les repas de demain' : 'Les repas du jour';
    CRENEAUX.forEach(function (c) {
      var r = repasDe(J.cle, c.cle), choisir = 'editAgendaMeal(\'' + J.cle + '\',\'' + c.cle + '\')';
      if (!r && (h >= c.fin || c.cle === 'snack')) { if (c.cle === 'snack' && h < c.fin) gouter = choisir; return; }
      html += '<button type="button" class="fl-repas' + (h >= c.fin ? ' fl-passe' : '') + '" onclick="' + (r ? ouvrir(r) : choisir) + '">' +
        '<span class="fl-repas-quand">' + c.nom + '</span>' +
        '<span class="fl-repas-image">' + (r ? recetteVisuel(r) : ico('plus')) + '</span>' +
        '<span class="fl-repas-nom">' + (r ? escapeHtml(r.nom) : 'Choisir un plat') + '</span></button>';
    });
    if (!html) html = '<p class="fl-aide">Aucun repas n\'était prévu aujourd\'hui.</p>';
    liste.innerHTML = html + '<div class="fl-liens">' + (gouter ? '<button type="button" onclick="' + gouter + '">Ajouter un goûter</button>' : '') +
      '<button type="button" onclick="showPage(\'agenda\')">Voir l\'agenda</button></div>';
  }

  function peindreNotes() {
    var s = $('journal-today-status'), d = new Date(), n = 0, fait = !!journal[dateKey(d)];
    d.setDate(d.getDate() - 1);
    while (journal[dateKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    if (s) s.textContent = fait ? 'Noté aujourd\'hui' : n >= 3 ? n + ' jours de suite, à toi de continuer' : 'Pas encore noté aujourd\'hui';
    if (typeof updateDouleursTodayStatus === 'function') updateDouleursTodayStatus();
  }

  // ---------- ma semaine : heures de sommeil et douleur ----------
  window.renderWeekChart = function () {
    var z = $('week-chart'), t = $('fl-semaine-texte'), J = [], i, maxi = 8 * 60, nuits = 0, douleurs = [];
    if (!z) return;
    for (i = 6; i >= 0; i--) {
      var d = new Date(), e, so, dl;
      d.setDate(d.getDate() - i);
      e = journal[dateKey(d)];
      so = e ? sommeilNote(e) : undefined;
      dl = e ? douleurMoyenne(e) : undefined;
      if (typeof so === 'number') { nuits++; maxi = Math.max(maxi, so); }
      if (typeof dl === 'number') douleurs.push(dl);
      J.push({ nom: d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', ''), so: so, auj: i === 0 });
    }
    z.className = nuits ? 'fl-nuits' : 'fl-nuits hidden';
    z.innerHTML = J.map(function (j) {
      var ok = typeof j.so === 'number', hh = ok ? Math.floor(j.so / 60) : 0, mm = ok ? Math.round(j.so % 60) : 0;
      return '<div class="fl-nuit' + (j.auj ? ' fl-auj' : '') + '"><span class="fl-nuit-h">' + (ok ? hh + ' h' + (mm ? ' ' + ('0' + mm).slice(-2) : '') : '') + '</span>' +
        '<span class="fl-nuit-barre' + (ok ? '' : ' fl-vide') + '" style="height:' + (ok ? Math.max(4, Math.round(j.so / maxi * 72)) : 2) + 'px"></span>' +
        '<span class="fl-nuit-j">' + j.nom + '</span></div>';
    }).join('');
    var serie = typeof getStreak === 'function' ? getStreak() : 0, T = [];
    if (!nuits) T.push('Note ta première nuit : tes heures de sommeil s\'afficheront ici.');
    if (douleurs.length) T.push('Douleur moyenne : <b>' + (Math.round(douleurs.reduce(function (a, b) { return a + b; }, 0) / douleurs.length * 10) / 10 + '').replace('.', ',') + ' sur 10</b>.');
    if (serie > 1) T.push('Journal tenu <b>' + serie + ' jours de suite</b>.');
    if (t) t.innerHTML = T.join(' ');
  };

  // Appelée par updateDashboard() dans app.js
  window.renderTodayMeals = function () {
    var J = jourAffiche();
    peindreCiel();
    peindrePlat(J);
    peindreRepas(J);
    peindreNotes();
    if (window.floraQuotidien) floraQuotidien.accueil();
  };

  // Herbes devant le plat : il est posé dans la prairie
  function herbesDevant() {
    var hero = document.querySelector('#page-accueil .page-hero'), g = 11, d = '', i, x, h, l;
    if (!hero || hero.querySelector('.fl-devant')) return;
    function rnd() { g = (g * 9301 + 49297) % 233280; return g / 233280; }
    for (i = 0; i < 46; i++) {
      x = i * 9.2 + rnd() * 8; h = 11 + rnd() * 15; l = rnd() * 8 - 4;
      d += '<path d="M' + x.toFixed(1) + ' 30 Q' + (x + l / 3).toFixed(1) + ' ' + (30 - h / 2).toFixed(1) + ' ' + (x + l).toFixed(1) + ' ' + (30 - h).toFixed(1) + '" class="fl-brin' + (i % 3) + '"/>';
    }
    hero.insertAdjacentHTML('beforeend', '<div class="fl-devant"><svg viewBox="0 0 420 30" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + d + '</svg></div>');
  }

  function rafraichir() {
    var a = $('app');
    if (document.hidden || !a || a.classList.contains('hidden')) return;
    peindreCiel();
    if ($('page-accueil').classList.contains('active')) updateDashboard();
  }
  var dernier = '';
  setInterval(function () { // le paysage et le prochain repas avancent avec l'heure
    var cle = moment() + CRENEAUX.filter(function (c) { return heure() >= c.fin; }).length + (heure() < 10);
    if (cle !== dernier) { dernier = cle; rafraichir(); }
  }, 60000);
  document.addEventListener('visibilitychange', rafraichir);

  herbesDevant();
  // Mode jour ou nuit changé dans le profil : le ciel suit tout de suite
  if (window.MutationObserver) new MutationObserver(peindreCiel).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  peindreCiel();
  if (!$('app').classList.contains('hidden')) updateDashboard();
})();
