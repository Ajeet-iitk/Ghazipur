/* ══════════════════════════════════════════════════════════════
   GHAZIPUR — the settings ghat.
   A Chhath-themed drawer that gathers every control in one place: sky and
   season, the soundscape, language, and display and comfort options.
   Existing controls are driven through their own inputs, so there is one
   source of truth; the new options are stored under gzp.settings.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ── words ───────────────────────────────────────────────── */
  var T = {
    en: {
      title: 'Chhath Settings', sub: 'Arrange the ghat the way you like it', close: 'Close settings',
      sky: 'Surya Arghya', skySub: 'Sky, light and season',
      theme: 'Light', auto: 'Follows the page', day: 'Day', night: 'Night',
      usha: 'Usha · Sunrise', sandhya: 'Sandhya · Sunset',
      season: 'Season of the river', summer: 'Summer', clear: 'Clear', monsoon: 'Monsoon',
      sound: 'Ghat Sounds', soundSub: 'Music, river and little noises',
      music: 'River soundtrack', musicSub: 'Tanpura, bansuri, water, birds',
      master: 'Master volume', drone: 'Tanpura', flute: 'Bansuri', water: 'Water', birds: 'Birds',
      sfx: 'Interface sounds', sfxSub: 'Chimes, clicks, splashes', sfxVol: 'Interface volume',
      look: 'Prasad', lookSub: 'How the page looks and moves',
      lang: 'Language', textSize: 'Text size', calm: 'Calm motion', calmSub: 'Stills the small animations',
      live: 'Living scenery', liveSub: 'The animated river behind the page',
      quality: 'Picture quality', qAuto: 'Auto', qHigh: 'Crisp', qLow: 'Light',
      parallax: 'Depth on movement', density: 'Petals and fireflies', flat: 'Text shadows', flatSub: 'Soft depth behind the words',
      reset: 'Visarjan · Reset', jai: 'Chhathi Maiya ki jai', on: 'on', off: 'off'
    },
    hi: {
      title: 'छठ सेटिंग्स', sub: 'घाट को अपने मन से सजाइए', close: 'सेटिंग्स बंद करें',
      sky: 'सूर्य अर्घ्य', skySub: 'आकाश, रोशनी और मौसम',
      theme: 'रोशनी', auto: 'पन्ने के साथ', day: 'दिन', night: 'रात',
      usha: 'उषा · सूर्योदय', sandhya: 'संध्या · सूर्यास्त',
      season: 'नदी का मौसम', summer: 'गर्मी', clear: 'साफ़', monsoon: 'बरसात',
      sound: 'घाट की आवाज़ें', soundSub: 'संगीत, नदी और छोटी आहटें',
      music: 'नदी का संगीत', musicSub: 'तानपुरा, बाँसुरी, पानी, चिड़ियाँ',
      master: 'कुल आवाज़', drone: 'तानपुरा', flute: 'बाँसुरी', water: 'पानी', birds: 'चिड़ियाँ',
      sfx: 'इंटरफ़ेस की आवाज़ें', sfxSub: 'घंटी, क्लिक, छपाक', sfxVol: 'इंटरफ़ेस की आवाज़',
      look: 'प्रसाद', lookSub: 'पन्ना कैसा दिखे और चले',
      lang: 'भाषा', textSize: 'अक्षर का आकार', calm: 'शांत गति', calmSub: 'छोटे एनिमेशन रोकता है',
      live: 'जीवंत दृश्य', liveSub: 'पन्ने के पीछे बहती नदी',
      quality: 'चित्र की गुणवत्ता', qAuto: 'अपने-आप', qHigh: 'तीखा', qLow: 'हल्का',
      parallax: 'हरकत पर गहराई', density: 'पंखुड़ियाँ और जुगनू', flat: 'शब्दों की छाया', flatSub: 'शब्दों के पीछे हल्की गहराई',
      reset: 'विसर्जन · रीसेट', jai: 'छठी मैया की जय', on: 'चालू', off: 'बंद'
    },
    eh: {
      title: 'Chhath Settings', sub: 'Ghat ko apne mann se sajaiye', close: 'Settings band karein',
      sky: 'Surya Arghya', skySub: 'Aasmaan, roshni aur mausam',
      theme: 'Roshni', auto: 'Page ke saath', day: 'Din', night: 'Raat',
      usha: 'Usha · Suryoday', sandhya: 'Sandhya · Suryast',
      season: 'Nadi ka mausam', summer: 'Garmi', clear: 'Saaf', monsoon: 'Barsaat',
      sound: 'Ghat ki awaazein', soundSub: 'Sangeet, nadi aur chhoti aahatein',
      music: 'Nadi ka sangeet', musicSub: 'Tanpura, bansuri, paani, chidiyan',
      master: 'Kul awaaz', drone: 'Tanpura', flute: 'Bansuri', water: 'Paani', birds: 'Chidiyan',
      sfx: 'Interface ki awaazein', sfxSub: 'Ghanti, click, chhapaak', sfxVol: 'Interface ki awaaz',
      look: 'Prasad', lookSub: 'Page kaisa dikhe aur chale',
      lang: 'Bhasha', textSize: 'Akshar ka aakaar', calm: 'Shaant gati', calmSub: 'Chhote animation rokta hai',
      live: 'Jeevant drishya', liveSub: 'Page ke peeche behti nadi',
      quality: 'Chitra ki gunvatta', qAuto: 'Auto', qHigh: 'Teekha', qLow: 'Halka',
      parallax: 'Harkat par gehraai', density: 'Pankhudiyan aur jugnu', flat: 'Shabdon ki chhaya', flatSub: 'Shabdon ke peeche halki gehraai',
      reset: 'Visarjan · Reset', jai: 'Chhathi Maiya ki jai', on: 'on', off: 'off'
    }
  };
  function lang() { return root.getAttribute('data-lang') || 'en'; }
  function t(k) { var d = T[lang()] || T.en; return d[k] || T.en[k] || k; }

  /* ── the options this panel owns ─────────────────────────── */
  var DEF = { font: 100, calm: false, live: true, quality: 'auto', parallax: 100, density: 100, flat: false, sfxVol: 100 };
  var S = {};
  try { S = JSON.parse(store.get('gzp.settings') || '{}'); } catch (e) { S = {}; }
  Object.keys(DEF).forEach(function (k) { if (S[k] === undefined) S[k] = DEF[k]; });
  function save() { store.set('gzp.settings', JSON.stringify(S)); }

  function apply() {
    root.style.fontSize = S.font === 100 ? '' : S.font + '%';
    root.classList.toggle('st-calm', !!S.calm);
    root.classList.toggle('st-flat', !!S.flat);
    var sc = window.Scene;
    if (sc) {
      if (sc.setQuality) sc.setQuality(S.quality);
      if (sc.setParallax) sc.setParallax(S.parallax / 100);
      if (sc.setDensity) sc.setDensity(S.density / 100);
      if (S.live) { if (sc.resume) sc.resume(); } else if (sc.pause) sc.pause();
    }
    if (window.Sfx && window.Sfx.setVolume) window.Sfx.setVolume(S.sfxVol / 100);
    $$('.rs-svg').forEach(function (v) { try { S.calm ? v.pauseAnimations() : v.unpauseAnimations(); } catch (e) {} });
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !S.live && window.Scene) window.Scene.pause(); });

  /* ── art ─────────────────────────────────────────────────── */
  var DIYA = '<svg class="st-lamp" viewBox="0 0 48 40" aria-hidden="true">' +
    '<circle class="st-halo" cx="24" cy="14" r="15"/>' +
    '<path class="st-flame" d="M24 3c4 5 5.5 8 5.5 11a5.5 5.5 0 0 1-11 0c0-3 1.5-6 5.5-11z"/>' +
    '<path class="st-flame2" d="M24 9c2 2.6 2.8 4.2 2.8 5.8a2.8 2.8 0 0 1-5.6 0c0-1.6.8-3.2 2.8-5.8z"/>' +
    '<path class="st-clay" d="M5 21h38c0 9-8 16-19 16S5 30 5 21z"/><path class="st-rim" d="M5 21h38" /></svg>';

  var CANE = '<svg viewBox="0 0 30 150" aria-hidden="true"><g stroke-linecap="round">' +
    '<path d="M15 148V8" stroke="#4d7a2e" stroke-width="7"/><path d="M15 148V8" stroke="#7fae4a" stroke-width="2.4" transform="translate(-1.6 0)"/>' +
    '<g stroke="#2f5420" stroke-width="1.4"><path d="M10 120h10M10 92h10M10 64h10M10 36h10"/></g></g>' +
    '<path d="M15 12C6 10 2 2 2 2s11 0 13 10zM15 18c10-2 13-12 13-12S16 6 15 18zM15 30C8 28 4 20 4 20s9-1 11 10z" fill="#5f9238"/></svg>';

  var BANANA = '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M0 120C6 70 36 30 90 8c-6 30-14 52-40 72-16 12-34 24-50 40z" fill="#4f8a3a"/><path d="M0 120C20 76 50 40 90 8" fill="none" stroke="#2f5f26" stroke-width="2"/>' +
    '<g stroke="#2f5f26" stroke-width="1" opacity=".6"><path d="M18 92l22 10M30 74l24 8M44 56l22 6M60 40l20 4"/></g></svg>';

  function rays() {
    var o = '';
    for (var i = 0; i < 16; i++) {
      var a = Math.PI + i * Math.PI / 15, r2 = i % 2 ? 66 : 76;
      o += '<path d="M' + (210 + Math.cos(a) * 52).toFixed(1) + ' ' + (104 + Math.sin(a) * 52).toFixed(1) + 'L' + (210 + Math.cos(a) * r2).toFixed(1) + ' ' + (104 + Math.sin(a) * r2).toFixed(1) + '"/>';
    }
    return o;
  }
  var FLOATER = '<ellipse rx="9" ry="3" fill="#8d4a22"/><path d="M0-3c3 3 3 5 0 6c-3-1-3-3 0-6z" fill="#ffd15c"/>';
  var HEAD = '<svg class="st-scene" viewBox="0 0 420 176" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a05a"/><stop offset=".55" stop-color="#f9c27a"/><stop offset="1" stop-color="#fde6b4"/></linearGradient>' +
    '<linearGradient id="stWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b27e"/><stop offset="1" stop-color="#5d8f98"/></linearGradient>' +
    '<radialGradient id="stSun"><stop offset="0" stop-color="#fff6d0"/><stop offset=".55" stop-color="#ffd06a"/><stop offset="1" stop-color="#f08a2a"/></radialGradient>' +
    '<radialGradient id="stGlow"><stop offset="0" stop-color="#fff0b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="420" height="176" fill="url(#stSky)"/>' +
    '<circle cx="210" cy="104" r="96" fill="url(#stGlow)"/>' +
    '<g class="st-rays" stroke="#ffe9a8" stroke-width="2" stroke-linecap="round" opacity=".7">' + rays() + '</g>' +
    '<circle cx="210" cy="104" r="40" fill="url(#stSun)"/>' +
    '<rect y="104" width="420" height="72" fill="url(#stWater)"/>' +
    '<g opacity=".55"><ellipse cx="210" cy="112" rx="34" ry="3" fill="#ffe29a"/><ellipse cx="210" cy="122" rx="24" ry="2.4" fill="#ffe29a"/><ellipse cx="210" cy="133" rx="14" ry="2" fill="#ffe29a"/></g>' +
    '<g class="st-waves" fill="none" stroke="#fff" stroke-width="1.2" opacity=".5"><path d="M-10 118q15-5 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0"/><path d="M-30 140q15-5 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0" opacity=".6"/></g>' +
    '<g fill="#5a2d1f"><circle cx="210" cy="95" r="4.4"/><path d="M205 100h10l2 22h-14z"/><path d="M205.5 101l-8-11M214.5 101l8-11" stroke="#5a2d1f" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<g transform="translate(62 128)"><ellipse cx="0" cy="8" rx="34" ry="7" fill="#000" opacity=".16"/><path d="M-34 0h68c-3 12-14 18-34 18S-31 12-34 0z" fill="#c98a43"/><path d="M-34 0h68" stroke="#9a6128" stroke-width="2"/>' +
    '<g stroke="#9a6128" stroke-width=".8" opacity=".7"><path d="M-26 5l8 11M-14 4l8 13M-2 4l4 14M10 4l-4 14M22 5l-8 12"/></g>' +
    '<circle cx="-14" cy="-2" r="7" fill="#e2a23a"/><circle cx="-14" cy="-2" r="4.5" fill="none" stroke="#b97a1e" stroke-dasharray="1.6 1.6"/><circle cx="3" cy="-3" r="7" fill="#e8ad46"/><circle cx="3" cy="-3" r="4.5" fill="none" stroke="#b97a1e" stroke-dasharray="1.6 1.6"/>' +
    '<circle cx="19" cy="-3" r="6" fill="#ec7a22"/><path d="M19 -9q3-3 5-2" stroke="#3f7a2c" stroke-width="2" fill="none"/></g>' +
    '<g class="st-float"><g transform="translate(300 150)">' + FLOATER + '</g><g transform="translate(348 158)">' + FLOATER + '</g><g transform="translate(120 160)">' + FLOATER + '</g></g>' +
    '</svg>';

  var GARLAND = '<div class="st-garland" aria-hidden="true"></div>';

  /* ── building blocks ─────────────────────────────────────── */
  function sec(id, title, sub, body) {
    return '<section class="st-sec" aria-labelledby="st-h-' + id + '">' + GARLAND +
      '<h3 id="st-h-' + id + '"><span>' + title + '</span><small>' + sub + '</small></h3>' + body + '</section>';
  }
  function diya(k, label, sub) {
    return '<button type="button" class="st-diya" role="switch" aria-checked="false" data-k="' + k + '">' + DIYA +
      '<span class="st-lab"><b>' + label + '</b>' + (sub ? '<i>' + sub + '</i>' : '') + '</span><em class="st-state" aria-hidden="true"></em></button>';
  }
  var RICON = { master: 'tabla', drone: 'tanpura', flute: 'bansuri', water: 'drop', birds: 'bird', sfxVol: 'sitar' };
  function inst(n) { return '<svg class="st-ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function cane(k, label, min, max, step) {
    return '<label class="st-row"><span class="st-lab"><b>' + (RICON[k] ? inst(RICON[k]) : '') + label + '</b><output id="st-o-' + k + '"></output></span>' +
      '<input class="st-cane" type="range" id="st-i-' + k + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" /></label>';
  }
  function soop(k, opts, cls) {
    return '<div class="st-soop ' + (cls || '') + '" role="radiogroup" data-k="' + k + '">' + opts.map(function (o) {
      return '<button type="button" role="radio" aria-checked="false" data-v="' + o[0] + '">' + (o[2] || '') + '<span>' + o[1] + '</span></button>';
    }).join('') + '</div>';
  }
  var I = {
    auto: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    day: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.4 5.4l2 2M16.6 16.6l2 2M18.6 5.4l-2 2M7.4 16.6l-2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    night: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="currentColor"/></svg>',
    rise: '<svg viewBox="0 0 24 24"><path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 5v4M5 9l2 2M19 9l-2 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    set: '<svg viewBox="0 0 24 24"><path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 9V5m-3 3l3 3 3-3M4 14h2M18 14h2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    summer: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    clear: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="currentColor"/></svg>',
    monsoon: '<svg viewBox="0 0 24 24"><path d="M7 14a4 4 0 0 1 .6-7.9A5.5 5.5 0 0 1 18 7.5 3.3 3.3 0 0 1 17.5 14z" fill="currentColor"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  var panel, wrap, backdrop, btn, lastFocus = null;

  function render() {
    var body =
      sec('sky', t('sky'), t('skySub'),
        '<div class="st-field"><div class="st-cap">' + t('theme') + '</div>' + soop('theme', [['auto', t('auto'), I.auto], ['day', t('day'), I.day], ['night', t('night'), I.night]]) + '</div>' +
        '<div class="st-pair"><button type="button" class="st-arghya" data-sky="0.05">' + I.rise + '<span>' + t('usha') + '</span></button>' +
        '<button type="button" class="st-arghya" data-sky="0.8">' + I.set + '<span>' + t('sandhya') + '</span></button></div>' +
        '<div class="st-field"><div class="st-cap">' + t('season') + '</div>' + soop('season', [['summer', t('summer'), I.summer], ['normal', t('clear'), I.clear], ['monsoon', t('monsoon'), I.monsoon]]) + '</div>') +
      sec('sound', t('sound'), t('soundSub'),
        '<div class="st-insts" aria-hidden="true">' + inst('tanpura') + inst('bansuri') + inst('tabla') + inst('sitar') + '</div>' +
        diya('music', t('music'), t('musicSub')) +
        cane('master', t('master'), 0, 100) +
        '<div class="st-mix">' + cane('drone', t('drone'), 0, 100) + cane('flute', t('flute'), 0, 100) + cane('water', t('water'), 0, 100) + cane('birds', t('birds'), 0, 100) + '</div>' +
        diya('sfx', t('sfx'), t('sfxSub')) + cane('sfxVol', t('sfxVol'), 0, 150)) +
      sec('look', t('look'), t('lookSub'),
        '<div class="st-field"><div class="st-cap">' + t('lang') + '</div><div class="st-toks" role="radiogroup" data-k="lang">' +
        '<button type="button" class="st-tok" role="radio" aria-checked="false" data-v="en"><span>E</span><small>English</small></button>' +
        '<button type="button" class="st-tok" role="radio" aria-checked="false" data-v="hi" lang="hi"><span>ह</span><small>हिन्दी</small></button>' +
        '<button type="button" class="st-tok" role="radio" aria-checked="false" data-v="eh"><span>EH</span><small>Hinglish</small></button></div></div>' +
        cane('font', t('textSize'), 85, 130) +
        diya('flat', t('flat'), t('flatSub')) +
        diya('live', t('live'), t('liveSub')) +
        '<div class="st-field"><div class="st-cap">' + t('quality') + '</div>' + soop('quality', [['auto', t('qAuto')], ['high', t('qHigh')], ['low', t('qLow')]], 'st-soop-s') + '</div>' +
        cane('parallax', t('parallax'), 0, 150) + cane('density', t('density'), 0, 100) +
        diya('calm', t('calm'), t('calmSub')));

    panel.innerHTML =
      '<div class="st-head">' + HEAD +
      '<button type="button" class="st-close" id="stClose" aria-label="' + t('close') + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
      '<div class="st-titles"><h2 id="stTitle">' + t('title') + '</h2><p>' + t('sub') + '</p></div>' +
      '<div class="st-cane-l">' + CANE + CANE + '</div><div class="st-cane-r">' + CANE + CANE + '</div><div class="st-banana">' + BANANA + '</div></div>' +
      '<div class="st-scroll">' + body +
      '<div class="st-foot"><button type="button" class="st-reset" id="stReset">' + t('reset') + '</button><p>' + t('jai') + '</p>' +
      '<div class="st-thekua" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></div>';
    sync();
  }

  /* ── read the live state of everything into the controls ── */
  function setRange(el, v) {
    if (!el) return;
    el.value = v;
    var pct = (v - el.min) / (el.max - el.min) * 100;
    el.style.setProperty('--v', pct + '%');
    var o = $('#st-o-' + el.getAttribute('data-k'));
    if (o) o.textContent = Math.round(v) + '%';
  }
  function setRadio(group, v) {
    if (!group) return;
    $$('[role="radio"]', group).forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-v') === String(v) ? 'true' : 'false'); });
  }
  function setSwitch(k, on) {
    var b = $('.st-diya[data-k="' + k + '"]', panel);
    if (!b) return;
    b.setAttribute('aria-checked', on ? 'true' : 'false');
    var s = $('.st-state', b); if (s) s.textContent = on ? t('on') : t('off');
  }
  function mixVal(id) {
    var el = document.getElementById('mx-' + id);
    return el ? +el.value : (window.Ambient && window.Ambient.getLevel ? Math.round(window.Ambient.getLevel(id) * 100) : 50);
  }
  function sync() {
    if (!panel) return;
    setRadio($('[data-k="theme"]', panel), window.GzpApp ? window.GzpApp.getThemeMode() : 'auto');
    setRadio($('[data-k="season"]', panel), root.getAttribute('data-season') || 'normal');
    setRadio($('[data-k="lang"]', panel), lang());
    setRadio($('[data-k="quality"]', panel), S.quality);
    var dock = $('#audioDock');
    setSwitch('music', !!dock && dock.getAttribute('data-on') === 'true');
    var sf = $('#sfxToggle'); setSwitch('sfx', !sf || sf.checked);
    setSwitch('calm', S.calm); setSwitch('live', S.live); setSwitch('flat', !S.flat);
    var mv = $('#masterVol'); setRange($('#st-i-master', panel), mv ? +mv.value : 62);
    ['drone', 'flute', 'water', 'birds'].forEach(function (id) { setRange($('#st-i-' + id, panel), mixVal(id)); });
    setRange($('#st-i-sfxVol', panel), S.sfxVol); setRange($('#st-i-font', panel), S.font);
    setRange($('#st-i-parallax', panel), S.parallax); setRange($('#st-i-density', panel), S.density);
  }

  /* ── actions ─────────────────────────────────────────────── */
  function fire(el, type) { if (el) el.dispatchEvent(new Event(type, { bubbles: true })); }
  function pokeRange(id, v) { var el = document.getElementById(id); if (el) { el.value = v; fire(el, 'input'); } }

  function onRange(e) {
    var el = e.target; if (!el.classList.contains('st-cane')) return;
    var k = el.getAttribute('data-k'), v = +el.value;
    setRange(el, v);
    if (k === 'master') pokeRange('masterVol', v);
    else if (k === 'drone' || k === 'flute' || k === 'water' || k === 'birds') pokeRange('mx-' + k, v);
    else { S[k] = v; save(); apply(); }
  }
  function onClick(e) {
    var b = e.target.closest('button'); if (!b || !panel.contains(b)) return;
    if (b.id === 'stClose') return close();
    if (b.id === 'stReset') return reset();
    if (b.hasAttribute('data-sky')) {
      if (window.GzpApp) { window.GzpApp.setThemeMode('auto'); window.GzpApp.previewSky(parseFloat(b.getAttribute('data-sky')), 22000); }
      window.scrollTo({ top: 0, behavior: S.calm ? 'auto' : 'smooth' });
      return setTimeout(sync, 60);
    }
    var radio = b.closest('[role="radiogroup"]');
    if (radio && b.hasAttribute('data-v')) {
      var k = radio.getAttribute('data-k'), v = b.getAttribute('data-v');
      if (k === 'theme' && window.GzpApp) window.GzpApp.setThemeMode(v);
      else if (k === 'season') { var sb = $('#season [data-season="' + v + '"]'); if (sb) sb.click(); }
      else if (k === 'lang') { var lb = $('.lang [data-lang="' + v + '"]'); if (lb) lb.click(); }
      else if (k === 'quality') { S.quality = v; save(); apply(); }
      return setTimeout(sync, 60);
    }
    if (b.classList.contains('st-diya')) {
      var kk = b.getAttribute('data-k');
      if (kk === 'music') { var pb = $('#dockPlay'); if (pb) pb.click(); }
      else if (kk === 'sfx') { var cb = $('#sfxToggle'); if (cb) cb.click(); }
      else if (kk === 'calm') { S.calm = !S.calm; save(); apply(); }
      else if (kk === 'live') { S.live = !S.live; save(); apply(); }
      else if (kk === 'flat') { S.flat = !S.flat; save(); apply(); }
      setTimeout(sync, 60);
    }
  }
  function reset() {
    S = {}; Object.keys(DEF).forEach(function (k) { S[k] = DEF[k]; }); save(); apply();
    if (window.GzpApp) window.GzpApp.setThemeMode('auto');
    var sb = $('#season [data-season="normal"]'); if (sb) sb.click();
    pokeRange('masterVol', 62); pokeRange('mx-drone', 62); pokeRange('mx-flute', 52); pokeRange('mx-water', 38); pokeRange('mx-birds', 30);
    var cb = $('#sfxToggle'); if (cb && !cb.checked) cb.click();
    setTimeout(sync, 80);
  }

  /* ── the drawer ──────────────────────────────────────────── */
  function open() {
    if (!wrap.hidden) return;
    lastFocus = document.activeElement;
    sync();
    wrap.hidden = false; backdrop.hidden = false;
    requestAnimationFrame(function () { wrap.classList.add('is-open'); backdrop.classList.add('is-open'); });
    btn.setAttribute('aria-expanded', 'true');
    root.classList.add('st-shown');
    /* the river behind is dimmed and out of reach, so let it rest while the drawer is open */
    if (window.Scene && S.live && window.Scene.pause) window.Scene.pause();
    $$('.rs-svg').forEach(function (v) { try { v.pauseAnimations(); } catch (e) {} });
    setTimeout(function () { var c = $('#stClose'); if (c) c.focus(); }, 60);
  }
  function close() {
    if (wrap.hidden) return;
    wrap.classList.remove('is-open'); backdrop.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    root.classList.remove('st-shown');
    if (window.Scene && S.live && window.Scene.resume) window.Scene.resume();
    $$('.rs-svg').forEach(function (v) { try { if (!S.calm) v.unpauseAnimations(); } catch (e) {} });
    setTimeout(function () { wrap.hidden = true; backdrop.hidden = true; }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function init() {
    btn = $('#settingsBtn'); if (!btn) return;
    backdrop = document.createElement('div'); backdrop.className = 'st-backdrop'; backdrop.hidden = true;
    wrap = document.createElement('aside'); wrap.className = 'st-wrap'; wrap.id = 'settings'; wrap.hidden = true;
    wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-labelledby', 'stTitle');
    panel = document.createElement('div'); panel.className = 'st-panel'; wrap.appendChild(panel);
    document.body.appendChild(backdrop); document.body.appendChild(wrap);
    render();
    btn.addEventListener('click', function () { if (wrap.hidden) open(); else close(); });
    backdrop.addEventListener('click', close);
    panel.addEventListener('click', onClick);
    panel.addEventListener('input', onRange);
    document.addEventListener('keydown', function (e) {
      if (wrap.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = $$('button, input', panel).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });
    /* keep the words in step with the page language */
    new MutationObserver(function () {
      var y = panel.querySelector('.st-scroll'), top = y ? y.scrollTop : 0;
      render();
      y = panel.querySelector('.st-scroll'); if (y) y.scrollTop = top;
    }).observe(root, { attributes: true, attributeFilter: ['data-lang'] });
    /* theme, season and audio can also change from elsewhere on the page */
    ['data-theme', 'data-season'].forEach(function (a) {
      new MutationObserver(function () { if (!wrap.hidden) sync(); }).observe(root, { attributes: true, attributeFilter: [a] });
    });
    var dock = $('#audioDock');
    if (dock) new MutationObserver(function () { if (!wrap.hidden) sync(); }).observe(dock, { attributes: true, attributeFilter: ['data-on'] });
    apply();
    window.addEventListener('load', apply);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
