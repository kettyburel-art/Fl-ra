/* ================================================================
   FLŌRA — MON SUIVI COMPLET
   Réunit au même endroit : nuits et journal, douleurs, crises, prises,
   arrêts de travail, rendez-vous et examens. Même contenu à l'écran
   (Journal → Historique) et dans le PDF.
   - flora_sante : { 'AAAA-MM-JJ': [{ t, h, x }] }
     t = rdv | kine | examen | crise | info · h = heure (facultative) · x = texte
   Aucune donnée personnelle dans ce fichier public.
   À charger APRÈS app.js, flora-prises.js et flora-travail.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';

  var TYPES = { crise: ['⚡', 'Crise ou douleurs'], rdv: ['📅', 'Rendez-vous'], examen: ['🔬', 'Examen ou analyse'], kine: ['🦵', 'Kiné'], info: ['📝', 'À retenir'] };
  var FILTRES = [['tout', 'Tout'], ['nuit', '🌙 Nuits'], ['douleur', '⚡ Douleurs'], ['arret', '🩺 Arrêts'], ['rdv', '📅 Rendez-vous']];
  var MOODS = { epuisee: ['😫', 'épuisée'], fatiguee: ['😔', 'fatiguée'], correcte: ['😐', 'correcte'], bien: ['🙂', 'bien'], reposee: ['😊', 'reposée'], excellente: ['🤩', 'excellente'] };
  var filtre = 'tout';

  function $(id) { return document.getElementById(id); }
  function h(x) { return escapeHtml(String(x == null ? '' : x)); }
  function s(n) { return n > 1 ? 's' : ''; }
  function nb(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
  function jour(k) { return new Date(k + 'T12:00:00'); }
  function clair(k) { return jour(k).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function court(k) { return jour(k).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function heure(x) { return x ? x.replace(/^0/, '').replace(':', ' h ') : ''; }
  function duree(min) { var a = Math.floor(min / 60), b = Math.round(min % 60); return a + ' h' + (b ? ' ' + ('0' + b).slice(-2) : ''); }

  function lire() {
    try { var v = JSON.parse(localStorage.getItem('flora_sante') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }
  }
  function ecrire(v) {
    try { localStorage.setItem('flora_sante', JSON.stringify(v)); return true; }
    catch (e) { showFloraDataToast('⚠️ Non enregistré', 'La mémoire du téléphone est pleine', 'error'); return false; }
  }
  function cle(e) { return (e.h || '') + '|' + (e.t || '') + '|' + (e.x || ''); }
  // Import : ajoute sans effacer et sans doubler
  window.santeFusion = function(a, b) {
    var R = {};
    [a, b].forEach(function(S) {
      Object.keys(S || {}).forEach(function(k) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !Array.isArray(S[k])) return;
        S[k].forEach(function(e) {
          if (!e || !e.x) return;
          R[k] = R[k] || [];
          if (!R[k].some(function(y) { return cle(y) === cle(e); })) R[k].push(e);
        });
      });
    });
    return R;
  };

  // ---------- tout réunir, jour par jour ----------
  function suivi() {
    var J = {}, S = lire(), P = {};
    function a(k) { return J[k] || (J[k] = { k: k, sante: [], dol: [], arret: null }); }
    Object.keys(journal || {}).forEach(function(k) { a(k).j = journal[k]; });
    Object.keys(S).forEach(function(k) { a(k).sante = S[k].slice().sort(function(x, y) { return (x.h || '').localeCompare(y.h || ''); }); });
    try { P = JSON.parse(localStorage.getItem('flora_prises') || '{}') || {}; } catch (e) {}
    Object.keys(P).forEach(function(k) { var t = typeof prisesEnTexte === 'function' ? prisesEnTexte(k) : ''; if (t) a(k).prises = t; });
    (typeof loadDouleurs === 'function' ? loadDouleurs() : []).forEach(function(d) {
      var q = new Date(d.date);
      if (!isNaN(q)) a(dateKey(q)).dol.push(d);
    });
    (typeof travailArrets === 'function' ? travailArrets() : []).forEach(function(p) { a(p.du).arret = p; });
    return J;
  }
  function est(d, f) {
    if (f === 'tout') return true;
    if (f === 'nuit') return !!d.j && !d.j.sommeilNonNote;
    if (f === 'arret') return !!d.arret;
    if (f === 'rdv') return d.sante.some(function(e) { return e.t !== 'crise' && e.t !== 'info'; });
    return d.dol.length > 0 || d.sante.some(function(e) { return e.t === 'crise'; }) || (!!d.j && douleurMoyenne(d.j) > 0);
  }
  function etoiles(e) { var q = e.qualite2 || e.qualite || 0; return q ? '★'.repeat(q) + '☆'.repeat(Math.max(0, 5 - q)) : ''; }
  function sommeilTexte(e) {
    var m = sommeilNote(e);
    if (typeof m !== 'number') return '';
    return m ? (e.sommeilApprox ? '≈ ' : '') + duree(m) : 'pas dormi';
  }
  function douleursTexte(e) {
    var D = e.douleurs || {}, t = [['reveil', 'réveil'], ['jour', 'journée'], ['nuit', 'nuit']].filter(function(x) { return typeof D[x[0]] === 'number'; }).map(function(x) { return x[1] + '\u00a0' + D[x[0]]; });
    return t.length ? t.join(' · ') : (typeof e.douleur === 'number' ? String(e.douleur) : '');
  }
  function dolTexte(d) {
    return new Date(d.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace(':', ' h ') + (typeof d.eva === 'number' ? ' : ' + d.eva + '/10' : '') +
      [d.meds, d.action, d.notes].filter(function(x) { return x && typeof x === 'string'; }).map(function(x) { return ', ' + x; }).join('');
  }
  function symptomes(e) { return (e.symptomes && e.symptomes.length ? e.symptomes : e.symptoms) || []; }

  // ---------- Journal → Historique ----------
  function carte(d, auj) {
    var e = d.j, l = '', p = [];
    function puce(x) { p.push('<span class="hist-stat">' + x + '</span>'); }
    if (typeof travailEtiquette === 'function' && !d.arret && (e || d.dol.length) && travailEtiquette(d.k)) puce(h(travailEtiquette(d.k)));
    if (window.floraPas && floraPas.texte(d.k)) puce(floraPas.texte(d.k));
    if (e) {
      var so = sommeilTexte(e), dl = douleursTexte(e);
      if (so) puce('🌙 ' + h(so) + ' ' + etoiles(e));
      if (e.mood && MOODS[e.mood]) puce(MOODS[e.mood][0] + ' ' + MOODS[e.mood][1]);
      if (dl) puce('💢 ' + h(dl));
      if (symptomes(e).length) puce('🔹 ' + h(symptomes(e).join(', ')));
    }
    d.dol.forEach(function(x) { l += '<p>💢 ' + h(dolTexte(x)) + '</p>'; });
    if (d.arret) l += '<p>🩺 <b>Arrêt de travail</b> : ' + (d.arret.n > 1 ? 'jusqu\'au ' + h(court(d.arret.au)) + ' (' + d.arret.n + ' jours)' : '1 jour') + '</p>';
    d.sante.forEach(function(x, i) {
      var T = TYPES[x.t] || TYPES.info;
      l += '<div class="suivi-ligne"><p>' + T[0] + ' ' + (x.h ? '<b>' + h(heure(x.h)) + '</b> ' : '') + h(x.x) + '</p><button type="button" data-suivi="effacer" data-jour="' + d.k + '" data-i="' + i + '" aria-label="Effacer : ' + h(x.x.slice(0, 60)) + '">✕</button></div>';
    });
    if (e && nuitEnTexte(e)) l += '<p>' + h(nuitEnTexte(e)) + '</p>';
    if (d.prises) l += '<p>💊 ' + h(d.prises) + '</p>';
    if (e && (e.notes2 || e.notes)) l += '<p><i>' + h(e.notes2 || e.notes) + '</i></p>';
    return '<div class="hist-entry' + (d.k > auj ? ' suivi-avenir' : '') + '"><div class="hist-date">' + h(clair(d.k)) + (d.k > auj ? ' · à venir' : '') + '</div>' + (p.length ? '<div class="hist-stats">' + p.join('') + '</div>' : '') + (l ? '<div class="suivi-corps">' + l + '</div>' : '') + '</div>';
  }
  window.renderHistorique = function() {
    var z = $('historique-list');
    if (!z) return;
    var J = suivi(), auj = dateKey(new Date()), K = Object.keys(J).filter(function(k) { return est(J[k], filtre); }).sort().reverse();
    var t = '<div class="suivi-outils"><label class="btn-primary">📥 Importer<input type="file" accept=".json,application/json" onchange="importFloraData(this)"></label>' +
      '<button type="button" class="btn-primary" onclick="exportFloraData()">💾 Sauvegarder</button></div>' +
      '<button type="button" class="btn-secondary full-width suivi-ajout" data-suivi="ajouter">➕ Ajouter une crise, un rendez-vous…</button>' +
      '<div class="suivi-filtres" role="group" aria-label="Filtrer le suivi">' + FILTRES.map(function(f) {
        return '<button type="button" data-suivi="filtre" data-f="' + f[0] + '" class="' + (f[0] === filtre ? 'active' : '') + '" aria-pressed="' + (f[0] === filtre) + '">' + f[1] + '</button>';
      }).join('') + '</div>';
    if (!K.length) t += '<div class="empty-state">' + svgEmptyJournal() + '<div class="empty-state-title">Rien ici pour l\'instant</div><div class="empty-state-text">Ce que tu notes apparaîtra ici, classé par date.</div></div>';
    var mois = '';
    K.forEach(function(k) {
      if (k.slice(0, 7) !== mois) { mois = k.slice(0, 7); t += '<h3 class="suivi-mois">' + h(jour(k).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) + '</h3>'; }
      t += carte(J[k], auj);
    });
    z.innerHTML = t;
  };

  // ---------- fenêtres ----------
  function fermer() { var m = $('suivi-modal'); if (m) m.remove(); }
  function fenetre(titre, corps) {
    fermer();
    var m = document.createElement('div');
    m.id = 'suivi-modal';
    m.className = 'quick-modal-overlay';
    m.innerHTML = '<div class="quick-modal" role="dialog" aria-modal="true" aria-label="' + h(titre) + '"><div class="quick-modal-header"><div class="quick-modal-title">' + h(titre) + '</div>' +
      '<button type="button" class="quick-modal-close" data-suivi="fermer" aria-label="Fermer">✕</button></div>' + corps + '</div>';
    m.addEventListener('click', function(e) { if (e.target === m) fermer(); });
    document.body.appendChild(m);
  }
  function ajouter() {
    fenetre('Ajouter au suivi', '<label class="prises-label" for="suivi-type">C\'est</label><select id="suivi-type" class="field">' + Object.keys(TYPES).map(function(t) { return '<option value="' + t + '">' + TYPES[t][0] + ' ' + TYPES[t][1] + '</option>'; }).join('') + '</select>' +
      '<label class="prises-label" for="suivi-date">Le</label><input type="date" id="suivi-date" class="field" value="' + dateKey(new Date()) + '" />' +
      '<label class="prises-label" for="suivi-heure">À (facultatif)</label><input type="time" id="suivi-heure" class="field" />' +
      '<label class="prises-label" for="suivi-texte">En quelques mots</label><textarea id="suivi-texte" class="field" rows="3" maxlength="600"></textarea>' +
      '<p class="prises-erreur" id="suivi-erreur" role="alert"></p><div class="quick-modal-actions"><button type="button" class="quick-btn-cancel" data-suivi="fermer">Annuler</button><button type="button" class="quick-btn-save" data-suivi="garder">Enregistrer</button></div>');
  }
  function garder() {
    var k = $('suivi-date').value, x = $('suivi-texte').value.trim(), err = $('suivi-erreur'), S = lire();
    if (!k) { err.textContent = 'Indique la date.'; return; }
    if (!x) { err.textContent = 'Écris quelques mots.'; return; }
    (S[k] = S[k] || []).push({ t: $('suivi-type').value, h: $('suivi-heure').value, x: x });
    if (!ecrire(S)) return;
    filtre = 'tout';
    fermer(); renderHistorique();
    showFloraDataToast('✅ Ajouté à ton suivi', h(clair(k)), 'success');
  }
  function effacer(k, i) {
    var S = lire();
    if (!S[k] || !S[k][i] || !confirm('Effacer cette ligne ?\n\n' + S[k][i].x)) return;
    S[k].splice(i, 1);
    if (!S[k].length) delete S[k];
    ecrire(S); renderHistorique();
  }

  // ---------- PDF ----------
  window.exportJournalPDF = function() {
    if (!Object.keys(suivi()).length && !(window.floraPas && floraPas.tuile('0000'))) { alert('Rien à exporter pour l\'instant.'); return; }
    fenetre('Mon suivi en PDF', '<p class="travail-legende" style="margin:0 0 12px;">Nuits, douleurs, crises, médicaments, arrêts et rendez-vous. Quelle période ?</p><div class="prises-choix">' +
      [['tout', 'Depuis le début'], ['an', 'Cette année'], ['trois', 'Les 3 derniers mois'], ['mois', 'Ce mois-ci']].map(function(x, i) {
        return '<button type="button" class="' + (i ? 'btn-secondary' : 'btn-primary') + ' full-width" data-suivi="pdf" data-f="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div>');
  };
  window.suiviDocument = function(periode) {
    var J = suivi(), a = new Date(), auj = dateKey(a), min = '0000';
    if (periode === 'an') min = a.getFullYear() + '-01-01';
    if (periode === 'mois') min = auj.slice(0, 8) + '01';
    if (periode === 'trois') min = dateKey(new Date(a.getFullYear(), a.getMonth() - 2, 1));
    var K = Object.keys(J).sort().filter(function(k) { return k >= min; }), passes = K.filter(function(k) { return k <= auj; });
    var D = passes.filter(function(k) { var d = J[k]; return d.j || d.dol.length || d.prises || d.sante.some(function(e) { return e.t === 'crise'; }); });

    // Moyennes : uniquement ce qui a été noté, avec le nombre de jours
    var so = [], dl = [], ja = 0;
    D.forEach(function(k) {
      var e = J[k].j, v = [];
      if (e) {
        if (!e.sommeilApprox && typeof sommeilNote(e) === 'number') so.push(sommeilNote(e));
        if (typeof douleurMoyenne(e) === 'number') v.push(douleurMoyenne(e));
      }
      J[k].dol.forEach(function(x) { if (typeof x.eva === 'number') v.push(x.eva); });
      if (v.length) dl.push(moy(v));
    });
    function moy(t) { return t.reduce(function(p, q) { return p + q; }, 0) / t.length; }
    var A = (typeof travailArrets === 'function' ? travailArrets() : []).filter(function(p) { return p.au >= min && p.du <= auj; }).reverse();
    A.forEach(function(p) { ja += p.n; });
    function parAn(L) {
      var Y = {};
      L.forEach(function(p) { Y[p.du.slice(0, 4)] = (Y[p.du.slice(0, 4)] || 0) + p.n; });
      return Object.keys(Y).sort().reverse().map(function(y) { return y + ' : ' + Y[y] + ' jour' + s(Y[y]); }).join(' · ');
    }
    function tuile(v, t, n) { return '<div class="t"><b>' + v + '</b>' + t + '<small>' + n + '</small></div>'; }

    var o = '';
    try { o = JSON.parse(localStorage.getItem('flora_ordonnance') || '{}') || {}; } catch (e) { o = {}; }
    function ligneOrdo(m) { return Array.isArray(o[m]) && o[m].length ? (m === 'matin' ? 'Matin : ' : 'Soir : ') + o[m].map(function(x) { return h(x.n + (x.d ? ' ' + x.d : '')); }).join(', ') : ''; }
    var ordo = [ligneOrdo('matin'), ligneOrdo('soir')].filter(Boolean).join(' · ');

    var pas = window.floraPas ? floraPas.tuile(min) : null;
    var nom = (typeof profile !== 'undefined' && profile && profile.name) || '';
    var H = '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Suivi santé' + (nom ? ' — ' + h(nom) : '') + '</title><style>' +
      '*{box-sizing:border-box}body{font:14px/1.45 Georgia,serif;color:#1e2d26;background:#fff;margin:0;padding:24px;max-width:1000px}h1{font-size:24px;color:#2d4a3e;margin:0 0 2px}h2{font-size:17px;color:#2d4a3e;margin:24px 0 8px;break-after:avoid}' +
      '.g{color:#5d6f66;margin:0 0 14px}.ts{display:flex;gap:10px;flex-wrap:wrap}.t{flex:1;min-width:120px;background:#f7f3ee;border-radius:10px;padding:10px;text-align:center}.t b{display:block;font-size:20px;color:#2d4a3e}.t small{display:block;color:#5d6f66}' +
      'table{width:100%;border-collapse:collapse;font-size:12.5px}th{background:#2d4a3e;color:#fff;text-align:left;padding:7px 6px}td{padding:7px 6px;border-bottom:1px solid #ddd8cc;vertical-align:top}tr{break-inside:avoid}thead{display:table-header-group}td:first-child{white-space:nowrap;font-weight:bold;color:#2d4a3e}td small{color:#5d6f66;font-weight:normal}' +
      'ul{margin:0;padding-left:18px}.d{width:130px}.c{background:#fdf1ea}.p{position:fixed;right:12px;bottom:12px;padding:14px 18px;background:#3d6b58;color:#fff;border:0;border-radius:10px;font:16px Georgia,serif}@page{size:A4 landscape;margin:12mm}@media print{body{padding:0;max-width:none}.p{display:none}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style></head><body>' +
      '<button class="p" onclick="window.print()">🖨️ Imprimer ou enregistrer en PDF</button>' +
      '<h1>Suivi santé' + (nom ? ' — ' + h(nom) : '') + '</h1><p class="g">' + (K.length ? 'Du ' + court(K[0]) + ' au ' + court(auj) + ' · ' : '') + 'édité le ' + a.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '</p>' +
      '<div class="ts">' + tuile(so.length ? duree(moy(so)) : '—', 'Sommeil moyen', 'sur ' + so.length + ' nuit' + s(so.length) + ' notée' + s(so.length)) + tuile(dl.length ? nb(moy(dl)) + '/10' : '—', 'Douleur moyenne', 'sur ' + dl.length + ' jour' + s(dl.length) + ' noté' + s(dl.length)) + tuile(ja, 'Jours d\'arrêt', A.length + ' arrêt' + s(A.length)) + (pas ? tuile(pas.v, 'Pas par jour', 'sur ' + pas.n + ' jour' + s(pas.n) + ' noté' + s(pas.n)) : '') + '</div>' +
      (ordo ? '<h2>Traitement en cours</h2><p style="margin:0">' + ordo + '</p>' : '');

    if (A.length) H += '<h2>Arrêts de travail</h2><p style="margin:0 0 6px">' + parAn(A) + '</p><ul>' + A.map(function(p) { return '<li>' + (p.n > 1 ? 'Du ' + court(p.du) + ' au ' + court(p.au) + ' : ' + p.n + ' jours' : 'Le ' + court(p.du) + ' : 1 jour') + '</li>'; }).join('') + '</ul>';

    if (D.length) H += '<h2>Douleurs, crises et nuits</h2><table><thead><tr><th>Date</th><th>Sommeil</th><th class="d">Douleur sur 10</th><th>Ce qui a été noté</th></tr></thead><tbody>' + D.map(function(k) {
      var d = J[k], e = d.j || {}, crise = d.sante.filter(function(x) { return x.t === 'crise'; });
      var so2 = d.j ? sommeilTexte(e) : '', lev = typeof e.levers2 === 'number' ? e.levers2 : (e.levers || 0), C = [];
      crise.forEach(function(x) { C.push('<b>' + (x.h ? h(heure(x.h)) + ' : ' : '') + '</b>' + h(x.x)); });
      if (e.mood && MOODS[e.mood]) C.push('Humeur : ' + MOODS[e.mood][1]);
      if (symptomes(e).length) C.push('Symptômes : ' + h(symptomes(e).join(', ')));
      if (nuitEnTexte(e)) C.push(h(nuitEnTexte(e)));
      if (e.notes2 || e.notes) C.push(h(e.notes2 || e.notes));
      if (d.prises) C.push('Médicaments : ' + h(d.prises));
      if ((e.meds2 || e.meds || []).length) C.push('Autres prises : ' + h((e.meds2 || e.meds).join(', ')));
      var dt = [d.j ? douleursTexte(e) : ''].concat(d.dol.map(dolTexte)).filter(Boolean).map(h).join('<br>');
      return '<tr' + (crise.length ? ' class="c"' : '') + '><td>' + jour(k).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) + (typeof travailEtiquette === 'function' && travailEtiquette(k).indexOf('Arrêt') >= 0 ? '<br><small>en arrêt</small>' : '') + '</td>' +
        '<td>' + (so2 || '—') + (lev ? '<br><small>' + lev + ' lever' + s(lev) + '</small>' : '') + (etoiles(e) ? '<br><small>qualité ' + (e.qualite2 || e.qualite) + '/5</small>' : '') + '</td><td>' + (dt.replace(/ · /g, '<br>') || '—') + '</td><td>' + C.join('<br>') + '</td></tr>';
    }).join('') + '</tbody></table>';

    if (pas) H += floraPas.tableau(min);

    var R = [], Q = {}, V = [];
    K.forEach(function(k) {
      J[k].sante.forEach(function(x) {
        if (x.t === 'crise') return;
        if (k > auj) { V.push([k, x]); return; }
        if (x.t === 'kine') { var q = Q[x.x] = Q[x.x] || { du: k, n: 0 }; q.n++; q.au = k; return; }
        R.push([k, x]);
      });
    });
    function lignes(L) { return '<table><tbody>' + L.map(function(l) { return '<tr><td style="width:150px">' + court(l[0]) + (l[1].h ? '<br><small>' + h(heure(l[1].h)) + '</small>' : '') + '</td><td>' + h(l[1].x) + '</td></tr>'; }).join('') + '</tbody></table>'; }
    if (V.length) H += '<h2>Rendez-vous à venir</h2>' + lignes(V);
    if (R.length) H += '<h2>Rendez-vous, examens et décisions</h2>' + lignes(R);
    if (Object.keys(Q).length) H += '<h2>Kinésithérapie (rendez-vous inscrits à l\'agenda)</h2><ul>' + Object.keys(Q).map(function(x) { return '<li>' + h(x) + ' : ' + Q[x].n + ' rendez-vous, du ' + court(Q[x].du) + ' au ' + court(Q[x].au) + '</li>'; }).join('') + '</ul>';
    H += '<p class="g" style="margin-top:20px">— : non noté. ≈ : horaires incomplets, nuit non comptée dans la moyenne. Seuls les jours notés ou retrouvés apparaissent : un jour absent n\'est pas un jour sans douleur.</p></body></html>';
    return H;
  };
  function pdf(periode) {
    var url = URL.createObjectURL(new Blob([suiviDocument(periode)], { type: 'text/html;charset=utf-8' }));
    fermer();
    if (!window.open(url, '_blank')) {
      var a = document.createElement('a');
      a.href = url; a.download = 'mon-suivi-' + dateKey(new Date()) + '.html'; a.click();
    }
    setTimeout(function() { URL.revokeObjectURL(url); }, 60000);
  }

  document.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('[data-suivi]');
    if (!b) return;
    switch (b.getAttribute('data-suivi')) {
      case 'filtre': filtre = b.getAttribute('data-f'); renderHistorique(); break;
      case 'ajouter': ajouter(); break;
      case 'garder': garder(); break;
      case 'effacer': effacer(b.getAttribute('data-jour'), +b.getAttribute('data-i')); break;
      case 'pdf': pdf(b.getAttribute('data-f')); break;
      case 'fermer': fermer(); break;
    }
  });
  window.closeSuivi = fermer;
})();
