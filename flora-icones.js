/* ================================================================
   FLŌRA — ICÔNES DESSINÉES (même trait que les recettes illustrées)
   floraIcone('lune') renvoie un SVG. Dans le HTML, data-ico="lune"
   est remplacé par le dessin ; l'emoji écrit dedans sert de secours.
   À charger AVANT app.js. (Concaténation uniquement, pas de backticks.)
   ================================================================ */
(function () {
  'use strict';
  var VERT = '#9cc27a', SOLEIL = '#f2c35e', TUILE = '#d9775c', PAPIER = '#fffaf0', CIEL = '#a9d3ea', BOIS = '#d9b483';
  function p(d, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '"/>'; }
  function c(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '"/>'; }

  var D = {
    maison: p('M7 15.5V27h18V15.3', PAPIER) + p('M4 16.5 16 6l12 10.2c-1 1.3-2 1.2-3 .4L16 9.500 7.200 17c-1.200.900-2.200.700-3.200-.5z', TUILE) + p('M13.500 27v-6.500c0-3.200 5-3.200 5 0V27z', VERT),
    lune: p('M20.500 5.500C13 5 6.500 10 6.500 17S12.500 28 19 27.500c3.500-.3 6-1.800 7.500-4.500-8 1.500-13-3-12.500-9 .3-3.700 2.800-6.800 6.500-8.500z', SOLEIL) + p('M25 9v4M23 11h4'),
    agenda: p('M5.500 8.500c7-.7 14-.7 21 0 .5 6 .5 12 0 18-7 .7-14 .7-21 0-.5-6-.5-12 0-18z', PAPIER) + p('M5.500 8.500c7-.7 14-.7 21 0l.3 5.200H5.200z', TUILE) + p('M11 5v5M21 5v5M10.500 18.500h.1M16 18.500h.1M21.500 18.500h.1M10.500 23h.1M16 23h.1'),
    placard: p('M10 9.500h12c3 2 3.500 4 3.500 7V25c0 2-1 3-3 3h-13c-2 0-3-1-3-3v-8.500c0-3 .5-5 3.500-7z', PAPIER) + p('M6.500 17.500c6-2 12.500 1.500 19 0V25c0 2-1 3-3 3h-13c-2 0-3-1-3-3z', BOIS) + p('M9.500 4.500h13v5h-13z', VERT),
    recettes: p('M9 15c-1-5 3-8 6-5.500C16.500 6 22 7 21.500 11c2.500.2 3.200 2.300 2.500 4', VERT) + c(19, 13, 2.600, TUILE) + p('M4 15.500h24c0 6-3.500 10-7.500 11.500h-9C7.500 25.500 4 21.500 4 15.500z', PAPIER) + p('M8 19.500c.8 2 1.800 3.300 3.200 4.200'),
    profil: p('M6 27.500c0-6 4.500-9 10-9s10 3 10 9z', VERT) + c(16, 12, 5.500, PAPIER) + p('M10.500 11.500C10 6 13 4.500 16 4.500s6.500 1.500 5.500 7c-2-.5-3.500-1.700-4.300-3.200-1.500 2-3.900 3-6.700 3.200z', BOIS),
    courses: p('M9 14C9.500 3 22.500 3 23 14') + p('M4.500 13.500h23L25 27H7z', BOIS) + p('M11.500 18l.6 5M16 18v5M20.500 18l-.6 5'),
    lit: p('M4 9v18M28 27v-7c0-2-1-3-3-3H4M4 23.500h24', PAPIER) + p('M4 17h21c2 0 3 1 3 3v3.500H4z', CIEL) + p('M6.500 17c-.5-4 8-4 7.500 0z', PAPIER) + p('M19 6h5l-5 5.500h5'),
    soleil: c(16, 16, 6, SOLEIL) + p('M16 4v3M16 25v3M4 16h3M25 16h3M7.500 7.500l2 2M22.500 22.500l2 2M24.500 7.500l-2 2M9.500 22.500l-2 2'),
    medicament: '<g transform="rotate(-40 16 16)">' + p('M16 10.500h7a5.500 5.500 0 0 1 0 11h-7z', TUILE) + p('M16 10.500H9a5.500 5.500 0 0 0 0 11h7z', PAPIER) + '</g>',
    ordonnance: p('M8 4.500h12.500L25 9v18.500H8z', PAPIER) + p('M20 4.500V9.500h5M12 14h8.500M12 18h8.500M12 22h5'),
    journal: p('M7.500 5h15c1.500 0 2.500 1 2.500 2.500v17c0 1.500-1 2.500-2.500 2.500h-15z', VERT) + p('M11.500 5v22') + p('M15 11h6.500v5H15z', PAPIER),
    douleur: p('M18.500 3.500 7.500 18h7L12.500 28.500 25 13h-7.500z', TUILE),
    menu: c(16, 17, 9.500, PAPIER) + c(16, 17, 5.500, VERT) + p('M3.500 7v6M3.500 13v13M28.500 26V7c-2 1.500-2.500 5-2 9h2'),
    stats: p('M5.500 17h5v10h-5z', CIEL) + p('M13.500 6h5v21h-5z', VERT) + p('M21.500 12h5v15h-5z', TUILE),
    travail: p('M12 10V7c0-1 .5-1.500 1.500-1.500h5c1 0 1.500.5 1.500 1.500v3') + p('M4.500 10h23v16h-23z', BOIS) + p('M4.500 16.500c7 3 16 3 23 0M16 17v3.500'),
    marmite: p('M6 13h20v8c0 4-2.500 6.500-6.500 6.500h-7C8.500 27.500 6 25 6 21z', TUILE) + p('M3.500 16H6M26 16h2.500M4.500 13h23M12 9c-1.500-2 1.500-3 0-5M19 9c-1.500-2 1.500-3 0-5'),
    telephone: p('M10 4.500h12c1 0 2 1 2 2v19c0 1-1 2-2 2H10c-1 0-2-1-2-2v-19c0-1 1-2 2-2z', CIEL) + p('M14.500 24h3'),
    cadenas: p('M11 14v-3.500c0-7 10-7 10 0V14') + p('M7.500 14h17v12.500h-17z', SOLEIL) + p('M16 18.500v3.500'),
    plus: p('M16 8v16M8 16h16'),
    marche: c(17.500, 6.500, 3, PAPIER) + p('M16.500 12l-2 7.500 5 3.500 1 5.500M14.500 19.500 10 28M16.500 12l-5.500 3v4M16.500 12c1.500 3 3.500 4.500 6.500 5')
  };

  window.floraIcone = function (nom) {
    return D[nom] ? '<svg class="fl-ico" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + D[nom] + '</svg>' : '';
  };
  window.floraIcones = function (zone) {
    [].forEach.call((zone || document).querySelectorAll('[data-ico]'), function (el) {
      var s = window.floraIcone(el.getAttribute('data-ico'));
      if (s) el.innerHTML = s;
    });
  };
  window.floraIcones();
})();
