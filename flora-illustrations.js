/* ================================================================
   FLŌRA — ILLUSTRATIONS DES RECETTES (carnet aquarelle)
   Dessine chaque plat en SVG à partir de sa composition.
   Fonctionne hors ligne, sans photo ni dépendance.
   floraIllu(r) renvoie une balise <img>, ou l'emoji si besoin.
   À charger AVANT app.js. (Concaténation uniquement, pas de backticks.)
   ================================================================ */
(function () {
  'use strict';

  var INK = '#5a4431';
  var seed = 1;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  function n(v) { return Math.round(v * 10) / 10; }

  /* ---------- Petites briques de dessin ---------- */
  function E(x, y, rx, ry, f, extra) {
    return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f + '" ' + (extra || '') + '/>';
  }
  function P(d, f, extra) { return '<path d="' + d + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function L(d, c, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" ' + (extra || '') + '/>';
  }
  var NO = 'stroke="none"';
  function shine(d, o) { return L(d, '#fffdf2', 2.4, 'opacity="' + (o || 0.65) + '"'); }
  function mix(hex, t) { // t<0 assombrit, t>0 éclaircit
    var v = parseInt(hex.slice(1), 16), c = [v >> 16, (v >> 8) & 255, v & 255], i, k = t < 0 ? 0 : 255, a = Math.abs(t);
    for (i = 0; i < 3; i++) c[i] = Math.round(c[i] + (k - c[i]) * a);
    return '#' + ((1 << 24) + (c[0] << 16) + (c[1] << 8) + c[2]).toString(16).slice(1);
  }

  /* ---------- Ingrédients (dessinés autour de 0,0) ---------- */
  function berry(c) { return function () { return E(0, 0, 9, 8.5, c) + E(0, -3, 3.4, 2, mix(c, -0.35), NO) + E(-3.5, -4, 2, 1.6, '#fff', NO + ' opacity=".6"'); }; }
  function round(c, rim, r) { return function () { return E(0, 2, r, r * 0.66, rim) + E(0, 0, r, r * 0.66, c); }; }
  function cubes(c) { return function () {
    return P('M-9 -4 L1 -8 L10 -4 L0 1Z', mix(c, 0.3)) + P('M-9 -4 L0 1 L0 11 L-9 6Z', c) + P('M0 1 L10 -4 L10 6 L0 11Z', mix(c, -0.14)); }; }
  function citrus(c, rim) { return function () {
    var s = E(0, 2, 17, 11.5, mix(rim, -0.12)) + E(0, 0, 17, 11.5, rim) + E(0, 0, 14, 9, '#fff8dd', NO), i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4;
      s += P('M0 0 L' + n(Math.cos(a + 0.09) * 12) + ' ' + n(Math.sin(a + 0.09) * 7.6) + ' L' + n(Math.cos(a + 0.7) * 12) + ' ' + n(Math.sin(a + 0.7) * 7.6) + 'Z', c, NO); }
    return s; }; }
  function fillet(c, stripe) { return function () {
    var s = P('M-40 6 C-40 -10 -12 -18 16 -16 C34 -15 42 -7 40 4 C38 14 12 17 -8 17 C-28 17 -40 16 -40 6Z', c) +
      P('M-40 6 C-28 14 10 13 40 2 C39 14 12 18 -8 18 C-28 18 -40 16 -40 6Z', mix(c, -0.16), NO), i;
    for (i = 0; i < 5; i++) s += L('M' + (-26 + i * 13) + ' -9 q7 8 1 18', stripe, 2.2, 'opacity=".75"');
    return s + shine('M-24 -8 Q-4 -14 14 -12'); }; }
  function stick(c) { return function () { return P('M-15 -2 C-6 -8 8 -7 15 -3 L15 3 C6 0 -6 0 -14 5Z', c) + shine('M-8 -3 Q2 -5 9 -3', 0.5); }; }
  function grains(c) { return function () {
    var s = P('M-44 14 C-44 -10 -24 -26 0 -26 C24 -26 44 -10 44 14 C30 24 -30 24 -44 14Z', c), i, x, y, a;
    for (i = 0; i < 60; i++) { a = rnd() * 6.28; x = Math.cos(a) * 36 * Math.sqrt(rnd()); y = -2 + Math.sin(a) * 18 * Math.sqrt(rnd());
      s += '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="3.4" ry="1.7" fill="' + (i % 3 ? mix(c, 0.45) : mix(c, -0.14)) + '" stroke="none" transform="rotate(' + Math.round(rnd() * 180) + ' ' + n(x) + ' ' + n(y) + ')"/>'; }
    return s; }; }
  function dots(c, r) { return function () { return E(0, 0, r, r * 0.8, c, 'stroke-width=".8"') + E(-r * 0.3, -r * 0.35, r * 0.25, r * 0.2, '#fff', NO + ' opacity=".5"'); }; }
  function cookie(c, chip) { return function () {
    var s = E(0, 5, 30, 17, mix(c, -0.25)) + E(0, 0, 30, 17, c) + E(-3, -3, 21, 10, mix(c, 0.18), NO), i, p = [[-14, -3], [4, -8], [14, 1], [-3, 5], [-20, 4], [9, 8]];
    for (i = 0; i < p.length; i++) s += E(p[i][0], p[i][1], 3.8, 2.7, chip, 'stroke-width=".8"');
    return s; }; }
  function ball(c, top) { return function () { var s = E(0, 0, 19, 18, c) + P('M-18 5 C-10 18 10 18 18 5 C17 21 -17 21 -18 5Z', mix(c, -0.25), NO), i;
    for (i = 0; i < 9; i++) s += E(-11 + rnd() * 22, -11 + rnd() * 18, 1.7, 1.2, top, NO); return s + shine('M-10 -9 Q-6 -14 0 -14', 0.5); }; }
  function bar(c, top) { return function () { var s = P('M-34 -6 L-22 -16 L36 -16 L26 -5Z', mix(c, 0.16)) + P('M-34 -6 L26 -5 L26 13 L-34 11Z', c) + P('M26 -5 L36 -16 L36 1 L26 13Z', mix(c, -0.22)), i;
    for (i = 0; i < 8; i++) s += E(-22 + i * 6.6, -13 + (i % 3) * 3, 3.6, 2, top, 'stroke-width=".8"');
    for (i = 0; i < 6; i++) s += E(-27 + i * 9, 1 + (i % 2) * 5, 2.6, 1.8, mix(top, -0.1), NO); return s; }; }
  function scoop(c, c2) { return function () { return P('M-31 14 C-38 -14 -18 -32 1 -32 C22 -32 38 -12 31 14 C24 22 16 15 8 20 C0 25 -8 15 -16 20 C-23 23 -28 20 -31 14Z', c) +
    L('M-20 -2 Q-6 -14 12 -9 M-16 9 Q2 0 22 6', c2, 3, 'opacity=".7"') + shine('M-16 -14 Q-9 -24 2 -25'); }; }
  function halfFruit(c, core, stone) { return function () { return E(0, 4, 21, 14, mix(c, -0.2)) + E(0, 0, 21, 14, c) + E(0, 0, 14, 8.5, core, NO) + E(0, 0, 6.5, 4.6, stone, 'stroke-width="1"') + shine('M-15 -4 Q-11 -9 -4 -10'); }; }
  function muffin(c, bit) { return function () { var s = P('M-24 0 L-17 30 Q0 36 17 30 L24 0Z', '#f3dfb7') + L('M-13 3 L-9 30 M-4 4 L-3 32 M6 4 L4 32 M15 3 L11 30', '#d9b982', 1.6) +
    P('M-29 2 C-34 -12 -18 -17 -15 -21 C-9 -33 11 -33 15 -21 C20 -16 34 -12 29 2 C20 9 -20 9 -29 2Z', c), i, p = [[-15, -6], [-4, -18], [8, -10], [18, -4], [-3, -2], [-21, 1]];
    for (i = 0; i < p.length; i++) s += E(p[i][0], p[i][1], 4, 3.2, bit, 'stroke-width=".9"'); return s + shine('M-14 -15 Q-8 -25 0 -26', 0.5); }; }
  function loaf(c, inside, bit) { return function () { var s = P('M-78 -4 C-80 -34 -60 -42 0 -42 C58 -42 74 -34 72 -6 L68 30 L-72 30Z', c) + L('M-50 -34 Q-20 -24 30 -36', mix(c, -0.3), 3) +
      P('M66 -30 C92 -34 104 -20 98 -4 L94 32 L62 32 L58 -4 C54 -20 56 -28 66 -30Z', inside), i;
    for (i = 0; i < 9; i++) s += E(66 + rnd() * 24, -16 + rnd() * 40, 3.6, 2.8, bit, 'stroke-width=".8"');
    return s + shine('M-62 -22 Q-50 -34 -28 -36', 0.45); }; }
  function toast(top) { return function () { return P('M-46 2 C-56 -14 -40 -26 -24 -23 C-6 -29 14 -28 30 -22 C48 -24 54 -8 44 4 L42 16 C10 24 -20 24 -44 16Z', '#b9824a') +
      P('M-46 0 C-56 -14 -40 -26 -24 -23 C-6 -29 14 -28 30 -22 C48 -24 54 -8 44 4 C16 13 -18 13 -46 0Z', '#e9c68c') + P('M-38 -3 C-44 -13 -30 -20 -20 -18 C-4 -23 12 -22 26 -17 C40 -18 43 -7 36 0 C14 7 -16 7 -38 -3Z', top, NO); }; }
  function patty(c) { return function () { return E(0, 5, 27, 14, mix(c, -0.28)) + E(0, 0, 27, 14, c) + L('M-14 -3 q5 -4 9 0 M4 -5 q6 -2 10 2 M-6 5 q6 -3 11 1', mix(c, -0.35), 2, 'opacity=".6"'); }; }
  function roll(c, inn) { return function () { return P('M-38 -5 C-32 -15 26 -19 38 -11 L40 5 C26 13 -26 15 -38 9Z', c) + L('M-24 -5 L16 -9 M-22 3 L22 0', inn, 6, 'opacity=".55"') + E(38, -3, 6.5, 9, inn) + shine('M-28 -9 Q0 -15 26 -12'); }; }

  var S = {
    saumon: fillet('#f29a78', '#ffd3bd'), poissonblanc: fillet('#f7ead2', '#e6cfa6'), thon: fillet('#c9586a', '#e79aa2'),
    poisson: function () { return P('M-52 0 C-34 -21 18 -21 36 -3 L56 -17 L52 2 L57 18 L36 6 C18 23 -34 21 -52 0Z', '#a9bfc6') + P('M-50 2 C-30 21 18 21 36 5 C18 14 -28 13 -50 2Z', '#e6ecea', NO) +
      L('M-32 -10 Q-25 0 -32 10', INK, 1.5) + E(-41, -3, 2.6, 2.6, INK, NO) + L('M-18 -9 q5 6 0 12 M-6 -11 q5 7 0 14 M6 -10 q5 7 0 13', '#7f9aa3', 1.6); },
    sardine: function () { return P('M-34 0 C-22 -11 12 -11 24 -1 L37 -9 L35 9 L24 3 C12 12 -22 11 -34 0Z', '#9db6c2') + P('M-32 2 C-18 11 12 11 24 3 C10 7 -16 7 -32 2Z', '#e8eeec', NO) + E(-26, -1, 1.8, 1.8, INK, NO) + L('M-16 -2 L16 -2', '#5f7d8c', 1.8); },
    saumonfume: function () { return P('M-26 6 C-30 -8 -12 -14 -2 -7 C8 -17 28 -10 25 3 C22 13 8 9 0 12 C-10 15 -23 14 -26 6Z', '#f4936f') + L('M-18 2 Q-9 -6 -1 1 M4 -2 Q13 -8 19 0', '#ffcdb5', 2.2); },
    poulet: function () { return P('M-20 3 C-22 -10 -6 -15 6 -12 C19 -12 25 -1 19 8 C10 15 -14 15 -20 3Z', '#e6b36a') + L('M-10 -3 L-2 -8 M-3 3 L9 -5 M6 6 L14 0', '#a8672f', 2.4, 'opacity=".75"') + shine('M-12 -6 Q-4 -10 4 -9', 0.4); },
    pouletroti: function () { return P('M-44 10 C-48 -14 -24 -30 2 -26 C26 -30 40 -12 36 6 L55 -3 C64 -5 65 6 57 8 C56 14 46 14 44 9 L34 15 C14 25 -34 25 -44 10Z', '#d28a43') + P('M-42 12 C-24 23 16 23 34 13 C16 26 -34 26 -42 12Z', '#a9632b', NO) + shine('M-30 -6 Q-18 -19 -2 -19', 0.55) + L('M4 -16 Q18 -6 12 8', '#a9632b', 2); },
    agneau: function () { return P('M-22 6 C-26 -10 -8 -18 6 -14 C23 -13 28 2 20 10 C8 17 -16 16 -22 6Z', '#9c5236') + L('M-13 -2 Q0 -10 13 -4 M-9 6 Q3 0 14 5', '#d38a62', 2.2, 'opacity=".8"') + shine('M-12 -7 Q-4 -12 4 -11', 0.4); },
    viandehachee: function () { return E(0, 0, 8, 6, '#99573a') + E(-2, -2, 3, 2, '#c08158', NO); },
    crevette: function () { return P('M15 -9 C0 -19 -19 -10 -17 5 C-15 16 -2 18 3 13 L-1 7 C-7 8 -8 2 -3 -1 C3 -5 9 -3 14 0Z', '#f5946d') + L('M-13 1 L-5 3 M-9 -7 L-3 -1 M0 -11 L2 -3', '#ffd9c4', 2.4) + P('M3 13 L12 12 L8 19Z', '#e2683f'); },
    moule: function () { return P('M-19 4 C-17 -14 9 -18 20 -4 C13 11 -12 16 -19 4Z', '#38415c') + P('M-13 4 C-11 -8 7 -11 15 -3 C9 7 -8 10 -13 4Z', '#8b93ad', NO) + E(1, 0, 8, 4.4, '#f0a14e'); },
    tentacule: function () { var i, s = L('M-20 10 C-24 -14 6 -20 13 -7 C18 5 2 9 1 0', INK, 14.5) + L('M-20 10 C-24 -14 6 -20 13 -7 C18 5 2 9 1 0', '#b9627c', 11), p = [[-20, 4], [-17, -4], [-9, -10], [1, -13], [10, -9], [13, -1]];
      for (i = 0; i < p.length; i++) s += E(p[i][0], p[i][1], 2.2, 1.9, '#f6cfd4', NO); return s; },
    anneau: function () { return E(0, 0, 16, 10.5, '#f8ecd8') + E(0, 0, 7.5, 4.4, '#cfa878') + L('M-12 -3 L-8 3 M10 -5 L13 2', '#b57f47', 2, 'opacity=".7"'); },
    oeuf: function () { return P('M-25 3 C-29 -9 -14 -16 -2 -14 C11 -19 28 -10 25 3 C23 13 8 13 0 15 C-11 15 -23 13 -25 3Z', '#fffaf0') + E(0, -1, 10.5, 8.2, '#f7b52f') + E(-3, -4, 3.2, 2, '#fff2b5', NO); },
    demioeuf: function () { return E(0, 2, 15, 11, '#e6d9c4') + E(0, 0, 15, 11, '#fffaf0') + E(1, 0, 8, 6, '#f6a627') + E(-1, -2, 2.4, 1.5, '#ffe48e', NO); },
    brouille: function () { return P('M-15 4 C-19 -6 -8 -12 -2 -8 C3 -15 16 -10 15 -2 C20 5 9 11 2 8 C-5 13 -14 10 -15 4Z', '#f8cf57') + P('M-8 2 C-6 -4 2 -5 6 -2', 'none', 'stroke="#fdf0b0" stroke-width="3"'); },
    avocat: function () { return P('M-22 7 C-18 -14 8 -19 23 -6 C16 5 4 0 -5 6 C-11 11 -19 14 -22 7Z', '#5c7c36') + P('M-18 5 C-14 -11 7 -14 19 -6 C11 0 2 -3 -7 3 C-12 6 -16 9 -18 5Z', '#dbe48e', NO) + L('M-11 1 Q-1 -9 12 -7', '#b9cf67', 2.4); },
    demiavocat: function () { return P('M0 -29 C11 -28 14 -13 20 -2 C27 14 14 26 0 26 C-14 26 -27 14 -20 -2 C-14 -13 -11 -28 0 -29Z', '#4e6d30') + P('M0 -24 C8 -23 10 -11 15 -1 C21 12 11 21 0 21 C-11 21 -21 12 -15 -1 C-10 -11 -8 -23 0 -24Z', '#d9e48c', NO) + E(0, 7, 9.5, 9.5, '#9a653a') + shine('M-4 2 Q-2 0 2 0', 0.7); },
    tomate: function () { return E(0, 0, 13, 12, '#dd4f38') + P('M0 -10 L-7 -12 L-3 -7 L-6 -3 L0 -6 L6 -3 L3 -7 L7 -12Z', '#5d8a3c', 'stroke-width="1"') + shine('M-9 -1 Q-9 4 -5 7', 0.6); },
    rondtomate: function () { return E(0, 2, 17, 11, '#b23a29') + E(0, 0, 17, 11, '#e4604a') + E(-7, 0, 4, 3.4, '#f7b18d', NO) + E(6, -3, 4, 3, '#f7b18d', NO) + E(3, 5, 4, 2.6, '#f7b18d', NO); },
    carotte: round('#f39a3d', '#d27621', 11), courgette: function () { return E(0, 2, 15, 10, '#4b7a38') + E(0, 0, 15, 10, '#6c9c48') + E(0, 0, 12, 7.6, '#e9efb6', NO) + E(-3, -1, 1.6, 1, '#b9c877', NO) + E(4, 1, 1.6, 1, '#b9c877', NO) + E(0, 3, 1.6, 1, '#b9c877', NO); },
    concombre: function () { return E(0, 2, 15, 10, '#2f6b3c') + E(0, 0, 15, 10, '#4c8c4c') + E(0, 0, 12.4, 8, '#e2f2c8', NO) + E(-4, 0, 2, 1, '#a7cd91', NO) + E(4, -1, 2, 1, '#a7cd91', NO) + E(1, 3, 2, 1, '#a7cd91', NO); },
    batoncarotte: stick('#f39a3d'), poivron: stick('#dc4a35'), poivronjaune: stick('#f3bb3a'), poivronvert: stick('#6c9f45'), frite: stick('#f0b65c'),
    poivronfarci: function () { return P('M-29 -5 C-35 28 -13 34 0 32 C13 34 35 28 29 -5Z', '#d94934') + E(0, -6, 29, 13, '#b93826') + P('M-24 -6 C-20 -25 20 -25 24 -6 C16 3 -16 3 -24 -6Z', '#ecd49a') + E(-9, -12, 4, 3, '#86ad52', NO) + E(5, -15, 4, 3, '#dd5d43', NO) + E(12, -8, 4, 3, '#86ad52', NO) + E(-2, -6, 4, 3, '#f3a043', NO) + shine('M-23 6 Q-23 18 -16 24'); },
    brocoli: function () { return P('M-5 3 L-6 18 Q0 21 6 18 L5 3Z', '#b8cf83') + E(-10, -1, 9.5, 8.5, '#568b3d') + E(10, -1, 9.5, 8.5, '#568b3d') + E(0, -8, 12, 10, '#6ba34a') + E(-4, -11, 4, 3, '#92c268', NO) + E(5, -6, 3, 2.4, '#92c268', NO) + E(-11, -3, 3, 2.2, '#7bb055', NO); },
    choufleur: function () { return P('M-5 3 L-6 17 Q0 20 6 17 L5 3Z', '#dfe3b4') + E(-10, -1, 10, 8.5, '#f6ecd2') + E(10, -1, 10, 8.5, '#f6ecd2') + E(0, -8, 12, 10, '#fff8e6') + L('M-6 -6 q4 -3 7 0 M6 -1 q4 -3 7 0 M-14 0 q3 -3 6 0', '#d5bd8b', 1.7); },
    feuille: function () { return P('M-19 6 C-20 -10 0 -19 19 -8 C18 8 -2 15 -19 6Z', '#6fa548') + L('M-15 4 Q0 -4 15 -7 M-4 -1 L-5 -8 M4 -4 L7 3', '#a9d07f', 1.7); },
    salade: function () { return P('M-29 8 C-37 -4 -26 -15 -18 -13 C-14 -26 2 -24 6 -17 C16 -25 31 -13 27 -4 C36 4 26 15 15 12 C6 18 -20 18 -29 8Z', '#8dbb55') + L('M-18 4 Q-2 -6 16 -6 M-8 -1 Q-10 -9 -14 -11 M4 -4 Q8 6 15 7', '#d4e7a0', 2.2) ; },
    roquette: function () { return P('M-19 7 C-14 3 -16 -4 -10 -3 C-8 -11 -2 -7 0 -6 C4 -14 12 -11 18 -10 C15 -3 10 -1 8 2 C6 8 0 5 -3 6 C-8 12 -14 9 -19 7Z', '#5c9440') + L('M-15 6 L12 -7', '#a5cc7c', 1.5); },
    chourouge: function () { return P('M-14 3 C-10 -9 4 -11 14 -5 C8 -3 0 -3 -6 4 C-9 7 -13 7 -14 3Z', '#8d4a86') + L('M-9 1 Q0 -7 9 -6', '#dcb2d6', 1.8); },
    basilic: function () { return P('M0 1 C-15 -1 -18 -13 -9 -15 C-2 -13 1 -6 0 1Z', '#5f9c43') + P('M0 1 C15 -1 18 -13 9 -15 C2 -13 -1 -6 0 1Z', '#74b04f') + P('M0 0 C-7 7 -4 14 0 15 C5 13 7 7 0 0Z', '#5f9c43') + L('M0 0 L-8 -10 M0 0 L8 -10', '#b8dc93', 1.2); },
    brin: function () { return L('M-15 9 Q-1 2 15 -10', '#5c8440', 1.8) + P('M-6 5 q-7 -7 -10 -4 q3 6 10 4 M2 0 q-5 -9 -9 -7 q2 7 9 7 M9 -5 q-3 -9 -7 -8 q1 7 7 8 M-1 2 q7 3 9 -1 q-5 -3 -9 1 M7 -4 q7 3 9 -1 q-5 -3 -9 1', '#7aab53', 'stroke-width=".9"'); },
    persil: function () { return P('M-6 2 q-3 -5 1 -6 q1 -5 5 -2 q5 -1 4 4 q3 4 -2 5 q-5 3 -8 -1Z', '#5f9a42', 'stroke-width=".9"'); },
    champignon: function () { return P('M-5 0 L-6 13 Q0 17 6 13 L5 0Z', '#f5e8cf') + P('M-19 2 C-19 -15 19 -15 19 2 C11 6 -11 6 -19 2Z', '#cfa06a') + P('M-14 2 C-8 -2 8 -2 14 2 C8 5 -8 5 -14 2Z', '#8b6240', NO) + shine('M-12 -4 Q-7 -10 0 -10', 0.55); },
    betterave: function () { return cubes('#a02f59')(); },
    rondbetterave: function () { return E(0, 2, 19, 12, '#6f1d41') + E(0, 0, 19, 12, '#ab3565') + '<ellipse rx="13" ry="8" fill="none" stroke="#d66a96" stroke-width="1.7"/><ellipse rx="6.5" ry="4" fill="none" stroke="#d66a96" stroke-width="1.7"/>'; },
    patatedouce: cubes('#ee8f45'), potiron: cubes('#f2a23c'), pdt: cubes('#f1d584'), tofu: cubes('#fbf3dc'), tofugrille: cubes('#e2ae66'), feta: cubes('#fffaf0'), mangue: cubes('#fbb53a'), pomme: function () { return P('M-19 5 C-15 -13 12 -17 19 -3 C10 7 -10 13 -19 5Z', '#d8503f') + P('M-17 5 C-10 -8 9 -11 17 -3 C8 6 -9 11 -17 5Z', '#fdf1c9', NO) + E(1, 0, 2.4, 1.4, '#7a4b2b', NO); },
    quartierpotiron: function () { return P('M-33 -5 C-22 23 22 23 33 -5 C24 -1 18 0 0 0 C-18 0 -24 -1 -33 -5Z', '#ef9333') + P('M-33 -5 C-29 25 29 25 33 -5 C30 32 -30 32 -33 -5Z', '#527a45') + L('M-13 4 Q0 9 13 4', '#ffd089', 2.4); },
    aubergine: function () { return E(0, 3, 21, 13, '#43264e') + E(0, 0, 21, 13, '#6b3d74') + E(0, 0, 17.6, 10, '#ecd9a8', NO) + L('M-9 -2 q4 -4 8 0 M2 3 q4 -4 8 0', '#b98d4f', 2); },
    poireau: function () { return E(0, 0, 10, 8, '#dcebb2') + '<ellipse rx="6" ry="4.6" fill="none" stroke="#8ab55b" stroke-width="1.6"/>' + E(0, 0, 2.4, 1.8, '#f9fbe2', NO); },
    asperge: function () { return P('M-37 5 L14 -8 C27 -13 38 -10 36 -6 C35 -1 24 1 16 0 L-36 12Z', '#7fae4e') + L('M12 -7 L17 -2 M21 -9 L24 -3 M-10 -1 L-6 3', '#4f7d35', 1.8); },
    fenouil: function () { return P('M-15 9 C-19 -8 -6 -13 0 -24 C6 -13 19 -8 15 9 C8 15 -8 15 -15 9Z', '#eef3cf') + L('M-6 8 Q-6 -5 0 -15 Q6 -5 6 8', '#b4cc86', 2); },
    olive: function () { return E(0, 0, 8.5, 7, '#4a4a3c') + E(3, -1, 2.6, 2.2, '#c74f38', 'stroke-width=".7"') + E(-4, -3, 2, 1.3, '#fff', NO + ' opacity=".5"'); },
    mais: dots('#f9c93c', 5), petitpois: dots('#8dbf4c', 6), edamame: dots('#9ccb58', 7.5), poischiche: dots('#e9c077', 8), haricotrouge: dots('#94332f', 8), haricotblanc: dots('#fbf0d6', 8), lentille: dots('#6e7a45', 4), beluga: dots('#3b3533', 4), corail: dots('#f08a4b', 4), grenade: dots('#cc2f49', 4.6), canneberge: dots('#b32a3c', 6), capre: dots('#7c8f4a', 4),
    amande: function () { return P('M-11 3 C-8 -8 6 -8 12 -1 C7 8 -6 10 -11 3Z', '#c98a4d', 'stroke-width="1.1"') + L('M-6 1 L6 -2', '#8d5a2c', 1.1); },
    noix: function () { return P('M-12 2 C-14 -8 -4 -11 0 -7 C5 -11 14 -8 12 2 C9 10 -9 10 -12 2Z', '#c4945c') + L('M0 -6 L0 7 M-6 -4 q-3 4 1 7 M6 -4 q3 4 -1 7', '#7f5530', 1.5); },
    noisette: function () { return E(0, 0, 8.5, 8, '#c0803f') + P('M-8 -2 C-6 -10 6 -10 8 -2 C3 -5 -3 -5 -8 -2Z', '#ecd0a0', NO); },
    cajou: function () { return P('M-10 5 C-13 -7 3 -12 11 -4 C9 1 3 -2 0 2 C-1 7 -8 10 -10 5Z', '#f2d9a5', 'stroke-width="1.1"'); },
    pistache: dots('#a5bd57', 6), pignon: dots('#f5dfae', 4.4), chataigne: function () { return P('M0 -12 C12 -8 15 6 7 9 L-7 9 C-15 6 -12 -8 0 -12Z', '#87492a') + P('M-9 6 L9 6 L7 10 L-7 10Z', '#dcb586', NO) + shine('M-6 -4 Q-3 -8 0 -8', 0.5); },
    cacahuete: function () { return P('M-12 2 C-13 -7 -4 -8 0 -4 C4 -8 14 -8 13 1 C12 8 4 8 0 4 C-4 8 -11 8 -12 2Z', '#dfae6a', 'stroke-width="1.1"') + L('M-7 -1 l2 3 M5 -2 l2 3', '#a87438', 1.2); },
    myrtille: berry('#4f619e'), framboise: function () { var i, s = P('M-9 -5 C-7 -13 7 -13 9 -5 C9 5 3 11 0 12 C-3 11 -9 5 -9 -5Z', '#d9405a'), p = [[-4, -5], [3, -6], [-1, 0], [5, 0], [-5, 1], [1, 5]]; for (i = 0; i < p.length; i++) s += E(p[i][0], p[i][1], 2.6, 2.3, '#ef7a88', NO); return s; },
    cerise: function () { return L('M0 -6 Q3 -19 12 -23', '#5c8440', 2) + E(0, 0, 10, 9.5, '#a8233b') + E(-3.5, -4, 2.4, 1.7, '#fff', NO + ' opacity=".7"'); },
    raisin: dots('#6b3b3a', 5), datte: function () { return P('M-15 2 C-14 -8 10 -10 16 -2 C14 8 -10 10 -15 2Z', '#7c4626') + L('M-8 -1 Q0 -4 9 -2', '#c1875a', 1.7); },
    fraise: function () { var i, s = P('M-12 -6 C-9 -15 9 -15 12 -6 C12 5 4 13 0 15 C-4 13 -12 5 -12 -6Z', '#e0454a') + P('M0 -8 L-9 -13 L-4 -14 L0 -18 L4 -14 L9 -13Z', '#6aa045', 'stroke-width="1"'), p = [[-5, -4], [4, -4], [0, 2], [-5, 4], [5, 4], [0, 9]]; for (i = 0; i < p.length; i++) s += E(p[i][0], p[i][1], 1, 1.4, '#ffe08a', NO); return s; },
    banane: function () { return E(0, 2, 13, 9, '#dcb546') + E(0, 0, 13, 9, '#fdeeb0') + E(-3, 0, 1.3, 1, '#9b713a', NO) + E(3, -1, 1.3, 1, '#9b713a', NO) + E(0, 3, 1.3, 1, '#9b713a', NO); },
    kiwi: function () { var i, a, s = E(0, 0, 15, 10.5, '#7a5a35') + E(0, -1, 13.4, 9, '#9cc84a', NO) + E(0, -1, 4.4, 3, '#f4f6d2', NO); for (i = 0; i < 9; i++) { a = i * 0.7; s += E(Math.cos(a) * 7, -1 + Math.sin(a) * 4.7, 1, 1, '#35301f', NO); } return s; },
    dragon: function () { var i, s = E(0, 2, 17, 11.5, '#c63172') + E(0, 0, 17, 11.5, '#e85a94') + E(0, 0, 13.6, 8.6, '#fff8f4', NO); for (i = 0; i < 14; i++) s += E(-9 + rnd() * 18, -5 + rnd() * 10, 0.9, 0.9, '#35301f', NO); return s; },
    citron: citrus('#fbdf55', '#f6cd2f'), citronvert: citrus('#c0dc62', '#7fb23f'), orange: citrus('#fbab3d', '#f18a24'),
    peche: halfFruit('#f9a35c', '#fdca79', '#a0532f'), abricot: halfFruit('#f7a73f', '#fcc868', '#8d4f2a'),
    poire: function () { return P('M0 -31 C9 -31 9 -17 14 -8 C27 8 17 27 0 27 C-17 27 -27 8 -14 -8 C-9 -17 -9 -31 0 -31Z', '#cdab4a') + P('M0 -25 C5 -25 6 -14 10 -6 C20 8 13 21 0 21 C-13 21 -20 8 -10 -6 C-6 -14 -5 -25 0 -25Z', '#fdeebd', NO) + E(0, 8, 5, 5.6, '#b98a4c', 'stroke-width="1"') + L('M0 -30 q0 -7 5 -10', '#6d4a2c', 2.6); },
    pommeentiere: function () { return P('M0 -20 C16 -30 34 -14 27 8 C22 27 8 30 0 25 C-8 30 -22 27 -27 8 C-34 -14 -16 -30 0 -20Z', '#cf5a3a') + E(0, -19, 12, 5, '#7e4526') + E(-3, -20, 4, 3, '#d9a765') + E(4, -19, 4, 3, '#b67b41') + L('M2 -21 Q4 -31 11 -34', '#6d4a2c', 2.8) + shine('M-19 -4 Q-20 8 -13 16', 0.6); },
    chipspomme: function () { return P('M-22 2 C-24 -10 -8 -15 2 -12 C15 -15 26 -5 21 6 C13 14 -14 14 -22 2Z', '#d9793f') + P('M-18 1 C-19 -7 -7 -11 2 -8 C12 -11 21 -4 17 4 C10 10 -11 10 -18 1Z', '#f7d999', NO) + P('M0 -4 L2 0 L6 0 L3 3 L4 6 L0 4 L-4 6 L-3 3 L-6 0 L-2 0Z', '#a46a35', NO); },
    figue: halfFruit('#7a4a7c', '#e8788a', '#f3b7a6'),
    choco: function () { return P('M-10 -4 L4 -8 L11 -2 L-3 3Z', '#7d4a30') + P('M-10 -4 L-3 3 L-3 8 L-10 1Z', '#55301f') + P('M-3 3 L11 -2 L11 3 L-3 8Z', '#663a26'); },
    tablette: function () { return P('M-54 0 L4 -24 L56 -2 L-2 25Z', '#6b3d28') + P('M-54 0 L-2 25 L-2 33 L-54 8Z', '#4b291a') + P('M-2 25 L56 -2 L56 6 L-2 33Z', '#573020') + L('M-35 -8 L18 16 M-15 -16 L38 7 M-28 12 L30 -13', '#8f5b3f', 2.4); },
    eclat: function () { return P('M-44 2 L-16 -20 L18 -16 L46 -2 L24 18 L-14 22Z', '#5d3422') + P('M-44 2 L-14 22 L24 18 L46 -2 L45 5 L24 26 L-14 30 L-44 9Z', '#42231a') + shine('M-22 -8 L4 -14', 0.35); },
    copeau: function () { return P('M-9 2 q4 -8 10 -5 q7 0 8 4 q-6 -2 -9 1 q-5 4 -9 0Z', '#6b3d28', 'stroke-width=".8"'); },
    coco: function () { return P('M-10 2 Q0 -7 11 -3 Q1 -1 -8 5Z', '#fffdf4', 'stroke-width=".9"'); },
    sesame: dots('#f8e6b8', 2.4), sesamenoir: dots('#3a3230', 2.4), chia: dots('#4c4648', 1.9), graine: dots('#93a95c', 3.2), lin: dots('#9a6034', 2.4), tournesol: dots('#a39d84', 3.4), granola: function () { return P('M-6 2 L-3 -5 L4 -5 L7 1 L1 5Z', '#d59a51', 'stroke-width=".9"'); }, epice: dots('#b0592c', 1.8), curcuma: dots('#e8a21f', 1.8), sucre: dots('#ffffff', 1.8), poivre: dots('#4d4039', 1.5),
    algue: function () { return P('M-15 4 C-8 -11 2 1 6 -9 C12 -11 17 -3 11 3 C4 11 -10 13 -15 4Z', '#2f5f49') + L('M-9 3 Q0 -2 9 -4', '#6fa283', 1.7); },
    gingembre: function () { return P('M-13 3 C-11 -9 2 -6 4 -11 C12 -13 15 -3 9 0 C12 9 -9 13 -13 3Z', '#ecc98a') + E(-1, 1, 5, 3.4, '#f9e7ad', NO); },
    cannelle: function () { return P('M-31 5 L27 -11 L31 -3 L-27 13Z', '#a4623a') + E(29, -7, 3, 5, '#6d3d22') + L('M-24 6 L22 -7', '#cf9163', 1.7); },
    maki: function () { return P('M-19 -5 L-19 11 C-19 22 19 22 19 11 L19 -5Z', '#2f4238') + E(0, -5, 19, 12, '#2f4238') + E(0, -5, 15.500, 9.200, '#fffdf5', NO) + E(-3, -6, 5.500, 3.600, '#f08a68', NO) + E(4.500, -4, 4.500, 3.200, '#9cc25a', NO) + shine('M-13 4 Q-12 10 -7 13', 0.35); },
    california: function () { var s = P('M-19 -5 L-19 11 C-19 22 19 22 19 11 L19 -5Z', '#fbf3df') + E(0, -5, 19, 12, '#fffdf5') + E(0, -5, 10.500, 6.600, '#2f4238', NO) + E(0, -5, 8.600, 5.200, '#fffdf5', NO) + E(-2.500, -5.500, 4, 2.800, '#ee7a5e', NO) + E(3.500, -4, 3.600, 2.500, '#9cc25a', NO), i;
      for (i = 0; i < 9; i++) s += E(-15 + i * 3.800, 6 + rnd() * 8, 1.500, 1, i % 3 ? '#d9a860' : '#4a3b33', NO); return s; },
    nigiri: function () { return P('M-24 3 C-24 -5 24 -5 24 3 L23 12 C20 18 -20 18 -23 12Z', '#fffdf5') + P('M-27 2 C-25 -13 22 -15 27 -3 C28 3 24 5 20 3 C6 -1 -10 1 -22 6 C-26 7 -28 5 -27 2Z', '#f28f6b') + L('M-14 -7 q4 5 1 9 M-2 -9 q4 5 1 9 M10 -9 q4 5 1 9', '#fbd0ba', 2); },
    rouleau: roll('#f4efdd', '#e58a62'), rouleaufrit: roll('#e0a55c', '#7aa24e'),
    riz: grains('#fbf3df'), riznoir: grains('#54465a'), quinoa: grains('#ead39c'), rizcomplet: grains('#d9b787'), sarrasin: grains('#b08a5d'), millet: grains('#f3cb62'),
    polenta: function () { return P('M-46 12 C-50 -8 -30 -20 -6 -17 C18 -24 48 -12 46 8 C38 23 -34 24 -46 12Z', '#f6c750') + L('M-28 2 Q-8 -9 14 -4 M-8 10 Q12 3 30 7', '#fde597', 3); },
    puree: function () { return P('M-44 12 C-46 -6 -26 -10 -20 -17 C-8 -28 12 -25 18 -15 C36 -14 47 0 43 12 C32 22 -32 22 -44 12Z', '#f5a65d') + L('M-24 2 Q-6 -10 16 -4 M-16 11 Q6 2 28 8', '#ffd3a0', 3); },
    pureeblanche: function () { return P('M-44 12 C-46 -6 -26 -10 -20 -17 C-8 -28 12 -25 18 -15 C36 -14 47 0 43 12 C32 22 -32 22 -44 12Z', '#fbeecb') + L('M-24 2 Q-6 -10 16 -4 M-16 11 Q6 2 28 8', '#fffaea', 3) + L('M-4 -14 Q10 -12 18 -6', '#dfc58e', 2); },
    nouilles: function () { var s = P('M-50 12 C-52 -14 -24 -25 0 -24 C26 -25 52 -12 50 12 C36 25 -36 25 -50 12Z', '#f6e6bd'), i; for (i = 0; i < 9; i++) s += L('M' + (-42 + i * 5) + ' ' + (10 - i * 2) + ' C' + (-24 + i * 3) + ' ' + (-26 + i * 5) + ' ' + (12 + i * 3) + ' ' + (22 - i * 5) + ' ' + (32 + i) + ' ' + (-10 + i * 3), i % 2 ? '#d5b777' : '#fffaeb', 2.4); return s; },
    zoodles: function () { var s = P('M-50 12 C-52 -14 -24 -25 0 -24 C26 -25 52 -12 50 12 C36 25 -36 25 -50 12Z', '#a5c869'), i; for (i = 0; i < 9; i++) s += L('M' + (-42 + i * 5) + ' ' + (10 - i * 2) + ' C' + (-24 + i * 3) + ' ' + (-26 + i * 5) + ' ' + (12 + i * 3) + ' ' + (22 - i * 5) + ' ' + (32 + i) + ' ' + (-10 + i * 3), i % 2 ? '#64933f' : '#d6e8a2', 2.6); return s; },
    penne: function () { return P('M-17 1 L12 -11 L17 -2 L-11 10Z', '#f3cd7d') + E(14.5, -6.5, 3, 5.2, '#a97737') + L('M-10 1 L9 -7', '#fff0c0', 1.6); },
    cookiechoco: cookie('#d99e5c', '#5d3422'), cookiefruit: cookie('#e3b06c', '#a8324a'), biscuit: cookie('#e2b06a', '#b8743c'), biscuitvert: cookie('#e5a257', '#5f9440'), petitpain: function () { return P('M-31 6 C-34 -16 -14 -24 2 -22 C22 -24 36 -10 31 7 C22 18 -22 18 -31 6Z', '#d69a55') + L('M-16 -9 L-7 1 M-2 -13 L6 -3 M12 -12 L18 -3', '#f7dba6', 3.4) + shine('M-22 -4 Q-19 -12 -11 -15', 0.4); },
    boule: ball('#74452c', '#e8c79a'), boulecoco: ball('#c98f55', '#fffaf0'), truffe: ball('#8aa84c', '#cfdf96'), falafel: ball('#b87b3a', '#8aa84c'), rose: ball('#caa06a', '#fff3da'), boulette: ball('#a96440', '#7fa052'),
    barre: bar('#a5683a', '#e6bd82'), barrechoco: bar('#5d3422', '#d9a765'), barrefruit: bar('#cf9450', '#a8324a'), caramel: function () { return cubes('#c47f3a')() + shine('M-3 -5 L3 -6'); },
    brownie: function () { return P('M-36 -8 L2 -24 L38 -9 L0 9Z', '#f6e7c6') + P('M-36 -8 L0 9 L0 30 L-36 12Z', '#5d3422') + P('M0 9 L38 -9 L38 11 L0 30Z', '#4a281b') + E(-6, -10, 9, 3.6, '#8a5a3c', NO + ' opacity=".7"') + E(12, -8, 8, 3, '#8a5a3c', NO + ' opacity=".6"'); },
    part: function () { return P('M-50 -2 L42 -26 L46 4Z', '#fbe07a') + P('M-50 -2 L46 4 L46 24 L-50 10Z', '#f3cf60') + P('M-50 8 L46 21 L46 30 L-50 16Z', '#c98a48') + shine('M-22 -4 L22 -14', 0.6); },
    gateau: function () { return P('M-62 0 L-62 26 C-50 46 50 46 62 26 L62 0Z', '#8a5230') + E(0, 0, 62, 25, '#a4683d') + E(0, -2, 53, 19, '#6b3d28', NO) + shine('M-38 -8 Q-16 -18 10 -17', 0.45); },
    gateaucarotte: function () { return P('M-62 0 L-62 26 C-50 46 50 46 62 26 L62 0Z', '#c5803f') + E(0, 0, 62, 25, '#fdf3d8') + L('M-60 12 C-30 32 30 32 60 12', '#fdf3d8', 5) + shine('M-38 -8 Q-16 -18 10 -17', 0.8); },
    fondant: function () { return P('M-29 -8 L-26 20 Q0 32 26 20 L29 -8Z', '#cf8f4a') + E(0, -8, 29, 13, '#e8b36b') + L('M-19 4 L-17 20 M0 8 L0 24 M18 4 L16 20', '#a86a32', 1.6); },
    muffinmyrtille: muffin('#e6b56c', '#4f619e'), muffinchoco: muffin('#d58a43', '#5d3422'), muffinbanane: muffin('#e9bd6d', '#a86c38'), muffinvert: muffin('#dcb863', '#5f9440'), muffinolive: muffin('#dca65a', '#4a4a3c'), muffinmais: muffin('#f3c64e', '#e3a85e'), minichoco: muffin('#7c482e', '#f3d9a5'), madeleine: function () { return P('M-26 5 C-25 -15 14 -21 28 -5 C24 14 -16 20 -26 5Z', '#eab963') + L('M-20 5 C-6 -4 10 -8 24 -5 M-15 -5 C-4 -11 8 -13 18 -11 M-14 11 C0 6 12 4 21 5', '#bd7c35', 1.9); },
    cake: loaf('#c47f3e', '#f1cd86', '#d9572f'), painepice: loaf('#a2602f', '#c98a4d', '#8a4c22'), bananabread: loaf('#b97836', '#f0cb80', '#5d3422'), pain: loaf('#c18a4e', '#ecd5a2', '#9a6034'), cakepoulet: loaf('#cf9a4e', '#f6dd9b', '#6c9f45'),
    toastavocat: toast('#b7ce6a'), toastamande: toast('#c98f55'), tranchepatate: toast('#f29a4c'), toasttomate: toast('#e4604a'),
    toastsaumon: function () { return toast('#b7ce6a')() + '<g transform="translate(-13 -8) scale(.8)">' + S.saumonfume() + '</g><g transform="translate(16 -7) scale(.75)">' + S.oeuf() + '</g><g transform="translate(-2 1) scale(.6)">' + S.brin() + '</g>'; },
    toastbanane: function () { return toast('#c98f55')() + '<g transform="translate(-20 -9) scale(.85)">' + S.banane() + '</g><g transform="translate(0 -6) scale(.85)">' + S.banane() + '</g><g transform="translate(20 -9) scale(.85)">' + S.banane() + '</g>'; },
    toastpatate: function () { return toast('#f29a4c')() + P('M-26 -8 C-20 -17 18 -18 27 -9 C20 -1 -18 0 -26 -8Z', '#c98f55', 'stroke-width="1"') + '<g transform="translate(-9 -9) scale(.7)">' + S.amande() + '</g><g transform="translate(11 -8) scale(.7)">' + S.amande() + '</g>'; },
    croque: function () { return P('M-48 10 L-6 -24 L52 4 L10 38Z', '#d99a4c') + P('M-48 10 L10 38 L10 48 L-48 20Z', '#f6d98a') + P('M10 38 L52 4 L52 14 L10 48Z', '#eeb95c') + L('M-44 20 L10 45 L50 13', '#e88a86', 4) + L('M-26 8 L16 28 M-10 -4 L32 16', '#a5662b', 3) + shine('M-24 2 L-8 -11', 0.4); },
    gaufre: function () { return P('M-52 0 C-52 -20 52 -20 52 0 C52 24 -52 24 -52 0Z', '#c5843c') + P('M-52 -4 C-52 -25 52 -25 52 -4 C52 18 -52 18 -52 -4Z', '#eab55f') + L('M-34 -16 L-28 10 M-14 -20 L-10 13 M8 -20 L10 13 M29 -17 L29 10 M-49 -8 Q0 -16 49 -8 M-49 2 Q0 -4 49 2', '#b87530', 2.6); },
    crepe: function () { return P('M-50 16 C-46 -14 -10 -32 40 -18 C46 -4 20 18 -50 16Z', '#f2ca7a') + L('M-42 12 C-24 -6 8 -16 36 -14 M-34 14 C-14 4 10 -4 28 -6', '#bf8440', 2) + E(-10, -8, 3, 2, '#c98f4b', NO) + E(8, -14, 3.6, 2, '#c98f4b', NO) + E(-22, 4, 3, 2, '#c98f4b', NO); },
    galette: patty('#dba24e'), galetteverte: patty('#a8ae4d'),
    creme: scoop('#fffaf0', '#ecdcbc'), glacevio: scoop('#a98cc9', '#7f62a8'), glacerose: scoop('#ef7f96', '#c9506d'), mousse: scoop('#7d4a30', '#a8714d'), dip: scoop('#f2dcae', '#d3ae6c'), diprose: scoop('#d7608c', '#f0a0bb'), dipvert: scoop('#afc95c', '#7da03c'), dipbrun: scoop('#c0935c', '#94683a'), yaourt: scoop('#fdf9ec', '#e6dcc0'),
    morue: function () { return P('M-46 14 C-50 -10 -24 -28 2 -25 C28 -28 50 -8 46 14 C30 25 -30 25 -46 14Z', '#fbf0d3') + L('M-28 0 Q-10 -14 12 -8 M-20 11 Q4 0 28 6', '#e0c994', 2.8) + E(-14, -8, 3, 2, '#7fae4e', NO) + E(10, 3, 3, 2, '#7fae4e', NO) + E(18, -10, 3, 2, '#7fae4e', NO); },
    laitue: function () { return P('M-44 6 C-54 -12 -32 -24 -18 -18 C-6 -31 18 -28 24 -18 C44 -22 54 -4 42 8 C28 25 -30 26 -44 6Z', '#8cbd55') + P('M-32 4 C-34 -10 -14 -14 0 -13 C18 -15 34 -8 30 5 C18 13 -20 14 -32 4Z', '#c9e08d', NO); },
    timbale: function () { return P('M-40 -8 L-40 20 C-30 33 30 33 40 20 L40 -8Z', '#92274f') + E(0, -8, 40, 15, '#b23f6b') + E(-14, -9, 3, 2, '#e08aab', NO) + E(8, -13, 3, 2, '#e08aab', NO) + E(16, -4, 3, 2, '#e08aab', NO) + E(-3, -3, 3, 2, '#e08aab', NO) + L('M-26 8 l5 3 M-6 14 l6 0 M16 12 l6 -2', '#d56f97', 2.4); },
    timbalesaumon: function () { return P('M-40 -8 L-40 20 C-30 33 30 33 40 20 L40 -8Z', '#ea855f') + E(0, -8, 40, 15, '#f6a482') + E(-14, -9, 4, 2.6, '#cfe08a', NO) + E(8, -13, 4, 2.6, '#cfe08a', NO) + E(16, -4, 4, 2.6, '#cfe08a', NO) + L('M-26 8 l6 3 M-6 14 l7 0 M16 12 l7 -2', '#ffd0ba', 3); }
  };
  // Ingrédients parsemés sur tout le plat
  var FINE = ' sesame sesamenoir chia graine lin tournesol epice curcuma sucre poivre persil pignon lentille beluga corail grenade capre granola coco copeau mais ';
  // Grandes pièces : une position chacune
  function isFine(k) { return FINE.indexOf(' ' + k + ' ') >= 0; }

  function put(k, x, y, s, rot) {
    if (!S[k]) return '';
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(rot) + ') scale(' + n(s * 10) / 10 + ')">' + S[k]() + '</g>';
  }
  function parse(str) {
    var out = [], a = (str || '').split(' '), i, p;
    for (i = 0; i < a.length; i++) if (a[i]) { p = a[i].split('*'); out.push({ k: p[0], c: p[1] ? parseInt(p[1], 10) : 1 }); }
    return out;
  }

  // Dispose les ingrédients dans une ellipse, du fond vers l'avant
  function arrange(str, cx, cy, rx, ry, scale, dome) {
    var it = parse(str), main = [], fine = [], items = [], i, j, a, r, x, y, ang, ax, ay, sp, html = '';
    for (i = 0; i < it.length; i++) (isFine(it[i].k) ? fine : main).push(it[i]);
    for (i = 0; i < main.length; i++) {
      ang = -2.5 + i * 6.283 / main.length;
      r = main.length === 1 ? 0 : (main.length === 2 ? (i ? 0.7 : 0.34) : 0.56);
      ax = Math.cos(ang) * rx * r; ay = Math.sin(ang) * ry * r;
      sp = main.length === 1 ? 0.86 : (main.length === 2 ? (i ? 0.3 : 0.66) : 0.38);
      for (j = 0; j < main[i].c; j++) {
        a = j * 2.4 + i; r = main[i].c === 1 ? 0 : Math.sqrt((j + 0.5) / main[i].c) * sp;
        x = ax + Math.cos(a) * r * rx; y = ay + Math.sin(a) * r * ry;
        items.push({ k: main[i].k, x: x, y: y });
      }
    }
    items.sort(function (p, q) { return p.y - q.y; });
    for (i = 0; i < items.length; i++) {
      x = items[i].x; y = items[i].y;
      html += put(items[i].k, cx + x, cy + y - dome * Math.max(0, 1 - (x * x) / (rx * rx)), scale, rnd() * 24 - 12);
    }
    for (i = 0; i < fine.length; i++) for (j = 0; j < fine[i].c; j++) {
      a = rnd() * 6.283; r = Math.sqrt(rnd()) * 0.84; x = Math.cos(a) * r * rx; y = Math.sin(a) * r * ry;
      html += put(fine[i].k, cx + x, cy + y - dome * Math.max(0, 1 - (x * x) / (rx * rx)) - 2, scale, rnd() * 360);
    }
    return html;
  }

  /* ---------- Vaisselle ---------- */
  var GLAZE = ['#7fb0b4', '#e9dcc0', '#c97b5a', '#88a878', '#6f8fb5', '#e3b565'];
  function shadow(x, y, rx, ry) { return E(x, y, rx, ry, '#5a3a20', NO + ' opacity=".28"'); }
  function steam() {
    return '<g opacity=".7" filter="url(#b)">' + L('M170 96 C150 76 188 62 168 38', '#fff', 7) + L('M204 90 C186 68 224 54 205 26', '#fff', 8) + L('M238 96 C222 78 256 64 240 42', '#fff', 6) + '</g>';
  }
  function bowlBody(g) {
    return shadow(206, 262, 104, 16) + P('M152 246 L158 264 Q200 274 242 264 L248 246Z', mix(g, -0.25)) +
      P('M80 162 C82 220 126 256 200 256 C274 256 318 220 320 162Z', g) + P('M250 250 C296 238 318 205 320 162 L300 166 C298 206 280 236 250 250Z', mix(g, -0.18), NO) +
      L('M92 190 C120 214 280 214 308 190', mix(g, 0.45), 4, 'opacity=".75"') + shine('M98 206 Q108 226 126 237', 0.55) +
      E(200, 162, 120, 40, mix(g, 0.35)) + E(200, 164, 110, 34, mix(g, -0.3));
  }
  function plateBody(g) {
    return shadow(206, 218, 156, 50) + E(200, 208, 152, 54, mix(g, -0.2)) + E(200, 200, 152, 54, '#fdf7e8') +
      '<ellipse cx="200" cy="200" rx="140" ry="48" fill="none" stroke="' + g + '" stroke-width="5" opacity=".85"/>' + E(200, 202, 112, 36, '#f4ead2', 'stroke="#d9c7a0"') + E(200, 204, 106, 32, '#fffaee', NO);
  }
  function boardBody() {
    return shadow(206, 240, 160, 30) + P('M50 186 L322 172 C350 170 372 178 372 188 C372 198 356 202 346 202 L354 232 C350 246 60 258 46 242Z', '#a86f3c') +
      P('M50 180 L322 166 C350 164 376 172 376 182 C376 192 358 197 346 196 L352 224 C348 238 58 250 46 234Z', '#d9a566') + L('M66 198 Q180 186 330 186 M60 216 Q190 212 340 206 M60 230 Q180 232 320 222', '#b98246', 2, 'opacity=".65"') + E(358, 182, 6, 4, '#8d5a2c');
  }

  var V = {
    bol: function (o, g) { return bowlBody(g) + P('M92 164 C104 122 150 112 200 112 C250 112 296 122 308 164 C290 200 110 200 92 164Z', o.c || '#fbf3df') + P('M92 164 C110 200 290 200 308 164 C296 186 250 186 200 186 C150 186 104 186 92 164Z', mix(o.c || '#fbf3df', -0.14), NO) + arrange(o.t, 200, 166, 102, 31, 1.28, 30); },
    creme: function (o, g) { return bowlBody(g) + E(200, 163, 109, 33, o.c) + L('M120 168 C140 184 200 190 250 180', mix(o.c, 0.4), 5, 'opacity=".6"') + arrange(o.t, 200, 160, 88, 22, 1.2, 0); },
    soupe: function (o, g) { return bowlBody(g) + E(200, 163, 109, 33, o.c) + E(182, 158, 78, 20, mix(o.c, 0.2), NO + ' opacity=".7"') +
      (o.s === 0 ? '' : L('M140 164 C150 146 220 144 238 156 C250 168 180 180 172 168 C168 160 200 156 210 163', '#fffaf0', 5, 'opacity=".9"')) + arrange(o.t, 206, 164, 84, 20, 1.15, 0) + steam(); },
    assiette: function (o, g) { return plateBody(g) + (o.c ? E(200, 204, 98, 28, o.c, NO) + E(186, 199, 66, 15, mix(o.c, 0.2), NO) : '') + arrange(o.t, 200, 198, 100, 30, o.z || 1.45, 8) + (o.v ? steam() : ''); },
    piece: function (o, g) { var p = parse(o.t), h = plateBody(g), k = p[0]; if (o.c) h += E(200, 206, 100, 28, o.c, NO); p.shift(); 
      h += '<g transform="translate(200 ' + (o.y || 186) + ') scale(' + (o.z || 2.1) + ')">' + S[k.k]() + '</g>';
      return h + side(o.t.split(' ').slice(1).join(' '), 200, 214, o.d) + (o.v ? steam() : ''); },
    plat: function (o, g) { return shadow(206, 236, 156, 28) + P('M52 166 C52 226 96 246 200 246 C304 246 348 226 348 166Z', g) + P('M44 158 L30 164 Q24 178 40 182 L60 180Z M356 158 L370 164 Q376 178 360 182 L340 180Z', g) + E(200, 166, 150, 48, mix(g, 0.4)) + E(200, 168, 138, 41, mix(g, -0.3)) +
      E(200, 166, 134, 38, o.c) + L('M96 164 q14 -10 30 -2 M140 184 q18 -8 36 0 M226 152 q18 -9 34 0 M250 180 q16 -8 32 -2', mix(o.c, -0.28), 4, 'opacity=".5"') + arrange(o.t, 200, 162, 118, 28, 1.35, 4) + shine('M74 196 Q86 220 112 230', 0.5) + steam(); },
    poele: function (o) { return shadow(196, 232, 146, 28) + P('M306 178 L388 152 C398 150 400 164 390 168 L312 200Z', '#5a4a42') + P('M46 178 C48 224 104 240 190 240 C276 240 330 224 332 178Z', '#40383a') + E(189, 178, 143, 46, '#5d5453') + E(189, 180, 131, 39, '#332c2d') + E(189, 180, 126, 36, o.c) + E(170, 174, 80, 18, mix(o.c, 0.18), NO + ' opacity=".7"') + arrange(o.t, 189, 176, 108, 26, 1.35, 4) + steam(); },
    verre: function (o) { return shadow(210, 258, 70, 13) + P('M140 78 L156 254 Q200 266 244 254 L260 78Z', '#eaf3ee', 'opacity=".95"') + P('M145 112 L157 248 Q200 258 243 248 L255 112Z', o.c, NO) + (o.c2 ? P('M151 182 L157 248 Q200 258 243 248 L249 182 Q200 200 151 182Z', o.c2, NO) : '') + E(200, 112, 55, 13, mix(o.c, 0.3), NO) + '<ellipse cx="200" cy="78" rx="60" ry="14" fill="#fff" fill-opacity=".35"/>' +
      (o.p === 0 ? '' : L('M218 124 L244 34', INK, 9.5) + L('M218 124 L244 34', '#f3a08a', 6.5)) + arrange(o.t, 200, 110, 40, 7, 1.15, 0) + shine('M160 104 L171 232', 0.8) + side(o.d, 200, 246, null, 1); },
    tasse: function (o, g) { return shadow(208, 246, 118, 20) + E(200, 240, 118, 24, mix(g, 0.35)) + E(200, 238, 78, 13, mix(g, 0.05), NO) + L('M280 152 C330 144 330 212 268 210', INK, 19) + L('M280 152 C330 144 330 212 268 210', g, 15) + P('M112 130 C114 206 142 238 200 238 C258 238 286 206 288 130Z', g) + P('M244 226 C272 208 286 176 288 130 L270 134 C270 176 262 206 244 226Z', mix(g, -0.18), NO) + E(200, 130, 88, 27, mix(g, 0.4)) + E(200, 132, 79, 21, o.c) +
      E(188, 128, 50, 11, mix(o.c, 0.3), NO + ' opacity=".75"') + arrange(o.t, 200, 130, 56, 12, 1.05, 0) + shine('M128 160 Q132 196 150 214', 0.6) + steam() + side(o.d, 200, 246, null, 1); },
    bocal: function (o) { return shadow(208, 256, 78, 14) + P('M134 108 C122 120 122 130 122 146 L124 238 Q200 262 276 238 L278 146 C278 130 278 120 266 108Z', '#edf4ee') + P('M130 138 L132 234 Q200 254 268 234 L270 138Z', o.c, NO) + (o.c2 ? P('M131 190 L132 234 Q200 254 268 234 L269 190 Q200 206 131 190Z', o.c2, NO) : '') + E(200, 138, 70, 15, mix(o.c, 0.25), NO) + P('M134 92 L134 110 Q200 126 266 110 L266 92Z', '#f3f7f2') + '<ellipse cx="200" cy="92" rx="66" ry="14" fill="#fff" fill-opacity=".5"/>' + arrange(o.t, 200, 132, 52, 10, 1.25, 10) + shine('M140 150 L142 220', 0.85) + side(o.d, 200, 244, null, 1); },
    coupe: function (o) { return shadow(206, 256, 70, 12) + P('M192 200 L188 246 L212 246 L208 200Z', '#dfeae6') + E(200, 250, 52, 11, '#eaf2ee') + P('M116 116 C122 178 158 206 200 206 C242 206 278 178 284 116Z', '#edf4f0') + P('M124 126 C130 176 162 199 200 199 C238 199 270 176 276 126Z', o.c, NO) + E(200, 118, 84, 20, '#f7fbf7') + E(200, 121, 76, 16, mix(o.c, 0.15), NO) + arrange(o.t, 200, 112, 58, 11, 1.3, 14) + shine('M134 140 Q142 174 164 190', 0.8) + side(o.d, 200, 246, null, 1); },
    pile: function (o, g) { var h = plateBody(g), i, y; for (i = 0; i < 5; i++) { y = 200 - i * 14; h += P('M' + (112 + (i % 2) * 5) + ' ' + (y - 8) + ' C112 ' + (y + 28) + ' 288 ' + (y + 28) + ' ' + (290 - (i % 2) * 5) + ' ' + (y - 8) + 'Z', mix(o.c, 0.35)) + E(201, y - 8, 88, 25, o.c); }
      h += E(201, 135, 74, 18, mix(o.c, 0.16), NO); if (o.n) h += P('M136 134 C148 118 252 116 268 134 C274 146 262 150 260 166 C258 178 248 176 248 162 C246 148 226 152 224 166 C222 194 208 194 208 170 C206 152 170 154 166 162 C164 176 152 174 152 160 C150 148 134 146 136 134Z', o.n, 'opacity=".93"') + shine('M160 132 Q190 122 224 127', 0.6);
      return h + arrange(o.t, 201, 130, 46, 11, 1.3, 6) + side(o.d, 200, 218); },
    planche: function (o) { return boardBody() + arrange(o.t, 194, 202, 112, 20, o.z || 1.6, 6); },
    rangee: function (o, g) { return (o.b ? boardBody() : plateBody(g)) + rows(o.t, o.z || 1.45) + side(o.d, 200, 222); },
    tarte: function (o, g) { var i, a, h = shadow(206, 232, 156, 34) + P('M50 178 C58 236 342 236 350 178Z', mix(g, 0.15)) + E(200, 178, 152, 54, '#cd8f48'); for (i = 0; i < 26; i++) { a = i * 0.2417; h += E(200 + Math.cos(a) * 143, 178 + Math.sin(a) * 48, 13, 8.5, i % 2 ? '#e9b769' : '#dfa658'); } return h + E(200, 178, 130, 42, o.c) + E(180, 170, 86, 20, mix(o.c, 0.25), NO + ' opacity=".7"') + arrange(o.t, 200, 176, 106, 28, 1.35, 0); }
  };
  // Garniture posée devant le plat, sur la table
  function side(str, cx, cy, d, table) {
    var it = parse(str), h = '', i, j, c = 0, tot = 0, pos = table ? [[-122, 0], [122, 4], [-92, 18], [96, 22], [-150, 18], [150, 14]] : [[-104, -8], [104, -8], [-84, 10], [86, 10], [-114, -26], [114, -26], [-58, 19], [60, 19], [0, 24], [-28, 23], [30, 23]];
    for (i = 0; i < it.length; i++) for (j = 0; j < it[i].c; j++) { if (isFine(it[i].k)) { tot = rnd() * 6.28; h += put(it[i].k, cx + Math.cos(tot) * 84 * Math.sqrt(rnd()), cy - 14 + Math.sin(tot) * 24 * Math.sqrt(rnd()), 1.3, rnd() * 360); } else { h += put(it[i].k, cx + pos[c % pos.length][0], cy + pos[c % pos.length][1], table ? 1.5 : 1.3, rnd() * 24 - 12); c++; } }
    return h;
  }
  // Pièces individuelles rangées (muffins, biscuits, boules…)
  function rows(str, z) {
    var it = parse(str), all = [], i, j, h = '', p;
    for (i = 0; i < it.length; i++) for (j = 0; j < it[i].c; j++) all.push(it[i].k);
    p = { 1: [[0, 0]], 2: [[-54, 0], [54, 2]], 3: [[0, -26], [-52, 8], [52, 10]], 4: [[-42, -24], [44, -24], [-50, 14], [52, 16]], 5: [[-46, -26], [46, -26], [-86, 10], [0, 14], [86, 10]], 6: [[0, -62], [-40, -30], [42, -30], [-82, 8], [0, 14], [82, 8]] }[Math.min(6, all.length)];
    for (i = 0; i < p.length; i++) h += put(all[i], 200 + p[i][0], 186 + p[i][1], z, rnd() * 12 - 6);
    return h;
  }

  /* ---------- Décor : une fenêtre sur la prairie selon le moment ---------- */
  var SKY = {
    'petit-dejeuner': ['#fbd9b0', '#fff3d8', '#b9d48d', '#8fb768', '#fff0b8', 104], 'brunch': ['#9fd3e8', '#eaf7f2', '#a9d183', '#7db15d', '#fff3b0', 60],
    'dejeuner': ['#8cc8e6', '#e4f4f2', '#9fcb78', '#6fa552', '#fff3b0', 46], 'diner': ['#7a7fb5', '#f3b99a', '#7f9f79', '#5d8064', '#ffe3a6', 98], 'snack': ['#f7c3b4', '#fdf0d4', '#bcd48a', '#93b765', '#fff0c0', 70]
  };
  function scene(cat) {
    var s = SKY[cat] || SKY.dejeuner, i, x, h = '<rect width="400" height="300" fill="url(#s)"/>' + E(322, s[5], 25, 25, s[4], NO) + E(322, s[5], 46, 46, s[4], NO + ' opacity=".35"');
    x = rnd() * 60;
    h += '<g opacity=".88">' + E(60 + x, 48, 36, 11, '#fff', NO) + E(78 + x, 39, 22, 13, '#fff', NO) + E(46 + x, 42, 14, 9, '#fff', NO) + E(240 + x / 2, 26, 26, 7, '#fff', NO) + E(252 + x / 2, 20, 15, 8, '#fff', NO) + '</g>';
    h += P('M0 128 C60 92 120 104 190 122 S320 90 400 116 V210 H0Z', mix(s[2], 0.25), NO) + P('M0 148 C90 122 150 140 230 148 S340 128 400 142 V220 H0Z', s[2], NO) + P('M0 170 C80 152 170 166 250 164 S350 156 400 164 V230 H0Z', s[3], NO);
    for (i = 0; i < 4; i++) { x = [22, 50, 352, 382][i]; h += E(x, 126 - (i % 2) * 7, 15, 17, mix(s[3], -0.14), NO) + E(x - 4, 120 - (i % 2) * 7, 8, 8, mix(s[3], 0.12), NO); }
    for (i = 0; i < 16; i++) { x = rnd() * 400; h += E(x, 158 + rnd() * 18, 2.6, 2.2, ['#fff8e0', '#f6c94c', '#f19bb0', '#fff'][i % 4], NO); }
    h += '<rect y="184" width="400" height="116" fill="#c98f58"/>' + P('M0 184 H400 V190 H0Z', '#e8ba82', NO) + L('M0 214 H400 M0 250 H400 M0 284 H400', '#9c6639', 2, 'opacity=".5"') + L('M30 200 q40 -5 80 0 M260 230 q40 6 90 0 M40 268 q50 -6 100 0 M280 268 q40 -4 80 0', '#a87142', 1.8, 'opacity=".5"');
    return h;
  }

  /* ---------- Composition de chaque recette ----------
     v = vaisselle, c = couleur de base, t = ingrédients (nom*quantité),
     d = décor autour, n = nappage, z = taille, v2 = vapeur */
  function R(v, c, t, x) { var o = x || {}; o.k = v; o.c = c; o.t = t; return o; }
  var D = {
    1: R('bocal', '#f1e7d6', 'mangue*7 chia*18', { c2: '#e2d5c2', d: 'gingembre' }), 2: R('creme', '#dcc09a', 'banane*7 epice*16 noix*3'), 3: R('rangee', 0, 'toastavocat*3', { b: 1, z: 1.35, d: 'graine*16 sesame*14' }),
    4: R('piece', 0, 'saumon brin citron lin*18 gingembre', { v: 0 }), 5: R('bol', '#d9c98a', 'poischiche*16 tomate*4 basilic*3 concombre*3'), 6: R('soupe', '#eda63e', 'corail*26 basilic*2 persil*4'), 7: R('piece', 0, 'morue courgette*4 persil*4 citron', { y: 184, z: 1.8 }),
    8: R('piece', '#e3ecc0', 'saumon courgette*3 citron asperge*1 persil*4'), 9: R('soupe', '#f0c878', 'poireau*4 persil*4'), 10: R('assiette', 0, 'polenta agneau*5 pistache*7 persil*4'), 11: R('rangee', 0, 'boule*6', { z: 1.55, d: 'datte amande*2' }), 12: R('assiette', '#fbe3a5', 'abricot*6 brin*2', { z: 1.4 }),
    13: R('coupe', '#6b3d28', 'mousse cerise*3 copeau*5', { d: 'cerise' }), 14: R('rangee', 0, 'fondant*2', { z: 1.75, d: 'peche noisette*2' }), 15: R('rangee', 0, 'barrechoco*4', { b: 1, z: 1.45, d: 'datte noisette*2' }), 16: R('bol', '#c98f55', 'amande*6 noix*5 raisin*7 abricot*2 cajou*5 canneberge*5'), 17: R('rangee', 0, 'barre*4', { b: 1, z: 1.45 }),
    18: R('rangee', 0, 'rose*6', { z: 1.5, d: 'amande*3' }), 19: R('rangee', 0, 'truffe*6', { z: 1.5, d: 'basilic*2' }), 20: R('rangee', 0, 'cookiechoco*5', { z: 1.5, d: 'raisin*3' }), 21: R('rangee', 0, 'cookiefruit*5', { z: 1.45, d: 'canneberge*4' }), 22: R('rangee', 0, 'cookiefruit*3 biscuit*2', { z: 1.45, d: 'amande*3' }), 23: R('rangee', 0, 'biscuit*5', { z: 1.45, d: 'noix chataigne' }), 24: R('rangee', 0, 'cookiechoco*3 biscuit*2', { z: 1.45, d: 'banane*3' }),
    25: R('creme', '#dcb87c', 'pomme*5 granola*10 epice*12'), 26: R('planche', 0, 'painepice', { z: 1.05 }), 27: R('rangee', 0, 'madeleine*5', { z: 1.55, d: 'citron amande' }), 28: R('rangee', 0, 'muffinbanane*3', { z: 1.6, d: 'banane noisette*2' }), 29: R('rangee', 0, 'biscuitvert*5', { z: 1.45, d: 'roquette batoncarotte' }), 30: R('rangee', 0, 'muffinmais*3', { z: 1.6, d: 'poischiche*4' }),
    31: R('planche', 0, 'cake', { z: 1.05 }), 32: R('rangee', 0, 'petitpain*4', { b: 1, z: 1.5 }), 33: R('rangee', 0, 'muffinchoco*3', { z: 1.6, d: 'potiron copeau*3' }), 34: R('rangee', 0, 'muffinolive*3', { z: 1.6, d: 'olive*3 brin' }), 35: R('piece', 0, 'gateaucarotte noix*4', { z: 1.55, y: 170 }), 36: R('piece', 0, 'gateau orange*2', { z: 1.55, y: 170 }), 37: R('rangee', 0, 'minichoco*3', { z: 1.6, d: 'banane*3' }),
    38: R('creme', '#cdb18a', 'aubergine*2 persil*7 sesame*16 citron'), 39: R('verre', '#f0923c', 'persil*3', { c2: '#fbeecb', p: 0, d: 'batoncarotte*2' }), 40: R('piece', 0, 'timbale tournesol*14 persil*6', { z: 1.7, y: 176 }), 41: R('piece', 0, 'timbalesaumon avocat*2 gingembre citron', { z: 1.7, y: 176 }), 42: R('soupe', '#b9d47e', 'concombre*4 basilic*2'), 43: R('assiette', 0, 'pouletroti patatedouce*7 feuille*3', { z: 1.5 }),
    44: R('piece', 0, 'saumon gingembre citronvert lin*20 brin'), 45: R('assiette', '#f6c750', 'agneau*6 pistache*8 brin*2'), 46: R('bol', '#ead39c', 'aubergine*2 poivron*3 courgette*3 grenade*22 persil*6'), 47: R('assiette', '#e0633f', 'penne*14 feta*4 basilic*2', { z: 1.35 }), 48: R('soupe', '#d99b3c', 'feuille*3 lentille*26 tomate'), 49: R('soupe', '#f4e6b8', 'pomme*2 persil*4 gingembre'), 50: R('soupe', '#85ad4d', 'petitpois*8 feuille*2'),
    51: R('soupe', '#ee9a3d', 'chataigne*2 noisette*4'), 52: R('soupe', '#f3b94c', 'poissonblanc brin*2', { s: 0 }), 53: R('soupe', '#f6cd58', 'mais*20 poivron*3 persil*5'), 54: R('coupe', '#5d3422', 'mousse cerise*3', { d: 'cerise' }), 55: R('rangee', 0, 'fondant*3', { z: 1.45, d: 'peche*2' }), 56: R('coupe', '#c85a83', 'glacerose glacevio myrtille*3 framboise*2'), 57: R('assiette', '#f1cf83', 'poire*3 amande*3', { z: 1.45 }), 58: R('creme', '#f7ebcc', 'haricotblanc*8 persil*8 brin'),
    59: R('creme', '#d75a3d', 'tomate*4 basilic*3 olive*3', {}), 60: R('creme', '#e6efc6', 'feuille*3 citron persil*6'), 61: R('creme', '#c98843', 'cacahuete*6 citronvert persil*4'), 62: R('creme', '#c4557c', 'fraise*3 myrtille*5 granola*12 chia*12'), 63: R('creme', '#e3cc9e', 'chataigne*3 noisette*5 epice*8'), 64: R('poele', '#6b9242', 'oeuf*3 curcuma*14 poivre*8'), 65: R('tasse', '#f2b839', 'epice*10', { d: 'cannelle gingembre' }),
    66: R('creme', '#6b3f73', 'mangue*5 banane*4 coco*12'), 67: R('pile', '#d9a055', 'fraise*4', { n: '#e0454a', d: 'fraise*2' }), 68: R('rangee', 0, 'toastpatate*3', { b: 1, z: 1.4 }), 69: R('bocal', '#d59a51', 'granola*14 noix*2 framboise*3', { c2: '#b87a3c', d: 'framboise noix' }), 70: R('bol', '#ead39c', 'poischiche*10 patatedouce*4 brocoli*2 poivron*3 rondbetterave*2'), 71: R('assiette', 0, 'sardine*3 roquette*6 citron tomate*2', { z: 1.45 }),
    72: R('bol', '#f2e2b6', 'nouilles saumonfume*3 feuille*4 sesame*18'), 73: R('bol', '#4d443f', 'beluga*26 betterave*5 noix*4 roquette*3'), 74: R('plat', '#dd8f3c', 'poischiche*9 carotte*5 courgette*4 petitpois*7 persil*7'), 75: R('assiette', 0, 'puree poissonblanc brin citron', { z: 1.35 }), 76: R('soupe', '#a6c465', 'brocoli*3 petitpois*7 courgette*3 basilic', { s: 0 }), 77: R('bol', '#ead39c', 'champignon*6 brin*2 persil*8'),
    78: R('rangee', 0, 'galetteverte*5', { z: 1.5, d: 'feuille*2 citron' }), 79: R('assiette', 0, 'tentacule*3 pdt*6 olive*5 persil*7', { z: 1.4 }), 80: R('bol', '#e2b26a', 'chipspomme*9', { d: 'cannelle' }), 81: R('coupe', '#7f69ae', 'glacevio*2 myrtille*4 banane*2'), 82: R('bocal', '#b9803f', 'noisette*4', { d: 'noisette*3' }), 83: R('tarte', '#fbe07a', 'citron*3 coco*14'), 84: R('rangee', 0, 'eclat*3', { b: 1, z: 1.35, d: 'pistache*22 sucre*12' }), 85: R('rangee', 0, 'muffinvert*3', { z: 1.6, d: 'courgette citron' }),
    86: R('soupe', '#e08a4a', 'haricotblanc*5 carotte*3 courgette*3 petitpois*5 basilic', { s: 0 }), 87: R('creme', '#f0d8a2', 'poischiche*7 sesame*14 persil*5 epice*14'), 88: R('plat', '#d65a3c', 'aubergine*6 rondtomate*5 brin*3'), 89: R('rangee', 0, 'muffinmyrtille*3', { z: 1.6, d: 'myrtille*4' }), 90: R('tasse', '#d9b85a', 'feuille', { d: 'brin' }), 91: R('soupe', '#f7ecc8', 'moule*8 persil*8', { s: 0 }), 92: R('rangee', 0, 'caramel*6', { b: 1, z: 2.4, d: 'datte cajou*2' }), 93: R('assiette', 0, 'crepe*3 banane*5', { z: 1.45 }),
    94: R('rangee', 0, 'poivronfarci*3', { z: 1.4, d: 'persil*8' }), 95: R('creme', '#cb4f7f', 'batoncarotte*4 sesame*14 persil*5'), 96: R('assiette', 0, 'crepe feuille*4 tomate*2 curcuma*12', { z: 1.7 }), 97: R('verre', '#9cc353', 'pomme', { d: 'demiavocat gingembre' }), 98: R('pile', '#e6b25c', 'banane*4', { n: '#c98030', d: 'banane*2' }), 99: R('rangee', 0, 'toastbanane*3', { b: 1, z: 1.4 }), 100: R('creme', '#fdf8ea', 'myrtille*8 noix*3'),
    101: R('assiette', 0, 'saumonfume*3 avocat*3 oeuf brin citron', { z: 1.4 }), 102: R('planche', 0, 'pain', { z: 1.05 }), 103: R('verre', '#94643f', 'choco copeau*3', { d: 'datte*2' }), 104: R('bol', '#f0a064', 'corail*26 carotte*6 persil*9 feuille*2'), 105: R('bol', '#ead39c', 'tomate*3 concombre*4 basilic*3 persil*16 citron'), 106: R('bol', '#5d8f41', 'salade*4 pomme*4 noix*4'), 107: R('assiette', 0, 'rondbetterave*4 sardine*2 pomme*4 brin*2', { z: 1.4 }),
    108: R('bol', '#54465a', 'riznoir crevette*4 edamame*9 avocat*2 sesame*14'), 109: R('rangee', 0, 'laitue*3', { z: 1.25, d: 'poulet*4 avocat*3 tomate*2' }), 110: R('bol', '#f3e5bf', 'haricotblanc*11 thon tomate*3 basilic*3'), 111: R('bol', '#fbf3df', 'thon algue*3 concombre*3 edamame*7 sesamenoir*16'), 112: R('poele', '#a5672f', 'poulet*5 brocoli*5 cajou*6 poivron*3'), 113: R('bol', '#a5c869', 'zoodles basilic*2 pignon*14 tomate*3'),
    114: R('piece', 0, 'poisson orange*2 fenouil*2 brin', { z: 1.9 }), 115: R('poele', '#cf4c33', 'oeuf*4 poivron*4 persil*12'), 116: R('bol', '#b08a5d', 'champignon*4 tofugrille*6 sarrasin persil*8'), 117: R('soupe', '#fbf0d2', 'poulet*4 carotte*4 champignon*2 persil*8', { s: 0 }), 118: R('assiette', 0, 'pureeblanche thon*2 sesame*18 brin', { z: 1.3 }), 119: R('poele', '#cf5334', 'boulette*6 persil*12'), 120: R('assiette', 0, 'quartierpotiron*5 brin*3', { z: 1.45 }),
    121: R('plat', '#f3dca2', 'aubergine*4 rondtomate*3 persil*9'), 122: R('soupe', '#fbf2d8', 'choufleur*2 epice*12'), 123: R('soupe', '#d6a75c', 'tofu*5 algue*3 poireau*4', { s: 0 }), 124: R('creme', '#a9c654', 'demiavocat tomate*2 citronvert persil*8'), 125: R('coupe', '#7d4a30', 'mousse copeau*8', { d: 'choco*2' }), 126: R('assiette', '#e7b467', 'pommeentiere*3 noix*3', { z: 1.35, d: 'cannelle' }), 127: R('coupe', '#ef8aa0', 'glacerose*2 framboise*3 coco*8'), 128: R('tasse', '#f3d774', 'citron', { d: 'gingembre citron' }),
    129: R('rangee', 0, 'tablette', { b: 1, z: 1.9, d: 'amande*5' }), 130: R('rangee', 0, 'boule*4 boulecoco*2', { z: 1.55, d: 'datte amande*2' }), 131: R('creme', '#f6e4a6', 'banane*4 kiwi*3 fraise*2 graine*10 sesame*10'), 132: R('assiette', 0, 'courgette*14 pignon*10 basilic*2', { z: 1.45 }), 133: R('bol', '#54465a', 'riznoir potiron*6 canneberge*7 feuille*3'), 134: R('soupe', '#b8432e', 'haricotrouge*10 viandehachee*7 mais*12 persil*6 poivron*2', { s: 0 }), 135: R('bol', '#e2c491', 'champignon*6 persil*9 amande*3'),
    136: R('bol', '#79a650', 'patatedouce*8 roquette*5 pignon*14'), 137: R('rangee', 0, 'rouleau*4', { z: 1.45, d: 'basilic*2 batoncarotte*2' }), 138: R('bocal', '#cf9a55', 'amande*4 cajou*3 granola*8', { c2: '#b9803f', d: 'amande cajou' }), 139: R('pile', '#b98d5c', 'myrtille*6', { n: '#c97a2a', d: 'myrtille*4' }), 140: R('rangee', 0, 'toastsaumon*2', { b: 1, z: 1.6 }), 141: R('poele', '#d5563a', 'oeuf*3 poivronjaune*4 poivronvert*3 basilic persil*8'), 142: R('creme', '#5f3868', 'granola*14 fraise*3 kiwi*2 banane*4'),
    143: R('rangee', 0, 'gaufre*2', { z: 1.35, d: 'framboise*5 banane*2' }), 144: R('bol', '#ead39c', 'saumonfume*2 avocat*2 demioeuf*2 quinoa feuille*3 sesame*14'), 145: R('planche', 0, 'bananabread', { z: 1.05 }), 146: R('assiette', 0, 'brouille*7 champignon*4 persil*12', { z: 1.45 }), 147: R('rangee', 0, 'saumonfume*5', { b: 1, z: 1.7, d: 'brin*2 citron betterave*2' }), 148: R('rangee', 0, 'muffinvert*3', { z: 1.6, d: 'feta*2 courgette*2' }), 149: R('creme', '#e0528e', 'dragon*3 coco*12 grenade*14 kiwi*2'), 150: R('poele', '#f5c84f', 'tomate*4 courgette*4 poivron*3 feuille*3'),
    151: R('assiette', 0, 'crepe*3 fraise*4 basilic', { z: 1.45 }), 152: R('bocal', '#f3e4c4', 'mangue*6 chia*16', { c2: '#f6bf4d', d: 'mangue*2' }), 153: R('rangee', 0, 'falafel*6', { z: 1.5, d: 'citron persil*4' }), 154: R('assiette', 0, 'anneau*7 rondtomate*2 citron basilic', { z: 1.4 }), 155: R('piece', '#4d443f', 'timbale beluga*18 capre*5 persil*4', { z: 1.6, y: 172 }), 156: R('bol', '#fbf4e2', 'poissonblanc*2 concombre*5 citronvert persil*8'), 157: R('bol', '#f3cb62', 'moule*5 persil*9 millet'), 158: R('rangee', 0, 'rouleau*4', { z: 1.45, d: 'crevette*2 algue' }),
    159: R('assiette', 0, 'rondbetterave*6 fraise*4 roquette*2', { z: 1.45 }), 160: R('assiette', 0, 'thon*3 sesamenoir*18 roquette*2 citronvert', { z: 1.3 }), 161: R('verre', '#a6c065', 'coco*2', { c2: '#fbf4e0', d: 'brin' }), 162: R('soupe', '#a9c566', 'asperge*2 amande*3'), 163: R('bol', '#b08a5d', 'orange*3 basilic*3 grenade*12 sarrasin persil*8'), 164: R('assiette', 0, 'crepe*4 citron', { z: 1.45 }), 165: R('assiette', 0, 'crepe*3 banane*6 choco*2', { z: 1.45 }), 166: R('assiette', 0, 'crepe*3 coco*22 mangue*3', { z: 1.45 }), 167: R('pile', '#e2ae62', 'amande*4 framboise*2', { n: '#c98030', d: 'framboise*3' }),
    168: R('planche', 0, 'cakepoulet', { z: 1.05 }), 169: R('bol', '#fbf3df', 'saumon avocat*3 edamame*9 concombre*2 sesame*18'), 170: R('plat', '#c98a4a', 'choufleur*7 olive*7 persil*8'), 171: R('poele', '#cb4329', 'poivron*9 tomate*4 persil*7'), 172: R('piece', 0, 'croque salade*2', { z: 1.6, y: 170 }), 173: R('tarte', '#f5dd92', 'poireau*13 persil*8'), 174: R('plat', '#f1bd5b', 'persil*14'), 175: R('rangee', 0, 'brownie*3', { z: 1.4, d: 'copeau*8' }), 176: R('bol', '#fbf3df', 'crevette*4 chourouge*4 batoncarotte*4 concombre*3 persil*6 citronvert'),
    177: R('soupe', '#ec9435', 'corail*18 graine*9 curcuma*8'), 178: R('soupe', '#e5a03a', 'poischiche*8 patatedouce*5 feuille*4', { s: 0 }), 179: R('assiette', 0, 'saumon brocoli*4 quinoa citron', { z: 1.35 }), 180: R('soupe', '#c99a3f', 'lentille*30 carotte*4 potiron*4 persil*6', { s: 0 }), 181: R('creme', '#d2b48c', 'pomme*4 noix*4 epice*12'),
    /* Recettes de tous les jours */
    201: R('assiette', 0, 'nouilles viandehachee*7 persil*7', { z: 1.4 }),
    202: R('assiette', 0, 'nouilles viandehachee*9 tomate*2 basilic*2', { z: 1.4 }),
    203: R('plat', '#d9603c', 'rondtomate*5 feta*6 basilic*2'),
    204: R('assiette', 0, 'penne*12 saumonfume*3 citron brin', { z: 1.4 }),
    205: R('assiette', 0, 'penne*12 thon tomate*4 olive*4', { z: 1.4 }),
    206: R('plat', '#f3cf72', 'penne*9 brocoli*4 feta*3'),
    207: R('assiette', 0, 'penne*11 poulet*4 tomate*4 basilic*2', { z: 1.4 }),
    208: R('assiette', 0, 'nouilles crevette*5 persil*9 citron', { z: 1.4 }),
    209: R('soupe', '#e9a94a', 'crevette*6 poivron*3 persil*6', { s: 0 }),
    210: R('soupe', '#dd7a3c', 'poulet*6 persil*7', { s: 0 }),
    211: R('soupe', '#d9a336', 'poulet*5 pdt*3 courgette*3 persil*5', { s: 0 }),
    212: R('bol', '#f6ecd0', 'riz petitpois*9 oeuf carotte*3'),
    213: R('bol', '#fbf3df', 'riz poulet*5 brocoli*4 sesame*16'),
    214: R('bol', '#fbf3df', 'riz agneau*5 poivron*4 sesame*10'),
    215: R('soupe', '#b8452c', 'haricotrouge*10 viandehachee*7 mais*9 persil*5', { s: 0 }),
    216: R('poele', '#f0b93a', 'crevette*4 moule*3 petitpois*8 poivron*4'),
    217: R('assiette', 0, 'nouilles crevette*4 oeuf cacahuete*5 citronvert', { z: 1.4 }),
    218: R('bol', '#fbf3df', 'riz agneau*6 carotte*4 sesame*12'),
    219: R('assiette', 0, 'riz poulet*5 citron olive*4', { z: 1.4 }),
    220: R('rangee', 0, 'petitpain*2', { b: 1, z: 1.7, d: 'frite*7 salade*2 tomate*2' }),
    221: R('poele', '#cf8a3e', 'poulet*5 poivron*5 poivronjaune*4 avocat*2'),
    222: R('rangee', 0, 'rouleaufrit*4', { z: 1.45, d: 'tomate*3 salade*2 mais*8' }),
    223: R('tarte', '#e0683c', 'champignon*5 tomate*3 feta*5 basilic*2'),
    224: R('rangee', 0, 'petitpain*2', { b: 1, z: 1.6, d: 'poulet*5 salade*2 tomate*3' }),
    225: R('assiette', 0, 'poulet*6 pdt*6 dipbrun', { z: 1.4 }),
    226: R('rangee', 0, 'rouleau*4', { z: 1.45, d: 'tomate*3 salade*2 poulet*3' }),
    227: R('plat', '#f3cf72', 'viandehachee*5 persil*7 carotte*2'),
    228: R('assiette', 0, 'pouletroti pdt*6 carotte*4 brin', { z: 1.45 }),
    229: R('assiette', 0, 'pureeblanche viandehachee*8 asperge*3', { z: 1.4 }),
    230: R('assiette', '#d9603c', 'polenta boulette*6 basilic*2', { z: 1.35 }),
    231: R('soupe', '#9c7446', 'lentille*26 carotte*4 agneau*4 persil*5', { s: 0 }),
    232: R('soupe', '#f6e6b8', 'poulet*5 carotte*4 champignon*4 persil*6', { s: 0 }),
    233: R('plat', '#f3d489', 'pdt*7 viandehachee*5 feta*3'),
    234: R('assiette', 0, 'riz poissonblanc citron petitpois*8', { z: 1.4 }),
    235: R('assiette', 0, 'saumon riz asperge*3 citron', { z: 1.35 }),
    236: R('poele', '#e9dcae', 'moule*8 persil*10 frite*5'),
    237: R('assiette', '#f3e3b8', 'nouilles poulet*4 champignon*5 persil*8', { z: 1.35 }),
    238: R('assiette', '#e2a54a', 'polenta poulet*4 carotte*4 courgette*3 poischiche*7', { z: 1.35 }),
    239: R('tarte', '#f2c768', 'viandehachee*7 persil*8 tomate*2'),
    240: R('soupe', '#d2573a', 'poulet*5 poivron*5 poivronjaune*4 persil*5', { s: 0 }),
    241: R('poele', '#cf8a3e', 'pdt*7 agneau*3 tomate*4 basilic*2'),
    242: R('bol', '#a9c869', 'salade*4 poulet*4 tomate*3 demioeuf*2'),
    243: R('soupe', '#e8963f', 'carotte*3 pdt*3 persil*5 feta*2'),
    244: R('assiette', 0, 'croque salade*3 tomate*2', { z: 1.45 }),
    245: R('assiette', 0, 'crepe pdt*4 persil*7 salade*2', { z: 1.55 }),
    246: R('assiette', 0, 'crepe oeuf salade*2 tomate*2', { z: 1.6 }),
    247: R('assiette', 0, 'brouille toastavocat*2 tomate*3', { z: 1.45 }),
    248: R('creme', '#fbf5e6', 'banane*6 granola*10'),
    249: R('assiette', 0, 'crepe*3 fraise*3', { z: 1.45 }),
    250: R('assiette', 0, 'pain fraise*3 banane*3', { z: 1.1 }),
    251: R('verre', '#d9668a', 'coco*2', { d: 'fraise*2 banane*2' }),
    252: R('planche', 0, 'bananabread', { z: 1.05 }),
    253: R('rangee', 0, 'cookiechoco*5', { z: 1.5 }),
    254: R('coupe', '#6b3d28', 'mousse copeau*6'),
    255: R('creme', '#e8c680', 'pomme*5 epice*12 cannelle'),
    256: R('bol', '#f7e3a4', 'mais*24 chipspomme*2'),
    257: R('bol', '#fbf6ea', 'riz saumonfume*4 avocat*3 concombre*3 sesamenoir*14'),
    258: R('rangee', 0, 'california*6', { z: 1.5, d: 'avocat*2 sesame*10' }),
    259: R('rangee', 0, 'maki*6', { z: 1.5, d: 'concombre*3' }),
    260: R('rangee', 0, 'maki*4', { z: 1.6, d: 'crevette*3 avocat*2 saumonfume*2' }),
    261: R('bol', '#fbf6ea', 'riz crevette*4 mangue*4 avocat*2 edamame*7'),
    262: R('rangee', 0, 'maki*2', { z: 2.3, d: 'poulet*3 avocat*2 salade*2' }),
    263: R('rangee', 0, 'nigiri*5', { z: 1.5, d: 'concombre*3' }),
    264: R('rangee', 0, 'maki*3', { z: 1.9, d: 'demioeuf*2 salade*2' }),
    265: R('soupe', '#7d3b2c', 'agneau*5 carotte*4 champignon*3 persil*6', { s: 0 }),
    266: R('soupe', '#c9783a', 'agneau*4 carotte*8 persil*7', { s: 0 }),
    267: R('soupe', '#b8402a', 'agneau*5 poivron*5 persil*6', { s: 0 }),
    268: R('soupe', '#e9c988', 'agneau*3 carotte*4 poireau*3 pdt*3', { s: 0 }),
    269: R('assiette', '#e8cfa0', 'nouilles agneau*4 champignon*5 persil*7', { z: 1.35 }),
    270: R('soupe', '#c98232', 'agneau*5 carotte*4 basilic*2', { s: 0 }),
    271: R('plat', '#a8652e', 'agneau*6 datte*4 amande*5'),
    272: R('soupe', '#c2713a', 'agneau*4 carotte*4 pdt*3 petitpois*8', { s: 0 }),
    273: R('soupe', '#c8642f', 'agneau*5 feuille*4 persil*5', { s: 0 }),
    274: R('assiette', 0, 'pouletroti pdt*5 carotte*4 brin*2', { z: 1.45 }),
    275: R('plat', '#f3cf72', 'viandehachee*4 petitpois*8 carotte*2'),
    276: R('soupe', '#e07a35', 'poulet*6 basilic*2 persil*5', { s: 0 }),
    277: R('soupe', '#b9702f', 'poulet*4 carotte*4 patatedouce*3 cacahuete*4', { s: 0 }),
    278: R('plat', '#e0ae3e', 'poulet*5 citron*2 olive*6 persil*6'),
    279: R('soupe', '#a9602f', 'poulet*5 champignon*5 persil*6', { s: 0 }),
    280: R('soupe', '#dc6a3c', 'poulet*4 poivron*4 asperge*2 basilic*3', { s: 0 }),
    281: R('soupe', '#c4472b', 'agneau*5 tomate*3 haricotrouge*6 persil*5', { s: 0 }),
    282: R('soupe', '#f6e6b8', 'agneau*3 carotte*5 champignon*4 poireau*2', { s: 0 }),
    283: R('tarte', '#dfa14f', 'poulet*3 poireau*4 persil*5'),
    284: R('tarte', '#c98a45', 'viandehachee*6 champignon*4 carotte*2'),
    285: R('tarte', '#f0c25a', 'rondtomate*8 basilic*2'),
    286: R('tarte', '#f2d488', 'saumonfume*4 poireau*5 brin'),
    287: R('tarte', '#fbf1d6', 'viandehachee*8 chipspomme*2 persil*4'),
    288: R('tarte', '#f4dc93', 'courgette*7 feta*5 brin'),
    289: R('rangee', 0, 'petitpain*2', { b: 1, z: 1.6 }),
    290: R('rangee', 0, 'petitpain*3', { b: 1, z: 1.4, d: 'viandehachee*4 salade*2 tomate*2' })
  };

  /* Recettes ajoutées plus tard (ou recettes perso) : composition devinée */
  var WORDS = [['saumon', 'saumon'], ['cabillaud|colin|merlu|poisson|morue', 'poissonblanc'], ['thon', 'thon'], ['sardine|maquereau|hareng', 'sardine*3'], ['crevette|gambas', 'crevette*5'], ['moule', 'moule*5'], ['poulet|dinde|volaille', 'poulet*5'], ['agneau|b[oœ]e?uf|veau|porc|steak|escalope', 'agneau*4'], ['hach[ée]', 'viandehachee*8'], ['[oœ]e?ufs?\\b', 'oeuf*2'], ['tofu|tempeh', 'tofugrille*5'],
    ['p[âa]tes|penne|coquillette|macaroni', 'penne*10'], ['spaghetti|nouille|tagliatelle|linguine', 'nouilles'], ['quinoa', 'quinoa'], ['\\briz\\b', 'riz'], ['polenta|semoule', 'polenta'], ['patate douce|frites', 'patatedouce*5'], ['pommes? de terre', 'pdt*5'], ['pois chiche', 'poischiche*8'], ['haricots? rouge', 'haricotrouge*8'], ['lentille', 'lentille*20'], ['brocoli', 'brocoli*4'], ['courgette', 'courgette*5'], ['champignon', 'champignon*5'], ['carotte', 'carotte*5'], ['poivron|fajita', 'poivron*5'], ['tomate', 'tomate*4'], ['aubergine', 'aubergine*4'], ['avocat|guacamole', 'avocat*3'], ['concombre', 'concombre*4'], ['[ée]pinard', 'feuille*4'], ['salade|laitue', 'salade*2'], ['potiron|potimarron|courge\\b|butternut', 'potiron*5'], ['ma[ïi]s', 'mais*14'], ['petits pois', 'petitpois*8'], ['cacahu[èe]te', 'cacahuete*5'], ['feta|mozzarella|fromage', 'feta*4'],
    ['fraise', 'fraise*4'], ['myrtille', 'myrtille*6'], ['framboise|fruits rouges', 'framboise*5'], ['banane', 'banane*6'], ['mangue', 'mangue*5'], ['pomme(?!s? de terre)', 'pomme*4'], ['chocolat|cacao', 'choco*4'], ['amande', 'amande*4'], ['noix', 'noix*4'], ['citron', 'citron'], ['basilic', 'basilic*2'], ['s[ée]same', 'sesame*14']];
  var KINDS = [['smoothie|jus|milk|latte|cocktail', 'verre', '#e59a86'], ['infusion|th[ée]\\b|chocolat chaud|tisane|caf[ée]', 'tasse', '#d9a860'], ['soupe|velout[ée]|potage|bouillon', 'soupe', '#eba24a'], ['curry|chili|dahl|dhal|tajine|mijot|rago[ûu]t|normande|blanquette', 'soupe', '#e5a544'], ['gratin|lasagne|parmentier|moussaka|tian', 'plat', '#f0c063'], ['pancake', 'pile', '#dfa75a'], ['tarte|quiche|pizza', 'tarte', '#f2c768'], ['wok|po[êe]l[ée]e|shakshuka|frittata|omelette|fajita', 'poele', '#cf8a3e'], ['bowl|bol|salade|riz|risotto|taboul[ée]', 'bol', '#f3e5bf'], ['porridge|yaourt|houmous|dip|cr[èe]me', 'creme', '#f0ddb4'], ['mousse|glace|sorbet|verrine', 'coupe', '#d99a8a']];
  var TREATS = [['california', 'california*6'], ['nigiri', 'nigiri*5'], ['maki|onigir|sushi burrito', 'maki*5'], ['muffin', 'muffinchoco*3'], ['cookie', 'cookiechoco*5'], ['biscuit|sabl[ée]', 'biscuit*5'], ['ball|boule|truffe', 'boule*6'], ['barre', 'barre*4'], ['brownie', 'brownie*3'], ['gaufre', 'gaufre*2'], ['cr[êe]pe|galette', 'crepe*3'], ['toast|tartine', 'toastavocat*3'], ['burger|petits? pains?', 'petitpain*3'], ['wrap|rouleau|nem', 'rouleaufrit*4'], ['croque', 'croque*1'], ['cake|banana bread|pain\\b', 'bananabread*1']];
  function guess(r) {
    var name = String(r.nom || '').toLowerCase(), all = name + ' ' + String((r.ingredients || []).join(' ')).toLowerCase(), i, t = [], o;
    for (i = 0; i < TREATS.length; i++) if (new RegExp(TREATS[i][0]).test(name)) return R('rangee', 0, TREATS[i][1], { z: TREATS[i][1].indexOf('bread') > 0 ? 1.05 : 1.45 });
    for (i = 0; i < WORDS.length && t.length < 4; i++) if (new RegExp(WORDS[i][0]).test(name)) t.push(WORDS[i][1]);
    for (i = 0; i < WORDS.length && t.length < 4; i++) if (new RegExp(WORDS[i][0]).test(all) && t.indexOf(WORDS[i][1]) < 0) t.push(WORDS[i][1]);
    if (!t.length) t = ['feuille*4', 'tomate*3'];
    if (r.cat !== 'snack' && r.cat !== 'petit-dejeuner') t.push('persil*7');
    o = null;
    for (i = 0; i < KINDS.length; i++) if (new RegExp(KINDS[i][0]).test(name)) { o = R(KINDS[i][1], KINDS[i][2], t.join(' ')); break; }
    if (o && (o.k === 'verre' || o.k === 'tasse')) { o.d = t[0].split('*')[0]; o.t = 'coco*2'; }
    return o || R('assiette', 0, t.join(' '), { z: 1.35 });
  }

  /* ---------- Assemblage ---------- */
  var cache = {};
  function build(r) {
    var id = Number(r.id) || 0, s, g, body, cat = r.cat;
    seed = (id * 733 + 97) % 233280;
    s = SKY[cat] || SKY.dejeuner;
    var bg = scene(cat), o = (D[id] && !r.isMyRecipe) ? D[id] : guess(r);
    g = GLAZE[id % GLAZE.length];
    if (o.c && V[o.k] !== V.assiette && g.slice(1, 2) === String(o.c).slice(1, 2)) g = GLAZE[(id + 1) % GLAZE.length];
    body = (V[o.k] || V.assiette)(o, g);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="24 24 352 264" width="400" height="300"><defs>' +
      '<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[0] + '"/><stop offset=".55" stop-color="' + s[1] + '"/></linearGradient>' +
      '<radialGradient id="v" cx=".5" cy=".55" r=".75"><stop offset=".6" stop-color="#fff6de" stop-opacity="0"/><stop offset="1" stop-color="#8a5a30" stop-opacity=".28"/></radialGradient>' +
      '<filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>' +
      '<filter id="w" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="' + (id % 9) + '" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4.5"/></filter>' +
      '<filter id="w2"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="12"/><feGaussianBlur stdDeviation="1.1"/></filter>' +
      '<filter id="p"><feTurbulence type="fractalNoise" baseFrequency=".02 .03" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .88  0 0 0 1.5 -.72"/></filter></defs>' +
      '<g filter="url(#w2)">' + bg + '</g>' +
      '<g filter="url(#w)" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round">' + body + '</g>' +
      '<rect width="400" height="300" filter="url(#p)" opacity=".3"/><rect width="400" height="300" fill="url(#v)"/></svg>';
  }
  window.floraIlluSrc = function (r) {
    var key = r.id + '|' + r.cat + '|' + r.nom;
    if (!cache[key]) {
      var svg = build(r);
      try { cache[key] = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); }
      catch (e) { cache[key] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg).replace(/'/g, '%27'); }
    }
    return cache[key];
  };
  window.floraIllu = function (r) {
    if (!r) return '🥗';
    try { return '<img class="flora-illu" src="' + window.floraIlluSrc(r) + '" alt="" loading="lazy" decoding="async" width="400" height="300">'; }
    catch (e) { return r.emoji || '🥗'; }
  };
  window.floraIlluCheck = function (list) { // contrôle : recettes sans composition ou ingrédient inconnu
    var out = [], i, j, o, p;
    for (i = 0; i < list.length; i++) { o = D[list[i].id]; if (!o) { out.push('sans composition : ' + list[i].id); continue; }
      if (!V[o.k]) out.push(o.k); p = parse(o.t + ' ' + (o.d || '')); for (j = 0; j < p.length; j++) if (!S[p[j].k]) out.push(list[i].id + ':' + p[j].k); }
    return out;
  };
})();
