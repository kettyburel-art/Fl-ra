/* ================================================================
   FLŌRA — AJOUTER AU PLACARD EN SCANNANT LE CODE-BARRES
   - lecture : lecteur du téléphone s'il existe, sinon flora-zbar.js
   - nom du produit : Open Food Facts (base libre, licence ODbL) ;
     seul le numéro du code-barres est envoyé
   - les produits déjà scannés sont retenus sur l'appareil (flora_codes)
   À charger APRÈS app.js et flora-courses.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';

  var CAT_DIVERS = '🛒 Autres achats';
  var S = null; // session en cours : { flux, lecteur, pause, dernier, vus, ajoutes }

  function $(id) { return document.getElementById(id); }
  function h(s) { return escapeHtml(String(s == null ? '' : s)); }

  // ---------- codes retenus ----------
  function lireCodes() {
    try { return JSON.parse(localStorage.getItem('flora_codes') || '{}') || {}; } catch (e) { return {}; }
  }
  function retenir(code, nom, cat) {
    var c = lireCodes();
    c[code] = { n: nom, c: cat };
    try { localStorage.setItem('flora_codes', JSON.stringify(c)); } catch (e) {}
  }

  // Clé de contrôle des codes EAN-8, UPC-A et EAN-13
  function codeValide(code) {
    if (!/^(\d{8}|\d{12}|\d{13})$/.test(code)) return false;
    var somme = 0, n = code.length;
    for (var i = 0; i < n - 1; i++) somme += +code[i] * ((n - i) % 2 === 0 ? 3 : 1);
    return (10 - somme % 10) % 10 === +code[n - 1];
  }
  function normaliser(code) {
    code = String(code).replace(/\D/g, '');
    return code.length === 12 ? '0' + code : code;
  }

  // ---------- lecteurs ----------
  function chargerZbar() {
    if (window.zbarWasm) return Promise.resolve();
    return new Promise(function(ok, ko) {
      var s = document.createElement('script');
      s.src = 'flora-zbar.js';
      s.onload = function() { ok(); };
      s.onerror = function() { ko(new Error('lecteur')); };
      document.head.appendChild(s);
    });
  }
  var toile = null;
  function lireZbar(source, l, haut, recadrer) {
    // Bande centrale de l'image : moins de points à lire, donc plus rapide
    var sx = 0, sy = 0, sl = l, sh = haut;
    if (recadrer) { sl = l * 0.9; sh = haut * 0.5; sx = (l - sl) / 2; sy = (haut - sh) / 2; }
    var k = Math.min(1, (recadrer ? 1000 : 1600) / Math.max(sl, sh));
    if (!toile) toile = document.createElement('canvas');
    toile.width = Math.round(sl * k); toile.height = Math.round(sh * k);
    var c = toile.getContext('2d', { willReadFrequently: true });
    c.drawImage(source, sx, sy, sl, sh, 0, 0, toile.width, toile.height);
    return window.zbarWasm.scanImageData(c.getImageData(0, 0, toile.width, toile.height)).then(function(r) {
      return r.map(function(x) { return x.decode(); });
    });
  }
  function lecteurNatif() {
    if (!('BarcodeDetector' in window)) return Promise.resolve(null);
    return window.BarcodeDetector.getSupportedFormats().then(function(f) {
      if (f.indexOf('ean_13') < 0) return null;
      var d = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a'].filter(function(x) { return f.indexOf(x) >= 0; }) });
      return function(source) { return d.detect(source).then(function(r) { return r.map(function(x) { return x.rawValue; }); }); };
    }).catch(function() { return null; });
  }
  function lecteurSecours() {
    return chargerZbar().then(function() {
      return function(v) { return lireZbar(v, v.videoWidth, v.videoHeight, true); };
    });
  }

  // ---------- fenêtre ----------
  function openScan() {
    closeScan();
    S = { flux: null, lecteur: null, pause: false, dernier: '', vus: 0, vide: 0, traite: '', ajoutes: [] };
    var m = document.createElement('div');
    m.id = 'scan-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', 'Scanner un produit');
    m.innerHTML =
      '<div class="scan-haut"><strong>📷 Scanner un produit</strong><button type="button" class="scan-x" data-scan="fermer" aria-label="Fermer">✕</button></div>' +
      '<div class="scan-vue"><video id="scan-video" playsinline muted autoplay></video><div class="scan-cadre" aria-hidden="true"></div>' +
        '<button type="button" id="scan-lampe" class="scan-lampe" data-scan="lampe" aria-pressed="false" hidden>🔦 Lampe</button></div>' +
      '<div class="scan-bas"><p id="scan-etat" role="status" aria-live="polite">Ouverture de l\'appareil photo…</p>' +
        '<div id="scan-fiche"></div><div id="scan-idees"></div>' +
        '<div id="scan-autres"><form id="scan-form" class="scan-ligne"><input id="scan-code" class="field" inputmode="numeric" autocomplete="off" maxlength="16" placeholder="Ou tape les chiffres du code" aria-label="Chiffres du code-barres" /><button type="submit" class="btn-secondary">OK</button></form>' +
        '<label class="scan-photo">🖼️ Lire le code sur une photo<input type="file" id="scan-photo" accept="image/*" /></label></div>' +
        '<button type="button" class="btn-primary full-width" id="scan-fin" data-scan="fermer">Terminer</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', clic);
    $('scan-form').addEventListener('submit', function(e) {
      e.preventDefault();
      var c = normaliser($('scan-code').value);
      if (!codeValide(c)) { etat('Ce numéro n\'est pas complet ou contient une erreur. Vérifie les 8 ou 13 chiffres.'); return; }
      $('scan-code').blur();
      trouve(c);
    });
    $('scan-photo').addEventListener('change', function() { if (this.files[0]) lirePhoto(this.files[0]); this.value = ''; });
    demarrer(S);
  }

  function closeScan() {
    var m = $('scan-modal'), s = S;
    S = null;
    if (s && s.flux) s.flux.getTracks().forEach(function(t) { t.stop(); });
    if (m) m.remove();
    if (s && s.modif) {
      renderPlacard();
      var res = $('shopping-result'), liste = $('shopping-list-content');
      if (res && !res.classList.contains('hidden') && liste && liste.querySelector('.courses-periode')) generateShoppingList(true);
    }
  }

  function etat(t) { var e = $('scan-etat'); if (e) e.textContent = t; }

  function demarrer(s) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { sansCamera(''); return; }
    navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } }).then(function(flux) {
      if (S !== s) { flux.getTracks().forEach(function(t) { t.stop(); }); return; }
      s.flux = flux;
      var v = $('scan-video'), piste = flux.getVideoTracks()[0], cap = {};
      v.srcObject = flux;
      var p = v.play(); if (p && p.catch) p.catch(function() {});
      try { cap = piste.getCapabilities ? piste.getCapabilities() : {}; } catch (e) {}
      if (cap.torch) $('scan-lampe').hidden = false;
      if (cap.focusMode && cap.focusMode.indexOf('continuous') >= 0) piste.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(function() {});
      return lecteurNatif().then(function(l) { return l || lecteurSecours(); }).then(function(l) {
        if (S !== s) return;
        s.lecteur = l;
        etat('Place le code-barres dans le cadre.');
        boucle(s);
      }, function() { if (S === s) etat('Le lecteur n\'a pas pu se charger. Vérifie ta connexion ou tape les chiffres du code.'); });
    }).catch(function(e) { if (S === s) sansCamera(e && e.name); });
  }

  function sansCamera(nom) {
    var m = $('scan-modal');
    if (m) m.classList.add('scan-sans-camera');
    etat(nom === 'NotAllowedError' ? 'L\'appareil photo est bloqué. Autorise-le pour ce site dans les réglages du navigateur, ou utilise une des deux solutions ci-dessous.'
      : 'Pas d\'appareil photo disponible ici. Utilise une des deux solutions ci-dessous.');
  }

  function boucle(s) {
    if (S !== s) return;
    var v = $('scan-video');
    var suite = function() { setTimeout(function() { boucle(s); }, s.pause ? 300 : 110); };
    if (s.pause || !v || v.readyState < 2 || !v.videoWidth || document.hidden) { suite(); return; }
    s.lecteur(v).then(function(codes) {
      if (S !== s || s.pause) return;
      var c = codes.map(normaliser).filter(codeValide)[0];
      if (!c) {
        s.vus = 0;
        if (++s.vide > 8) s.traite = ''; // le produit a quitté le cadre : on peut le rescanner
        return;
      }
      s.vide = 0;
      if (c === s.traite) return;
      s.vus = c === s.dernier ? s.vus + 1 : 1;
      s.dernier = c;
      if (s.vus >= 2) { // deux lectures identiques : pas d'erreur de lecture
        if (navigator.vibrate) navigator.vibrate(60);
        trouve(c);
      }
    }).catch(function() {
      if (S !== s || s.secours) return;
      s.secours = true; // lecteur du téléphone en panne : on passe à celui de l'app
      return lecteurSecours().then(function(l) { s.lecteur = l; }, function() { etat('Lecture impossible. Tape les chiffres du code.'); });
    }).then(suite);
  }

  function lirePhoto(f) {
    var s = S, url = URL.createObjectURL(f), img = new Image();
    etat('Lecture de la photo…');
    img.onload = function() {
      chargerZbar().then(function() { return lireZbar(img, img.naturalWidth, img.naturalHeight, false); }).then(function(codes) {
        URL.revokeObjectURL(url);
        if (S !== s) return;
        var c = codes.map(normaliser).filter(codeValide)[0];
        if (c) trouve(c);
        else etat('Je ne vois pas de code lisible sur cette photo. Reprends-la de plus près, bien nette.');
      }).catch(function() { if (S === s) etat('Lecture impossible. Tape les chiffres du code.'); });
    };
    img.onerror = function() { URL.revokeObjectURL(url); etat('Cette image ne s\'ouvre pas.'); };
    img.src = url;
  }

  // ---------- nom du produit ----------
  function demander(url) {
    var stop = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function() { if (stop) stop.abort(); }, 8000);
    return fetch(url, stop ? { signal: stop.signal } : {}).then(function(r) {
      if (r.status === 404) return { product: null };
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function(j) { clearTimeout(t); return j; }, function(e) { clearTimeout(t); throw e; });
  }
  function chercher(code) {
    var q = code + '.json?lc=fr&fields=product_name,product_name_fr,generic_name_fr,brands,quantity,allergens_tags,image_front_small_url';
    return demander('https://world.openfoodfacts.org/api/v2/product/' + q)
      .catch(function() { return demander('https://world.openfoodfacts.org/api/v3/product/' + q); })
      .then(function(j) { return j && j.product ? j.product : null; });
  }
  // Les noms viennent d'une base ouverte : aucun caractère de code n'est gardé
  function texte(x) { return typeof x === 'string' ? x.replace(/<[^>]*>/g, ' ').replace(/&/g, ' et ').replace(/[<>"`\\]/g, '').replace(/\s+/g, ' ').trim() : ''; }
  function nomCourt(p) {
    var n = texte(p.product_name_fr) || texte(p.product_name) || texte(p.generic_name_fr);
    if (n && n.replace(/ et /g, ' ET ') === n.toUpperCase()) n = n.toLowerCase();
    if (n.length > 50) n = n.slice(0, 50).replace(/\s+\S*$/, '');
    return n.charAt(0).toUpperCase() + n.slice(1);
  }

  // Article du placard portant déjà ce nom → { nom, cat }
  function dansPlacard(nom, parProduit) {
    var cible = parProduit ? null : nom.toLowerCase(), res = null;
    loadPlacardCustom();
    Object.keys(PLACARD_CATEGORIES).concat(Object.keys(floraPlacardCustom)).forEach(function(cat) {
      (PLACARD_CATEGORIES[cat] || []).concat(floraPlacardCustom[cat] || []).forEach(function(it) {
        if (res) return;
        if (parProduit ? coursesProduit(it).nom === nom : it.toLowerCase() === cible) res = { nom: it, cat: cat };
      });
    });
    return res;
  }

  function trouve(code) {
    var s = S;
    if (!s) return;
    s.pause = true; s.traite = code; s.vus = 0;
    var connu = lireCodes()[code];
    if (connu) { fiche(code, { nom: connu.n, cat: connu.c, connu: true }); return; }
    etat('Recherche du produit…');
    if ($('scan-autres')) $('scan-autres').hidden = true;
    chercher(code).then(function(p) {
      if (S !== s || s.traite !== code) return;
      var nom = p ? nomCourt(p) : '';
      fiche(code, { nom: nom, marque: p ? texte(p.brands).split(',')[0] : '', quantite: p ? texte(p.quantity) : '', image: p && typeof p.image_front_small_url === 'string' ? p.image_front_small_url : '', allergenes: p && Array.isArray(p.allergens_tags) ? p.allergens_tags : [], inconnu: !nom });
    }, function() {
      if (S === s && s.traite === code) fiche(code, { nom: '', panne: true });
    });
  }

  function fiche(code, p) {
    var m = $('scan-modal'), z = $('scan-fiche');
    if (!m || !z) return;
    m.classList.add('scan-avec-fiche');
    $('scan-autres').hidden = true;
    S.fiche = { code: code };
    montrerIdees('');
    var deja = p.nom && dansPlacard(p.nom);
    if (deja && placardItems[deja.nom]) {
      S.fiche.nom = deja.nom;
      etat('Déjà dans ton placard');
      z.innerHTML = '<div class="scan-produit"><div><strong>' + h(deja.nom) + '</strong></div></div>' +
        '<div class="scan-boutons"><button type="button" class="btn-secondary" data-scan="fini">Je l\'ai fini, retirer</button><button type="button" class="btn-primary" data-scan="suivant">Produit suivant</button></div>';
      montrerIdees(deja.nom);
      return;
    }
    etat(p.panne ? 'Pas de réponse d\'Internet. Écris le nom : je le retiendrai pour ce code.'
      : p.inconnu ? 'Produit absent de la base. Écris le nom : je le retiendrai pour ce code.'
      : 'Produit trouvé. Tu peux corriger le nom.');
    var c = p.nom ? coursesProduit(p.nom) : null, simple = c && c.rayon !== 'autre' && c.nom.toLowerCase() !== p.nom.toLowerCase() ? c.nom : '';
    var officiel = c && c.rayon !== 'autre' ? dansPlacard(c.nom, true) : null;
    var cat = (deja && deja.cat) || (p.cat && PLACARD_CATEGORIES[p.cat] ? p.cat : '') || (officiel && officiel.cat) || CAT_DIVERS;
    var cats = Object.keys(PLACARD_CATEGORIES);
    if (cats.indexOf(CAT_DIVERS) < 0) cats.push(CAT_DIVERS);
    var alerte = [], al = (p.allergenes || []).join(' ');
    if (profile.sansGluten && /gluten/.test(al)) alerte.push('gluten');
    if (profile.sansLactose && /milk/.test(al)) alerte.push('lait');
    var img = /^https:\/\/[\w.-]*openfoodfacts\.org\//.test(p.image || '') ? '<img src="' + h(p.image) + '" alt="" referrerpolicy="no-referrer" />' : '';
    z.innerHTML =
      (img || p.marque || p.quantite ? '<div class="scan-produit">' + img + '<div>' + (p.marque ? '<strong>' + h(p.marque) + '</strong>' : '') + (p.quantite ? '<span>' + h(p.quantite) + '</span>' : '') + '</div></div>' : '') +
      (alerte.length ? '<p class="scan-alerte">⚠️ Contient : ' + alerte.join(' et ') + '. Vérifie l\'étiquette.</p>' : '') +
      '<label for="scan-nom">Nom dans le placard</label><input id="scan-nom" class="field" maxlength="50" autocomplete="off" value="' + h(p.nom) + '" />' +
      (simple ? '<button type="button" class="scan-simple" data-scan="simple" data-nom="' + h(simple) + '">Noter simplement « ' + h(simple) + ' »</button>' : '') +
      '<label for="scan-cat">Catégorie</label><select id="scan-cat" class="field">' + cats.map(function(x) { return '<option value="' + h(x) + '"' + (x === cat ? ' selected' : '') + '>' + h(x) + '</option>'; }).join('') + '</select>' +
      '<div class="scan-boutons"><button type="button" class="btn-secondary" data-scan="suivant">Passer</button><button type="button" class="btn-primary" data-scan="ajouter">+ Ajouter</button></div>';
    var i = $('scan-nom');
    i.addEventListener('keydown', function(e) { if (e.key === 'Enter') { e.preventDefault(); ajouter(); } });
    if (!p.nom) i.focus();
  }

  function ajouter() {
    var nom = texte($('scan-nom').value), cat = $('scan-cat').value;
    if (!nom) { etat('Écris d\'abord le nom du produit.'); $('scan-nom').focus(); return; }
    var deja = dansPlacard(nom);
    if (deja) { nom = deja.nom; cat = deja.cat; }
    else {
      if (!PLACARD_CATEGORIES[cat]) PLACARD_CATEGORIES[cat] = [];
      if (!floraPlacardCustom[cat]) floraPlacardCustom[cat] = [];
      floraPlacardCustom[cat].push(nom);
      savePlacardCustom();
    }
    placardItems[nom] = true;
    S.modif = true;
    saveState();
    retenir(S.fiche.code, nom, cat);
    if (S.ajoutes.indexOf(nom) < 0) S.ajoutes.push(nom);
    suivant('✓ ' + nom + ' ajouté. Au suivant !');
    montrerIdees(nom);
  }

  // Recettes créées avec le produit (flora-idees.js)
  function montrerIdees(nom) {
    var z = $('scan-idees');
    if (z) z.innerHTML = nom && window.floraIdees ? floraIdees.pourScan(nom) : '';
  }

  function suivant(message) {
    var s = S, m = $('scan-modal');
    if (!s || !m) return;
    m.classList.remove('scan-avec-fiche');
    $('scan-fiche').innerHTML = '';
    montrerIdees('');
    $('scan-autres').hidden = false;
    $('scan-code').value = '';
    s.dernier = ''; s.vus = 0; s.vide = 0; s.pause = false;
    etat(message || (s.flux ? 'Place le code-barres dans le cadre.' : 'Produit suivant : tape son code ou choisis une photo.'));
    var n = s.ajoutes.length;
    $('scan-fin').textContent = n ? 'Terminer (' + n + ' produit' + (n > 1 ? 's' : '') + ')' : 'Terminer';
  }

  function clic(e) {
    var b = e.target.closest('[data-scan]');
    if (!b || !S) return;
    switch (b.getAttribute('data-scan')) {
      case 'fermer': closeScan(); break;
      case 'suivant': suivant(); break;
      case 'ajouter': ajouter(); break;
      case 'simple': $('scan-nom').value = b.getAttribute('data-nom'); b.remove(); break;
      case 'fini':
        placardItems[S.fiche.nom] = false;
        S.modif = true;
        saveState();
        S.ajoutes = S.ajoutes.filter(function(x) { return x !== S.fiche.nom; });
        suivant(S.fiche.nom + ' retiré du placard.');
        break;
      case 'lampe':
        var on = b.getAttribute('aria-pressed') !== 'true';
        S.flux.getVideoTracks()[0].applyConstraints({ advanced: [{ torch: on }] }).then(function() { b.setAttribute('aria-pressed', on); }, function() { b.hidden = true; });
        break;
    }
  }
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && S) closeScan(); });

  window.openScan = openScan;
  window.closeScan = closeScan;
  window._scanCodeValide = codeValide;
})();
