// 默燈館: the outside, the lamp, the prologue and the hall. Each story has its own door.
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const still = matchMedia('(prefers-reduced-motion: reduce)');
const LITE = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2;
if (LITE) document.documentElement.classList.add('lite');

const KEY = 'mdl-public-v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { S = {}; }
S = Object.assign({}, S || {});
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const LAMP_ENV = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAALDAAAAAFXWJAAAANYQBAAAAPbTBAAAABLHAAAAAburcODAIZjcODAAAADAAAAAAMWPAAAAIhwsePDAIXeXIAAAPlzsbLBAKcjVCAAABZqodUPOVflhXNECNdlcOGCENXZRIGJOar3ykXNKRabRGBBGRgojVIAAIZhZMBAAOkvpdUOMRbifXRNMUktpgbYWZddWOICCPjuqibUTcs0thbZcksvqjgdbejnpqsuy6//2rljjpy1wpkjlt384vnijnsrjZROSfuzsidcfnx46652yx142xqjdenvxuqkglz84ulggmuyzyz01465yohddirwtkffkt6//4wqoqttohcdkv7+2tqsx3+/83vrt2///4xtpqx1wpmmnv7/4sliikosuxywuy7//61wux24zsmijr36zrrvx035530vu2////4005//4uokmx///zpklr052toot3///62xwy21zxxz4////60z2541z26769///5zxx253wqnkjq2+81z0259+75679////72123330xvvy4+/60yyy0699////////81y29////9523+///62z0ztmilqw3///92sifmy8/+51230vqqtuvxwrkioy7///5ztqsyztnnrx7//8xpjgjookimpry9//50wssvuohehp2//+2wrooomjggiq4///7zxx0451vspns162upoquxxuqpt3///+0tonorttqmijt7//5wrooorw252z4///71ywvvuronpsz574zuoklprqoorx9///2wsommmmmnoos03xnihilrvwuvx06//5xuvxxvqjeegjnsqgUOKHLVbWKAAAQs94pcTNQZdWHAAAAHROHBAAAIMEAAAAAawvgRDAAAGDAAAAAAKGAAAAAAAAAAAAAMmnZKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

// ---------- opening: an unlit lamp in the mist. The first tap lights it and starts the music; the next tap goes in ----------
(function intro() {
  const el = $('#intro'); if (!el) return;
  const go = $('#in-go');
  let st = 'wait', setT = 0, lastT = 0;
  const settle = quick => {
    if (st !== 'run') return; st = 'set';
    clearTimeout(setT);
    if (quick) el.classList.add('fin');
    go.textContent = '點一下進館';
    el.classList.add('set');
    live();
  };
  // resting on the title, the light follows the cello's loudness, with a small flicker of its own
  let raf = 0;
  const live = () => {
    const fl = el.querySelector('.in-flame'), off = el.querySelector('.in-lamp.off'), dim = el.querySelector('.in-dim');
    if (raf || st === 'out' || !fl || !off) return;
    const B = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const E = Array.from(LAMP_ENV, c => B.indexOf(c) / 63), N = E.length, STEP = 0.25;
    const at = p => { let x = p / STEP - 0.5; x = ((x % N) + N) % N; const i = Math.floor(x), f = x - i; return E[i] + (E[(i + 1) % N] - E[i]) * f; };
    const calm = still.matches;
    const op0 = parseFloat(getComputedStyle(fl).opacity);
    const I0 = Math.max(0, Math.min(1, ((isNaN(op0) ? 0.85 : op0) - 0.1) / 0.75));
    let Is = I0, pc = HOME_START + 4.5, last = performance.now(), pv = [];
    const t0 = last;
    const frame = now => {
      if (!el.isConnected || st === 'out') { raf = 0; return; }
      const dt = Math.min(0.25, Math.max(0, (now - last) / 1000)); last = now;
      const hp = SND.homePos();
      pc = hp == null ? pc + dt : hp;
      const L = at(pc);
      const Im = calm ? 0.86 + 0.14 * L : 0.18 + 0.82 * Math.pow(L, 0.85);
      let k = Math.min(1, (now - t0) / 2500); k = k * k * (3 - 2 * k);
      const It = I0 + (Im - I0) * k;
      Is += (It - Is) * (1 - Math.exp(-dt / (calm ? 1.2 : 0.22)));
      const t = now / 1000, w = calm ? 0 : k;
      const fk = 1 + w * (0.07 * Math.sin(t * 3.33) + 0.045 * Math.sin(t * 8.23 + 1.1) + 0.03 * Math.sin(t * 13.0 + 2.3));
      const If = Math.max(0, Math.min(1, Is * fk));
      const v = [(0.1 + 0.75 * If).toFixed(2), (0.8 + 0.2 * If).toFixed(3), ((1 - (Is + If) / 2) * 0.85).toFixed(2), ((1 - Is) * 0.55).toFixed(2)];
      if (v[0] !== pv[0]) fl.style.opacity = v[0];
      if (v[1] !== pv[1]) fl.style.transform = 'scale(' + v[1] + ')';
      if (v[2] !== pv[2]) off.style.opacity = v[2];
      if (dim && v[3] !== pv[3]) dim.style.opacity = v[3];
      pv = v;
      raf = requestAnimationFrame(frame);
    };
    frame(t0);
    el.classList.add('live');
  };
  const tap = () => {
    const t = Date.now(); if (t - lastT < 320) return; lastT = t;
    if (st === 'wait') {
      st = 'run'; el.classList.add('run');
      setT = setTimeout(() => settle(false), still.matches ? 700 : 4500);
    } else if (st === 'run') settle(true);
    else if (st === 'set') {
      st = 'out'; el.classList.add('gone');
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      setTimeout(() => el.remove(), 800);
    }
  };
  el.addEventListener('click', tap);
  el.querySelectorAll('.in-cr a').forEach(a => a.addEventListener('click', ev => ev.stopPropagation()));
  addEventListener('keydown', ev => { if (el.isConnected && st !== 'out' && (ev.key === 'Enter' || ev.key === ' ') && !(ev.target.closest && ev.target.closest('.in-cr a'))) { ev.preventDefault(); tap(); } });
})();

// ---------- phones: what the browser's own bars cover at the bottom ----------
const PHONE = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600;
const BASE = PHONE ? 12 : 0;
function hiddenBelow() {
  if (!PHONE || innerWidth > innerHeight) return 0;
  const over = Math.round(innerHeight - (Math.max(screen.width, screen.height) - 100));
  return over > 4 ? Math.min(140, over + 6) : 0;
}
let HID = hiddenBelow(), CUT = BASE + HID, IOCUT = 0;
document.documentElement.style.setProperty('--cut', CUT + 'px');
document.documentElement.style.setProperty('--hid', HID + 'px');
function setCut() {
  const h = Math.max(hiddenBelow(), IOCUT), c = BASE + h;
  if (Math.abs(c - CUT) < 3) return;
  CUT = c; HID = h;
  document.documentElement.style.setProperty('--cut', CUT + 'px');
  document.documentElement.style.setProperty('--hid', HID + 'px');
}
(function watchCut() {
  const probe = document.createElement('i');
  probe.id = 'cutprobe'; probe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(probe);
  let t = 0;
  const later = () => { clearTimeout(t); t = setTimeout(setCut, 120); };
  addEventListener('resize', later);
  if (window.visualViewport) visualViewport.addEventListener('resize', later);
  if (!('IntersectionObserver' in window)) return;
  const th = []; for (let i = 0; i <= 120; i++) th.push(i / 120);
  new IntersectionObserver(es => {
    const e = es[es.length - 1], h = probe.offsetHeight || 240;
    IOCUT = e.isIntersecting && e.intersectionRatio < 1 ? Math.min(200, Math.round(h * (1 - e.intersectionRatio))) : 0;
    later();
  }, { threshold: th }).observe(probe);
})();

// ---------- pictures: each place appears once its picture is here ----------
const got = {}, have = {}, raw = {};
const wait = ms => new Promise(r => setTimeout(r, ms));
function pre(src) {
  if (!got[src] && /\.mp3$/.test(src)) got[src] = fetch(src).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(ab => { raw[src] = ab; have[src] = 1; return true; }).catch(() => { delete got[src]; return false; });
  if (!got[src]) got[src] = new Promise(res => {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { have[src] = 1; res(true); });
    im.onerror = () => { delete got[src]; res(false); };
    im.src = src;
  });
  return got[src];
}
const bootEl = $('#boot');
let bootT = 0;
function bootOn(text) { $('#boot-t').textContent = text; bootEl.classList.remove('off'); bootEl.classList.add('on'); }
function bootOff() {
  clearTimeout(bootT);
  document.body.classList.remove('booting');
  bootEl.classList.remove('on'); bootEl.classList.add('off');
}
function ensure(list, text) {
  const need = [...new Set(list)].filter(s => !have[s]);
  if (!need.length) return Promise.resolve();
  const tot = need.length;
  let done = 0;
  const step = () => { $('#boot-bar').style.setProperty('--p', (done / tot).toFixed(3)); $('#boot-n').textContent = done + '／' + tot; };
  step();
  clearTimeout(bootT);
  if (bootEl.classList.contains('on')) $('#boot-t').textContent = text;
  else bootT = setTimeout(() => bootOn(text), 160);
  const all = Promise.all(need.map(s => pre(s).then(() => { done++; step(); })));
  const fonts = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, wait(2500)]) : Promise.resolve();
  return Promise.race([Promise.all([all, fonts]), wait(15000)]).then(() => clearTimeout(bootT));
}

// ---------- sound: one quiet piece of music, on or off, louder or softer ----------
S.snd = Object.assign({ amb: true, ambV: 50 }, S.snd || {});
const HOME_SND = 'home_cello';
const HOME_CREDIT = ['配樂《The Spaces Between》Scott Buckley', 'CC BY 4.0・scottbuckley.com.au・默燈館剪輯'];
const HOME_RATE = 32000;
const HOME_START = 56.5;
const HOME_LEN = 244, HOME_TRIM = 2;
const sndUrl = k => 'snd/' + k + '.mp3';

const SND = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  const AMAX = 0.8, XF = 2.5;
  const lv = v => Math.pow(Math.max(0, Math.min(100, v)) / 100, 2);
  let ctx = null, master, want = null, cur = null, homeAt = null, offc = null, dec = null;
  function decode(ab) {
    const viaCtx = b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej));
    if (offc === null) {
      try { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; offc = O ? new O(1, 1, HOME_RATE) : false; } catch (e) { offc = false; }
    }
    if (!offc) return viaCtx(ab);
    const copy = ab.slice(0);
    return new Promise((res, rej) => offc.decodeAudioData(ab, res, rej)).catch(() => { offc = false; return viaCtx(copy); });
  }
  function fit(b) {
    if (b.duration <= HOME_LEN) return { b, a: 0, e: b.duration };
    const extra = b.duration - HOME_LEN, d = b.getChannelData(0), lim = Math.min(d.length, Math.round(b.sampleRate * extra));
    let i = 0;
    while (i < lim && Math.abs(d[i]) < 1e-4) i++;
    const a = i / b.sampleRate;
    return { b, a, e: a + HOME_LEN };
  }
  function load() {
    if (!dec) {
      const u = sndUrl(HOME_SND);
      dec = pre(u).then(ok => {
        const ab = raw[u];
        if (!ok || !ab) throw new Error('no sound');
        delete raw[u];
        return decode(ab);
      }).then(fit).catch(e => { dec = null; delete got[u]; delete have[u]; throw e; });
    }
    return dec;
  }
  function ramp(p, v, sec) { const t = ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.setTargetAtTime(v, t, sec / 3); }
  function fadeOut(x) {
    const t = ctx.currentTime, g = x.g.gain;
    homeAt = (x.o + Math.max(0, t - x.t)) % x.len;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + XF);
    try { x.s.stop(t + XF + 0.1); } catch (e) {}
    x.s.onended = () => { try { x.g.disconnect(); } catch (e) {} };
  }
  function bed(f) {
    const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime;
    s.buffer = f.b; s.loop = true; s.loopStart = f.a; s.loopEnd = f.e;
    const first = homeAt == null;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(HOME_TRIM, t + (first ? 1 : XF));
    s.connect(g); g.connect(master);
    const len = f.e - f.a, o = (first ? HOME_START : homeAt) % len;
    s.start(t, f.a + o);
    return { s, g, t, o, len };
  }
  function play(on) {
    if (want === on) return;
    want = on;
    if (!on) { if (cur) { fadeOut(cur); cur = null; } return; }
    load().then(f => {
      if (!want || !ctx || cur) return;
      cur = bed(f);
    }).catch(() => { want = null; });
  }
  function sync() {
    if (!ctx) return;
    ramp(master.gain, S.snd.amb ? lv(S.snd.ambV) * AMAX : 0, 0.4);
    play(!!S.snd.amb);
  }
  let stuck = false, stuckT = 0;
  function rebuild() {
    const old = ctx;
    if (cur) homeAt = (cur.o + Math.max(0, old.currentTime - cur.t)) % cur.len;
    cur = null; want = null; ctx = null; stuck = false;
    try { old.close().catch(() => {}); } catch (e) {}
  }
  // must run inside a tap: phones only let sound start from one
  function start() {
    if (!AC) return false;
    if (ctx && (ctx.state === 'closed' || (ctx.state !== 'running' && stuck))) rebuild();
    if (!ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0;
      master.connect(ctx.destination);
      const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0);
    }
    if (ctx.state !== 'running') {
      try { const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0); } catch (e) {}
      const c = ctx;
      c.resume().then(() => { stuck = false; sync(); }).catch(() => {});
      clearTimeout(stuckT);
      stuckT = setTimeout(() => { if (ctx === c && c.state !== 'running') stuck = true; }, 700);
    }
    sync();
    return true;
  }
  function warm() { if (window.OfflineAudioContext || window.webkitOfflineAudioContext) load().catch(() => {}); }
  const back = () => { if (ctx && !document.hidden && S.snd.amb && ctx.state !== 'running') ctx.resume().then(sync).catch(() => {}); };
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else back();
  });
  addEventListener('pageshow', back);
  addEventListener('focus', back);
  const kick = ev => {
    if (!S.snd.amb) return;
    if (ev.type === 'pointerdown' && ev.pointerType !== 'mouse') return;
    if (ctx && ctx.state === 'running') return;
    start();
  };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(k => addEventListener(k, kick, true));
  return {
    start, warm,
    apply() { if (S.snd.amb) start(); else sync(); },
    homePos: () => (ctx && ctx.state === 'running' && cur && want) ? (cur.o + Math.max(0, ctx.currentTime - cur.t)) % cur.len : null
  };
})();

function sndUI() {
  const s = S.snd;
  document.querySelectorAll('.sndb').forEach(b => { b.classList.toggle('on', s.amb); b.setAttribute('aria-label', s.amb ? '聲音：開' : '聲音：關'); });
  $('#snd-amb').checked = s.amb;
  const r = $('#snd-amb-v'); r.value = s.ambV; r.style.setProperty('--v', s.ambV + '%');
  r.closest('.vl').classList.toggle('dim', !s.amb);
}
const sndp = $('#sndp');
let sndSwallow = false;
function sndClose() {
  if (sndp.hidden) return;
  sndp.hidden = true;
  document.querySelectorAll('.sndb').forEach(b => b.setAttribute('aria-expanded', 'false'));
}
document.querySelectorAll('.sndb').forEach(b => b.addEventListener('click', ev => {
  ev.stopPropagation();
  if (!sndp.hidden) { sndClose(); return; }
  const r = b.getBoundingClientRect();
  sndp.style.top = Math.round(r.bottom + 8) + 'px';
  sndp.style.right = Math.max(10, Math.round(innerWidth - r.right - 4)) + 'px';
  sndUI();
  sndp.hidden = false;
  b.setAttribute('aria-expanded', 'true');
}));
document.addEventListener('pointerdown', ev => {
  if (sndp.hidden || ev.target.closest('#sndp,.sndb')) return;
  sndClose(); sndSwallow = true;
  ev.stopPropagation();
}, true);
document.addEventListener('click', ev => { if (sndSwallow) { sndSwallow = false; ev.stopPropagation(); ev.preventDefault(); } }, true);
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') sndClose(); });
$('#snd-amb').addEventListener('change', ev => { S.snd.amb = ev.target.checked; save(); SND.apply(); sndUI(); });
$('#snd-amb-v').addEventListener('input', ev => {
  S.snd.ambV = +ev.target.value;
  if (!S.snd.amb && S.snd.ambV > 0) S.snd.amb = true;
  save(); SND.apply(); sndUI();
});
$('#snd-cr').innerHTML = HOME_CREDIT.map(t => '<span>' + esc(t) + '</span>').join('');
sndUI();
if (S.snd.amb) { pre(sndUrl(HOME_SND)); SND.warm(); }

// ---------- 默燈館: first the outside, then the hall ----------
// every box is [left, top, width, height] in % of the picture
const WM = { title: '霧眠', opens: '2027 年 2 月 16 日', tag: ['二月十六日', '開門'] };
const VIEW = {
  out: {
    land: { src: 'tex/out4-l.webp', ar: 1.5, keep: [43, 77], flame: [61.5, 60.2], sign: [38.5, 44.6, 24.6, 5.4], door: [42.4, 55.6, 15.9, 20.4], roof: [6, 2, 88, 32] },
    port: { src: 'tex/out4-p.webp', ar: 2 / 3, flame: [68.4, 54.6], sign: [29, 42.6, 42.6, 4.6], door: [37.5, 52.3, 25, 18.4], roof: [0, 9, 100, 30] }
  },
  hall: {
    land: { walls: [
      { src: 'tex/hall-l.webp', ar: 1.5, keep: [13, 75], flame: [50.2, 66.6], fz: 0.6, doors: [
        { id: 'wumian', box: [6.8, 19.8, 17.4, 55.1], glass: [8.5, 23.2, 13.6, 25], plate: [11.7, 14.7, 6.8, 3.1], glow: '#9fc3d6', win: 'storm', knob: [22.9, 50.4] },
        { box: [29.7, 19.5, 18.2, 55.3], plate: [35.4, 14.7, 6.8, 3.1] },
        { box: [54, 19.5, 17, 55.3], plate: [58.9, 14.7, 6.9, 3.1] },
        { box: [76.8, 19.5, 18, 55.3], plate: [82.3, 14.7, 6.9, 3.1] }] },
      { src: 'tex/hall2-l.webp', ar: 1.5, keep: [12, 77], flame: [27.4, 29.6], fz: 0.55, stairs: [32, 12, 68, 66], doors: [] }] },
    port: { walls: [
      { src: 'tex/hall-p.webp', ar: 2 / 3, flame: [50, 60.4], fz: 0.6, doors: [
        { id: 'wumian', box: [9.8, 20.5, 33.6, 50.5], glass: [13.7, 23.3, 27.3, 22.3], plate: [20.5, 15.4, 14.3, 2.6], glow: '#9fc3d6', win: 'storm', knob: [42.3, 47.6] },
        { box: [55.7, 20.2, 35.1, 50.8], plate: [65.6, 15.4, 14.1, 2.6] }] },
      { src: 'tex/hall2-p.webp', ar: 2 / 3, flame: [17.7, 31.8], fz: 0.55, stairs: [30, 14, 70, 62], doors: [] }] }
  }
};
let view = null;
// the view through the door's window: one short loop, muted; the still painting shows until it plays
const WIN_VID = (() => {
  let mp4 = true; try { const t = document.createElement('video'); mp4 = !!t.canPlayType('video/mp4; codecs="avc1.4D401E"') || !t.canPlayType('video/webm; codecs="vp9"'); } catch (e) {}
  return { storm: 'tex/win-storm-1' + (mp4 ? '.mp4' : '.webm') };
})();
const WIN_EL = {};
function winVideo(k) {
  if (!WIN_VID[k] || still.matches) return null;
  if (WIN_EL[k]) return WIN_EL[k];
  const v = document.createElement('video');
  v.className = 'wvid'; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
  ['muted', 'playsinline', 'loop', 'aria-hidden'].forEach(a => v.setAttribute(a, a === 'aria-hidden' ? 'true' : ''));
  v.disablePictureInPicture = true;
  v.addEventListener('playing', () => v.classList.add('on'));
  let direct = false;
  const useDirect = () => { if (direct) return; direct = true; v.src = WIN_VID[k]; winPlay(v); };
  v.addEventListener('error', useDirect);
  fetch(WIN_VID[k]).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { if (!direct) { v.src = URL.createObjectURL(b); winPlay(v); } }).catch(useDirect);
  return (WIN_EL[k] = v);
}
function winPlay(v) { if (v.src && v.isConnected && view === 'hall') { const p = v.play(); if (p && p.catch) p.catch(() => {}); } }
function winPause() { Object.values(WIN_EL).forEach(v => { try { v.pause(); } catch (e) {} }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) winPause(); else Object.values(WIN_EL).forEach(winPlay); });
const orient = () => innerWidth >= innerHeight ? 'land' : 'port';
const boxTo = (el, b) => { el.style.left = b[0] + '%'; el.style.top = b[1] + '%'; el.style.width = b[2] + '%'; el.style.height = b[3] + '%'; };
// the picture covers the screen; on a wide, short screen it slides (and if it must, shrinks a little) so the band that
// matters (keep: top and bottom in % of the picture) stays clear of the title bar above and the button below
function fitPic(sec, pic, ar, keep, padT, padB) {
  const W = sec.clientWidth, H = sec.clientHeight;
  let w = W, h = W / ar;
  if (h < H) { h = H; w = H * ar; }
  let top = (H - h) / 2;
  if (keep) {
    const k0 = keep[0] / 100, k1 = keep[1] / 100, room = H - padT - padB;
    if ((k1 - k0) * h > room) { h = room / (k1 - k0); w = h * ar; }
    const hi = padT - k0 * h, lo = H - padB - k1 * h;
    top = Math.min(Math.max((H - h) / 2, hi), lo);
  }
  const left = (W - w) / 2;
  pic.style.width = w + 'px'; pic.style.height = h + 'px';
  pic.style.left = left + 'px'; pic.style.top = top + 'px';
  // where the picture no longer reaches an edge, the same painting, blurred and dark, fills behind it
  const gap = left > 0.5 || top > 0.5 || top + h < H - 0.5;
  sec.style.setProperty('--fill', gap ? 'url("' + pic.querySelector('.sc-img').getAttribute('src') + '")' : 'none');
  return h;
}
let wall = 0;
const wallsOf = () => VIEW.hall[orient()].walls;
function layoutView() {
  if (!view) return;
  const g = view === 'hall' ? wallsOf()[Math.min(wall, wallsOf().length - 1)] : VIEW[view][orient()], sec = $('#' + view), pic = $('#' + view + '-pic');
  const img = pic.querySelector('.sc-img');
  if (!img.src.endsWith(g.src)) img.src = g.src;
  let padT = 0, padB = 0;
  if (g.keep) {
    const bar = sec.querySelector('.sc-bar .sc-back'), go = sec.querySelector('.sc-go');
    if (bar) padT = bar.getBoundingClientRect().bottom + 8;
    if (go) padB = Math.max(0, sec.clientHeight - go.getBoundingClientRect().top + 10);
  }
  const h = fitPic(sec, pic, g.ar, g.keep, padT, padB);
  const fl = $('#' + view + '-flame'); fl.hidden = !g.flame; if (g.flame) { fl.style.left = g.flame[0] + '%'; fl.style.top = g.flame[1] + '%'; fl.style.setProperty('--fz', g.fz || 1); }
  const wm = $('#' + view + '-warm'); if (wm) { wm.hidden = !g.flame; if (g.flame) { wm.style.left = g.flame[0] + '%'; wm.style.top = g.flame[1] + '%'; } }
  if (view === 'out') {
    const sg = $('#out-sign'); boxTo(sg, g.sign); sg.style.setProperty('--sh', (g.sign[3] / 100 * h).toFixed(1) + 'px');
    const rf = $('#out-roof'); if (g.roof) { rf.hidden = false; boxTo(rf, g.roof); } else rf.hidden = true;
    boxTo($('#out-door'), g.door); boxTo($('#out-glow'), g.door);
    $('#out-glow').style.background = 'radial-gradient(closest-side,rgba(255,220,160,.95),rgba(255,180,100,.55) 60%,rgba(255,160,80,0))';
    return;
  }
  const box = $('#doors'); box.textContent = '';
  g.doors.forEach(d => {
    const pq = document.createElement('span'); pq.className = 'plq'; boxTo(pq, d.plate);
    pq.style.setProperty('--ph', (d.plate[3] / 100 * h).toFixed(1) + 'px');
    if (d.id) pq.textContent = WM.title;
    const gl = document.createElement('i'); gl.className = 'sc-glow'; boxTo(gl, d.glass || d.box);
    if (d.glow) gl.style.background = 'radial-gradient(closest-side,' + d.glow + ',transparent)';
    if (d.win && d.glass) {
      const wv = document.createElement('div'); wv.className = 'wv ' + d.win; boxTo(wv, d.glass);
      const cp = document.createElement('img'); cp.className = 'wp'; cp.alt = ''; cp.draggable = false; cp.src = img.src;
      const pw = pic.offsetWidth, ph = pic.offsetHeight;
      cp.style.width = pw + 'px'; cp.style.height = ph + 'px'; cp.style.left = -(d.glass[0] / 100 * pw) + 'px'; cp.style.top = -(d.glass[1] / 100 * ph) + 'px';
      wv.append(cp);
      const wmk = document.createElement('div'); wmk.className = 'wm';
      const vd = winVideo(d.win); if (vd) wmk.append(vd);
      wv.append(wmk);
      box.append(wv);
      if (vd) winPlay(vd);
    }
    const b = document.createElement('button'); b.className = 'sc-door' + (d.id ? ' shut' : ' soon'); boxTo(b, d.box);
    b.setAttribute('aria-label', d.id ? '《' + WM.title + '》，' + WM.opens + '開門' : '還沒打開的門');
    if (d.id) b.dataset.s = d.id;
    box.append(gl, pq, b);
    // a paper slip hangs from the knob of a door that is not open yet, with the day it opens
    if (d.id && d.knob) {
      const tg = document.createElement('div'); tg.className = 'shut-tag'; tg.setAttribute('aria-hidden', 'true');
      tg.style.left = d.knob[0] + '%'; tg.style.top = d.knob[1] + '%'; tg.style.setProperty('--th', (h / 100).toFixed(2) + 'px');
      tg.innerHTML = '<span class="st-sw"><i class="st-cord"></i><span class="st-card"><b>' + esc(WM.tag[0]) + '</b><small>' + esc(WM.tag[1]) + '</small></span></span>';
      box.append(tg);
    }
  });
  if (g.stairs) {
    const st = document.createElement('button'); st.className = 'sc-stair'; st.id = 'stairs'; boxTo(st, g.stairs);
    st.setAttribute('aria-label', '樓梯，還沒打開');
    st.innerHTML = '<i class="lk"></i>';
    box.append(st);
  }
  const n = wallsOf().length, tr = $('#turn-r'), tl = $('#turn-l');
  tr.hidden = wall >= n - 1; tl.hidden = wall <= 0;
}
addEventListener('resize', () => { if (view && !$('#' + view).classList.contains('go')) layoutView(); });
function hideViews() {
  winPause(); shutClose(true); $('#prolog').hidden = true; $('#hall').classList.remove('lighting', 'lit-up');
  ['out', 'hall'].forEach(k => { const el = $('#' + k); el.hidden = true; el.classList.remove('go', 'in'); const sp = el.querySelector('.sc-pic'); if (sp) { sp.style.transform = ''; sp.style.transformOrigin = ''; } el.querySelectorAll('.sc-glow.lit').forEach(x => x.classList.remove('lit')); });
}
function veilOff() { requestAnimationFrame(() => requestAnimationFrame(() => $('#veil').classList.remove('on'))); }
function showView(v) {
  hideViews();
  view = v;
  if (v === 'hall') wall = 0;
  // coming in by the front door for the first time this visit: the black prologue screen goes up at once
  const pro = v === 'hall' && prologNext; prologNext = false;
  if (pro) plCover();
  if (v === 'out' && !prologSeen()) plLoad().catch(() => {});
  const g = v === 'hall' ? wallsOf()[0] : VIEW[v][orient()];
  ensure([g.src], v === 'out' ? '館門打開中' : '館內點燈中').then(() => {
    if (view !== v) return;
    const sec = $('#' + v);
    sec.hidden = false; layoutView();
    if (pro) {
      sec.classList.add('lighting');
      playProlog().then(() => {
        sec.classList.remove('lighting'); sec.classList.add('lit-up');
        setTimeout(() => sec.classList.remove('lit-up'), 2000);
      });
    }
    void sec.offsetWidth; sec.classList.add('in');
    bootOff(); veilOff();
    const q = v === 'out' ? [wallsOf()[0].src] : wallsOf().slice(1).map(w => w.src);
    q.forEach(s => { if (!have[s]) pre(s).catch(() => {}); });
  });
}
// walking in: the picture moves the front door to the middle and comes closer, the door lights up, then the hall
function walkTo(sec, door, glow, to) {
  if (sec.classList.contains('go')) return;
  const pic = sec.querySelector('.sc-pic'), pr = pic.getBoundingClientRect(), dr = door.getBoundingClientRect();
  const cx = dr.left + dr.width / 2 - pr.left, cy = dr.top + dr.height / 2 - pr.top;
  const k = Math.min(3.2, Math.max(1.8, sec.clientHeight * 0.95 / dr.height));
  pic.style.transformOrigin = cx + 'px ' + cy + 'px';
  sec.classList.remove('in');
  if (glow) glow.classList.add('lit');
  void pic.offsetWidth;
  sec.classList.add('go');
  pic.style.transform = 'translate(' + (sec.clientWidth / 2 - (pr.left + cx)) + 'px,' + (sec.clientHeight / 2 - (pr.top + cy)) + 'px) scale(' + k + ')';
  const ms = still.matches ? 60 : 760;
  setTimeout(() => $('#veil').classList.add('on'), still.matches ? 0 : ms - 220);
  setTimeout(() => { location.hash = to; }, ms + 120);
}

// the hall lamp burns low, as on a first visit
(function lamp() { const hall = $('#hall'); hall.style.setProperty('--lamp', 0.18); hall.style.setProperty('--dim', (0.7 * 0.82).toFixed(3)); })();

// turning the corner: the hall goes on sideways, one wall at a time
let turning = false;
function turnWall(dir) {
  const n = wallsOf().length, to = wall + dir;
  if (view !== 'hall' || turning || $('#hall').classList.contains('go') || to < 0 || to >= n) return;
  shutClose();
  const sec = $('#hall'), pic = $('#hall-pic');
  if (still.matches) { wall = to; layoutView(); return; }
  turning = true; sec.classList.remove('in');
  pic.style.transition = 'transform .38s cubic-bezier(.55,0,.75,.2), opacity .38s ease';
  pic.style.transform = 'translateX(' + (-dir * 34) + '%) scale(1.04)'; pic.style.opacity = '0';
  setTimeout(() => {
    wall = to; pic.style.transition = 'none'; pic.style.transform = 'translateX(' + (dir * 34) + '%) scale(1.04)';
    layoutView(); void pic.offsetWidth;
    pic.style.transition = 'transform .5s cubic-bezier(.2,.8,.3,1), opacity .5s ease'; pic.style.transform = ''; pic.style.opacity = '';
    setTimeout(() => { pic.style.transition = ''; turning = false; }, 520);
  }, 380);
}
$('#turn-r').addEventListener('click', () => turnWall(1));
$('#turn-l').addEventListener('click', () => turnWall(-1));
(() => {
  let sx = 0, sy = 0, lx = 0, ly = 0, on = false;
  const hall = $('#hall');
  hall.addEventListener('dragstart', ev => ev.preventDefault());
  hall.addEventListener('pointerdown', ev => { on = true; sx = lx = ev.clientX; sy = ly = ev.clientY; }, { passive: true });
  hall.addEventListener('pointermove', ev => { if (on) { lx = ev.clientX; ly = ev.clientY; } }, { passive: true });
  const fin = ev => {
    if (!on) return; on = false;
    const ex = ev.type === 'pointercancel' ? lx : ev.clientX, ey = ev.type === 'pointercancel' ? ly : ev.clientY;
    const dx = ex - sx, dy = ey - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) { hall.dataset.swiped = '1'; setTimeout(() => { delete hall.dataset.swiped; }, 60); turnWall(dx < 0 ? 1 : -1); }
  };
  hall.addEventListener('pointerup', fin); hall.addEventListener('pointercancel', fin);
  hall.addEventListener('click', ev => { if (hall.dataset.swiped) { ev.stopPropagation(); ev.preventDefault(); } }, true);
  document.addEventListener('keydown', ev => { if (view !== 'hall' || !$('#shut').hidden) return; if (ev.key === 'ArrowRight') turnWall(1); else if (ev.key === 'ArrowLeft') turnWall(-1); });
})();
$('#out-door').addEventListener('click', () => { prologNext = !prologSeen(); walkTo($('#out'), $('#out-door'), $('#out-glow'), '#hall'); });
$('#out-go').addEventListener('click', () => { prologNext = !prologSeen(); walkTo($('#out'), $('#out-door'), $('#out-glow'), '#hall'); });
let tipT = 0;
function hallTip(msg) { const t = $('#hall-tip'); t.textContent = msg; t.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => t.classList.remove('on'), 2400); }

// a door that is not open yet: the slip on its knob swings, then the day it opens shows
function shutOpen(b) {
  const tg = $('#doors .shut-tag');
  if (!still.matches && tg) { tg.classList.remove('swing'); void tg.offsetWidth; tg.classList.add('swing'); }
  setTimeout(() => {
    if (view !== 'hall') return;
    const el = $('#shut'); el.hidden = false; void el.offsetWidth; el.classList.add('on');
    setTimeout(() => { const f = $('#sh-ok'); if (f) f.focus({ preventScroll: true }); }, 60);
  }, still.matches ? 0 : 420);
}
function shutClose(now) {
  const el = $('#shut'); if (el.hidden) return;
  el.classList.remove('on');
  if (now || still.matches) el.hidden = true; else setTimeout(() => { if (!el.classList.contains('on')) el.hidden = true; }, 260);
}
$('#sh-ok').addEventListener('click', () => shutClose());
$('#shut').addEventListener('click', ev => { if (ev.target === $('#shut')) shutClose(); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') shutClose(); });
$('#doors').addEventListener('click', ev => {
  if (ev.target.closest('#stairs')) { hallTip('讀完一整部，樓梯就會亮起來'); return; }
  const b = ev.target.closest('.sc-door'); if (!b) return;
  if (!b.dataset.s) { hallTip('這扇門後面的故事還在寫'); return; }
  shutOpen(b);
});
$('#hall-back').addEventListener('click', () => { location.hash = '#'; });

// ---------- the prologue, once a visit, between the front door and the hall ----------
const PROLOG = ['夜最深的時候，', '霧裡會亮起一盞燈。', '燈下說過的故事，', '在這裡，', '一筆一筆寫成了字，', '收進這座館裡。', '想聽的，就去燈下聽；', '想看的，進來坐下，', '慢慢讀。'];
const PL_GAP = [2, 6];
let prologNext = false, plData = null, plDone = null, plGo = null;
function prologSeen() { try { return sessionStorage.getItem('mdl-prolog') === '1'; } catch (e) { return false; } }
const plSvg = (l, extra) => '<svg viewBox="0 -8 ' + l.w + ' 118"' + (extra || '') + '><path d="' + l.d + '"/></svg>';
function plLoad() { return plData ? Promise.resolve(plData) : fetch('data/prolog.json').then(r => r.json()).then(d => (plData = d)); }
function plCover() { const el = $('#prolog'); el.onclick = null; plGo = null; el.classList.remove('all', 'done', 'out', 'run'); $('#pl-lines').innerHTML = ''; el.hidden = false; }
function playProlog() {
  return new Promise(res => {
    const el = $('#prolog'), box = $('#pl-lines');
    const go = d => {
      const n = PROLOG.length;
      box.innerHTML = d.slice(0, n).map((l, i) => plSvg(l, (PL_GAP.includes(i) ? ' class="gap"' : '') + ' style="--i:' + i + '"')).join('');
      $('#pl-ear-g').innerHTML = d[n] ? plSvg(d[n]) : '用聽的';
      $('#pl-eye-g').innerHTML = d[n + 1] ? plSvg(d[n + 1]) : '用看的';
      $('#pl-text').textContent = PROLOG.join('');
      el.classList.remove('all', 'done', 'out', 'run'); el.hidden = false;
      void el.offsetWidth; el.classList.add('run');
      const total = still.matches ? 0 : (n - 1) * 900 + 500 + 1100;
      const finish = () => { clearTimeout(plDone); el.classList.add('all', 'done'); };
      clearTimeout(plDone); plDone = setTimeout(() => el.classList.add('done'), total);
      el.onclick = ev => { if (ev.target.closest('.pl-ch')) return; if (!el.classList.contains('done')) finish(); };
      plGo = () => {
        plGo = null; el.onclick = null; el.classList.add('out');
        try { sessionStorage.setItem('mdl-prolog', '1'); } catch (e) {}
        setTimeout(() => { el.hidden = true; el.classList.remove('out'); }, 820);
        res();
      };
    };
    plLoad().then(go).catch(() => { el.hidden = true; res(); });
  });
}
$('#pl-eye').addEventListener('click', ev => { ev.stopPropagation(); if (plGo) plGo(); });
$('#pl-ear').addEventListener('click', ev => { ev.stopPropagation(); });
document.addEventListener('keydown', ev => { if ($('#prolog').hidden || !plGo) return; if (ev.key === 'Escape') plGo(); else if ((ev.key === 'Enter' || ev.key === ' ') && !$('#prolog').classList.contains('done') && !ev.target.closest('.pl-ch')) { ev.preventDefault(); $('#prolog').click(); } });

// ---------- routing ----------
function route() {
  const h = location.hash.slice(1);
  if (h === 'hall') showView('hall');
  else showView('out');
}
addEventListener('hashchange', route);
route();
}
