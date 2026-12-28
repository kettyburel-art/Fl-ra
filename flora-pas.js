/* ================================================================
   FLŌRA — MES PAS
   Le téléphone compte (Google Fit ou autre), Flōra garde le total du
   jour et, si on veut, les pas faits la nuit. Aucun objectif, aucune
   calorie : seulement ce qui a été marché.
   - flora_pas : { 'AAAA-MM-JJ': { t: total, n: dont la nuit } }
   Utilisé par flora-journal.js (rubrique), Stats et flora-sante.js (PDF).
   Aucune donnée personnelle dans ce fichier public.
   À charger APRÈS app.js et AVANT flora-journal.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  var MAX = 100000, plusieurs = false;

  function $(id) { return document.getElementById(id); }
  function s(n) { return n > 1 ? 's' : ''; }
  function nb(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); }
  function valide(k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); }
  function lire() {
    try { var v = JSON.parse(localStorage.getItem('flora_pas') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }
  }
  function jour(k) { var e = lire()[k]; return e && typeof e.t === 'number' ? e : null; }
  function decale(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); x.setDate(x.getDate() + n); return x; }
  function moyenne(L, c) {
    var v = L.map(function(e) { return e[c]; }).filter(function(x) { return typeof x === 'number'; });
    return v.length ? { m: v.reduce(function(a, b) { return a + b; }, 0) / v.length, n: v.length } : null;
  }

  // Renvoie un message d'erreur, ou '' si c'est enregistré
  function noter(k, champ, texte) {
    var P = lire(), e = {}, c = String(texte).replace(/\D/g, ''), v = c === '' ? null : parseInt(c, 10);
    if (!valide(k)) return 'Date inconnue.';
    if (P[k]) { if (typeof P[k].t === 'number') e.t = P[k].t; if (typeof P[k].n === 'number') e.n = P[k].n; }
    if (v !== null && v > MAX) return 'Ce nombre semble trop grand.';
    if (v === null) delete e[champ]; else e[champ] = v;
    if (champ === 'n' && v !== null && typeof e.t !== 'number') return 'Note d\'abord le total du jour.';
    if (typeof e.t !== 'number') delete P[k];
    else {
      if (typeof e.n === 'number' && e.n > e.t) return 'Les pas de la nuit dépassent le total du jour.';
      P[k] = e;
    }
    try { localStorage.setItem('flora_pas', JSON.stringify(P)); return ''; }
    catch (x) { return 'Non enregistré : la mémoire du téléphone est pleine.'; }
  }

  // ---------- Journal ----------
  function champ(k, c, nom, v) {
    return '<label class="jr-rang"><span>' + nom + '</span><input type="text" inputmode="numeric" autocomplete="off" maxlength="8" class="pas-champ" data-pas="' + c + '" data-jour="' + k + '" value="' + (typeof v === 'number' ? nb(v) : '') + '" placeholder="–" /></label>';
  }
  function corps() {
    var k = dateKey(currentJournalDate), e = jour(k) || {}, h = '';
    h += '<p class="pas-aide">Recopie le total de ton téléphone. Dans Google Fit : Journal, à droite de la date.</p>';
    h += champ(k, 't', 'Pas du jour', e.t) + champ(k, 'n', 'Dont la nuit (facultatif)', e.n);
    h += '<button type="button" class="jr-lien" data-pas-plusieurs aria-expanded="' + plusieurs + '">' + (plusieurs ? 'Masquer les jours d\'avant' : 'Noter aussi les 7 jours d\'avant') + '</button>';
    if (plusieurs) for (var i = 1; i <= 7; i++) {
      var d = decale(currentJournalDate, -i), q = dateKey(d);
      h += champ(q, 't', d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' }), (jour(q) || {}).t);
    }
    return h + '<p class="pas-etat" id="pas-etat" role="status"></p>';
  }
  function resume() {
    var e = jour(dateKey(currentJournalDate));
    return e ? nb(e.t) + ' pas' + (e.n ? ', dont ' + nb(e.n) + ' la nuit' : '') : 'À noter';
  }
  document.addEventListener('input', function(ev) {
    var i = ev.target;
    if (!i.getAttribute || !i.getAttribute('data-pas')) return;
    var err = noter(i.getAttribute('data-jour'), i.getAttribute('data-pas'), i.value), z = $('pas-etat');
    i.setAttribute('aria-invalid', !!err);
    if (z) { z.textContent = err || 'Enregistré'; z.classList.toggle('pas-erreur', !!err); }
    if (window.floraJournalResumes) floraJournalResumes();
  });
  document.addEventListener('change', function(ev) { // 7693 -> 7 693
    var i = ev.target, c = i.getAttribute && i.getAttribute('data-pas') ? i.value.replace(/\D/g, '') : '';
    if (c && i.getAttribute('aria-invalid') !== 'true') i.value = nb(parseInt(c, 10));
  });
  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-pas-plusieurs]');
    if (!b) return;
    plusieurs = !plusieurs;
    var z = $('jr-corps-pas');
    if (z) { z.innerHTML = corps(); z.querySelector('[data-pas-plusieurs]').focus({ preventScroll: true }); }
  });

  // ---------- Stats ---------- (aujourd'hui n'est pas fini : il ne compte pas)
  function carte() {
    var P = lire(), jours = typeof _statsPeriod === 'number' ? _statsPeriod : 30, L = [], B = [], i, k, d, haut = 0;
    if (!Object.keys(P).length) return '';
    for (i = jours; i >= 1; i--) { k = dateKey(decale(new Date(), -i)); if (jour(k)) L.push(jour(k)); }
    for (i = 14; i >= 1; i--) { d = decale(new Date(), -i); k = dateKey(d); B.push([d, jour(k)]); if (jour(k)) haut = Math.max(haut, jour(k).t); }
    var t = moyenne(L, 't'), n = moyenne(L, 'n');
    function jm(x) { return x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }); }
    return '<section class="pas-carte" id="pas-stats"><h3>Mes pas</h3>' + (t ? '<p class="pas-grand"><strong>' + nb(t.m) + '</strong> pas par jour en moyenne</p><p class="pas-petit">Sur ' + t.n + ' jour' + s(t.n) + ' noté' + s(t.n) + ' (' + jours + ' derniers jours)' +
      (n ? '. La nuit : ' + nb(n.m) + ' pas en moyenne, sur ' + n.n + ' nuit' + s(n.n) + ' notée' + s(n.n) : '') + '.</p>' : '<p class="pas-petit">Aucun jour noté sur cette période.</p>') +
      (haut ? '<div class="pas-barres" role="img" aria-label="Pas des 14 derniers jours : ' + B.filter(function(b) { return b[1]; }).map(function(b) { return jm(b[0]) + ', ' + b[1].t; }).join(' ; ') + '">' + B.map(function(b) {
        return '<span>' + (b[1] ? '<i style="height:' + Math.max(3, Math.round(b[1].t / haut * 100)) + '%"></i>' : '') + '</span>';
      }).join('') + '</div><div class="pas-dates"><span>' + jm(B[0][0]) + '</span><span>le plus haut : ' + nb(haut) + '</span><span>' + jm(B[13][0]) + '</span></div>' : '') + '</section>';
  }
  var statsAvant = window.renderJournalStats;
  if (typeof statsAvant === 'function') window.renderJournalStats = function() {
    statsAvant();
    var z = $('stats-journal-container'), h = carte();
    if (z && h && z.firstElementChild) z.firstElementChild.insertAdjacentHTML('afterend', h);
  };

  // ---------- PDF ----------
  function liste(min) {
    var P = lire(), auj = dateKey(new Date());
    return Object.keys(P).filter(function(k) { return valide(k) && k >= min && k < auj && jour(k); }).sort();
  }
  function tuile(min) { var t = moyenne(liste(min).map(jour), 't'); return t ? { v: nb(t.m), n: t.n } : null; }
  function tableau(min) {
    var S = {}, K = liste(min);
    if (!K.length) return '';
    K.forEach(function(k) {
      var d = new Date(k + 'T12:00:00'), l = dateKey(decale(d, -((d.getDay() + 6) % 7)));
      (S[l] = S[l] || []).push(jour(k));
    });
    return '<h2>Marche</h2><table><thead><tr><th>Semaine du</th><th>Pas par jour, en moyenne</th><th>Dont la nuit</th><th>Jours notés</th></tr></thead><tbody>' + Object.keys(S).sort().map(function(l) {
      var t = moyenne(S[l], 't'), n = moyenne(S[l], 'n');
      return '<tr><td>' + new Date(l + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '</td><td>' + nb(t.m) + '</td><td>' + (n ? nb(n.m) + ' (' + n.n + ' nuit' + s(n.n) + ')' : '—') + '</td><td>' + t.n + '</td></tr>';
    }).join('') + '</tbody></table><p class="g" style="margin-top:6px">Pas comptés par le téléphone : ceux faits sans lui n\'y sont pas.</p>';
  }

  window.floraPas = {
    icone: '<svg class="fl-ico" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M5 11c3 2.500 6 1.500 7.500-1.500 2.500 4 6.500 6.500 11.500 7.500 2.500.5 3.500 2 3.500 5H6c-2-3-2.500-7-1-11z" fill="#d9b483"/><path d="M5.800 22h21.700v3H7c-1 0-1.500-1.500-1.200-3z" fill="#fffaf0"/><path d="M15 13l-2 2M18 15l-2 2" fill="none"/></svg>',
    corps: corps, resume: resume, tuile: tuile, tableau: tableau,
    texte: function(k) { var e = jour(k); return e ? nb(e.t) + ' pas' : ''; },
    // Import : ce qui est noté sur le téléphone est gardé
    fusion: function(ici, fichier) {
      var R = {};
      [fichier, ici].forEach(function(S) {
        Object.keys(S || {}).forEach(function(k) {
          var e = S[k];
          if (!valide(k) || !e || typeof e.t !== 'number' || e.t < 0 || e.t > MAX) return;
          R[k] = { t: Math.round(e.t) };
          if (typeof e.n === 'number' && e.n >= 0 && e.n <= e.t) R[k].n = Math.round(e.n);
        });
      });
      return R;
    }
  };
})();
