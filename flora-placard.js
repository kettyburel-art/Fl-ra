/* ================================================================
   FLŌRA — MON PLACARD EN ÉTAGÈRES
   Les produits de la maison sur l'étagère, les rayons repliés dessous.
   Mêmes données qu'avant (flora_placard, flora_placard_custom), écrites
   par les fonctions d'app.js. Sans ce fichier, l'ancienne page s'affiche.
   À charger APRÈS app.js. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  var page = document.getElementById('page-placard');
  if (!page || typeof renderPlacard !== 'function' || typeof floraIcone !== 'function') return;
  var budget = page.querySelector('.budget-presets'), resultat = document.getElementById('shopping-result');
  budget = budget && budget.closest('.journal-block');
  if (!budget || !resultat) return;

  var AUTRES = 'Autres produits';
  var ouvert = '', toutVoir = false, cherche = '';

  function $(id) { return document.getElementById(id); }
  function s(n) { return n > 1 ? 's' : ''; }
  function simple(t) { return String(t).toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function sansEmoji(c) { return c.replace(/^[^A-Za-zÀ-ÿ0-9]+/, '') || c; }
  function chezMoi() { return Object.keys(placardItems).filter(function(k) { return placardItems[k]; }); }
  function trait(d, l) { return '<svg class="pl-trait" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/>' + (l || '') + '</svg>'; }

  // ---------- les contenants ----------
  var FORMES = [
    [/conserves/, 'conserve'], [/huiles|laits/, 'bouteille'], [/legumes frais|fruits frais|herbes fraiches|germees/, 'panier'], [/animales|surgeles/, 'boite']
  ];
  // Couleur du contenu : premier mot reconnu, sinon une teinte douce
  var TEINTES = [
    [/^(lait|yaourt|creme)\b/, '#f8efda'],
    [/saumon|crevette|truite|corail/, '#eb9c80'], [/thon|sardine|maquereau|hareng|anchois|cabillaud|daurade|moule|poulpe/, '#a3b8c4'], [/oeuf|poulet|dinde/, '#f0cda6'], [/boeuf|steak|haricots? rouge|betterave/, '#a8503f'],
    [/epinard|kale|brocoli|courgette|haricots? vert|petits pois|persil|basilic|menthe|coriandre|aneth|ciboulette|herbe|lentilles? vert|germe|edamame|avocat|citron vert|olive|cornichon|capre|the vert|pistache|poireau|thym|romarin|origan|courge|matcha/, '#93b566'],
    [/tomate|fraise|framboise|poivron rouge|grenade|cranberr|paprika|piment|rooibos|fruits rouges/, '#d9775c'], [/carotte|patate|abricot|mangue|orange|peche|butternut|potimarron/, '#eda257'],
    [/myrtille|aubergine|acai|violet|mure/, '#7d7bb0'], [/curcuma|citron|curry|mais|polenta|banane|ananas|miel|poivron jaune|gingembre|millet/, '#efc254'],
    [/chocolat|cacao|cafe|datte|raisin|cannelle|cardamome|muscade|cumin/, '#8f6242'], [/chia|pavot|noir|beluga|algue|nori|wakame|spiruline/, '#6f7568'], [/pois chiche|quinoa|sesame|tahini|amande|noisette|noix|cajou|cacahuete|sirop|sarrasin|lin\b|chanvre|tournesol/, '#d3a564'],
    [/lait|yaourt|creme|coco|farine|riz|sel|tofu|levure|ail|fenouil|chou/, '#f3e6c8']
  ];
  function teinte(nom) {
    var t = simple(nom), i;
    for (i = 0; i < TEINTES.length; i++) if (TEINTES[i][0].test(t)) return TEINTES[i][1];
    return '#d9b483';
  }
  function dessin(nom, rayon, i) {
    var c = teinte(nom), r = simple(rayon), f = FORMES.filter(function(x) { return x[0].test(r); })[0], bout = ['#9cc27a', '#d9775c', '#a9d3ea', '#f2c35e'][i % 4], y = [30, 38, 34, 26, 42, 33, 36, 40][i % 8], d = '';
    switch (f ? f[1] : '') {
      case 'conserve': d = '<path d="M10 18v46c0 4 9 6 21 6s21-2 21-6V18z" fill="#dfe3e2"/><path d="M10 29v26c0 4 9 6 21 6s21-2 21-6V29c0 4-9 6-21 6s-21-2-21-6z" fill="' + c + '"/><ellipse cx="31" cy="18" rx="21" ry="6" fill="#f4f6f4"/>'; break;
      case 'bouteille': d = '<path d="M25 14h12v10c0 6 9 8 9 17v24c0 3-2 5-5 5H21c-3 0-5-2-5-5V41c0-9 9-11 9-17z" fill="' + c + '"/><path d="M24 4h14v10H24z" fill="' + bout + '"/><path d="M16 46h30v14H16z" fill="#fffaf0"/>'; break;
      case 'panier': d = '<circle cx="21" cy="32" r="10" fill="' + c + '"/><circle cx="41" cy="32" r="10" fill="' + c + '"/><circle cx="31" cy="25" r="11" fill="' + c + '"/><path d="M31 14c0-4 3-7 8-7-1 5-4 7-8 7z" fill="#9cc27a"/><path d="M5 38h52l-6 29c-.5 2-2 3-4 3H15c-2 0-3.500-1-4-3z" fill="#d9b483"/><path d="M8 49h46M10 59h42" fill="none"/>'; break;
      case 'boite': d = '<path d="M8 34h46v31c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="#fffaf0"/><path d="M8 46c14-3 30 3 46 0v19c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="' + c + '"/><path d="M5 26h52v8H5z" fill="' + bout + '"/>'; break;
      default: d = '<path d="M16 17h30c7 4 9 9 9 15v32c0 4-2 6-6 6H13c-4 0-6-2-6-6V32c0-6 2-11 9-15z" fill="#fffaf0"/><path d="M7 ' + y + 'c14-4 30 4 48 0V64c0 4-2 6-6 6H13c-4 0-6-2-6-6z" fill="' + c + '"/><path d="M14 5h34v12H14z" fill="' + bout + '"/>';
    }
    return '<svg viewBox="0 0 62 72" aria-hidden="true" focusable="false">' + d + '</svg>';
  }

  // ---------- les rayons ----------
  function rayons() {
    var vus = {}, R = Object.keys(PLACARD_CATEGORIES).map(function(cat) {
      var perso = floraPlacardCustom[cat] || [];
      var l = PLACARD_CATEGORIES[cat].concat(perso).filter(function(x, i, t) { return t.indexOf(x) === i; });
      l.forEach(function(x) { if (!vus[x]) vus[x] = cat; });
      return { cat: cat, nom: sansEmoji(cat), l: l, perso: perso };
    });
    // Produits cochés qui ne sont dans aucun rayon : les montrer pour pouvoir les décocher
    var seuls = chezMoi().filter(function(x) { return !vus[x]; });
    if (seuls.length) R.push({ cat: AUTRES, nom: AUTRES, l: seuls, perso: [] });
    return { liste: R, de: vus };
  }

  // ---------- la page (une seule fois) ----------
  function preparer() {
    var garder = document.createDocumentFragment();
    garder.appendChild(budget); garder.appendChild(resultat);
    page.classList.add('pl');
    page.innerHTML = '<div class="pl-ciel"><h2>Mon placard</h2><p id="pl-total"></p></div>' +
      '<button type="button" class="pl-scan" onclick="openScan()">' + trait('M3.500 8V4.500H7M17 4.500h3.500V8M20.500 16v3.500H17M7 19.500H3.500V16M7.500 8.500v7M11 8.500v7M13.500 8.500v7M16.500 8.500v7') + 'Scanner un produit</button>' +
      '<div class="pl-liens"><button type="button" onclick="openPlacardAddModal()">Ajouter à la main</button><button type="button" id="btn-ticket-import" onclick="openTicketImportModal()">Ticket de caisse</button></div>' +
      '<h3>Chez toi</h3><div id="pl-etagere"></div><div id="pl-idees"></div>' +
      '<div class="pl-tuiles"><button type="button" onclick="generateShoppingList()">' + floraIcone('courses') + '<strong>Liste de courses</strong><span>D\'après ton agenda</span></button>' +
      '<button type="button" id="pl-budget" aria-expanded="false" aria-controls="pl-budget-corps"><svg class="fl-ico" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M5 9.500h20c1.500 0 2.500 1 2.500 2.500v13c0 1.500-1 2.500-2.500 2.500H7.500C6 27.500 5 26.500 5 25z" fill="#d9b483"/><path d="M5 9.500c0-2 1-3 3-3.500l14-2v5.500" fill="#fffaf0"/><path d="M20 16h7.500v5.500H20c-3.500 0-3.500-5.500 0-5.500z" fill="#f2c35e"/></svg><strong id="pl-budget-titre"></strong><span>Idées pour la semaine</span></button></div>' +
      '<div id="pl-budget-corps" hidden></div><div id="pl-resultat"></div>' +
      '<h3>Cocher ce que tu as</h3>' +
      '<div class="pl-recherche">' + trait('M15.500 15.500 20.500 20.500', '<circle cx="10.500" cy="10.500" r="6.500"/>') + '<input type="text" id="placard-search" aria-label="Rechercher un produit" placeholder="Rechercher un produit" autocomplete="off" enterkeyhint="search" /><button type="button" id="placard-clear-btn" aria-label="Effacer la recherche" hidden>' + trait('M6 6l12 12M18 6 6 18') + '</button></div>' +
      '<div id="placard-categories"></div>';
    $('pl-budget-corps').appendChild(budget);
    $('pl-resultat').appendChild(resultat);
    $('placard-search').addEventListener('input', function() { chercher(this.value); });
    $('placard-clear-btn').addEventListener('click', effacer);
  }
  function chercher(q) { cherche = simple(q || '').trim(); $('placard-clear-btn').hidden = !cherche; listeRayons(); }
  function effacer() { $('placard-search').value = ''; chercher(''); $('placard-search').focus(); }
  function montant() { var v = parseInt($('budget-input').value, 10); $('pl-budget-titre').textContent = 'Budget' + (v ? ', ' + v + ' €' : ''); }

  // ---------- affichage ----------
  function etagere(R) {
    var P = chezMoi().reverse(), n = P.length, vus = toutVoir ? P : P.slice(0, 8), h = '';
    $('pl-total').textContent = n ? n + ' produit' + s(n) + ' chez toi' : 'Encore vide';
    if (!n) h = '<p class="pl-vide">Ton étagère est vide. Scanne un produit, ou coche ceux que tu as dans les rayons plus bas.</p>';
    else {
      h = '<ul class="pl-planches">' + vus.map(function(x, i) {
        return '<li title="' + escAttr(x) + '"><span>' + escapeHtml(x.replace(/\s*\(.*\)\s*/g, ' ').trim() || x) + '</span>' + dessin(x, R.de[x] || '', i) + '</li>';
      }).join('') + '</ul><div class="pl-liens">' + (n > 8 ? '<button type="button" data-pl="tout" aria-expanded="' + toutVoir + '">' + (toutVoir ? 'Voir moins' : 'Voir les ' + n + ' produits') + '</button>' : '') +
        '<button type="button" onclick="filterRecettesByPlacard()">Recettes avec mon placard</button></div>';
    }
    $('pl-etagere').innerHTML = h;
  }
  function puce(x, r) {
    var on = !!placardItems[x], perso = r.perso.indexOf(x) >= 0;
    var b = '<button type="button" class="pl-puce' + (on ? ' active' : '') + '" data-pl="cocher" data-nom="' + escAttr(x) + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '') + escapeHtml(x) + '</button>';
    return perso ? '<span class="pl-perso" data-name="' + escAttr(x) + '" data-cat="' + escAttr(r.cat) + '">' + b + '<button type="button" class="pl-oter" data-pl="oter" aria-label="Supprimer ' + escAttr(x) + ' de la liste">' + trait('M7 7l10 10M17 7 7 17') + '</button></span>' : b;
  }
  function listeRayons(R) {
    R = R || rayons();
    var h = R.liste.map(function(r) {
      var l = cherche ? r.l.filter(function(x) { return simple(x).indexOf(cherche) >= 0; }) : r.l;
      if (!l.length) return '';
      var n = r.l.filter(function(x) { return placardItems[x]; }).length, on = !!cherche || ouvert === r.cat;
      return '<section class="pl-rayon">' + (cherche ? '<h4>' + escapeHtml(r.nom) + '</h4>' :
        '<button type="button" class="pl-ligne" data-pl="rayon" data-cat="' + escAttr(r.cat) + '" aria-expanded="' + on + '"><strong>' + escapeHtml(r.nom) + '</strong><small>' + (n ? n + ' chez toi' : '') + '</small>' + trait('M6 9.500 12 15.500l6-6') + '</button>') +
        (on ? '<div class="pl-puces">' + l.map(function(x) { return puce(x, r); }).join('') + '</div>' : '') + '</section>';
    }).join('');
    $('placard-categories').innerHTML = h || '<p class="pl-vide">Aucun produit de ce nom.</p><button type="button" class="pl-ajout" data-pl="ajout">Ajouter « ' + escapeHtml($('placard-search').value.trim()) + ' »</button>';
  }
  function rendre() {
    if (!$('placard-categories')) return;
    loadPlacardCustom();
    var R = rayons();
    etagere(R); listeRayons(R); montant();
    if (window.floraIdees) floraIdees.peindre();
  }

  page.addEventListener('click', function(ev) {
    var b = ev.target.closest && ev.target.closest('button');
    if (!b) return;
    if (b.id === 'pl-budget') {
      var c = $('pl-budget-corps');
      c.hidden = !c.hidden; b.setAttribute('aria-expanded', !c.hidden);
      return;
    }
    if (budget.contains(b)) { montant(); return; }
    var quoi = b.getAttribute('data-pl'), m = $('main-content'), haut, nom;
    if (quoi === 'cocher') {
      nom = b.getAttribute('data-nom');
      haut = b.getBoundingClientRect().top;
      if (!placardItems[nom]) delete placardItems[nom]; // le dernier produit ajouté passe en premier sur l'étagère
      togglePlacardItem(nom, document.createElement('span')); // app.js enregistre
      rendre();
      [].some.call(page.querySelectorAll('.pl-puce'), function(x) {
        if (x.getAttribute('data-nom') !== nom) return false;
        m.scrollTop += x.getBoundingClientRect().top - haut; // l'étagère peut grandir : ne pas faire sauter la liste
        x.focus({ preventScroll: true });
        return true;
      });
    } else if (quoi === 'rayon') {
      var cat = b.getAttribute('data-cat');
      ouvert = ouvert === cat ? '' : cat;
      haut = b.getBoundingClientRect().top;
      listeRayons();
      [].some.call(page.querySelectorAll('.pl-ligne'), function(x) {
        if (x.getAttribute('data-cat') !== cat) return false;
        m.scrollTop += x.getBoundingClientRect().top - haut;
        x.focus({ preventScroll: true });
        return true;
      });
    } else if (quoi === 'oter') removeCustomPlacardItem(ev, b.parentNode);
    else if (quoi === 'tout') { toutVoir = !toutVoir; etagere(rayons()); }
    else if (quoi === 'ajout') {
      nom = $('placard-search').value.trim();
      openPlacardAddModal();
      $('placard-add-name').value = nom;
    }
  });
  budget.addEventListener('input', montant);

  // ---------- branchement sur app.js ----------
  preparer();
  window.renderPlacard = rendre;
  window.filterPlacardItems = chercher;
  window.clearPlacardSearch = effacer;
  rendre();
})();
