/* ================================================================
   FLŌRA — SCÈNE VIVANTE du bandeau d'accueil
   Herbes au vent, fleurs qui poussent, oiseaux, nuages, lucioles.
   Compatible WebView : var, function, concaténation (pas de backticks).
   À charger APRÈS app.js.
   ================================================================ */
(function () {
  'use strict';

  // Pseudo-aléatoire stable (même paysage à chaque ouverture)
  var seed = 7;
  function rnd() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  function buildGrass() {
    var html = '';
    var i, x, h, lean, col, dur, delay;
    var colors = ['#4f7a3f', '#5f8c47', '#6f9a55', '#7fae60', '#8fbd6c'];
    for (i = 0; i < 70; i++) {
      x = (i * 5.9) + rnd() * 4 - 2;
      h = 14 + rnd() * 22;
      lean = (rnd() * 10) - 5;
      col = colors[Math.floor(rnd() * colors.length)];
      dur = (2.6 + rnd() * 1.8).toFixed(2);
      delay = (-rnd() * 4).toFixed(2);
      html +=
        '<path class="fs-blade" d="M' + x.toFixed(1) + ' 182 Q' +
        (x + lean / 2).toFixed(1) + ' ' + (182 - h / 2).toFixed(1) + ' ' +
        (x + lean).toFixed(1) + ' ' + (182 - h).toFixed(1) +
        '" stroke="' + col + '" stroke-width="' + (1.4 + rnd()).toFixed(2) +
        '" fill="none" stroke-linecap="round" style="animation-duration:' + dur +
        's;animation-delay:' + delay + 's"/>';
    }
    return html;
  }

  function buildFlowers() {
    var spots = [
      { x: 38,  h: 30, c: '#f6c94c', core: '#c9822b' },
      { x: 92,  h: 24, c: '#ffffff', core: '#f2c14e' },
      { x: 150, h: 34, c: '#f19bb0', core: '#fff3c4' },
      { x: 236, h: 26, c: '#b7a3e6', core: '#fff3c4' },
      { x: 300, h: 32, c: '#ffffff', core: '#f2c14e' },
      { x: 352, h: 22, c: '#f6c94c', core: '#c9822b' }
    ];
    var html = '';
    var i, f, top, p, a, px, py, petals, delay;
    for (i = 0; i < spots.length; i++) {
      f = spots[i];
      top = 182 - f.h;
      delay = (0.6 + i * 0.35).toFixed(2);
      petals = '';
      for (p = 0; p < 5; p++) {
        a = (p / 5) * Math.PI * 2;
        px = f.x + Math.cos(a) * 3.6;
        py = top + Math.sin(a) * 3.6;
        petals += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
                  '" r="3" fill="' + f.c + '"/>';
      }
      html +=
        '<g class="fs-sway" style="animation-delay:-' + (i * 0.7).toFixed(1) + 's">' +
          '<g class="fs-grow" style="animation-delay:' + delay + 's">' +
            '<path d="M' + f.x + ' 182 Q' + (f.x + 2) + ' ' + (182 - f.h / 2) + ' ' + f.x + ' ' + top +
              '" stroke="#4f7a3f" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
            '<path d="M' + f.x + ' ' + (182 - f.h / 2.6) + ' q6 -4 9 -1 q-5 3 -9 1z" fill="#6f9a55"/>' +
            '<g class="fs-bloom" style="animation-delay:' + (parseFloat(delay) + 1.1).toFixed(2) + 's">' +
              petals +
              '<circle cx="' + f.x + '" cy="' + top + '" r="2.4" fill="' + f.core + '"/>' +
            '</g>' +
          '</g>' +
        '</g>';
    }
    return html;
  }

  function buildBirds() {
    var birds = [
      { y: 34, s: 1,    dur: 22, delay: 2 },
      { y: 44, s: 0.75, dur: 22, delay: 2.6 },
      { y: 26, s: 0.6,  dur: 30, delay: 14 }
    ];
    var html = '';
    var i, b;
    for (i = 0; i < birds.length; i++) {
      b = birds[i];
      html +=
        '<g class="fs-bird" style="animation-duration:' + b.dur + 's;animation-delay:' + b.delay + 's">' +
          '<g transform="translate(0 ' + b.y + ') scale(' + b.s + ')">' +
            '<path class="fs-wing" d="M0 0 q5 -5 10 0 q5 -5 10 0" stroke="#3b4a57" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
          '</g>' +
        '</g>';
    }
    return html;
  }

  function buildClouds() {
    return (
      '<g class="fs-cloud" style="animation-duration:70s;animation-delay:-10s">' +
        '<ellipse cx="0" cy="40" rx="26" ry="9" fill="#fff" opacity=".85"/>' +
        '<ellipse cx="14" cy="34" rx="16" ry="9" fill="#fff" opacity=".85"/>' +
      '</g>' +
      '<g class="fs-cloud" style="animation-duration:95s;animation-delay:-55s">' +
        '<ellipse cx="0" cy="62" rx="20" ry="7" fill="#fff" opacity=".7"/>' +
        '<ellipse cx="10" cy="57" rx="12" ry="7" fill="#fff" opacity=".7"/>' +
      '</g>'
    );
  }

  function buildFireflies() {
    var html = '';
    var i, x, y;
    for (i = 0; i < 12; i++) {
      x = 20 + rnd() * 360;
      y = 110 + rnd() * 55;
      html +=
        '<circle class="fs-fly" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) +
        '" r="1.6" fill="#fff1a8" style="animation-delay:-' + (rnd() * 6).toFixed(2) +
        's;animation-duration:' + (4 + rnd() * 4).toFixed(2) + 's"/>';
    }
    return html;
  }

  function buildScene() {
    seed = 7;
    return (
      '<svg viewBox="0 0 400 182" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<g class="fs-day">' + buildClouds() + buildBirds() + '</g>' +
        '<g class="fs-night">' + buildFireflies() + '</g>' +
        '<g class="fs-ground">' + buildGrass() + buildFlowers() + '</g>' +
      '</svg>'
    );
  }

  function mount() {
    var hero = document.querySelector('#page-accueil .page-hero');
    if (!hero || hero.querySelector('.flora-scene')) return;
    var scene = document.createElement('div');
    scene.className = 'flora-scene';
    scene.innerHTML = buildScene();
    hero.insertBefore(scene, hero.firstChild);
  }

  // Rejouer la pousse des fleurs à chaque retour sur l'accueil
  function replayGrowth() {
    var scene = document.querySelector('.flora-scene');
    if (!scene) return;
    scene.classList.remove('fs-play');
    void scene.offsetWidth;
    scene.classList.add('fs-play');
  }

  function init() {
    mount();
    replayGrowth();
    var accueil = document.getElementById('page-accueil');
    if (accueil && 'MutationObserver' in window) {
      var wasActive = accueil.classList.contains('active');
      new MutationObserver(function () {
        var isActive = accueil.classList.contains('active');
        if (isActive && !wasActive) replayGrowth();
        wasActive = isActive;
      }).observe(accueil, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
