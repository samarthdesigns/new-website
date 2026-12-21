/* shared: Lenis + GSAP wiring */
(function(){
  document.documentElement.classList.add('has-js');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SN = window.SN = {RM, fine: matchMedia('(hover:hover) and (pointer:fine)').matches};
  gsap.registerPlugin(ScrollTrigger, SplitText);
  if (window.DrawSVGPlugin) gsap.registerPlugin(DrawSVGPlugin);
  const opts = JSON.parse(document.body.dataset.lenis || '{}');
  if (!RM && window.Lenis) {
    const lenis = SN.lenis = new Lenis(Object.assign({lerp:.1, wheelMultiplier:1}, opts));
    lenis.on('scroll', ScrollTrigger.update);
    /* one clock for both: GSAP's ticker drives the smooth scroll (seconds to ms), no lag catch-up */
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(sec => { lenis.raf(sec * 1e3); });
  }
  ScrollTrigger.config({ignoreMobileResize: true});
  /* true while el is near the viewport — tickers skip work for offscreen pieces */
  const vis = new WeakMap(), io = new IntersectionObserver(es => es.forEach(e => vis.set(e.target, e.isIntersecting)), {rootMargin: '200px 0px'});
  SN.watch = el => { if (el) { vis.set(el, true); io.observe(el); } return () => !el || vis.get(el); };
  SN.vel = () => SN.lenis ? SN.lenis.velocity : 0;
  SN.to = (target) => SN.lenis ? SN.lenis.scrollTo(target, {offset:0, duration:1.4}) : (typeof target==='number'?scrollTo(0,target):document.querySelector(target)?.scrollIntoView({behavior:'smooth'}));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href'); e.preventDefault();
    SN.to(h === '#' ? 0 : h);
  });
  SN.fontsReady = (document.fonts ? document.fonts.ready : Promise.resolve());
  /* intro waits only for the two fonts on the first screen (pixel title + body), never more than 0.9s */
  SN.introReady = document.fonts ? Promise.race([
    Promise.all(['400 1em "Geist Mono"', '400 1em Manrope'].map(f => document.fonts.load(f).catch(() => {}))),
    new Promise(r => setTimeout(r, 900))]) : Promise.resolve();
})();

/* ---- shared motion: top bar state, clock, entrances, rules, heading tilt, readout, pointer label ---- */
(function(){
  const {RM, fine} = SN;
  const q = (s, r=document) => r.querySelector(s), qa = (s, r=document) => [...r.querySelectorAll(s)];
  SN.q = q; SN.qa = qa;
  const on = (t, f) => addEventListener(t, f, {passive: true});

  /* top bar tightens after the first few pixels of scroll */
  const bar = q('.masthead');
  if (bar) { const sync = () => bar.classList.toggle('is-stuck', scrollY > 8); sync(); on('scroll', sync); }

  /* colophon clock, San Francisco time */
  const fmt = {hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles'};
  qa('[data-clock]').forEach(el => { const tick = () => { el.textContent = new Date().toLocaleTimeString('en-US', fmt); }; tick(); setInterval(tick, 30000); });

  if (RM) { qa('[data-rise]').forEach(el => { el.style.opacity = 1; }); return; }

  SN.fontsReady.then(() => {
    /* [data-rise]: blocks float up into place, a group at a time */
    ScrollTrigger.batch('[data-rise]', {start: 'top 88%', once: true, onEnter: group => {
      const gap = Math.min(.08, .4 / group.length);
      gsap.fromTo(group, {opacity: 0, y: 38}, {opacity: 1, y: 0, ease: 'expo.out', duration: 1.15, stagger: gap});
    }});

    /* [data-settle] headings: lines settle in on the way into view and drain out on the way past.
       Each call replaces the running tween, so a heading can't get stuck half hidden. */
    const HEAD_IN = {dur: 1.1, ease: 'power3.out', each: .12, rise: 35, stretch: 1.25};
    const HEAD_OUT = {dur: .55, ease: 'power2.in', each: .06, rise: 30, stretch: 1.2};
    /* way: 1 scrolling down, -1 scrolling up. Lines arrive from the side they scroll in from and leave toward the side they scroll out of. */
    const headTo = (lines, visible, way) => {
      const k = visible ? HEAD_IN : HEAD_OUT, dir = visible ? way : -way;
      if (visible) return gsap.fromTo(lines, {autoAlpha: 0, yPercent: dir * k.rise, scaleY: k.stretch},
        {autoAlpha: 1, yPercent: 0, scaleY: 1, duration: k.dur, ease: k.ease, stagger: k.each, overwrite: true});
      return gsap.to(lines, {autoAlpha: 0, yPercent: dir * k.rise, scaleY: k.stretch, duration: k.dur, ease: k.ease, stagger: k.each, overwrite: true});
    };
    qa('[data-settle]').forEach(head => SplitText.create(head, {type: 'lines', linesClass: 'line', autoSplit: true, onSplit(split){
      const lines = split.lines;
      gsap.set(lines, {autoAlpha: 0, transformOrigin: '50% 100%', force3D: true});
      const trig = ScrollTrigger.create({trigger: head, start: 'top 92%', end: 'bottom top',
        onToggle: self => headTo(lines, self.isActive, self.direction < 0 ? -1 : 1)});
      if (trig.isActive) headTo(lines, true, 1);
      return trig;
    }}));

    /* page height shifts as lazy media loads: re-measure triggers once things go quiet */
    let wait, lastH = document.body.offsetHeight;
    const remeasure = () => { clearTimeout(wait); wait = setTimeout(() => {
      if (SN.lenis && SN.lenis.isScrolling) return remeasure();
      const h = document.body.offsetHeight;
      if (Math.abs(h - lastH) > 2) { lastH = h; ScrollTrigger.refresh(); }
    }, 200); };
    new ResizeObserver(remeasure).observe(document.body);
    /* backstop: after scrolling stops, any heading line on screen that is still invisible fades back in */
    let still;
    on('scroll', () => { clearTimeout(still); still = setTimeout(() => {
      for (const line of qa('[data-settle] .line')) {
        const box = line.getBoundingClientRect();
        const seen = box.bottom > 0 && box.top < innerHeight;
        if (seen && +getComputedStyle(line).opacity < .05) gsap.to(line, {autoAlpha: 1, yPercent: 0, scaleY: 1, duration: 1, ease: 'power3.out', overwrite: true});
      }
    }, 250); });

    /* rules trace in once: across for section rules, down for column rules */
    const trace = (sel, dur, start) => qa(sel).forEach(el => gsap.fromTo(el, {'--trace': 0},
      {'--trace': 1, duration: dur, ease: 'expo.inOut', scrollTrigger: {trigger: el, start, once: true}}));
    trace('.ruled,.intro,.bio,[data-rule-h]', 1.6, 'bottom 95%');
    trace('.vrule,.proj__centre,[data-rule-v]', 1.4, 'top 90%');

    /* [data-skew]: headings tilt against scroll speed and spring back (underdamped, about 7.4 rad/s) */
    const tilted = qa('[data-skew]');
    if (tilted.length) {
      const W = 7.4, Z = .675, MAX = 3.2;
      let ang = 0, spin = 0, applied = '';
      gsap.ticker.add((now, deltaMs) => {
        const h = Math.min(deltaMs, 50) / 1000;
        const goal = Math.max(-MAX, Math.min(MAX, SN.vel() * -.09));
        spin += (W * W * (goal - ang) - 2 * Z * W * spin) * h;
        ang += spin * h;
        const css = Math.abs(ang) < .002 && Math.abs(spin) < .002 ? '' : 'skewY(' + ang.toFixed(3) + 'deg)';
        if (css !== applied) { applied = css; for (const el of tilted) el.style.transform = css; }
      });
    }

    /* scroll readout: percent label + filling bar */
    const pct = q('.readout__pct'), fill = q('.readout__bar i');
    if (pct) ScrollTrigger.create({start: 0, end: 'max', onUpdate: ({progress}) => {
      const label = Math.round(progress * 100) + '%';
      if (pct.textContent !== label) pct.textContent = label;
      fill.style.transform = 'scaleY(' + progress.toFixed(4) + ')';
    }});

    /* pointer label: trails the pointer over [data-hover-tag] targets and leans with horizontal speed */
    const tag = q('.hover-tag');
    if (tag && fine) {
      const text = q('.hover-tag__t', tag), follow = {duration: .35, ease: 'power3'};
      const moveX = gsap.quickTo(tag, 'x', follow), moveY = gsap.quickTo(tag, 'y', follow);
      const lean = gsap.quickTo(tag, 'skewX', {duration: .5, ease: 'power3'});
      gsap.set(tag, {scale: .6, transformOrigin: '0 0'});
      let prevX = 0, over = null;
      on('pointermove', ev => {
        moveX(ev.clientX + 14); moveY(ev.clientY + 18);
        lean(Math.max(-14, Math.min(14, (prevX - ev.clientX) * .6))); prevX = ev.clientX;
        const hit = ev.target.closest ? ev.target.closest('[data-hover-tag]') : null;
        if (hit === over) return;
        over = hit;
        if (hit) { text.textContent = hit.dataset.hoverTag; gsap.to(tag, {autoAlpha: 1, scale: 1, duration: .45, ease: 'back.out(2)', overwrite: 'auto'}); }
        else gsap.to(tag, {autoAlpha: 0, scale: .6, duration: .3, overwrite: 'auto'});
      });
    }
    /* [data-link] rows open their link from anywhere except an inner anchor */
    for (const row of qa('[data-link]')) row.addEventListener('click', ev => {
      if (ev.target.closest('a')) return;
      if (SN.go) SN.go(row.dataset.link); else location.href = row.dataset.link;
    });
  });
})();

/* ================= shared page intro + pixel titles (non-landing pages reuse the landing's motion) ================= */
(function(){
  if (document.body.classList.contains('pg-home')) return;
  const {RM, q, qa} = SN;
  const titles = qa('[data-mono-title]');
  /* fit pixel titles to their container width */
  const fit = () => titles.forEach(t => { t.style.fontSize = ''; const w = t.parentElement.clientWidth, sw = t.scrollWidth;
    if (sw > w) t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * w / sw + 'px'; });
  SN.fontsReady.then(fit);
  SN.introReady.then(() => { fit(); addEventListener('resize', fit); if (RM) return;
    const ex = 'expo.out', tl = gsap.timeline({defaults: {ease: ex}});
    qa('[data-enter-lines]').forEach(el => {
      const s = SplitText.create(el, {type: 'lines', mask: 'lines', linesClass: 'line'});
      tl.from(s.lines, {yPercent: 110, duration: .8, stagger: .05}, 0);
    });
    if (qa('[data-enter-item]').length) tl.from('[data-enter-item]', {y: 14, autoAlpha: 0, duration: .7, stagger: .04}, .1);
    if (q('.intro')) tl.fromTo('.intro', {'--trace': 0}, {'--trace': 1, duration: 1.1, ease: 'expo.inOut'}, .2);
    titles.forEach(t => {
      const pcs = qa('.pc', t);
      const play = () => gsap.timeline({defaults: {ease: ex}})
        .from(pcs, {yPercent: 105, duration: .9, stagger: .025}, 0);
      const r = t.getBoundingClientRect();
      if (r.top < innerHeight) tl.add(play(), .05);
      else ScrollTrigger.create({trigger: t, start: 'top 90%', once: true, onEnter: play});
    });
  });
})();

/* "Listen to what I like": nav pill plays a small playlist through a hidden YouTube player.
   Silent until clicked; the on/off choice, track and position are remembered (localStorage).
   While it plays, internal links open in a full-screen frame over this page, so the player here never unloads
   and the music runs on uninterrupted. Pages inside the frame drive this player through window.SNMusic. */
(function(){
  const btn = document.querySelector('.mast__tune'); if (!btn) return;
  const lab = btn.querySelector('.mast__tune-l');
  const SONGS = [
    ['20Ov0cDPZy8', "Free Fallin'", 'John Mayer'],
    ['IjcE8SxupX8', 'Taaj', 'Lost Stories'],
    ['KQetemT1sWc', 'Here Comes the Sun', 'The Beatles'],
    ['2IE3T9mcqyM', 'Prey', 'The Neighbourhood'],
    ['zvCBSSwgtg4', 'Ho Hey', 'The Lumineers']
  ];
  let host = null; try { if (parent !== window && parent.SNMusic) host = parent.SNMusic; } catch (e) {}
  const M = host || (window.SNMusic = engine());

  function engine(){
    const KEY = 'sn-music'; let st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    const m = {i: (st.i | 0) % SONGS.length, on: false}, subs = new Set();
    let player = null, ready = null, fails = 0;
    const emit = () => subs.forEach(f => { try { f(m); } catch (e) { subs.delete(f); } });
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify({i: m.i, on: m.on, t: player && player.getCurrentTime ? player.getCurrentTime() : 0})); } catch (e) {} };
    const load = () => ready || (ready = new Promise(res => {
      const box = document.createElement('div');
      box.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0;pointer-events:none;overflow:hidden;z-index:-1';
      box.innerHTML = '<div id="sn-yt"></div>'; document.body.appendChild(box);
      const make = () => { player = new YT.Player('sn-yt', {width: 2, height: 2, videoId: SONGS[m.i][0],
        playerVars: {autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0, start: Math.floor(st.t || 0)},
        events: {onReady: () => res(player),
          onStateChange: e => { if (e.data === 1) { fails = 0; if (!m.on) { m.on = true; emit(); save(); } } if (e.data === 0) m.next(); },
          onError: () => { if (++fails < SONGS.length) m.next(); else { m.on = false; emit(); } }}}); };
      if (window.YT && YT.Player) make();
      else { const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { prev && prev(); make(); };
        const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(sc); }
    }));
    const start = p => { p.unMute(); p.setVolume(70); p.playVideo(); };
    m.sub = f => { subs.add(f); f(m); return () => subs.delete(f); };
    m.play = () => { m.on = true; emit(); save(); load().then(start); };
    m.pause = () => { m.on = false; emit(); save(); if (player && player.pauseVideo) player.pauseVideo(); };
    m.pick = k => { m.i = k; st.t = 0; m.on = true; emit(); save();
      load().then(p => { p.unMute(); p.setVolume(70); p.loadVideoById(SONGS[k][0]); }); };
    m.next = () => { m.i = (m.i + 1) % SONGS.length; st.t = 0; if (player) player.loadVideoById(SONGS[m.i][0]); emit(); save(); };
    addEventListener('pagehide', save);
    /* it was on last time: carry on. Browsers that hold sound until a tap get it back on the first tap or key press. */
    if (st.on) {
      m.on = true;
      const evs = ['pointerdown', 'keydown'], off = () => evs.forEach(t => removeEventListener(t, kick, true));
      function kick(e){ off(); if (!(e.target.closest && e.target.closest('.music'))) m.play(); }
      load().then(p => { start(p); setTimeout(() => { if (p.getPlayerState && p.getPlayerState() !== 1) {
        m.on = false; emit(); evs.forEach(t => addEventListener(t, kick, true)); } }, 2500); });
    }
    return m;
  }

  /* host page only: while music is on, internal links open in the frame instead of reloading this page */
  if (!host) {
    let frame = null, title0 = document.title;
    const internal = u => u.origin === location.origin && /(\.html|\/)$/.test(u.pathname);
    const close = () => { if (!frame) return; frame.remove(); frame = null; document.title = title0;
      document.documentElement.classList.remove('sn-framed'); gsap.ticker.wake(); if (SN.lenis) SN.lenis.start(); };
    const open = url => {
      if (frame) { frame.src = url; return; }
      frame = document.createElement('iframe'); frame.className = 'sn-frame'; frame.title = 'Samarth Nayyar';
      frame.src = url; document.body.appendChild(frame);
      history.pushState({sn: 1}, '', url);
      frame.addEventListener('load', () => {
        try { const w = frame.contentWindow; history.replaceState({sn: 1}, '', w.location.href); document.title = w.document.title; } catch (e) {}
        if (!frame.classList.contains('is-in')) { frame.classList.add('is-in');
          document.documentElement.classList.add('sn-framed'); if (SN.lenis) SN.lenis.stop(); setTimeout(() => gsap.ticker.sleep(), 500); }
      });
    };
    SN.go = url => { const u = new URL(url, location.href); if (M.on && internal(u)) open(u.href); else location.href = u.href; };
    document.addEventListener('click', e => {
      if (!M.on || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]'); if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href); if (!internal(u)) return;
      e.preventDefault(); open(u.href);
    });
    /* back past the first framed page returns to this one */
    addEventListener('popstate', e => { if (frame && !(e.state && e.state.sn)) close(); });
  } else {
    /* inside the frame: links that leave the site take the whole window with them */
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || (a.target && a.target !== '_self')) return;
      const u = new URL(a.href, location.href); if (u.origin === location.origin) return;
      e.preventDefault(); top.location.href = u.href;
    });
  }

  /* ui: pill toggles play; hovering (or a tap on touch screens) shows the playlist */
  const wrap = document.createElement('div'); wrap.className = 'music';
  btn.replaceWith(wrap); wrap.append(btn);
  const list = document.createElement('ul'); list.className = 'music__list'; list.setAttribute('aria-label', 'Songs');
  list.innerHTML = SONGS.map((s, k) => `<li><button type="button" tabindex="-1" data-k="${k}"><span class="music__n">${String(k + 1).padStart(2, '0')}</span><span class="music__s"><b>${s[1]}</b><small>${s[2]}</small></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></button></li>`).join('');
  wrap.append(list);
  const touch = !matchMedia('(hover:hover)').matches;
  const setOpen = v => wrap.classList.toggle('is-open', v);
  btn.addEventListener('click', () => {
    if (!touch) return M.on ? M.pause() : M.play();
    if (!M.on) { M.play(); setOpen(true); } else if (!wrap.classList.contains('is-open')) setOpen(true); else { M.pause(); setOpen(false); }
  });
  list.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = +b.dataset.k;
    if (k === M.i && M.on) M.pause(); else M.pick(k); if (touch) setTimeout(() => setOpen(false), 450); });
  document.addEventListener('pointerdown', e => { if (!wrap.contains(e.target)) setOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  /* keyboard: the songs stay out of the Tab order. Arrow Down on the pill opens the list; arrows move, Escape returns */
  const items = () => [...list.querySelectorAll('[data-k]')];
  btn.setAttribute('aria-keyshortcuts', 'ArrowDown');
  btn.addEventListener('keydown', e => { if (e.key !== 'ArrowDown') return; e.preventDefault(); setOpen(true); (items()[M.i] || items()[0]).focus(); });
  list.addEventListener('keydown', e => { const a = items(), i = a.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); a[(i + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length].focus(); }
    else if (e.key === 'Escape') { setOpen(false); btn.focus(); } });
  list.addEventListener('focusout', e => { if (!list.contains(e.relatedTarget)) setOpen(false); });

  /* label swap: old text slides up and out, new text rises in */
  const say = txt => { if (lab.textContent === txt) return;
    lab.classList.add('is-out');
    setTimeout(() => { lab.textContent = txt; lab.classList.remove('is-out'); lab.classList.add('is-in');
      requestAnimationFrame(() => requestAnimationFrame(() => lab.classList.remove('is-in'))); }, 280); };
  const paint = m => { const s = SONGS[m.i];
    btn.classList.toggle('is-on', m.on); wrap.classList.toggle('is-on', m.on); btn.setAttribute('aria-pressed', m.on);
    say(m.on ? `${s[1]} · ${s[2]}` : 'Listen to what I like');
    btn.setAttribute('aria-label', m.on ? `Pause music: ${s[1]} by ${s[2]}` : 'Listen to what I like (plays music)');
    list.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('is-cur', +b.dataset.k === m.i)); };
  const unsub = M.sub(paint);
  addEventListener('pagehide', unsub);
})();

/* COVER REELS — cards show a poster; the video loads only when needed. Desktop: plays on hover.
   Touch: plays while mostly on screen. Reduced motion: poster only. */
(function(){
  const vids = [...document.querySelectorAll('video[data-cover]')];
  if (!vids.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  vids.forEach(v => { const p = v.getAttribute('poster'); if (p) v.parentNode.style.background = `url("${p}") center/cover no-repeat`; });
  const load = v => { if (v.dataset.on) return; v.dataset.on = 1; const id = v.dataset.cover, base = v.dataset.base || 'assets/covers/';
    v.classList.add('is-buffering'); v.addEventListener('playing', () => v.classList.remove('is-buffering'), {once: true});
    v.innerHTML = `<source src="${base}${id}.webm" type="video/webm"><source src="${base}${id}.mp4" type="video/mp4">`; v.load(); };
  const play = v => { load(v); v.play().catch(() => {}); };
  const stop = v => { v.pause(); if (v.readyState) v.currentTime = 0; };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    vids.forEach(v => { const card = v.closest('.wcard, .proj') || v.parentNode;
      card.addEventListener('mouseenter', () => play(v)); card.addEventListener('mouseleave', () => stop(v));
      card.addEventListener('focusin', () => play(v)); card.addEventListener('focusout', () => stop(v)); });
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()), {threshold: .6});
    vids.forEach(v => io.observe(v));
  }
})();
