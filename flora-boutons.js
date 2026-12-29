/* ================================================================
   FLŌRA — BOUTONS : UNE SEULE FAMILLE
   - catégories de recettes en petites scènes peintes
   - emojis et flèches des boutons remplacés par des dessins
   L'apparence est dans flora-boutons.css. Sans ce fichier, les
   boutons marchent pareil, avec leurs emojis.
   À charger EN DERNIER. Pas de backticks.
   ================================================================ */
(function() {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function p(d, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '"/>'; }
  function c(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '"/>'; }
  var VERT = '#9cc27a', SOLEIL = '#f2c35e', TUILE = '#d9775c', PAPIER = '#fffaf0', CIEL = '#a9d3ea', BOIS = '#d9b483';

  // Mêmes traits que flora-icones.js
  var D = {
    fer: p('M16 4.500c4.500 6 8 10 8 14.500a8 8 0 0 1-16 0C8 14.500 11.500 10.500 16 4.500z', TUILE) + p('M12 19.500c.3 2 1.500 3.300 3.300 3.700'),
    poisson: p('M4 16c4-7 13-8.500 19-2.500l5-4.500v14l-5-4.500C17 24.500 8 23 4 16z', CIEL) + p('M9.500 14.500h.1M15 11.500c1.700 3 1.700 6 0 9'),
    graine: p('M16 28V15', '') + p('M16 17C8 17 5.500 12 5.500 6.500 12 6.500 16 10 16 17z', VERT) + p('M16 20c0-6 3.500-9.500 10.500-9.500C26.500 16 23 20 16 20z', VERT),
    montre: c(16, 17, 10, PAPIER) + p('M16 11v6l4 3M13 4h6M16 4v3'),
    imprimer: p('M9 12V5h14v7', PAPIER) + p('M5 12h22v11H5z', BOIS) + p('M9 19h14v8H9z', PAPIER),
    partager: p('M13 11.500 5 16l8 4.500', '') + c(7.500, 16, 3.500, VERT) + c(23, 8, 3.500, VERT) + c(23, 24, 3.500, VERT) + p('M10.800 14.500 20 9.500M10.800 17.500l9.200 5'),
    importer: p('M5 19v8h22v-8', PAPIER) + p('M16 4.500V19M10.500 13.500 16 19l5.500-5.500'),
    sauver: p('M5 19v8h22v-8', PAPIER) + p('M16 20V5M10.500 10.500 16 5l5.500 5.500'),
    fleur: c(16, 9, 4.500, PAPIER) + c(22.700, 13.900, 4.500, PAPIER) + c(20.100, 21.700, 4.500, PAPIER) + c(11.900, 21.700, 4.500, PAPIER) + c(9.300, 13.900, 4.500, PAPIER) + c(16, 16, 3.800, SOLEIL),
    cloche: p('M7 23c2.500-2.500 2-6 2.500-9.500C10 9 12.500 6.500 16 6.500s6 2.500 6.500 7c.5 3.500 0 7 2.500 9.500z', SOLEIL) + p('M13.500 26c1 2 4 2 5 0M16 6.500V4'),
    idee: p('M12 22c0-3-3.500-4.500-3.500-9.500a7.500 7.500 0 0 1 15 0c0 5-3.500 6.500-3.500 9.500z', SOLEIL) + p('M12.500 25.500h7M14 28.500h4'),
    plus: p('M16 8v16M8 16h16'),
    photo: p('M4.500 10h6l2-3.500h7l2 3.500h6v16h-23z', BOIS) + c(16, 17.500, 5, CIEL),
    recherche: c(14, 14, 7.500, PAPIER) + p('M19.500 19.500 27 27'),
    coche: p('M7.500 17l5.500 5.500L24.500 10.500'),
    croix: p('M10 10l12 12M22 10 10 22'),
    crayon: p('M7 25l1.500-6L21 6.500l4.500 4.500L13 23.500z', SOLEIL) + p('M18 9.500l4.500 4.500')
  };
  function ico(n) {
    return D[n] ? '<svg class="fl-ico" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + D[n] + '</svg>' : typeof floraIcone === 'function' ? floraIcone(n) : '';
  }
  function chevron(sens) { return '<svg class="bt-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + (sens < 0 ? 'M14.500 5.500 8 12l6.500 6.500' : 'M9.500 5.500 16 12l-6.500 6.500') + '"/></svg>'; }

  // ---------- catégories : six petites scènes ----------
  function fleur(x, y, r, f) {
    var s = '', i, a;
    for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.57; s += '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + (r * .72).toFixed(1) + '" fill="' + f + '"/>'; }
    return '<path d="M' + x + ' ' + (y + r) + 'v' + (r * 2.4).toFixed(1) + '" class="bt-tige"/>' + s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .62).toFixed(1) + '" fill="#f2c35e"/>';
  }
  function scene(ciel, astre, colline, herbe, dessus) {
    return '<svg class="bt-scene" viewBox="0 0 110 62" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><rect width="110" height="62" fill="' + ciel + '"/>' + astre +
      '<path d="M0 42C20 30 40 33 58 39S92 32 110 38V62H0Z" fill="' + colline + '"/><path d="M0 52C28 42 52 46 72 50S98 46 110 49V62H0Z" fill="' + herbe + '"/>' + dessus + '</svg>';
  }
  function trait(d, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" class="bt-trait"/>'; }
  var bol = trait('M33 34h44c0 11-7 18-14 20H47c-7-2-14-9-14-20z', '#fffaf0');
  var SCENES = [
    ['', 'Toutes', scene('#b7dcec', '<circle cx="88" cy="15" r="8" fill="#ffeeb4"/>', '#a8cf86', '#7eab5c', fleur(30, 27, 6, '#fffaf0') + fleur(56, 21, 7, '#f0a8a0') + fleur(80, 30, 5.500, '#fbe08f'))],
    ['petit-dejeuner', 'Petits-déj', scene('#fbd3b0', '<circle cx="55" cy="36" r="15" fill="#ffeeb4"/>', '#b9d48d', '#8fb768', trait('M36 28h30v13c0 8-6 13-15 13s-15-5-15-13z', '#fffaf0') + trait('M66 32c9-2 10 12 0 12') + trait('M37 33h28c-2 3-26 3-28 0z', '#8f6242') + trait('M45 21c-3-4 3-6 0-10M56 21c-3-4 3-6 0-10'))],
    ['brunch', 'Brunch', scene('#a9d3ea', '<circle cx="20" cy="15" r="8" fill="#ffeeb4"/>', '#a9d183', '#7db15d', trait('M26 48c0-5 58-5 58 0 0 6-12 8-29 8s-29-2-29-8z', '#fffaf0') + trait('M34 42c0-6 42-6 42 0v5c0 5-42 5-42 0z', '#d9a05c') + trait('M34 35c0-6 42-6 42 0v5c0 5-42 5-42 0z', '#e8b978') + trait('M34 28c0-7 42-7 42 0v5c0 5-42 5-42 0z', '#d9a05c') + trait('M49 22h11v6H49z', '#fbe08f'))],
    ['dejeuner', 'Déjeuners', scene('#8fc6e3', '<circle cx="55" cy="9" r="9" fill="#ffeeb4"/>', '#9fcb78', '#6fa552', trait('M37 34c-3-10 6-15 12-10 3-8 14-6 13 2 8-3 13 3 10 8z', '#9cc27a') + '<circle cx="62" cy="29" r="4.500" fill="#d9775c" class="bt-trait"/>' + bol)],
    ['diner', 'Dîners', scene('#6f78ad', '<path d="M88 6a10 10 0 1 0 8 15A11 11 0 0 1 88 6z" fill="#ffe9a8"/><circle cx="16" cy="12" r="1.300" fill="#fff"/><circle cx="34" cy="7" r="1" fill="#fff"/><circle cx="62" cy="10" r="1.200" fill="#fff"/>', '#7f9f79', '#5d8064', trait('M36 34c4-5 34-5 38 0z', '#e8a24f') + bol + trait('M47 25c-3-4 3-6 0-10M61 25c-3-4 3-6 0-10'))],
    ['snack', 'Snacks', scene('#f7cfa9', '<circle cx="90" cy="20" r="9" fill="#fff0bd"/>', '#c2cf86', '#94b062', trait('M55 26c-6-6-20-2-19 12 1 12 11 19 19 15 8 4 18-3 19-15 1-14-13-18-19-12z', '#d9775c') + trait('M55 26c0-6 1-9 4-12') + trait('M59 17c4-7 10-7 14-5-2 6-8 8-14 5z', '#9cc27a'))],
    ['sushi', 'Sushis', scene('#f6d9d3', '<circle cx="90" cy="18" r="9" fill="#fff0bd"/>', '#c2cf86', '#94b062', trait('M20 28v12c0 9 32 9 32 0V28z', '#3d5247') + '<ellipse cx="36" cy="28" rx="16" ry="8" fill="#fffdf5"/>' + trait('M20 28c0-10 32-10 32 0s-32 10-32 0z') + '<ellipse cx="36" cy="28" rx="6" ry="3.500" fill="#ee7a5e"/>' + trait('M60 38c0-5 34-5 34 0v5c0 4-34 4-34 0z', '#fffdf5') + trait('M57 37c3-12 36-13 40-2-10 4-28-1-40 2z', '#f28f6b'))],
    ['mijote', 'Mijotés', scene('#e9c3a3', '<circle cx="20" cy="15" r="8" fill="#ffeeb4"/>', '#a9b57c', '#7f9a5d', trait('M34 32h42v16c0 6-6 8-21 8s-21-2-21-8z', '#d9775c') + trait('M27 36h7M76 36h7') + trait('M32 32c0-9 46-9 46 0z', '#e58d70') + trait('M52 24c0-5 6-5 6 0z', '#fffaf0') + trait('M46 17c-3-4 3-6 0-10M64 17c-3-4 3-6 0-10'))],
    ['tarte', 'Tartes', scene('#bfdde8', '<circle cx="90" cy="16" r="8" fill="#ffeeb4"/>', '#b5d389', '#86b163', trait('M27 38h56l-6 14H33z', '#d9a05c') + trait('M25 38c0-11 60-11 60 0s-60 11-60 0z', '#f2c768') + '<circle cx="44" cy="36" r="4" fill="#d9775c"/><circle cx="58" cy="39" r="4" fill="#d9775c"/><circle cx="68" cy="34" r="3.500" fill="#9cc27a"/><circle cx="55" cy="33" r="2.500" fill="#fffaf0"/>')]
  ];
  function categories() {
    var z = $('cat-filters');
    if (!z || typeof filterCat !== 'function') return;
    var actif = typeof currentCatFilter === 'string' ? currentCatFilter : '';
    z.className = 'bt-categories';
    z.setAttribute('role', 'group');
    z.setAttribute('aria-label', 'Type de repas');
    z.innerHTML = SCENES.map(function(s) {
      return '<button type="button" class="chip bt-categorie' + (s[0] === actif ? ' active' : '') + '" data-cat="' + s[0] + '" aria-pressed="' + (s[0] === actif) + '">' + s[2] + '<span>' + s[1] + '</span></button>';
    }).join('');
    z.addEventListener('click', function(ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      filterCat(b.getAttribute('data-cat'), b);
      etat(z);
    });
  }
  function etat(z) { [].forEach.call(z.children, function(b) { b.setAttribute('aria-pressed', b.classList.contains('active')); }); }
  function filtres() {
    var z = $('nutri-filters');
    if (!z || typeof filterNutri !== 'function') return;
    z.className = 'bt-filtres';
    z.removeAttribute('style');
    z.setAttribute('role', 'group');
    z.setAttribute('aria-label', 'Filtres');
    z.innerHTML = [['fer', 'fer', 'Fer'], ['omega3', 'poisson', 'Oméga-3'], ['magnesium', 'graine', 'Magnésium'], ['rapide', 'montre', 'Moins de 20 min']].map(function(f) {
      return '<button type="button" class="chip" data-f="' + f[0] + '" aria-pressed="false">' + ico(f[1]) + f[2] + '</button>';
    }).join('');
    z.addEventListener('click', function(ev) { // toucher de nouveau enlève le filtre
      var b = ev.target.closest('button');
      if (!b) return;
      if (b.classList.contains('active')) filterNutri('', null); else filterNutri(b.getAttribute('data-f'), b);
      etat(z);
    });
  }

  // ---------- emojis des boutons -> dessins ----------
  var MAP = [
    ['🥗', 'recettes'], ['💊', 'medicament'], ['📅', 'agenda'], ['📆', 'agenda'], ['🗓️', 'agenda'], ['🥂', 'soleil'], ['🛒', 'courses'], ['📄', 'ordonnance'], ['📜', 'ordonnance'], ['📃', 'ordonnance'], ['📝', 'ordonnance'],
    ['🖨️', 'imprimer'], ['📤', 'partager'], ['📥', 'importer'], ['💾', 'sauver'], ['✨', 'fleur'], ['🌿', 'graine'], ['🎲', 'fleur'], ['🔄', 'fleur'], ['🔔', 'cloche'], ['💡', 'idee'], ['➕', 'plus'], ['📷', 'photo'], ['🔍', 'recherche'], ['📊', 'stats'],
    ['🩺', 'ordonnance'], ['🌙', 'lune'], ['⚡', 'douleur'], ['💼', 'travail'], ['🗄️', 'placard'], ['📖', 'recettes'], ['ℹ️', 'fleur'], ['✎', 'crayon'], ['×', 'croix'], ['✕', 'croix']
  ];
  var CIBLES = '.btn-primary,.btn-secondary,.btn-link,.jtab,.agenda-toggle-btn,.suivi-filtres button,.quick-btn-save,.meal-empty-action,.my-recipe-edit-btn,.my-recipe-delete-btn';
  var FLECHES = '.back-btn,.date-nav-btn,.agenda-nav-btn,.agenda-nav button';
  function habiller() {
    [].forEach.call(document.querySelectorAll(CIBLES), function(b) {
      var n = b.firstChild;
      while (n && (n.nodeType !== 3 || !n.nodeValue.trim())) { if (n.nodeType === 1) return; n = n.nextSibling; }
      if (!n) return;
      var t = n.nodeValue.trim();
      for (var i = 0; i < MAP.length; i++) {
        if (t.indexOf(MAP[i][0]) !== 0) continue;
        n.nodeValue = t.slice(MAP[i][0].length).replace(/^\uFE0F/, '').trim();
        b.insertAdjacentHTML('afterbegin', ico(MAP[i][0] === '💾' && /^(Enregistrer|Créer)/.test(n.nodeValue) ? 'coche' : MAP[i][1]));
        return;
      }
      if (/^\+ /.test(t)) { n.nodeValue = t.slice(2); b.insertAdjacentHTML('afterbegin', ico('plus')); }
    });
    [].forEach.call(document.querySelectorAll(FLECHES), function(b) {
      var t = b.textContent.trim();
      if (t === '←' || t === '‹') b.innerHTML = chevron(-1);
      else if (t === '→' || t === '›') b.innerHTML = chevron(1);
    });
  }
  var prevu = false;
  function bientot() {
    if (prevu) return;
    prevu = true;
    requestAnimationFrame(function() { prevu = false; habiller(); });
  }

  categories();
  filtres();
  var r = $('recette-search');
  if (r) r.placeholder = 'Rechercher une recette';
  habiller();
  if (window.MutationObserver) new MutationObserver(bientot).observe(document.body, { childList: true, subtree: true });
})();
