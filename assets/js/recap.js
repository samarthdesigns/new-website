/* 2026 recap: an 8-bit disco ball drops in on a string (top right of the hero).
   Click / Enter / Space spins it, flashes, then its light floods the page dark and the
   recap video plays in a boxed overlay. Video is only fetched on that first click. */
(() => {
  const hero = document.querySelector('.pg-home .intro');
  if (!hero) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VIDEO = 'assets/video/recap-2026.mp4?v=9', POSTER = 'assets/img/recap-2026-poster.jpg?v=9';
  const LABEL = "View Samarth's 2026 recap";

  /* ---------- markup ---------- */
  const rec = document.createElement('div');
  rec.className = 'recap';
  rec.innerHTML = `<div class="recap__rig">
    <button class="recap__ball" type="button" aria-haspopup="dialog" aria-label="${LABEL} (plays a video)">
      <canvas width="18" height="20" aria-hidden="true"></canvas>
      <span class="recap__sparks" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    </button>
    <span class="recap__tip" aria-hidden="true">${LABEL}</span>
  </div>`;
  hero.prepend(rec);
  const rig = rec.querySelector('.recap__rig'), ball = rec.querySelector('.recap__ball');
  const cv = rec.querySelector('canvas'), cx = cv.getContext('2d');

  const ov = document.createElement('div');
  ov.className = 'recap-ov';
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  ov.setAttribute('aria-label', "Samarth's 2026 recap"); ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = `<div class="recap-ov__lights" aria-hidden="true"></div>
    <p class="recap-ov__title" aria-hidden="true">2026 recap</p>
    <button class="recap-ov__close" type="button" aria-label="Close recap video" tabindex="-1">
      <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="2" fill="none"/></svg>
    </button>
    <div class="recap-ov__box"><video controls playsinline preload="none" tabindex="-1"></video></div>`;
  document.body.append(ov);
  const box = ov.querySelector('.recap-ov__box'), video = ov.querySelector('video'), closeBtn = ov.querySelector('.recap-ov__close');
  const lights = ov.querySelector('.recap-ov__lights');
  const hues = ['#fdb300', '#e38f9f', '#6f9bd1', '#ffffff', '#9fc28f'];
  for (let i = 0; i < 34; i++) {
    const l = document.createElement('i'), s = 4 + (i % 3) * 2;
    l.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${s}px;height:${s}px;` +
      `--c:${hues[i % hues.length]};--o:${(.12 + Math.random() * .3).toFixed(2)};--dx:${Math.round(Math.random() * 160 - 80)}px;` +
      `animation-duration:${(10 + Math.random() * 10).toFixed(1)}s`;
    lights.append(l);
  }

  /* ---------- pixel disco ball (18x20 canvas, rendered at 3px per pixel) ---------- */
  const R = 8.6, CX = 9, CY = 11, TILES = 9;
  const accents = [[253, 179, 0], [227, 143, 159], [111, 155, 209]];
  const levels = [1, .74, .9, .56, .84, .66];
  let phase = 0, glints = [];
  const draw = () => {
    cx.clearRect(0, 0, 18, 20);
    cx.fillStyle = '#141414';
    cx.fillRect(8, 0, 2, 1); cx.fillRect(7, 1, 4, 2);           /* cap */
    for (let y = 2; y < 20; y++) for (let x = 0; x < 18; x++) {
      const dx = x + .5 - CX, dy = y + .5 - CY, d = Math.hypot(dx, dy);
      if (d > R) continue;
      if (d > R - 1) { cx.fillStyle = '#141414'; cx.fillRect(x, y, 1, 1); continue; }
      const half = Math.sqrt(Math.max(.01, R * R - dy * dy));
            const colAt = xx => Math.floor((Math.asin(Math.max(-1, Math.min(1, (xx + .5 - CX) / half))) + Math.PI / 2) / Math.PI * TILES + phase);
      const col = colAt(x), row = Math.floor((y - 2) / 3), ry = (y - 2) % 3;
      /* bevel each mirror tile: bright top-left edge, dark bottom row */
      const bevel = (ry === 0 ? 1.12 : ry === 2 ? .74 : 1) * (colAt(x - 1) !== col ? 1.1 : 1);
      const light = Math.max(.42, Math.min(1.08, .78 + (-dx * .5 - dy * .75) / R * .42));
      let rgb;
      const h = ((col * 7 + row * 13) % 23 + 23) % 23;
      if (h === 3 || h === 11 || h === 19) rgb = accents[h % 3];
      else { const v = 235 * levels[((col + row) % 6 + 6) % 6]; rgb = [v, v, v - 6]; }
      if (glints.some(g => g[0] === x && g[1] === y)) rgb = [255, 255, 255];
      cx.fillStyle = `rgb(${rgb.map(c => Math.min(255, Math.round(c * light * bevel))).join(',')})`;
      cx.fillRect(x, y, 1, 1);
    }
    cx.fillStyle = '#fff'; cx.fillRect(5, 6, 2, 1); cx.fillRect(5, 7, 1, 1);   /* fixed specular */
  };
  draw();

  /* rotation: one tile step per `step` ms; idle glints sparkle now and then */
  let step = RM ? 0 : 420, last = 0, raf = 0;
  const loop = t => {
    raf = requestAnimationFrame(loop);
    if (!step || t - last < step) return;
    last = t; phase = (phase + 1) % 1e6;
    glints = Math.random() < .35 ? [[3 + Math.floor(Math.random() * 12), 5 + Math.floor(Math.random() * 12)]] : [];
    draw();
  };
  const onScreen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf); if (e.isIntersecting && !RM) raf = requestAnimationFrame(loop);
  });
  onScreen.observe(rec);

  /* ---------- entrance: drop on the string, land with a bounce and a swing ---------- */
  const land = () => rec.classList.add('is-landed', 'is-idle');
  const drop = () => {
    rec.classList.add('is-in');
    if (RM || !rig.animate) return land();
    const from = -(rig.getBoundingClientRect().bottom + 40);
    rig.animate([
      {transform: `translateY(${from}px)`, easing: 'cubic-bezier(.55,0,.85,.45)'},
      {transform: 'translateY(9px)', offset: .66, easing: 'cubic-bezier(.2,.8,.4,1)'},
      {transform: 'translateY(-5px)', offset: .83, easing: 'ease-in-out'},
      {transform: 'translateY(0)'}
    ], {duration: 1150}).finished.then(() => {
      rec.classList.add('is-landed');
      return rig.animate([
        {transform: 'rotate(0deg)'}, {transform: 'rotate(5.5deg)'}, {transform: 'rotate(-3.6deg)'},
        {transform: 'rotate(2deg)'}, {transform: 'rotate(-.9deg)'}, {transform: 'rotate(0deg)'}
      ], {duration: 1700, easing: 'ease-in-out'}).finished;
    }).then(land, land);
  };
  const ready = (window.SN && SN.introReady) || Promise.resolve();
  ready.then(() => setTimeout(drop, RM ? 100 : 450));

  /* ---------- open / close ---------- */
  let isOpen = false, busy = false, timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const outside = [document.querySelector('main'), document.querySelector('.masthead'), document.querySelector('footer')].filter(Boolean);
  const lock = on => {
    document.documentElement.classList.toggle('recap-lock', on);
    if (window.SN && SN.lenis) on ? SN.lenis.stop() : SN.lenis.start();
    outside.forEach(el => { el.inert = on; });
    ov.setAttribute('aria-hidden', String(!on));
    closeBtn.tabIndex = video.tabIndex = on ? 0 : -1;
  };
  const aim = () => {
    const r = ball.getBoundingClientRect();
    ov.style.setProperty('--cx', `${Math.round(r.left + r.width / 2)}px`);
    ov.style.setProperty('--cy', `${Math.round(r.top + r.height / 2)}px`);
  };
  const ensureVideo = () => {
    if (video.getAttribute('src')) return;
    video.poster = POSTER; video.src = VIDEO;
  };
  const reveal = () => {
    ov.classList.add('is-show');
    video.quiet = false;
    try { video.currentTime = 0; } catch (_) {}
    const p = video.play(); if (p) p.catch(() => {});   /* if blocked, the native controls are right there */
    closeBtn.focus({preventScroll: true});
    rec.classList.remove('is-spin', 'is-flash'); step = RM ? 0 : 420; busy = false;
  };

  const open = () => {
    if (isOpen || busy) return;
    isOpen = busy = true;
    ensureVideo();
    /* unlock playback inside the click (Safari): start muted, pause until the box is shown */
    video.quiet = true;
    const u = video.play(); if (u) u.then(() => { if (!ov.classList.contains('is-show')) video.pause(); }).catch(() => {});
    if (window.umami && umami.track) try { umami.track('recap-open'); } catch (_) {}
    aim(); lock(true);
    if (RM) { ov.classList.add('is-open'); return reveal(); }
    rec.classList.remove('is-idle'); rec.classList.add('is-spin');
    [180, 110, 70, 45, 32].forEach((s, i) => later(() => { step = s; }, i * 110));
    later(() => rec.classList.add('is-flash'), 520);
    later(() => { aim(); ov.classList.add('is-open'); }, 700);
    later(reveal, 1350);
  };

  const close = () => {
    if (!isOpen) return;
    timers.forEach(clearTimeout); timers = [];
    video.pause();
    isOpen = busy = false;
    rec.classList.remove('is-spin', 'is-flash'); rec.classList.add('is-idle'); step = RM ? 0 : 420;
    ov.classList.remove('is-show');
    aim();
    if (RM) ov.classList.remove('is-open'); else setTimeout(() => { if (!isOpen) ov.classList.remove('is-open'); }, 160);
    lock(false);
    ball.focus({preventScroll: true});
  };

  ball.addEventListener('click', open);   /* native button: Enter and Space click it */
  closeBtn.addEventListener('click', close);
  ov.addEventListener('click', e => { if (!box.contains(e.target) && !closeBtn.contains(e.target)) close(); });
  addEventListener('keydown', e => {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {             /* keep focus inside the dialog */
      const f = [closeBtn, video], i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1) + f.length) % f.length].focus();
    }
  });
})();
