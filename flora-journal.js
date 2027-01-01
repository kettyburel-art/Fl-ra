/* ================================================================
   FLŌRA — JOURNAL DU JOUR EN RUBRIQUES
   Une ligne par rubrique avec le résumé de ce qui est noté ; elle
   s'ouvre quand on la touche. Rien ne change dans l'enregistrement :
   ce fichier n'écrit aucune donnée, il utilise les fonctions d'app.js.
   Sans ce fichier, l'ancien journal d'app.js s'affiche.
   À charger APRÈS app.js et flora-travail.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  var page = document.getElementById('page-journal');
  if (!page || typeof renderJournalToday !== 'function' || typeof floraIcone !== 'function') return;

  var ouverte = '';          // rubrique ouverte
  var moment = 'reveil';     // douleur en cours de saisie
  var jourAffiche = '';
  var HUMEURS = [
    ['epuisee', 'Épuisée', '#e6b59a', 1, 'M11.5 22c2.500-3 6.500-3 9 0'], ['fatiguee', 'Fatiguée', '#efd0a0', 1, 'M12 21c2.500-1.500 5.500-1.500 8 0'],
    ['correcte', 'Correcte', '#f3e2a8', 0, 'M12 20.500h8'], ['bien', 'Bien', '#e3ebb4', 0, 'M12 19.500c2.500 2 5.500 2 8 0'],
    ['reposee', 'Reposée', '#c8dfa8', 0, 'M11 19c3 3.500 7 3.500 10 0'], ['excellente', 'Excellente', '#a9d3ea', 0, 'M10.500 18.500c1.500 6 9.500 6 11 0z']
  ];
  var MOMENTS = [['reveil', 'Au réveil', 'réveil'], ['jour', 'La journée', 'journée'], ['nuit', 'La nuit', 'nuit']];
  var TONS = ['#dcecc8', '#dcecc8', '#e6e8b4', '#efe0a0', '#f3d48c', '#f3c27a', '#eeae72', '#e6966a', '#d9775c', '#a8432f', '#7d2c20'];
  var RITUELS = ['Infusion', 'Lait d\'or', 'Étirements', 'Lecture', 'Méditation'];

  function $(id) { return document.getElementById(id); }
  function s(n) { return n > 1 ? 's' : ''; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function trait(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  function goutte() {
    return '<svg class="fl-ico" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 4.500c4.500 6 8 10 8 14.500a8 8 0 0 1-16 0C8 14.500 11.500 10.500 16 4.500z" fill="#a9d3ea"/><path d="M12 19.500c.3 2 1.500 3.300 3.300 3.700" fill="none"/></svg>';
  }
  // Valeur sûre dans un onclick="f('…')"
  function arg(t) { return escAttr(String(t).replace(/\\/g, '\\\\').replace(/'/g, '\\\'')); }
  function motDouleur(v) { return v === 0 ? 'Aucune douleur' : v <= 3 ? 'Légère' : v <= 6 ? 'Modérée' : v <= 8 ? 'Intense' : 'Insupportable'; }

  // ---------- le ciel et les onglets (une seule fois) ----------
  function preparer() {
    page.classList.add('jr');
    var tete = page.querySelector('.page-header-inner'), nav = page.querySelector('.journal-date-nav');
    tete.innerHTML = '<div class="jr-titres"><h2 id="jr-titre">Journal</h2><p id="jr-sous"></p></div><div class="jr-jours">' +
      '<button type="button" onclick="changeJournalDay(-1)" aria-label="Jour précédent">' + trait('M14.500 5.500 8 12l6.500 6.500') + '</button>' +
      '<button type="button" onclick="changeJournalDay(1)" aria-label="Jour suivant" id="jr-suivant">' + trait('M9.500 5.500 16 12l-6.500 6.500') + '</button></div>';
    tete.className = 'jr-ciel';
    nav.hidden = true; // gardée dans la page : app.js s'en sert de repère
    var premier = page.querySelector('.jtab');
    premier.lastChild.textContent = 'Le jour';
  }
  function titre() {
    var vue = page.getAttribute('data-vue') || 'today', auj = dateKey(new Date()) === dateKey(currentJournalDate);
    var d = currentJournalDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    $('jr-titre').textContent = vue === 'today' ? maj(d) : 'Journal';
    $('jr-sous').textContent = vue === 'today' ? (auj ? 'Ton journal du jour' : 'Un jour passé, tu peux le compléter') : { stats: 'Tes statistiques', calendrier: 'Ton calendrier', travail: 'Tes jours de travail et de repos', historique: 'Tout ton suivi' }[vue];
    page.querySelector('.jr-jours').hidden = vue !== 'today';
    $('jr-suivant').disabled = auj;
  }

  // ---------- résumés ----------
  function sommeil() {
    var e = journal[dateKey(currentJournalDate)], t = 0;
    if (e && e.nuitLog && JSON.stringify(e.cycles2) === JSON.stringify(_journalCycles)) return { t: e.totalSleep || 0, approx: !!e.sommeilApprox };
    _journalCycles.forEach(function(c) { t += cycleDuration(c.couche, c.leve); });
    return { t: t, approx: false };
  }
  function duree(m) { return m ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + ('0' + Math.round(m % 60)).slice(-2) : '') : 'pas dormi'; }
  function resumeNuit() {
    var z = sommeil(), l = [];
    l.push(_journalCyclesDefaut ? 'Horaires à noter' : (z.approx ? 'environ ' : '') + duree(z.t));
    if (_journalLevers) l.push(_journalLevers + ' lever' + s(_journalLevers));
    if (_journalSieste) l.push('sieste ' + (_journalSieste < 60 ? _journalSieste + ' min' : duree(_journalSieste)));
    return maj(l.join(', '));
  }
  function resumeDouleurs() {
    return maj(MOMENTS.filter(function(m) { return _journalDouleurs[m[0]]; }).map(function(m) { return m[2] + ' ' + _journalDouleurs[m[0]]; }).join(', ')) || 'Aucune douleur notée';
  }
  function resumeTravail() {
    var el = $('travail-jour'), b = el && el.querySelector('button.active'), i = el && el.querySelector('.nuit-info');
    if (b) return b.lastChild.textContent + (i ? ', à confirmer' : '');
    return i ? 'Recherche d\'emploi' : 'À noter';
  }
  function unRepas() { return !!window.floraRepas && floraRepas.actif(); } // réglage du profil (flora-repas.js)
  function resumeRepas() {
    if (unRepas()) return floraRepas.resume();
    var n = 0, a = 0;
    REPAS_SLOTS.forEach(function(x) { var r = _journalRepas[x.key]; if (r) { n++; if (r.fromAgenda) a++; } });
    return n ? n + ' repas' + (a === n ? ' repris de l\'agenda' : ' noté' + s(n)) : 'À noter';
  }
  function resumeHabitudes() {
    var l = [], c = _journalCafeine.tasses || 0;
    if (_journalEau) l.push(_journalEau + ' verre' + s(_journalEau) + ' d\'eau');
    if (c) l.push(c + ' café' + s(c));
    if (_journalAlcool) l.push(_journalAlcool + ' verre' + s(_journalAlcool) + ' d\'alcool');
    l = l.concat(_journalMeds, _journalRituels);
    return l.length ? maj(l.slice(0, 3).join(', ')) + (l.length > 3 ? '…' : '') : 'À noter';
  }
  function resumeSymptomes() {
    var n = _journalSymptomes.length, l = [];
    if (n) l.push(n + ' symptôme' + s(n));
    if (_journalNotes.trim()) l.push('une note écrite');
    return maj(l.join(', ')) || 'À noter';
  }

  // ---------- contenus ----------
  function rond(action, signe, nom) { return '<button type="button" class="jr-rond" onclick="' + action + '" aria-label="' + nom + '">' + signe + '</button>'; }
  function puces(liste, notes, action) {
    return '<div class="jr-puces">' + liste.map(function(x) {
      var on = notes.indexOf(x) >= 0;
      return '<button type="button" class="jr-puce' + (on ? ' active' : '') + '" aria-pressed="' + on + '" onclick="' + action + '(\'' + arg(x) + '\')">' + escapeHtml(x) + '</button>';
    }).join('') + '</div>';
  }
  function corpsNuit() {
    var plusieurs = _journalCycles.length > 1, h = '';
    if (_journalCyclesDefaut) h += '<div class="jr-info">Change les heures ci-dessous, sinon cette nuit restera « non notée ».<button type="button" onclick="confirmerHorairesNuit()">J\'ai vraiment dormi de 23 h à 7 h</button></div>';
    h += _journalCycles.map(function(c, i) {
      return (plusieurs ? '<div class="jr-cycle"><strong>Cycle ' + (i + 1) + '</strong><span>' + duree(cycleDuration(c.couche, c.leve)) + '</span><button type="button" onclick="removeJCycle(' + i + ')" aria-label="Supprimer le cycle ' + (i + 1) + '">' + trait('M6 6l12 12M18 6 6 18') + '</button></div>' : '') +
        '<div class="jr-heures"><label>Couchée à<select onchange="updateJCycle(' + i + ',\'couche\',this.value)">' + timeOpts(c.couche) + '</select></label>' +
        '<label>Levée à<select onchange="updateJCycle(' + i + ',\'leve\',this.value)">' + timeOpts(c.leve) + '</select></label></div>';
    }).join('');
    h += '<button type="button" class="jr-lien" onclick="addJCycle()">Ajouter un autre cycle de sommeil</button>';
    h += '<div class="jr-rang"><span>Levers dans la nuit</span><div>' + rond('changeJLevers(-1)', '−', 'Un lever de moins') + '<strong aria-live="polite">' + _journalLevers + '</strong>' + rond('changeJLevers(1)', '+', 'Un lever de plus') + '</div></div>';
    h += '<div class="jr-rang"><span>Qualité</span><div class="jr-etoiles">' + [1, 2, 3, 4, 5].map(function(n) {
      return '<button type="button" onclick="setJStars(' + n + ')" aria-label="' + n + ' sur 5" aria-pressed="' + (n === _journalQualite) + '" class="' + (n <= _journalQualite ? 'pleine' : '') + '"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4.500l3.500 7.500 8 1-6 5.500 1.600 8L16 22.500 8.900 26.500l1.600-8-6-5.500 8-1z"/></svg></button>';
    }).join('') + '</div></div>';
    var S = [0, 15, 20, 30, 45, 60, 90, 120];
    if (S.indexOf(_journalSieste) < 0) S.push(_journalSieste);
    h += '<label class="jr-rang"><span>Sieste</span><select onchange="updateJSieste(this.value)">' + S.map(function(v) {
      return '<option value="' + v + '"' + (v === _journalSieste ? ' selected' : '') + '>' + (v === 0 ? 'Pas de sieste' : v < 60 ? v + ' min' : duree(v)) + '</option>';
    }).join('') + '</select></label>';
    return h;
  }
  function corpsReveil() {
    return '<div class="jr-humeurs">' + HUMEURS.map(function(m) {
      var on = _journalMood === m[0];
      return '<button type="button" onclick="setJMood(\'' + m[0] + '\')" aria-pressed="' + on + '" class="' + (on ? 'active' : '') + '"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="' + m[2] + '"/><path d="' +
        (m[3] ? 'M10 13.500c1 .8 2 .8 3 0M19 13.500c1 .8 2 .8 3 0' : 'M11.500 13.500h.1M20.500 13.500h.1') + '"/><path d="' + m[4] + '"/></svg>' + m[1] + '</button>';
    }).join('') + '</div>';
  }
  function corpsDouleurs() {
    var v = _journalDouleurs[moment] || 0;
    return '<div class="jr-moments">' + MOMENTS.map(function(m) {
      return '<button type="button" data-jr-moment="' + m[0] + '" aria-pressed="' + (m[0] === moment) + '" class="' + (m[0] === moment ? 'active' : '') + '">' + m[1] + '</button>';
    }).join('') + '</div><div class="jr-echelle">' + TONS.map(function(t, n) {
      return '<button type="button" data-jr-douleur="' + n + '" aria-label="' + n + ' sur 10, ' + motDouleur(n) + '" aria-pressed="' + (n === v) + '" class="' + (n === v ? 'active' : '') + '" style="background:' + t + ';color:' + (n > 8 ? '#fffdf3' : '#3b3024') + '">' + n + '</button>';
    }).join('') + '</div><p class="jr-phrase" aria-live="polite">' + motDouleur(v) + ', ' + v + ' sur 10</p>';
  }
  function corpsHabitudes() {
    var meds = ['Fer', 'Magnésium', 'Autre'];
    _journalMeds.forEach(function(m) { if (meds.indexOf(m) < 0) meds.unshift(m); });
    var rit = RITUELS.concat(_journalRituels.filter(function(r) { return RITUELS.indexOf(r) < 0; }));
    return renderHabitudesBlock() + '<div class="jr-sous">Compléments</div>' + puces(meds, _journalMeds, 'toggleJMed') + '<div class="jr-sous">Rituel du soir</div>' + puces(rit, _journalRituels, 'toggleJRituel');
  }
  function corpsSymptomes() {
    return renderSymptomesBlock() + '<label class="jr-sous" for="journal-notes-new">Notes</label>' +
      '<textarea id="journal-notes-new" rows="4" class="field" placeholder="Déclencheurs, observations, stress…" oninput="_journalNotes=this.value;floraJournalResumes()">' + escapeHtml(_journalNotes) + '</textarea>';
  }

  var RUBRIQUES = [
    ['nuit', 'lit', 'Ma nuit', resumeNuit, corpsNuit],
    ['reveil', 'soleil', 'Au réveil', function() { var m = HUMEURS.filter(function(x) { return x[0] === _journalMood; })[0]; return m ? m[1] : 'À noter'; }, corpsReveil],
    ['douleurs', 'douleur', 'Douleurs', resumeDouleurs, corpsDouleurs],
    ['travail', 'travail', 'Travail ou repos', resumeTravail, function() { return ''; }],
    ['repas', 'menu', 'Mes repas', resumeRepas, function() { return unRepas() ? floraRepas.corps() : renderRepasBlock(); }],
    ['habitudes', '', 'Eau, café et habitudes', resumeHabitudes, corpsHabitudes],
    ['symptomes', 'journal', 'Symptômes et notes', resumeSymptomes, corpsSymptomes]
  ];

  if (window.floraPas) RUBRIQUES.splice(5, 0, ['pas', '', 'Mes pas', floraPas.resume, floraPas.corps, floraPas.icone]); // flora-pas.js

  // ---------- affichage ----------
  function resumes() {
    RUBRIQUES.forEach(function(r) { var el = $('jr-resume-' + r[0]); if (el) el.textContent = r[3](); });
  }
  function rendre() {
    var z = $('journal-today-container');
    if (!z) return;
    var k = dateKey(currentJournalDate);
    if (k !== jourAffiche) { jourAffiche = k; ouverte = ''; moment = 'reveil'; }
    // Même bouton gardé sélectionné au clavier après la mise à jour
    var f = document.activeElement, clef = f && z.contains(f) ? [f.getAttribute('onclick') || f.getAttribute('onchange'), f.getAttribute('data-jr'), f.getAttribute('data-jr-douleur'), f.getAttribute('data-jr-moment')].join('|') : '';
    var travail = $('travail-jour');
    if (travail) travail.parentNode.removeChild(travail);

    z.innerHTML = '<div class="jr-tete"><h3>Ma journée</h3><button type="button" class="jr-rapide" data-jr-rapide>Noter en 30 secondes</button></div>' +
      RUBRIQUES.map(function(r) {
        var on = r[0] === ouverte;
        return '<section class="jr-rub"><button type="button" class="jr-ligne" data-jr="' + r[0] + '" aria-expanded="' + on + '" aria-controls="jr-corps-' + r[0] + '">' + (r[5] || (r[1] ? floraIcone(r[1]) : goutte())) +
          '<span><strong>' + (r[0] === 'repas' && unRepas() ? 'Ce que j\'ai mangé' : r[2]) + '</strong><small id="jr-resume-' + r[0] + '"></small></span>' + trait('M6 9.500 12 15.500l6-6') + '</button>' +
          '<div class="jr-corps" id="jr-corps-' + r[0] + '"' + (on ? '' : ' hidden') + '>' + r[4]() + '</div></section>';
      }).join('') +
      '<div class="jr-etirer"><button type="button" class="jr-ligne" onclick="showPage(\'etirements\')">' + floraIcone('marche') + '<span><strong>Étirements pour les jambes</strong><small>6 exercices, environ 3 minutes</small></span>' + trait('M6 9.500 12 15.500l6-6') + '</button></div>' +
      '<div class="jr-garder"><div class="save-confirm hidden" id="save-confirm" role="status">✅ Entrée sauvegardée !</div>' +
      '<button type="button" class="jr-enregistrer" onclick="saveJournal()">Enregistrer ma journée</button></div>';

    if (travail) $('jr-corps-travail').appendChild(travail);
    resumes();
    titre();
    if (clef) [].some.call(z.querySelectorAll('button, select'), function(b) {
      if ([b.getAttribute('onclick') || b.getAttribute('onchange'), b.getAttribute('data-jr'), b.getAttribute('data-jr-douleur'), b.getAttribute('data-jr-moment')].join('|') !== clef) return false;
      b.focus({ preventScroll: true });
      return true;
    });
  }

  page.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-jr')) {
      ouverte = ouverte === b.getAttribute('data-jr') ? '' : b.getAttribute('data-jr');
      [].forEach.call(page.querySelectorAll('.jr-ligne'), function(l) {
        var on = l.getAttribute('data-jr') === ouverte;
        l.setAttribute('aria-expanded', on);
        $('jr-corps-' + l.getAttribute('data-jr')).hidden = !on;
      });
      if (ouverte) { // la ligne touchée reste visible quand la rubrique du dessus se referme
        var haut = b.getBoundingClientRect().top, m = $('main-content');
        if (haut < m.getBoundingClientRect().top) m.scrollTop += haut - m.getBoundingClientRect().top - 8;
      }
    } else if (b.hasAttribute('data-jr-moment')) { moment = b.getAttribute('data-jr-moment'); rendre(); }
    else if (b.hasAttribute('data-jr-douleur')) { updateJDouleur(moment, b.getAttribute('data-jr-douleur')); rendre(); }
    else if (b.hasAttribute('data-jr-rapide')) {
      // La saisie rapide relit l'entrée enregistrée : ici, on garde ce qui vient d'être tapé
      var relire = window.loadJournalEntry;
      window.loadJournalEntry = function() {};
      try { openQuickJournal(); } finally { window.loadJournalEntry = relire; }
    }
  });
  // « Travail ou repos » s'enregistre au clic (flora-travail.js) : mettre le résumé à jour ensuite
  document.addEventListener('click', function(ev) {
    if (ev.target.closest && ev.target.closest('[data-travail]')) setTimeout(resumes, 0);
  });

  // ---------- branchement sur app.js ----------
  var dateAvant = window.setJournalDate, ongletAvant = window.switchJTab;
  preparer();
  window.floraJournalResumes = resumes;
  window.renderJournalToday = rendre;
  window.setJournalDate = function() { dateAvant(); titre(); };
  window.switchJTab = function(onglet, btn) {
    page.setAttribute('data-vue', onglet);
    ongletAvant(onglet, btn);
    [].forEach.call(page.querySelectorAll('.jtab'), function(t) { if (t.classList.contains('active')) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
    titre();
  };
  titre();
})();
