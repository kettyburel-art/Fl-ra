/* ================================================================
   FLŌRA — UN SEUL REPAS À PRÉVOIR, LE RESTE LIBRE
   Réglage du profil (flora_profile : repasLibre, momentRepas).
   - le repas prévu est la case « dejeuner » de l'agenda, quelle que
     soit l'heure où il est mangé ; les autres cases déjà remplies
     restent visibles (« Aussi prévu »)
   - ce qui est mangé se note dans journal[jour].repas, comme avant ;
     « petites » regroupe les petites choses (yaourt, gâteaux…)
   Réglage éteint, ou sans ce fichier : quatre repas, comme avant.
   À charger EN DERNIER. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  if (typeof REPAS === 'undefined' || typeof renderTodayMeals !== 'function') return;

  var QUATRE = REPAS.slice();
  var UN = [{ label: 'Mon repas', slug: 'dejeuner', cat: 'dejeuner' }];
  var AUTRES = [['petitdej', 'petit-dejeuner'], ['diner', 'diner'], ['snack', 'snack']];
  var CASES = ['petit-dejeuner', 'dejeuner', 'diner', 'snack'];
  var PETITES = ['Yaourt', 'Gâteaux', 'Fruit'];
  var MOTS = { matin: ['Matin', 'ce matin', 'demain matin', 12], aprem: ['Après-midi', 'cet après-midi', 'demain après-midi', 18], soir: ['Soir', 'ce soir', 'demain soir', 24] };

  function $(id) { return document.getElementById(id); }
  function actif() { return !!(profile && profile.repasLibre); }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function ico(n) { return typeof floraIcone === 'function' ? floraIcone(n) : ''; }
  function visible(id) { var p = $(id); return !!p && !p.classList.contains('hidden'); }

  // ---------- quand ----------
  function momentDe(k) {
    if (MOTS[profile.momentRepas]) return profile.momentRepas;
    var t = {};
    try { t = JSON.parse(localStorage.getItem('flora_travail') || '{}') || {}; } catch (e) {}
    return String(t[k] || '').toUpperCase() === 'T' ? 'matin' : 'aprem';
  }
  function jourNote() { // avant 5 h du matin, on note encore la veille
    var d = new Date();
    if (d.getHours() < 5) d.setDate(d.getDate() - 1);
    return d;
  }
  function jourPrevu() { // après 21 h, on prépare demain
    var d = new Date(), demain = d.getHours() >= 21;
    if (demain) d.setDate(d.getDate() + 1);
    return { k: dateKey(d), demain: demain };
  }
  function autresPrevus(k) {
    var j = agenda[k] || {};
    return AUTRES.map(function(a) { return { slug: a[0], r: trouverRepas(j[a[0]]) }; }).filter(function(x) { return x.r; });
  }
  function plats() {
    return RECETTES.filter(function(r) { return ['dejeuner', 'diner', 'brunch'].indexOf(r.cat) >= 0 && typeof r.id === 'number'; });
  }

  // ---------- noter ce qui est mangé ----------
  // N'enregistre que les repas et le café : ni douleur ni sommeil inventés
  function garder() {
    var k = dateKey(currentJournalDate), avant = journal[k], e = avant || { cycles2: [{ couche: '23:00', leve: '07:00' }], sommeilNonNote: true, totalSleep: 0, duree: 0 };
    e.repas = _journalRepas;
    e.cafeine = _journalCafeine;
    e.ts = Date.now();
    journal[k] = e;
    var ok = saveState();
    if (!ok && !avant) delete journal[k];
    return ok;
  }
  function avecGarder(f) { // les fenêtres d'app.js appellent saveJournal
    var s = window.saveJournal;
    window.saveJournal = garder;
    try { return f(); } finally { window.saveJournal = s; }
  }
  function rafraichir() {
    if (visible('page-journal')) renderJournalToday();
    else if (visible('page-accueil')) updateDashboard();
  }
  function preparerJour() { // depuis l'accueil : on note la journée en cours
    if (visible('page-journal')) return;
    currentJournalDate = jourNote();
    loadJournalEntry();
  }
  function libre() { return ['dejeuner', 'diner', 'petit-dejeuner', 'snack'].filter(function(c) { return !_journalRepas[c] || _journalRepas[c].type === 'saute'; })[0] || 'snack'; }
  function manges() {
    return CASES.filter(function(c) { return _journalRepas[c] && _journalRepas[c].type !== 'saute'; }).map(function(c) {
      var x = _journalRepas[c], r = x.type === 'recette' ? trouverRepas(x.recetteId) : null;
      return { c: c, nom: x.type === 'libre' ? x.titre || 'Repas libre' : r ? r.nom : 'Recette supprimée', id: r ? r.id : 0, prevu: !!x.fromAgenda };
    });
  }
  function petites() { return (_journalRepas.petites && _journalRepas.petites.ingredients) || []; }
  function basculerPetite(nom) {
    var l = petites().slice(), i = l.indexOf(nom);
    if (i >= 0) l.splice(i, 1); else l.push(nom);
    if (l.length) _journalRepas.petites = { type: 'libre', titre: l.join(', '), ingredients: l };
    else delete _journalRepas.petites;
    garder(); rafraichir();
  }
  function cafe(n) {
    _journalCafeine.tasses = Math.max(0, Math.min(10, (_journalCafeine.tasses || 0) + n));
    if (!_journalCafeine.tasses) _journalCafeine.heureDerniere = '';
    garder(); rafraichir();
  }
  function choisirPlat() {
    openRepasRecetteSelector('dejeuner');
    var z = $('repas-recette-list'), c = libre();
    if (z) z.innerHTML = plats().map(function(r) {
      return '<div data-nom="' + escapeHtml(r.nom.toLowerCase()) + '" class="rp-choix"><button type="button" data-rp="plat" data-case="' + c + '" data-id="' + r.id + '"><span>' + r.emoji + '</span><span>' + escapeHtml(r.nom) + '<small>' + escapeHtml(r.temps || '') + '</small></span></button></div>';
    }).join('');
  }
  function platPrevu(k) {
    var r = trouverRepas((agenda[k] || {}).dejeuner);
    if (!r || manges().some(function(m) { return m.nom === r.nom; })) return null;
    return r;
  }
  function noterPrevu() {
    var k = dateKey(currentJournalDate), id = (agenda[k] || {}).dejeuner, r = platPrevu(k);
    if (!r) return;
    if (r.libre) _journalRepas[libre()] = { type: 'libre', titre: r.nom, ingredients: (r.ingredients || []).slice() };
    else _journalRepas[libre()] = { type: 'recette', recetteId: r.id };
    garder(); rafraichir();
  }
  function noterHTML(k) {
    var P = petites(), n = _journalCafeine.tasses || 0, r = platPrevu(k), M = manges();
    var perso = P.filter(function(x) { return PETITES.indexOf(x) < 0; });
    return (M.length ? '<ul class="rp-liste">' + M.map(function(m) {
      return '<li><span>' + escapeHtml(m.nom) + (m.prevu ? '<small>Repris de l\'agenda</small>' : '') + '</span><button type="button" data-rp="oter" data-case="' + m.c + '" aria-label="Retirer ' + escAttr(m.nom) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button></li>';
    }).join('') + '</ul>' : '') +
      (r ? '<button type="button" class="rp-prevu" data-rp="prevu">J\'ai mangé : ' + escapeHtml(r.nom) + '</button>' : '') +
      '<div class="rp-puces"><span class="rp-cafe' + (n ? ' active' : '') + '">' + (n ? '<button type="button" data-rp="cafe" data-n="-1" aria-label="Un café de moins">−</button>' : '') +
      '<button type="button" data-rp="cafe" data-n="1" aria-label="' + (n ? 'Un café de plus, ' + n + ' noté' + (n > 1 ? 's' : '') : 'Noter un café') + '">' + (n ? n + ' café' + (n > 1 ? 's' : '') + ' +' : 'Café') + '</button></span>' +
      PETITES.concat(perso).map(function(x) {
        var on = P.indexOf(x) >= 0;
        return '<button type="button" class="rp-puce' + (on ? ' active' : '') + '" data-rp="petite" data-nom="' + escAttr(x) + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '') + escapeHtml(x) + '</button>';
      }).join('') + '</div><div class="rp-liens"><button type="button" data-rp="choisir">Une recette</button><button type="button" data-rp="autre">Autre chose</button></div>';
  }

  // ---------- accueil ----------
  function idee() {
    var L = applyProfileFilter(plats()), d = new Date();
    return L.length ? L[(d.getDate() * 7 + d.getMonth() * 31) % L.length] : null;
  }
  function ouvrir(r) { return r.libre ? 'showPage(\'agenda\')' : 'openRecette(' + r.id + ')'; }
  function accueil() {
    var J = jourPrevu(), h = new Date().getHours(), m = MOTS[momentDe(J.k)], r = trouverRepas((agenda[J.k] || {}).dejeuner), A = autresPrevus(J.k);
    var quand = J.demain ? m[2] : h < m[3] ? m[1] : 'aujourd\'hui', nuit = h >= 21 || h < 5, i = !r && !A.length && !nuit ? idee() : null, x = r || i;
    var z = $('fl-plat'), liste = $('today-meals-list'), t = $('fl-repas-titre'), choisir = 'editAgendaMeal(\'' + J.k + '\',\'dejeuner\')';
    if (z) {
      z.className = 'fl-plat' + (x ? '' : ' hidden');
      z.innerHTML = !x ? '' : '<button type="button" class="fl-plat-voir" onclick="' + ouvrir(x) + '"><span class="fl-tableau">' + recetteVisuel(x) + '</span><span class="fl-plat-texte"><span class="fl-plat-quand">' +
        (i ? 'Une idée pour ' + quand : maj(quand)) + '</span><span class="fl-plat-nom">' + escapeHtml(x.nom) + '</span>' + (x.temps ? '<span class="fl-plat-temps">' + escapeHtml(x.temps) + '</span>' : '') + '</span></button>' +
        (i ? '<div class="fl-plat-choix"><button type="button" class="fl-bouton" onclick="setAgendaMeal(\'' + J.k + '\',\'dejeuner\',' + x.id + ')">Mettre au menu</button><button type="button" class="fl-bouton fl-bouton-clair" onclick="' + choisir + '">Choisir un autre plat</button></div>' : '');
    }
    if (t) t.textContent = J.demain ? 'Mon repas de demain' : 'Mon repas';
    if (!liste) return;
    function ligne(q, p, action) {
      return '<button type="button" class="fl-repas" onclick="' + action + '"><span class="fl-repas-quand">' + q + '</span><span class="fl-repas-image">' + (p ? recetteVisuel(p) : ico('plus')) + '</span><span class="fl-repas-nom">' + (p ? escapeHtml(p.nom) : 'Choisir un plat') + '</span></button>';
    }
    // Ce qui est mangé : lu dans le journal du jour, sans toucher à une saisie en cours
    var kn = dateKey(jourNote()), en = journal[kn] || {}, tampon = [_journalRepas, _journalCafeine];
    _journalRepas = en.repas || {};
    _journalCafeine = en.cafeine || { tasses: 0, heureDerniere: '' };
    liste.innerHTML = '<div class="rp-accueil">' + ligne(m[0], r, r ? ouvrir(r) : choisir) + A.map(function(a) { return ligne('Aussi', a.r, ouvrir(a.r)); }).join('') + '</div>' +
      '<div class="fl-liens"><button type="button" onclick="showPage(\'agenda\')">Voir l\'agenda</button></div>' +
      '<h3 class="rp-titre">Ce que j\'ai mangé aujourd\'hui</h3>' + noterHTML(kn);
    _journalRepas = tampon[0]; _journalCafeine = tampon[1];
    // Un café noté ne remplace pas le journal du jour
    var e = journal[dateKey(new Date())], s = $('journal-today-status');
    if (s && e && !e.douleurs && !e.nuitLog && !e.siesteLog) s.textContent = 'Pas encore noté aujourd\'hui';
  }

  // ---------- agenda ----------
  function joursEnTrop() {
    var auj = dateKey(new Date());
    return Object.keys(agenda).filter(function(k) { return k >= auj && autresPrevus(k).length; });
  }
  function simplifier() {
    var J = joursEnTrop();
    if (!J.length || !confirm('Garder un seul plat par jour, à partir d\'aujourd\'hui ?\n\n' + J.length + ' jour' + (J.length > 1 ? 's' : '') + ' concerné' + (J.length > 1 ? 's' : '') + '. Les autres plats prévus seront retirés de l\'agenda. Les jours passés ne changent pas.')) return;
    var copie = JSON.stringify(agenda);
    J.forEach(function(k) {
      var j = agenda[k];
      if (!trouverRepas(j.dejeuner)) j.dejeuner = trouverRepas(j.diner) ? j.diner : trouverRepas(j.petitdej) ? j.petitdej : j.snack;
      delete j.diner; delete j.petitdej; delete j.snack;
    });
    if (!saveState()) agenda = JSON.parse(copie);
    renderAgenda();
  }
  function semaine() {
    var z = $('agenda-content'), D = getWeekDates(currentWeekOffset);
    if (!z) return;
    [].forEach.call(z.querySelectorAll('.agenda-day'), function(el, i) {
      var k = dateKey(D[i]), l = el.querySelector('.meal-label');
      if (l) l.textContent = MOTS[momentDe(k)][0];
      autresPrevus(k).forEach(function(a) {
        el.querySelector('.agenda-meals').insertAdjacentHTML('beforeend', '<div class="agenda-meal rp-aussi"><div class="meal-label">Aussi</div><div class="meal-content">' + a.r.emoji + ' ' + escapeHtml(a.r.nom) + '</div><button class="meal-edit-btn" aria-label="Retirer ' + escAttr(a.r.nom) + '" onclick="clearAgendaMeal(\'' + k + '\',\'' + a.slug + '\')">✕</button></div>');
      });
    });
  }
  function bandeau() {
    var z = $('agenda-content'), b = $('rp-simplifier'), n = actif() ? joursEnTrop().length : 0;
    if (b) b.remove();
    if (z && n) z.insertAdjacentHTML('beforebegin', '<div id="rp-simplifier" class="rp-info">' + (n > 1 ? n + ' jours ont' : 'Un jour a') + ' encore plusieurs plats prévus.<button type="button" data-rp="simplifier">Garder un seul plat par jour</button></div>');
  }
  function tiroir(k) {
    var L = document.querySelectorAll('#agenda-day-drawer .meals-list > .meal-card');
    if (L.length !== 4) return;
    [].forEach.call(L, function(c, i) { // ordre d'app.js : petit-déj, déjeuner, collation, dîner
      if (i !== 1 && c.classList.contains('meal-card-empty')) { c.remove(); return; }
      var t = c.querySelector('.meal-card-title'), h = c.querySelector('.meal-card-time');
      if (t) t.firstChild.nodeValue = i === 1 ? 'MON REPAS ' : 'AUSSI PRÉVU ';
      if (h) h.firstChild.nodeValue = i === 1 ? MOTS[momentDe(k)][0] + (h.children.length ? ' · ' : '') : h.children.length ? '' : ' ';
      if (i === 1) c.parentNode.insertBefore(c, c.parentNode.firstChild);
    });
  }

  // ---------- menus ----------
  function menuSemaine() {
    var n = parseInt(($('gen-duree') || {}).value, 10) || 7, prio = ($('gen-priorite') || {}).value || 'varie', L = applyProfileFilter(plats()), pris = {}, type = null, h = '', d = new Date(), z = $('generated-menu');
    if (!L.length) { z.innerHTML = '<p class="rp-info">Aucun plat ne correspond à ton régime. Vérifie les réglages de ton profil.</p>'; z.classList.remove('hidden'); return; }
    for (var i = 0; i < n; i++) {
      var r = pickWeighted(L, prio, pris, type), k = dateKey(d);
      pris[r.id] = true; type = detectMainType(r);
      h += '<div class="gen-day-block" data-pdej="" data-dej="' + r.id + '" data-din="" data-snack=""><div class="gen-day-title">' + maj(d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })) + '</div>' +
        '<div class="gen-meal" onclick="openRecette(' + r.id + ')" style="cursor:pointer;"><div class="gen-meal-label">' + MOTS[momentDe(k)][0] + '</div><div class="gen-meal-name">' + r.emoji + ' ' + escapeHtml(r.nom) + '</div></div></div>';
      d.setDate(d.getDate() + 1);
    }
    var masques = plats().length - L.length;
    z.innerHTML = (masques ? '<div class="rp-info">' + masques + ' plats ne sont pas proposés à cause des réglages de ton profil (sans gluten, sans lactose ou végétarien).<button type="button" onclick="showPage(\'profil\')">Voir mes réglages</button></div>' : '') + '<div class="rp-entete"><strong>Un plat par jour</strong><button type="button" class="btn-secondary" onclick="generateMenu()">Proposer autre chose</button></div>' + h + '<button class="btn-primary full-width" onclick="applyMenuToAgenda()">Mettre dans l\'agenda</button>';
    z.classList.remove('hidden');
    z.dataset.duree = n;
  }

  // ---------- profil ----------
  function profilHTML() {
    var g = $('p-sg') && $('p-sg').closest('.settings-group');
    if (!g || $('p-repas')) return;
    g.insertAdjacentHTML('afterend', '<div class="settings-group"><div class="settings-title">Mes repas</div><label class="toggle-row"><span>Un seul repas à prévoir, le reste libre</span><input type="checkbox" id="p-repas" class="toggle-input" /><span class="toggle-slider"></span></label>' +
      '<div class="settings-row" id="rp-moment"><label for="p-moment">Je le prends</label><select class="field inline" id="p-moment"><option value="auto">Selon mes journées</option><option value="matin">Le matin</option><option value="aprem">L\'après-midi</option><option value="soir">Le soir</option></select></div>' +
      '<p class="rp-aide" id="rp-aide">Selon mes journées : le matin quand tu notes « Travail », l\'après-midi sinon. Tu peux ajouter un repas quand tu veux.</p></div>');
    $('p-repas').addEventListener('change', function() { regler('repasLibre', this.checked); });
    $('p-moment').addEventListener('change', function() { regler('momentRepas', this.value); });
  }
  function regler(quoi, v) {
    var avant = profile[quoi];
    profile[quoi] = v;
    if (saveState()) showFloraDataToast('Réglage enregistré', quoi === 'momentRepas' ? 'Flōra s\'adapte à tes horaires' : v ? 'Flōra prévoit un seul plat par jour' : 'Flōra prévoit de nouveau quatre repas', 'success');
    else profile[quoi] = avant;
    appliquer();
  }
  function appliquer() {
    REPAS.length = 0;
    (actif() ? UN : QUATRE).forEach(function(r) { REPAS.push(r); });
    if ($('p-repas')) {
      $('p-repas').checked = actif();
      $('p-moment').value = MOTS[profile.momentRepas] ? profile.momentRepas : 'auto';
      $('rp-moment').hidden = $('rp-aide').hidden = !actif();
    }
    bandeau();
    // La ligne du journal change de nom et de contenu
    if (visible('page-journal')) renderJournalToday();
  }

  // ---------- clics ----------
  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-rp]');
    if (!b) return;
    var q = b.getAttribute('data-rp'), c = b.getAttribute('data-case');
    if (q === 'simplifier') { simplifier(); return; }
    if (q !== 'plat') preparerJour();
    if (q === 'cafe') cafe(+b.getAttribute('data-n'));
    else if (q === 'petite') basculerPetite(b.getAttribute('data-nom'));
    else if (q === 'prevu') noterPrevu();
    else if (q === 'choisir') choisirPlat();
    else if (q === 'autre') openRepasLibreModal(libre(), null);
    else if (q === 'oter') { var x = manges().filter(function(y) { return y.c === c; })[0]; if (x && confirm('Retirer « ' + x.nom + ' » ?')) { _journalRepas[c] = null; garder(); rafraichir(); } }
    else if (q === 'plat') { selectRepasRecette(c, +b.getAttribute('data-id')); }
  });

  // ---------- branchement ----------
  function autour(nom, libreF) { // réglage éteint : la fonction d'origine, sans rien changer
    var avant = window[nom];
    window[nom] = function() { return actif() ? libreF(avant, arguments) : avant.apply(this, arguments); };
  }
  autour('renderTodayMeals', function(f) { f(); accueil(); });
  autour('prefillRepasFromAgenda', function() {}); // prévu ne veut pas dire mangé
  autour('selectRepasRecette', function(f, a) { avecGarder(function() { f(a[0], a[1]); }); rafraichir(); });
  autour('saveRepasLibreFromModal', function(f) { avecGarder(f); rafraichir(); });
  autour('generateMenu', menuSemaine);
  autour('renderAgendaWeek', function(f) { f(); semaine(); });
  autour('renderAgendaDayDrawer', function(f, a) { f(a[0]); tiroir(a[0]); });
  autour('importBatchToAgenda', function(f) { // un seul plat par jour
    var avant = JSON.parse(JSON.stringify(agenda)), s = window.saveState;
    window.saveState = function() {
      Object.keys(agenda).forEach(function(k) {
        var j = agenda[k], o = avant[k] || {};
        ['petitdej', 'diner'].forEach(function(x) { if (j[x] !== o[x]) { if (o[x]) j[x] = o[x]; else delete j[x]; } });
      });
      return s();
    };
    try { f(); } finally { window.saveState = s; }
  });
  autour('badgeSemainePlanifiee', function(f, a) {
    var x = {};
    Object.keys(a[0] || {}).forEach(function(k) { if (Object.keys(a[0][k] || {}).length) x[k] = { petitdej: 1, dejeuner: 1, diner: 1 }; });
    return f(x);
  });
  var agendaAvant = window.renderAgenda, profilAvant = window.loadProfil;
  window.renderAgenda = function() { agendaAvant(); bandeau(); };
  window.loadProfil = function() { profilAvant(); appliquer(); };
  window.floraRepas = {
    actif: actif,
    corps: function() { return noterHTML(dateKey(currentJournalDate)); },
    resume: function() {
      var l = manges().map(function(m) { return m.nom; }).concat(petites());
      return l.length ? l.slice(0, 2).join(', ') + (l.length > 2 ? '…' : '') : 'Rien de noté';
    }
  };
  profilHTML();
  appliquer();
  if (actif() && !$('app').classList.contains('hidden')) updateDashboard();
})();
