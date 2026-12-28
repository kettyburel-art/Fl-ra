/* ================================================================
   FLŌRA — MÉDICAMENTS : UN CLIC MATIN, UN CLIC SOIR
   - flora_ordonnance : { matin: [{ n, d }], soir: [{ n, d }] } (nom, dose)
   - flora_prises     : { 'AAAA-MM-JJ': { matin: { t, m }, soir: { t, m } } }
     Chaque prise garde les doses du moment : changer l'ordonnance ne
     modifie pas l'historique.
   Rien n'est écrit dans ce fichier public : l'ordonnance reste sur l'appareil.
   À charger APRÈS app.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';

  var MOMENTS = { matin: { nom: 'Matin', icone: '☀️', heure: '08:00' }, soir: { nom: 'Soir', icone: '🌙', heure: '21:00' } };
  var DEBUT_JOUR = 5;       // avant 5 h, « ce soir » appartient encore à la veille
  var ECART_MINI = 8;       // heures : en dessous, on demande confirmation
  // Doses maximales habituelles par jour (notices) : simple rappel de vérification
  var PLAFONDS = [[/lyrica|pr[ée]gabaline/i, 600], [/tramadol|topalgic|contramal/i, 400]];
  var question = null;      // question affichée dans la carte
  var annulable = null;     // dernière prise notée, pour « Annuler »

  function $(id) { return document.getElementById(id); }
  function h(s) { return escapeHtml(String(s == null ? '' : s)); }
  function lire(cle) {
    try { var v = JSON.parse(localStorage.getItem(cle) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }
  }
  function ecrire(cle, v) {
    try { localStorage.setItem(cle, JSON.stringify(v)); return true; }
    catch (e) { showFloraDataToast('⚠️ Non enregistré', 'La mémoire du téléphone est pleine', 'error'); return false; }
  }
  function ordonnance() {
    var o = lire('flora_ordonnance');
    return { matin: Array.isArray(o.matin) ? o.matin : [], soir: Array.isArray(o.soir) ? o.soir : [] };
  }
  function jourLogique(ts, recul) {
    var d = new Date(ts);
    if (d.getHours() < DEBUT_JOUR) d.setDate(d.getDate() - 1);
    d.setDate(d.getDate() - (recul || 0));
    return dateKey(d);
  }
  function hhmm(ts) { var d = new Date(ts); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function joli(ts) { var d = new Date(ts); return d.getHours() + ' h ' + ('0' + d.getMinutes()).slice(-2); }
  function liste(m) { return m.map(function(x) { return x.n + (x.d ? ' ' + x.d : ''); }).join(' · '); }

  // Heure tapée pour un jour donné. Une prise du soir notée 1 h du matin tombe le lendemain.
  function instant(jour, moment, heure) {
    var p = heure.split(':'), d = new Date(jour + 'T12:00:00');
    d.setHours(+p[0], +p[1], 0, 0);
    if (+p[0] < DEBUT_JOUR && moment === 'soir') d.setDate(d.getDate() + 1);
    return d.getTime();
  }
  function heureHabituelle(moment) {
    var P = lire('flora_prises'), j = Object.keys(P).sort().reverse();
    for (var i = 0; i < j.length; i++) if (P[j[i]][moment] && P[j[i]][moment].t) return hhmm(P[j[i]][moment].t);
    return MOMENTS[moment].heure;
  }
  // Prise notée la plus proche avant (ou après) cet instant
  function plusProche(ts, saufJour, saufMoment) {
    var P = lire('flora_prises'), min = Infinity;
    Object.keys(P).forEach(function(j) {
      ['matin', 'soir'].forEach(function(m) {
        var x = P[j][m];
        if (x && x.t && !(j === saufJour && m === saufMoment)) min = Math.min(min, Math.abs(ts - x.t));
      });
    });
    return min / 36e5;
  }

  function noter(jour, moment, ts, meds) {
    var P = lire('flora_prises');
    if (!P[jour]) P[jour] = {};
    P[jour][moment] = { t: ts, m: meds };
    question = null;
    if (ecrire('flora_prises', P)) annulable = { jour: jour, moment: moment, a: Date.now() };
    setTimeout(renderPrises, 61000); // « Annuler » laisse la place aux liens habituels
    if (navigator.vibrate) navigator.vibrate(40);
    renderPrises();
  }
  function effacer(jour, moment) {
    var P = lire('flora_prises');
    if (P[jour]) { delete P[jour][moment]; if (!P[jour].matin && !P[jour].soir) delete P[jour]; }
    ecrire('flora_prises', P);
    annulable = null; question = null;
    renderPrises();
  }

  // ---------- le clic ----------
  function clicMoment(moment) {
    var maint = Date.now(), jour = jourLogique(maint), hh = new Date(maint).getHours(), P = lire('flora_prises');
    if (P[jour] && P[jour][moment]) { ouvrirPrise(jour, moment); return; } // déjà notée : jamais deux fois
    annulable = null;
    if (moment === 'matin' && (hh >= 15 || hh < DEBUT_JOUR)) question = { type: 'quand', moment: moment, jour: jour, avant: jour, texte: 'La prise du matin, c\'était quand ?', oubli: 'Ce matin, j\'ai oublié de noter' };
    else if (moment === 'soir' && hh >= DEBUT_JOUR && hh < 15) {
      var hier = jourLogique(maint, 1), faite = P[hier] && P[hier].soir;
      question = { type: 'quand', moment: moment, jour: jour, avant: hier, texte: faite ? 'La prise d\'hier soir est déjà notée. Tu viens de prendre celle de ce soir ?' : 'La prise du soir, c\'était quand ?', oubli: faite ? '' : 'Hier soir, j\'ai oublié de noter' };
    } else { maintenant(moment, jour); return; }
    question.a = Date.now();
    // Lever avant 5 h : la prise du matin appartient au jour qui commence
    if (moment === 'matin' && hh < DEBUT_JOUR) question.jour = dateKey(new Date(maint));
    renderPrises();
  }
  function maintenant(moment, jour) {
    var e = plusProche(Date.now());
    if (e < ECART_MINI) {
      question = { type: 'ecart', a: Date.now(), moment: moment, jour: jour, texte: 'Une prise est déjà notée il y a ' + (e < 1 ? Math.max(1, Math.round(e * 60)) + ' min' : Math.floor(e) + ' h') + '. Tu viens vraiment d\'en prendre une autre ?' };
      renderPrises();
    } else noter(jour, moment, Date.now(), ordonnance()[moment]);
  }

  // ---------- la carte ----------
  function ico(nom) { return typeof floraIcone === 'function' ? floraIcone(nom) : ''; }
  function carteHTML() {
    var O = ordonnance(), tete = '<div class="nuit-titre">Mes médicaments</div>';
    if (!O.matin.length && !O.soir.length) {
      return tete + '<div class="nuit-info">Note ton ordonnance une seule fois. Ensuite, un clic suffira à chaque prise.</div>' +
        '<button type="button" class="nuit-btn" data-prise="ordonnance">' + ico('ordonnance') + 'Remplir mon ordonnance</button>';
    }
    if (question) {
      var q = question, a = ' data-moment="' + q.moment + '"';
      return tete + '<div class="nuit-info" role="alert">' + h(q.texte) + '</div><div class="prises-choix">' +
        (q.type === 'ecart' ? '<button type="button" class="nuit-btn" data-prise="non">Non, ne rien noter</button><button type="button" class="nuit-btn nuit-btn-2" data-prise="confirmer"' + a + '>Oui, je l\'ai prise</button>'
          : (q.oubli ? '<button type="button" class="nuit-btn" data-prise="oubli"' + a + '>' + h(q.oubli) + '</button>' : '') +
            '<button type="button" class="nuit-btn nuit-btn-2" data-prise="maintenant"' + a + '>Je viens de la prendre</button>') +
        '</div>' + (q.type === 'ecart' ? '' : '<div class="nuit-liens"><button type="button" class="nuit-lien" data-prise="non">Fermer</button></div>');
    }
    var jour = jourLogique(Date.now()), hh = new Date().getHours(), J = lire('flora_prises')[jour] || {};
    var actuel = hh >= DEBUT_JOUR && hh < 15 ? 'matin' : 'soir';
    var html = tete + '<div class="prises-rangee">' + ['matin', 'soir'].filter(function(m) { return O[m].length || J[m]; }).map(function(m) {
      var x = J[m], M = MOMENTS[m];
      return '<button type="button" class="prise-btn' + (x ? ' prise-faite' : m === actuel ? ' prise-actuelle' : '') + '" data-prise="clic" data-moment="' + m + '">' +
        '<strong>' + (x ? '✓ ' + M.nom + ' pris' : ico(m === 'matin' ? 'soleil' : 'lune') + ' ' + M.nom) + '</strong>' +
        (x ? '<span class="prise-heure">à ' + joli(x.t) + '</span>' : '') +
        (x ? x.m : O[m]).map(function(y) { return '<span>' + h(y.n) + (y.d ? ' <b>' + h(y.d) + '</b>' : '') + '</span>'; }).join('') +
        '</button>';
    }).join('') + '</div><div class="nuit-liens">';
    if (annulable) html += '<button type="button" class="nuit-lien" data-prise="annuler">Annuler</button><button type="button" class="nuit-lien" data-prise="modifier">Corriger</button>';
    else html += '<button type="button" class="nuit-lien" data-prise="historique">Historique</button><button type="button" class="nuit-lien" data-prise="ordonnance">Mon ordonnance</button>';
    return html + '</div>';
  }

  function renderPrises() {
    if (annulable && Date.now() - annulable.a > 6e4) annulable = null;
    if (question && Date.now() - question.a > 3e5) question = null;
    var nuit = [['prises-accueil', 'nuit-accueil'], ['prises-journal', 'nuit-journal']];
    nuit.forEach(function(l) {
      var el = $(l[0]), ancre = $(l[1]);
      if (!el && ancre) {
        ancre.insertAdjacentHTML('afterend', '<div class="nuit-carte prises-carte" id="' + l[0] + '"></div>');
        el = $(l[0]);
      }
      if (!el) return;
      var neuf = carteHTML();
      if (el._html !== neuf) { el.innerHTML = neuf; el._html = neuf; }
    });
  }

  // ---------- fenêtres ----------
  function fenetre(titre, corps) {
    closePrises();
    var m = document.createElement('div');
    m.id = 'prises-modal';
    m.className = 'quick-modal-overlay';
    m.innerHTML = '<div class="quick-modal" role="dialog" aria-modal="true" aria-label="' + h(titre) + '"><div class="quick-modal-header"><div class="quick-modal-title">' + h(titre) + '</div>' +
      '<button type="button" class="quick-modal-close" data-prise="fermer" aria-label="Fermer">✕</button></div>' + corps + '</div>';
    m.addEventListener('click', function(e) { if (e.target === m) closePrises(); });
    document.body.appendChild(m);
    return m;
  }
  function closePrises() { var m = $('prises-modal'); if (m) m.remove(); }

  function titreJour(jour) { return new Date(jour + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); }

  // Noter après coup, corriger l'heure ou ne garder qu'une partie des médicaments
  function ouvrirPrise(jour, moment) {
    var x = (lire('flora_prises')[jour] || {})[moment], base = ordonnance()[moment].slice(), pris = x ? x.m : base;
    if (x) x.m.forEach(function(y) { if (!base.some(function(z) { return z.n === y.n && z.d === y.d; })) base.push(y); });
    var m = fenetre(MOMENTS[moment].icone + ' ' + MOMENTS[moment].nom + ' · ' + titreJour(jour),
      '<label class="prises-label" for="prise-heure">Heure</label><input type="time" id="prise-heure" class="field" value="' + (x ? hhmm(x.t) : heureHabituelle(moment)) + '" />' +
      '<div class="prises-label">Pris</div>' + base.map(function(y, i) {
        var ok = pris.some(function(z) { return z.n === y.n && z.d === y.d; });
        return '<label class="prises-coche"><input type="checkbox" value="' + i + '"' + (ok ? ' checked' : '') + ' /> ' + h(y.n) + ' <b>' + h(y.d) + '</b></label>';
      }).join('') + '<p class="prises-erreur" id="prises-erreur" role="alert"></p>' +
      '<div class="quick-modal-actions">' + (x ? '<button type="button" class="quick-btn-cancel" data-prise="supprimer">Supprimer</button>' : '<button type="button" class="quick-btn-cancel" data-prise="fermer">Fermer</button>') +
      '<button type="button" class="quick-btn-save" data-prise="valider">Enregistrer</button></div>');
    m._prise = { jour: jour, moment: moment, base: base };
  }
  function valider() {
    var m = $('prises-modal'), p = m._prise, heure = $('prise-heure').value, err = $('prises-erreur');
    var meds = [].filter.call(m.querySelectorAll('input[type=checkbox]'), function(c) { return c.checked; }).map(function(c) { return p.base[+c.value]; });
    if (!heure) { err.textContent = 'Indique l\'heure.'; return; }
    if (!meds.length) { err.textContent = 'Coche au moins un médicament.'; return; }
    var ts = instant(p.jour, p.moment, heure);
    if (ts > Date.now() + 6e4) { err.textContent = 'Cette heure n\'est pas encore passée.'; return; }
    var e = plusProche(ts, p.jour, p.moment);
    if (e < ECART_MINI && !p.sur) {
      p.sur = true;
      err.textContent = 'Une autre prise est notée à moins de ' + (Math.floor(e) + 1) + ' h de celle-ci. Vérifie l\'heure, puis touche encore Enregistrer si c\'est bien ça.';
      return;
    }
    closePrises();
    noter(p.jour, p.moment, ts, meds);
    annulable = null;
    renderPrises();
  }

  function ouvrirHistorique() {
    var P = lire('flora_prises'), O = ordonnance(), html = '<p class="quick-modal-sub">Touche une case pour noter un oubli ou corriger l\'heure.</p><div class="prises-histo"><span></span><b>☀️ Matin</b><b>🌙 Soir</b>';
    var debut = Object.keys(P).sort()[0] || '9999';
    for (var i = 0; i < 14; i++) {
      var j = jourLogique(Date.now(), i);
      if (i > 2 && j < debut) break; // pas de cases vides d'avant le premier suivi
      var d = new Date(j + 'T12:00:00');
      html += '<span>' + h(i === 0 ? 'Aujourd\'hui' : i === 1 ? 'Hier' : d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })) + '</span>' + ['matin', 'soir'].map(function(m) {
        var x = P[j] && P[j][m];
        if (!x && !O[m].length) return '<span></span>';
        var partiel = x && x.m.length < O[m].length;
        return '<button type="button" class="' + (x ? 'faite' : '') + '" data-prise="case" data-moment="' + m + '" data-jour="' + j + '" aria-label="' + h(titreJour(j) + ', ' + MOMENTS[m].nom + ' : ' + (x ? 'pris à ' + joli(x.t) : 'non noté')) + '">' + (x ? (partiel ? '½ ' : '✓ ') + joli(x.t) : 'non noté') + '</button>';
      }).join('');
    }
    fenetre('💊 Mes prises', html + '</div>');
  }

  // ---------- ordonnance ----------
  function ligneMed(x) {
    return '<div class="prises-ligne"><input class="field" data-champ="n" maxlength="40" placeholder="Médicament" aria-label="Nom du médicament" autocomplete="off" value="' + h(x.n) + '" />' +
      '<input class="field" data-champ="d" maxlength="20" placeholder="Dose" aria-label="Dose" autocomplete="off" value="' + h(x.d) + '" />' +
      '<button type="button" data-prise="oter" aria-label="Enlever cette ligne">✕</button></div>';
  }
  function ouvrirOrdonnance() {
    var O = ordonnance();
    fenetre('📝 Mon ordonnance', '<p class="quick-modal-sub">Recopie les doses de ton ordonnance. Elles restent sur ce téléphone.</p>' + ['matin', 'soir'].map(function(m) {
      return '<div class="prises-label">' + MOMENTS[m].icone + ' ' + MOMENTS[m].nom + '</div><div class="prises-lignes" data-moment="' + m + '">' + (O[m].length ? O[m] : [{ n: '', d: '' }, { n: '', d: '' }]).map(ligneMed).join('') + '</div>' +
        '<button type="button" class="nuit-lien" data-prise="ligne" data-moment="' + m + '">+ Ajouter un médicament</button>';
    }).join('') + '<div id="prises-total" class="prises-total" role="status"></div><p class="prises-erreur" id="prises-erreur" role="alert"></p>' +
      '<div class="quick-modal-actions"><button type="button" class="quick-btn-cancel" data-prise="fermer">Annuler</button><button type="button" class="quick-btn-save" data-prise="garder">Enregistrer</button></div>');
    var m = $('prises-modal');
    m.addEventListener('input', function() { $('prises-erreur').textContent = ''; totaux(); });
    // Les noms du matin se recopient dans les lignes vides du soir
    m.addEventListener('change', function(e) {
      var z = e.target.closest('.prises-lignes[data-moment=matin]');
      if (!z || e.target.getAttribute('data-champ') !== 'n' || !e.target.value.trim()) return;
      var i = [].indexOf.call(z.children, e.target.parentNode), s = m.querySelector('.prises-lignes[data-moment=soir]'), l = s.children[i];
      if (l && !l.children[0].value && !l.children[1].value) l.children[0].value = e.target.value.trim();
    });
    totaux();
  }
  function saisie(moment) {
    return [].map.call(document.querySelectorAll('#prises-modal .prises-lignes[data-moment=' + moment + '] .prises-ligne'), function(l) {
      var d = l.children[1].value.trim().replace(/\s+/g, ' ');
      if (/^\d+([.,]\d+)?$/.test(d)) d += ' mg';
      return { n: l.children[0].value.trim().replace(/\s+/g, ' '), d: d };
    }).filter(function(x) { return x.n || x.d; });
  }
  function totaux() {
    var T = {}, z = $('prises-total');
    if (!z) return;
    saisie('matin').concat(saisie('soir')).forEach(function(x) {
      var q = x.d.match(/^(\d+(?:[.,]\d+)?)\s*mg/i), k = x.n.toLowerCase();
      if (!q || !x.n) return;
      if (!T[k]) T[k] = { n: x.n, q: 0 };
      T[k].q += parseFloat(q[1].replace(',', '.'));
    });
    var l = Object.keys(T).map(function(k) { return T[k]; });
    z.innerHTML = l.length ? '<b>Total par jour</b> : ' + l.map(function(x) { return h(x.n) + ' ' + String(Math.round(x.q * 100) / 100).replace('.', ',') + ' mg'; }).join(' · ') +
      l.map(function(x) {
        var p = PLAFONDS.filter(function(y) { return y[0].test(x.n); })[0];
        return p && x.q > p[1] ? '<p>⚠️ ' + h(x.n) + ' : la dose maximale habituelle est de ' + p[1] + ' mg par jour. Relis ton ordonnance et vérifie avec ton pharmacien.</p>' : '';
      }).join('') : '';
  }
  function garder() {
    var O = { matin: saisie('matin'), soir: saisie('soir') }, tout = O.matin.concat(O.soir), err = $('prises-erreur');
    if (!tout.length) { err.textContent = 'Écris au moins un médicament.'; return; }
    if (tout.some(function(x) { return !x.n || !x.d; })) { err.textContent = 'Il manque un nom ou une dose sur une ligne.'; return; }
    if (!ecrire('flora_ordonnance', O)) return;
    closePrises();
    question = null; annulable = null;
    renderPrises();
    showFloraDataToast('💊 Ordonnance enregistrée', 'Un clic suffit maintenant à chaque prise', 'success');
  }

  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-prise]');
    if (!b) return;
    var m = b.getAttribute('data-moment'), f = $('prises-modal'), q = question, z;
    switch (b.getAttribute('data-prise')) {
      case 'clic': clicMoment(m); break;
      case 'maintenant': if (!q) { renderPrises(); break; } question = null; maintenant(m, q.jour); break;
      case 'confirmer': if (!q) { renderPrises(); break; } noter(q.jour, m, Date.now(), ordonnance()[m]); break;
      case 'oubli': if (!q) { renderPrises(); break; } question = null; renderPrises(); ouvrirPrise(q.avant, m); break;
      case 'non': question = null; renderPrises(); break;
      case 'annuler': if (annulable) effacer(annulable.jour, annulable.moment); break;
      case 'modifier': z = annulable; if (!z) { renderPrises(); break; } annulable = null; renderPrises(); ouvrirPrise(z.jour, z.moment); break;
      case 'historique': ouvrirHistorique(); break;
      case 'case': ouvrirPrise(b.getAttribute('data-jour'), m); break;
      case 'ordonnance': ouvrirOrdonnance(); break;
      case 'ligne': z = f.querySelector('.prises-lignes[data-moment=' + m + ']'); z.insertAdjacentHTML('beforeend', ligneMed({ n: '', d: '' })); z.lastChild.children[0].focus(); break;
      case 'oter': b.parentNode.remove(); totaux(); break;
      case 'garder': garder(); break;
      case 'valider': valider(); break;
      case 'supprimer': closePrises(); effacer(f._prise.jour, f._prise.moment); break;
      case 'fermer': closePrises(); break;
    }
  });

  // Résumé d'un jour, pour l'historique du journal et le PDF du médecin
  window.prisesEnTexte = function(jour) {
    var J = lire('flora_prises')[jour] || {};
    return ['matin', 'soir'].filter(function(m) { return J[m]; }).map(function(m) { return MOMENTS[m].nom + ' ' + joli(J[m].t) + ' : ' + liste(J[m].m); }).join(' — ');
  };
  window.renderPrises = renderPrises;
  window.closePrises = closePrises;
  if ($('nuit-accueil')) renderPrises();
})();
