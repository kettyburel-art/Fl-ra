/* ================================================================
   FLŌRA — SCÈNE VIVANTE du bandeau d'accueil
   Herbes au vent, fleurs qui poussent, oiseaux, nuages, lucioles.
   Chaque élément est une couche séparée, déplacée par la puce graphique.
   Compatible WebView : var, function, concaténation (pas de backticks).
   À charger APRÈS app.js.
   ================================================================ */
(function () {
  'use strict';

  var seed = 7; // même paysage à chaque ouverture
  function rnd() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function svg(vb, contenu, attr) {
    return '<svg viewBox="' + vb + '" ' + (attr || '') + ' aria-hidden="true" focusable="false">' + contenu + '</svg>';
  }

  function herbe(rang) {
    var couleurs = [['#4f7a3f', '#5f8c47'], ['#5f8c47', '#6f9a55'], ['#6f9a55', '#7fae60', '#8fbd6c']][rang];
    var d = '', i, x, h, l;
    for (i = 0; i < 30; i++) {
      x = i * 13.8 + rnd() * 12;
      h = [30, 24, 17][rang] + rnd() * 12;
      l = rnd() * 10 - 5;
      d += '<path d="M' + x.toFixed(1) + ' 48 Q' + (x + l / 2).toFixed(1) + ' ' + (48 - h / 2).toFixed(1) + ' ' +
        (x + l).toFixed(1) + ' ' + (48 - h).toFixed(1) + '" stroke="' + couleurs[i % couleurs.length] +
        '" stroke-width="' + (1.5 + rnd()).toFixed(1) + '" fill="none" stroke-linecap="round"/>';
    }
    return '<div class="fs-herbe" style="animation-duration:' + [4.2, 3.5, 2.9][rang] + 's;animation-delay:-' + (rang * 1.3) + 's">' +
      svg('0 0 420 48', d, 'preserveAspectRatio="none"') + '</div>';
  }

  function fleurs() {
    var F = [[10, 30, '#f6c94c', '#c9822b'], [24, 24, '#ffffff', '#f2c14e'], [38, 34, '#f19bb0', '#fff3c4'],
      [59, 26, '#b7a3e6', '#fff3c4'], [75, 32, '#ffffff', '#f2c14e'], [89, 22, '#f6c94c', '#c9822b']];
    return F.map(function (f, i) {
      var y = 46 - f[1], p, a, petales = '';
      for (p = 0; p < 5; p++) {
        a = p / 5 * Math.PI * 2;
        petales += '<circle cx="' + (13 + Math.cos(a) * 3.8).toFixed(1) + '" cy="' + (y + Math.sin(a) * 3.8).toFixed(1) + '" r="3.2" fill="' + f[2] + '"/>';
      }
      return '<div class="fs-fleur" style="left:' + f[0] + '%;animation-delay:-' + (i * 0.7).toFixed(1) + 's">' +
        '<div class="fs-grow" style="animation-delay:' + (0.3 + i * 0.25).toFixed(2) + 's">' +
        svg('0 0 26 46', '<path d="M13 46 Q15 ' + (46 - f[1] / 2) + ' 13 ' + y + '" stroke="#4f7a3f" stroke-width="1.8" fill="none"/>' +
          '<path d="M13 ' + (46 - f[1] / 2.6).toFixed(1) + ' q6 -4 9 -1 q-5 3 -9 1z" fill="#6f9a55"/>' + petales +
          '<circle cx="13" cy="' + y + '" r="2.6" fill="' + f[3] + '"/>') + '</div></div>';
    }).join('');
  }

  function oiseaux() {
    return [[16, 1, 22, 2], [22, 0.75, 22, 2.7], [10, 0.6, 30, 14]].map(function (o) {
      return '<div class="fs-bird" style="top:' + o[0] + '%;animation-duration:' + o[2] + 's;animation-delay:' + o[3] + 's">' +
        '<div style="width:100%;height:100%;transform:scale(' + o[1] + ')"><div class="fs-wing">' +
        svg('0 -6 20 12', '<path d="M0 0 q5 -5 10 0 q5 -5 10 0" stroke="#3b4a57" stroke-width="1.7" fill="none" stroke-linecap="round"/>') + '</div></div></div>';
    }).join('');
  }

  function nuages() {
    return [[14, 70, 10, 0.9], [34, 95, 55, 0.7]].map(function (n) {
      return '<div class="fs-cloud" style="top:' + n[0] + '%;opacity:' + n[3] + ';animation-duration:' + n[1] + 's;animation-delay:-' + n[2] + 's">' +
        svg('0 0 90 34', '<ellipse cx="42" cy="24" rx="34" ry="9" fill="#fff"/><ellipse cx="54" cy="16" rx="18" ry="11" fill="#fff"/><ellipse cx="32" cy="18" rx="12" ry="8" fill="#fff"/>') + '</div>';
    }).join('');
  }

  function lucioles() {
    var h = '', i;
    for (i = 0; i < 9; i++) {
      h += '<div class="fs-fly" style="left:' + (5 + rnd() * 90).toFixed(1) + '%;bottom:' + (12 + rnd() * 40).toFixed(1) +
        '%;animation-delay:-' + (rnd() * 6).toFixed(1) + 's;animation-duration:' + (4 + rnd() * 4).toFixed(1) + 's"></div>';
    }
    return h;
  }

  function rejouer(scene) { // les fleurs repoussent à chaque retour sur l'accueil
    scene.classList.remove('fs-play');
    void scene.offsetWidth;
    scene.classList.add('fs-play');
  }

  function init() {
    var hero = document.querySelector('#page-accueil .page-hero');
    var accueil = document.getElementById('page-accueil');
    if (!hero || hero.querySelector('.flora-scene')) return;
    var scene = document.createElement('div');
    scene.className = 'flora-scene';
    seed = 7;
    scene.innerHTML = nuages() + oiseaux() + herbe(0) + fleurs() + herbe(1) + herbe(2) + '<div class="fs-ombre"></div>' + lucioles();
    hero.insertBefore(scene, hero.firstChild);
    rejouer(scene);

    if (accueil && 'MutationObserver' in window) {
      var active = accueil.classList.contains('active');
      new MutationObserver(function () {
        var a = accueil.classList.contains('active');
        if (a && !active) rejouer(scene);
        active = a;
      }).observe(accueil, { attributes: true, attributeFilter: ['class'] });
    }
    if ('IntersectionObserver' in window) { // en pause quand le bandeau n'est plus visible
      new IntersectionObserver(function (v) {
        scene.classList.toggle('fs-pause', !v[v.length - 1].isIntersecting);
      }).observe(hero);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
