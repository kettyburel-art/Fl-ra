/* ================================================================
   FLŌRA — JOURS TRAVAILLÉS, REPOS, CONGÉS ET ARRÊTS
   - flora_travail : { 'AAAA-MM-JJ': code }
     T travail · R repos · C congé · S congé sans solde · F férié · A arrêt
     E recherche d'emploi · minuscule = estimé, à confirmer · '?' = jour à préciser
   - flora_sans_emploi : [{ du, au }] ('au' vide = en cours). Les jours de semaine
     sans autre code y comptent d'office comme recherche d'emploi.
   Un samedi ou un dimanche sans code compte comme repos.
   Aucune donnée personnelle dans ce fichier public.
   À charger APRÈS app.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';

  var TYPES = { T: ['💼', 'Travail'], R: ['🏠', 'Repos'], C: ['🌴', 'Congé'], S: ['🌴', 'Sans solde'], F: ['🎉', 'Férié'], A: ['🩺', 'Arrêt'], E: ['🔎', 'Recherche d\'emploi'] };
  var mois = null;

  function $(id) { return document.getElementById(id); }
  function lire() {
    try { var v = JSON.parse(localStorage.getItem('flora_travail') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }
  }
  function situations() {
    try { var v = JSON.parse(localStorage.getItem('flora_sans_emploi') || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function enCours() { return situations().filter(function(x) { return x.du && !x.au; })[0] || null; }
  function garderSituations(v) {
    try { localStorage.setItem('flora_sans_emploi', JSON.stringify(v)); }
    catch (e) { showFloraDataToast('⚠️ Non enregistré', 'La mémoire du téléphone est pleine', 'error'); }
  }
  // Jours notés + jours de recherche d'emploi déduits, jusqu'à aujourd'hui (pour l'affichage seulement)
  function complet() {
    var D = lire(), auj = dateKey(new Date());
    situations().forEach(function(x) {
      var fin = x.au && x.au < auj ? x.au : auj;
      for (var k = x.du, i = 0; k && k <= fin && i < 2000; k = plus(k, 1), i++) if (!D[k] && !weekend(k)) D[k] = 'E';
    });
    return D;
  }
  function ecrire(v) {
    try { localStorage.setItem('flora_travail', JSON.stringify(v)); }
    catch (e) { showFloraDataToast('⚠️ Non enregistré', 'La mémoire du téléphone est pleine', 'error'); }
  }
  function jour(k) { return new Date(k + 'T12:00:00'); }
  function plus(k, n) { var d = jour(k); d.setDate(d.getDate() + n); return dateKey(d); }
  function weekend(k) { var j = jour(k).getDay(); return j === 0 || j === 6; }
  function clair(k, court) { return jour(k).toLocaleDateString('fr-FR', court ? { day: 'numeric', month: 'short', year: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function s(n) { return n > 1 ? 's' : ''; }

  // Groupe pour les comparaisons : 'T', 'A', 'O' (sans travail) ou '' (inconnu)
  function groupe(D, k) {
    var c = (D[k] || '').toUpperCase();
    if (c === 'T' || c === 'A') return c;
    if (TYPES[c] || (!c && weekend(k))) return 'O';
    return '';
  }

  // Jours d'arrêt qui se suivent → périodes, de la plus récente à la plus ancienne
  function arrets(D) {
    var P = [];
    Object.keys(D).filter(function(k) { return D[k] === 'A' || D[k] === 'a'; }).sort().forEach(function(k) {
      var p = P[P.length - 1];
      if (p && plus(p.au, 1) === k) { p.au = k; p.n++; } else P.push({ du: k, au: k, n: 1 });
    });
    return P.reverse();
  }
  function periodeTexte(p) { return p.n === 1 ? 'Le ' + clair(p.du, true) : 'Du ' + clair(p.du, true) + ' au ' + clair(p.au, true); }
  function parAn(D) {
    var A = {};
    Object.keys(D).forEach(function(k) { if (D[k].toUpperCase() === 'A') A[k.slice(0, 4)] = (A[k.slice(0, 4)] || 0) + 1; });
    return A;
  }

  // ---------- journal du jour : un clic ----------
  function renderTravailJour() {
    var ancre = $('journal-today-container');
    if (!ancre) return;
    var el = $('travail-jour');
    if (!el) { ancre.insertAdjacentHTML('beforebegin', '<div class="nuit-carte" id="travail-jour"></div>'); el = $('travail-jour'); }
    var k = dateKey(currentJournalDate), c = complet()[k] || '', C = c.toUpperCase();
    el.innerHTML = '<div class="nuit-titre">💼 Ma journée</div>' + (C === 'E' ? '<div class="nuit-info" style="margin-bottom:8px;">🔎 Recherche d\'emploi, noté tout seul. Touche un bouton seulement si la journée est différente.</div>' : '') + (C !== c && TYPES[C] ? '<div class="nuit-info" style="margin-bottom:8px;">Estimé : touche pour confirmer</div>' : '') +
      '<div class="travail-choix">' + ['T', 'R', 'C', 'A'].map(function(t) {
        var on = C === t || (t === 'C' && C === 'S') || (t === 'R' && C === 'F');
        return '<button type="button" data-travail="jour" data-code="' + t + '" data-jour="' + k + '" class="' + (on ? 'active' : '') + '" aria-pressed="' + on + '">' + TYPES[t][0] + '<br>' + TYPES[t][1] + '</button>';
      }).join('') + '</div>';
  }

  // ---------- onglet Travail ----------
  function renderTravail() {
    var z = $('travail-container');
    if (!z) return;
    var D = complet(), auj = new Date();
    if (!mois) mois = new Date(auj.getFullYear(), auj.getMonth(), 1);
    var a = mois.getFullYear(), m = mois.getMonth(), nb = new Date(a, m + 1, 0).getDate(), vide = (mois.getDay() + 6) % 7;
    var pre = a + '-' + ('0' + (m + 1)).slice(-2) + '-', N = {}, est = 0, flous = 0, i;

    var g = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function(x) { return '<b>' + x + '</b>'; }).join('');
    for (i = 0; i < vide; i++) g += '<span></span>';
    for (i = 1; i <= nb; i++) {
      var k = pre + ('0' + i).slice(-2), c = D[k] || '', C = c.toUpperCase(), T = TYPES[C], e = T && c !== C;
      if (T) { N[C] = (N[C] || 0) + 1; if (e) est++; }
      if (c === '?') flous++;
      g += '<button type="button" data-travail="case" data-jour="' + k + '" class="tj-' + (T ? C : c === '?' ? 'x' : '0') + (e ? ' tj-estime' : '') + (k === dateKey(auj) ? ' tj-auj' : '') + '" aria-label="' +
        escapeHtml(clair(k) + ' : ' + (T ? T[1] + (e ? ', estimé' : '') : c === '?' ? 'à préciser' : 'non noté')) + '">' + i + '<i>' + (T ? T[0] : c === '?' ? '❓' : '') + '</i></button>';
    }
    var h = '<div class="journal-block"><div class="travail-mois"><button type="button" class="date-nav-btn" data-travail="mois" data-pas="-1" aria-label="Mois précédent">←</button>' +
      '<strong>' + mois.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) + '</strong>' +
      '<button type="button" class="date-nav-btn" data-travail="mois" data-pas="1" aria-label="Mois suivant">→</button></div>' +
      '<div class="travail-grille">' + g + '</div><p class="travail-legende">' + (Object.keys(N).length ? ['T', 'E', 'R', 'C', 'S', 'F', 'A'].filter(function(x) { return N[x]; }).map(function(x) { return TYPES[x][0] + ' ' + TYPES[x][1] + ' : <b>' + N[x] + '</b>'; }).join(' · ') : 'Aucun jour noté ce mois-ci.') + '</p>' +
      (est ? '<div class="travail-note">' + est + ' jour' + s(est) + ' en pointillés, à vérifier. Touche un jour pour le corriger.<button type="button" class="btn-secondary full-width" data-travail="confirmer">✓ Le reste du mois est juste</button></div>' : '') +
      (flous ? '<div class="travail-note">❓ ' + flous + ' jour' + s(flous) + ' à préciser. Touche-les, ou note toute la période d\'un coup.</div>' : '') +
      '<button type="button" class="btn-primary full-width" data-travail="periode" style="margin-top:12px;">+ Noter une période</button></div>';

    var sit = enCours();
    h += '<div class="journal-block"><div class="jblock-title">🔎 Ma situation</div>' + (sit ?
      '<p class="travail-legende" style="margin-top:0;">Sans emploi, en recherche depuis le <b>' + clair(sit.du, true) + '</b>. Les jours se notent tout seuls.</p><button type="button" class="btn-secondary full-width" data-travail="reprise" style="margin-top:12px;">💼 J\'ai retrouvé du travail</button>' +
      '<button type="button" class="nuit-lien" style="display:block;margin:6px auto 0;" data-travail="chomage">Corriger la date</button>' :
      '<button type="button" class="btn-secondary full-width" data-travail="chomage">Je suis sans emploi en ce moment</button>') + '</div>';
    var P = arrets(D), Y = parAn(D);
    h += '<div class="journal-block"><div class="jblock-title">🩺 Mes arrêts de travail</div>' + (P.length ?
      '<div class="travail-ans">' + Object.keys(Y).sort().reverse().map(function(y) { return '<div><b>' + Y[y] + '</b> jour' + s(Y[y]) + '<br>en ' + y + '</div>'; }).join('') + '</div>' +
      P.map(function(p) { return '<div class="travail-arret"><span>' + periodeTexte(p) + '</span><b>' + p.n + ' j</b></div>'; }).join('') :
      '<p class="travail-legende">Aucun arrêt noté.</p>') + '</div>' + comparaison(D);
    z.innerHTML = h;
  }

  // Sommeil et douleur selon la journée : seules les valeurs réellement notées comptent
  function comparaison(D) {
    var G = { T: [], O: [], A: [] };
    Object.keys(journal).forEach(function(k) { var g = groupe(D, k); if (g) G[g].push(journal[k]); });
    var lignes = [['T', '💼 Travail'], ['O', '🏠 Sans travail'], ['A', '🩺 Arrêt']].map(function(x) {
      var E = G[x[0]], so = E.map(sommeilNote).filter(function(v) { return typeof v === 'number'; }), dl = E.map(douleurMoyenne).filter(function(v) { return typeof v === 'number'; });
      function moy(t) { return t.reduce(function(p, q) { return p + q; }, 0) / t.length; }
      return { nom: x[1], so: so.length, ds: so.length ? fmtMin(Math.round(moy(so))) : '—', dl: dl.length, dd: dl.length ? moy(dl).toFixed(1).replace('.', ',') + '/10' : '—' };
    });
    if (!lignes.some(function(l) { return l.so || l.dl; })) return '';
    return '<div class="journal-block"><div class="jblock-title">🌙 Mes nuits et mes douleurs selon la journée</div><table class="travail-table"><thead><tr><th></th><th>Sommeil la nuit d\'avant</th><th>Douleur</th></tr></thead><tbody>' +
      lignes.map(function(l) { return '<tr><th>' + l.nom + '</th><td><b>' + l.ds + '</b><small>' + l.so + ' nuit' + s(l.so) + '</small></td><td><b>' + l.dd + '</b><small>' + l.dl + ' jour' + s(l.dl) + '</small></td></tr>'; }).join('') +
      '</tbody></table>' + (lignes[0].so < 10 || lignes[1].so < 10 ? '<p class="travail-legende">Encore trop peu de nuits notées pour en tirer une conclusion.</p>' : '<p class="travail-legende">Un écart ne prouve pas la cause : parles-en avec ton médecin.</p>') + '</div>';
  }

  // ---------- fenêtres ----------
  function fenetre(titre, corps) {
    closeTravail();
    var m = document.createElement('div');
    m.id = 'travail-modal';
    m.className = 'quick-modal-overlay';
    m.innerHTML = '<div class="quick-modal" role="dialog" aria-modal="true" aria-label="' + escapeHtml(titre) + '"><div class="quick-modal-header"><div class="quick-modal-title">' + escapeHtml(titre) + '</div>' +
      '<button type="button" class="quick-modal-close" data-travail="fermer" aria-label="Fermer">✕</button></div>' + corps + '</div>';
    m.addEventListener('click', function(e) { if (e.target === m) closeTravail(); });
    document.body.appendChild(m);
  }
  function closeTravail() { var m = $('travail-modal'); if (m) m.remove(); }

  function choisir(k) {
    var c = (complet()[k] || '').toUpperCase();
    fenetre(clair(k), '<div class="travail-choix travail-choix-3">' + Object.keys(TYPES).map(function(t) {
      return '<button type="button" data-travail="poser" data-code="' + t + '" data-jour="' + k + '" class="' + (c === t ? 'active' : '') + '">' + TYPES[t][0] + '<br>' + TYPES[t][1] + '</button>';
    }).join('') + '</div>' + (lire()[k] ? '<button type="button" class="nuit-lien" style="display:block;margin:12px auto 0;" data-travail="poser" data-code="" data-jour="' + k + '">Effacer ce jour</button>' : ''));
  }
  function ouvrirPeriode(type) {
    var k = dateKey(new Date());
    fenetre('Noter une période', '<div class="prises-label">C\'était</div><select id="travail-type" class="field" aria-label="Type de période">' + ['A', 'C', 'S', 'R', 'T', 'E'].map(function(t) {
      return '<option value="' + t + '"' + (t === type ? ' selected' : '') + '>' + TYPES[t][0] + ' ' + (t === 'A' ? 'Arrêt de travail' : TYPES[t][1]) + '</option>';
    }).join('') + '</select><label class="prises-label" for="travail-du">Premier jour</label><input type="date" id="travail-du" class="field" value="' + k + '" />' +
      '<label class="prises-label" for="travail-au">Dernier jour inclus</label><input type="date" id="travail-au" class="field" value="' + k + '" />' +
      '<p class="prises-erreur" id="travail-erreur" role="alert"></p><div class="quick-modal-actions"><button type="button" class="quick-btn-cancel" data-travail="fermer">Annuler</button><button type="button" class="quick-btn-save" data-travail="enregistrer">Enregistrer</button></div>');
  }
  function ouvrirSituation(reprise) {
    var x = enCours();
    fenetre(reprise ? 'J\'ai retrouvé du travail' : 'Je suis sans emploi', '<label class="prises-label" for="situation-date">' + (reprise ? 'Premier jour de travail' : 'Depuis le') + '</label>' +
      '<input type="date" id="situation-date" class="field" value="' + (!reprise && x ? x.du : dateKey(new Date())) + '" /><p class="prises-erreur" id="travail-erreur" role="alert"></p>' +
      '<div class="quick-modal-actions"><button type="button" class="quick-btn-cancel" data-travail="fermer">Annuler</button><button type="button" class="quick-btn-save" data-travail="situation" data-code="' + (reprise ? 'reprise' : 'debut') + '">Enregistrer</button></div>');
  }
  function enregistrerSituation(reprise) {
    var d = $('situation-date').value, err = $('travail-erreur'), L = situations(), x = enCours();
    if (!d) { err.textContent = 'Indique la date.'; return; }
    if (reprise && x && d <= x.du) { err.textContent = 'Cette date est avant le début de ta recherche d\'emploi.'; return; }
    if (!reprise && d > dateKey(new Date())) { err.textContent = 'Cette date n\'est pas encore passée.'; return; }
    L = L.map(function(y) { return !y.au && y.du === (x && x.du) ? (reprise ? { du: y.du, au: plus(d, -1) } : { du: d, au: '' }) : y; });
    if (!reprise && !x) L.push({ du: d, au: '' });
    if (!reprise) { // sans emploi, un « Repos » de semaine n'a plus de sens : il devient recherche d'emploi
      var D = lire(), auj = dateKey(new Date());
      Object.keys(D).forEach(function(k) { if (k >= d && k <= auj && D[k].toUpperCase() === 'R') delete D[k]; });
      ecrire(D);
    }
    garderSituations(L);
    closeTravail(); rafraichir();
    showFloraDataToast(reprise ? '💼 Bravo !' : '🔎 C\'est noté', reprise ? 'Reprise le ' + clair(d, true) : 'Les jours se notent tout seuls', 'success');
  }
  function enregistrerPeriode() {
    var t = $('travail-type').value, du = $('travail-du').value, au = $('travail-au').value, err = $('travail-erreur'), D = lire(), n = 0;
    if (!du || !au) { err.textContent = 'Indique les deux dates.'; return; }
    if (au < du) { err.textContent = 'Le dernier jour est avant le premier.'; return; }
    if (plus(du, 1100) < au) { err.textContent = 'Période trop longue : vérifie les années.'; return; }
    for (var k = du; k <= au; k = plus(k, 1)) {
      if (t !== 'A' && weekend(k)) continue; // un arrêt compte tous les jours, le reste seulement la semaine
      if (t !== 'A' && D[k] === 'A') continue; // un arrêt déjà noté n'est jamais écrasé par une période
      D[k] = t; n++;
    }
    ecrire(D);
    mois = new Date(+au.slice(0, 4), +au.slice(5, 7) - 1, 1);
    closeTravail();
    rafraichir();
    showFloraDataToast(TYPES[t][0] + ' Période notée', n + ' jour' + s(n), 'success');
  }
  function poser(k, c) {
    var D = lire();
    if (c) D[k] = c; else delete D[k];
    ecrire(D);
  }
  function rafraichir() { renderTravailJour(); renderTravail(); }

  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-travail]');
    if (!b) return;
    var k = b.getAttribute('data-jour'), c = b.getAttribute('data-code'), D;
    switch (b.getAttribute('data-travail')) {
      case 'jour': poser(k, lire()[k] === c ? '' : c); rafraichir(); break;
      case 'case': choisir(k); break;
      case 'poser': poser(k, c); closeTravail(); rafraichir(); break;
      case 'mois': mois = new Date(mois.getFullYear(), mois.getMonth() + (+b.getAttribute('data-pas')), 1); renderTravail(); break;
      case 'confirmer':
        D = lire();
        Object.keys(D).forEach(function(x) { if (x.slice(0, 7) === dateKey(mois).slice(0, 7) && TYPES[D[x].toUpperCase()]) D[x] = D[x].toUpperCase(); });
        ecrire(D); rafraichir(); break;
      case 'periode': ouvrirPeriode('A'); break;
      case 'enregistrer': enregistrerPeriode(); break;
      case 'chomage': ouvrirSituation(false); break;
      case 'reprise': ouvrirSituation(true); break;
      case 'situation': enregistrerSituation(c === 'reprise'); break;
      case 'fermer': closeTravail(); break;
    }
  });

  // Pour les autres écrans : étiquette d'un jour, jours d'arrêt récents, bloc du PDF
  window.travailEtiquette = function(k) { var c = complet()[k] || '', T = TYPES[c.toUpperCase()]; return T ? T[0] + ' ' + T[1] + (c !== c.toUpperCase() ? ' (estimé)' : '') : ''; };
  window.travailArretsRecents = function(nb) {
    var D = lire(), n = 0, k = dateKey(new Date());
    for (var i = 0; i < nb; i++) { if ((D[k] || '').toUpperCase() === 'A') n++; k = plus(k, -1); }
    return n;
  };
  window.travailArrets = function() { return arrets(lire()); };
  window.renderTravail = renderTravail;
  window.renderTravailJour = renderTravailJour;
  window.ouvrirPeriodeTravail = ouvrirPeriode;
  window.closeTravail = closeTravail;
})();
