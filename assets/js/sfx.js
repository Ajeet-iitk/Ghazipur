/* ══════════════════════════════════════════════════════════════
   Small recorded sound effects (CC0, see assets/audio/SFX-LICENSE.txt):
   clicks, toggles, sheets opening, tiles and chips. Quiet by design, and they
   follow the audio dock: silent until sound is on, and muted with Sound FX off.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var BASE = 'assets/audio/sfx-', VOL = { click: 0.32, toggle: 0.4, paper: 0.45, plop: 0.5, wood: 0.5, splash: 0.45 };
  var bank = {}, last = 0, gain = 1;

  function allowed() {
    var A = window.Ambient;
    return A && A.isOn && A.isOn() && (!A.sfxEnabled || A.sfxEnabled());
  }
  function load(n) {
    if (!bank[n]) { bank[n] = new Audio(BASE + n + '.mp3'); bank[n].preload = 'auto'; }
    return bank[n];
  }
  function play(n) {
    if (!allowed()) return;
    var now = performance.now();
    if (now - last < 55) return;                       /* never stack a burst of clicks */
    last = now;
    try {
      var a = load(n).cloneNode();
      var m = window.Ambient.getMaster ? window.Ambient.getMaster() : 0.8;
      a.volume = Math.min(1, VOL[n] * (0.4 + m) * gain);
      a.play().catch(function () {});
    } catch (e) {}
  }
  window.Sfx = { play: play, setVolume: function (k) { gain = Math.max(0, Math.min(1.5, k)); } };

  /* warm the cache after the first touch, so nothing downloads mid-click */
  window.addEventListener('pointerdown', function () { Object.keys(VOL).forEach(load); }, { once: true, passive: true });

  var RULES = [
    ['#themeBtn, .lang button, #audioDock button, .st-diya, .st-soop button, .st-tok', 'toggle'],
    ['.rs-chip, .rs-r', 'splash'],
    ['.g2-tile, .g2-card', 'wood'],
    ['.ex-tile, .fest-play, .pc-btn', 'plop'],
    ['button, .btn, .site-nav a, .menu-btn, [role="button"], #rail a, .chip', 'click']
  ];
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    for (var i = 0; i < RULES.length; i++) {
      if (t.closest(RULES[i][0])) { play(RULES[i][1]); return; }
    }
  }, true);

  /* the search palette and the detail sheet: a paper rustle as they open */
  function watch(id) {
    var el = document.getElementById(id);
    if (!el || !window.MutationObserver) return;
    new MutationObserver(function () { if (!el.hidden) play('paper'); }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  }
  function init() { watch('sheet'); watch('palette'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
