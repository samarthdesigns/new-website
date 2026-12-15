/* STRIP: each case study told as a short 12-bit story, full screen. Pixel Samarth walks through it chapter by chapter
   (brief, problem, research, decision, build, result) and acts each one out. Everything is drawn on a half-pixel grid (Q sub-pixels per world pixel), sprites are smoothed
   with Scale2x, then scaled up by a whole number of device pixels, so nothing blurs. The whole thing is a pure function of time,
   so seeking and stepping are free. */
(function () {
  const INK = '#1c1b1f', BG = '#f6f6f4', PAPER = '#ffffff', GREY = '#d6d5d0', MID = '#9a9a96', FLOOR = '#ecebe6';
  const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => k * k * (3 - 2 * k), at = (t, a, b) => t >= a && t < b;
  const rad = a => a * Math.PI / 180, dir = a => [Math.sin(rad(a)), Math.cos(rad(a))];
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rgb = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const dark = (c, k = .56) => '#' + rgb(c).map(v => Math.round(v * k).toString(16).padStart(2, '0')).join('');
  const light = (c, k = .18) => '#' + rgb(c).map(v => Math.round(v + (255 - v) * k).toString(16).padStart(2, '0')).join('');
  /* 16-bit: every world pixel is Q x Q sub-pixels. Hand-drawn bitmaps are doubled with Scale2x so their diagonals round off */
  const Q = 1, q = v => Math.round(v * Q) / Q;
  const x2 = rows => Q === 1 ? rows : x2r(rows), x2r = rows => { const h = rows.length, w = Math.max(...rows.map(r => r.length)), at2 = (x, y) => y < 0 || y >= h || x < 0 || x >= w ? '.' : (rows[y][x] || '.'), o = [];
    for (let y = 0; y < h; y++) { let a = '', b = ''; for (let x = 0; x < w; x++) { const P = at2(x, y), A = at2(x, y - 1), B = at2(x + 1, y), C = at2(x - 1, y), D = at2(x, y + 1); let e0 = P, e1 = P, e2 = P, e3 = P;
      if (A !== D && C !== B) { if (C === A) e0 = A; if (A === B) e1 = B; if (D === C) e2 = C; if (B === D) e3 = D; } a += e0 + e1; b += e2 + e3; } o.push(a, b); } return o; };
  /* 12-bit: only faces get rounded; props, pets and lettering keep their square pixels (each pixel just doubled) */
  const dbl = rows => Q === 1 ? rows : rows.flatMap(r => { const d = [...r].map(c => c + c).join(''); return [d, d]; });

  /* ---------- heads, drawn by hand, facing right. N marks where the neck meets ---------- */
  const HEADS = {
    me: ['.....hhh..', '..HHHHHhh.', '.HHHHHHHHh', 'HHHHHHHHH.', 'HHHHHHSSS.', 'HHHEsSGLeG', 'HHHEsSSSSS', '.HHsSSSSS.', '..HsSSSm..', '...sSSSS..', '....sSS...'],
    man: ['..........', '..HHHHHH..', '.HHHHHHHH.', '.HHHHSSSS.', '.HEsSSSeS.', '.HEsSSSSSS', '..HsSSSSS.', '..HsSSSm..', '...sSSSS..', '....sSS...'],
    woman: ['..HHHHH...', '.HHHHHHHH.', 'HHHHHHHSS.', 'HHHHHSSSS.', 'HHHHsSSeS.', 'HHHHsSSSSS', 'HHHHsSSSS.', 'HHHHsSSm..', 'HHH.sSSS..', '.H...sS...'],
    old: ['..........', '...HHHH...', '..HHSSSS..', '.HHSSSSSS.', '.HEsSSSeS.', '.HEsSSSSSS', '..HsSSSSS.', '..HsSMMMM.', '...sSSSS..', '....sSS...'],
    cop: ['..CCCCC...', '.CCCCCCC..', '.CCCCCCCcc', '.HHsSSSS..', '.HEsSSSeS.', '.HEsSSSSSS', '..HsSSSSS.', '..HsSMMMM.', '...sSSSS..', '....sSS...'],
    hood: ['..TTTTT...', '.TTTTTTTT.', 'TTTTTTTTT.', 'TTTTTsSSS.', 'TTTTsSSeS.', 'TTTTsSSSSS', 'TTTTsSSSS.', '.TTTsSSm..', '..TTsSSS..', '...TTsS...'],
    bun: ['.HH.......', 'HHHHHHH...', 'HHHHHHHHH.', 'HHHHHHSSS.', '.HEsSSSeS.', '.HEsSSSSSS', '..HsSSSSS.', '..HsSSSm..', '...sSSSS..', '....sSS...']};
  /* the neck point inside each head: [column, row just under the jaw] */
  const NECK = [5, 10], NECKS = {me: [5, 11]};
  const LOOKS = {
    me: {head: 'me', hair: '#1a1411', hairHi: '#3b2c23', skin: '#b47a52', skinD: '#97613f', top: '#e4dccb', topD: '#cbbfa8', pant: '#5a3b2d', pantD: '#452c21', shoe: '#fbfbf9', sole: '#bdbdb7', sleeve: .55},
    suit: {head: 'man', hair: '#2a2420', skin: '#e0b48f', skinD: '#c49271', top: '#3d4250', topD: '#2d313c', shirt: '#f2f2f2', pant: '#2d3240', pantD: '#22262f', shoe: '#2a2220', sole: '#141414', sleeve: 1},
    exec: {head: 'old', hair: '#a5a5a2', skin: '#d8a882', skinD: '#ba8a66', top: '#2f3542', topD: '#232833', shirt: '#f2f2f2', pant: '#2c3140', pantD: '#21252f', shoe: '#2a2220', sole: '#141414', sleeve: 1},
    woman: {head: 'woman', hair: '#3a2a20', skin: '#c68e66', skinD: '#a8724f', top: '#d9a441', topD: '#bc8a30', pant: '#3b4a6b', pantD: '#2e3a55', shoe: '#7a4a3a', sole: '#4a2a20', sleeve: 1},
    dev: {head: 'bun', hair: '#2a1d16', skin: '#9c6a48', skinD: '#7f5438', top: '#6f8fb8', topD: '#58749a', pant: '#2f3440', pantD: '#23272f', shoe: '#e9e9e6', sole: '#a4a4a0', sleeve: .55},
    saree: {head: 'woman', hair: '#1d1612', skin: '#9c6a48', skinD: '#7f5438', top: '#d9772b', topD: '#ba601f', pant: '#d9772b', pantD: '#ba601f', shoe: '#6b3f2a', sole: '#3a2216', sleeve: .4, skirt: 1},
    shop: {head: 'old', hair: '#d0d0cc', skin: '#9c6a48', skinD: '#7f5438', top: '#efe4c8', topD: '#d6c9a6', pant: '#d8cfba', pantD: '#bfb59d', shoe: '#6b3f2a', sole: '#3a2216', sleeve: 1},
    cop: {head: 'cop', hair: '#1d1612', skin: '#8d5b3e', skinD: '#71462e', cap: '#5a4630', capD: '#3d2f1f', top: '#b89a5e', topD: '#9a7f48', pant: '#b89a5e', pantD: '#9a7f48', shoe: '#2a2220', sole: '#141414', sleeve: .55},
    teen: {head: 'hood', hair: '#1d1612', skin: '#6a4a36', skinD: '#523828', top: '#4a5163', topD: '#383d4b', pant: '#2c3140', pantD: '#21252f', shoe: '#e9e9e6', sole: '#a4a4a0', sleeve: 1, k: .84},
    kid: {head: 'man', hair: '#1d1612', skin: '#a8724f', skinD: '#8a5a3c', top: '#6fa0d8', topD: '#5487c0', pant: '#3b4a6b', pantD: '#2e3a55', shoe: '#e9e9e6', sole: '#a4a4a0', sleeve: .5, k: .78},
    pal: {head: 'man', hair: '#1d1612', skin: '#8d5b3e', skinD: '#71462e', top: '#5f8f6a', topD: '#4b7555', pant: '#3b3f4a', pantD: '#2c2f38', shoe: '#e9e9e6', sole: '#a4a4a0', sleeve: .55},
    girl: {head: 'bun', hair: '#5a3a26', skin: '#e0b48f', skinD: '#c49271', top: '#c86f8a', topD: '#a95a72', pant: '#3b4a6b', pantD: '#2e3a55', shoe: '#e9e9e6', sole: '#a4a4a0', sleeve: .55}};

  /* ---------- poses. Angles in degrees: 0 points down, 90 points forward, 180 points up ---------- */
  const STAND = {t: 0, ua: 4, fa: 8, ub: -4, fb: 0, tf: 3, sf: -1, tb: -3, sb: -4, ffa: 90, fba: 90, head: 'level'};
  const P = o => Object.assign({}, STAND, o);
  const POSE = {
    stand: P({}),
    cup: P({ua: 8, fa: 96, item: 'latte'}),
    sip: P({ua: 12, fa: 160, item: 'latte', t: -2, head: 'up'}),
    phone: P({ua: 4, fa: 132, ub: 2, fb: 124, item: 'phone', head: 'down'}),
    point: P({ua: 82, fa: 90}),
    pointUp: P({ua: 130, fa: 150}),
    present: P({ua: 50, fa: 66, ub: -8, fb: 4}),
    write: P({ua: 108, fa: 126, item: 'marker'}),
    reach: P({ua: 72, fa: 82}),
    think: P({ua: 18, fa: 170, ub: 12, fb: 86}),
    tablet: P({ub: 16, fb: 100, item2: 'tablet', ua: 24, fa: 114, item: 'pen', head: 'down'}),
    pad: P({ub: 14, fb: 104, item2: 'pad', ua: 22, fa: 114, item: 'pen', head: 'down'}),
    cheer: P({ua: 168, fa: 176, ub: 172, fb: 180}),
    fist: P({ua: 150, fa: 186}),
    wave: P({ua: 150, fa: 196}),
    shake: P({ua: 46, fa: 80}),
    shrug: P({ua: 30, fa: 120, ub: 26, fb: 114, t: -1}),
    camera: P({ua: 56, fa: 156, ub: 48, fb: 150, item: 'camera'}),
    card: P({ua: 80, fa: 130, item: 'card'}),
    cash: P({ua: 34, fa: 104, ub: 28, fb: 98, item: 'cash'}),
    cart: P({t: 8, ua: 62, fa: 86, ub: 58, fb: 84}),
    water: P({ua: 62, fa: 94, item: 'can', t: 4}),
    snap: P({ua: 72, fa: 64}),
    type: P({sit: 17, t: 6, tf: 90, sf: 30, tb: 86, sb: 24, ffa: 92, fba: 92, ua: 18, fa: 86, ub: 14, fb: 84}),
    sitPhone: P({sit: 17, t: 4, tf: 90, sf: 30, tb: 86, sb: 24, ua: 8, fa: 132, ub: 6, fb: 124, item: 'phone', head: 'down'}),
    sit: P({sit: 17, t: 0, tf: 90, sf: 30, tb: 86, sb: 24, ua: 20, fa: 70, ub: 16, fb: 66}),
    sitTalk: P({sit: 17, t: 2, tf: 90, sf: 30, tb: 86, sb: 24, ua: 42, fa: 82, ub: 16, fb: 66}),
    relax: P({sit: 17, t: -10, tf: 84, sf: 30, tb: 80, sb: 8, ua: 160, fa: 250, ub: 166, fb: 248}),
    crouch: P({t: 24, tf: 80, sf: -22, tb: 30, sb: -76, fba: 150, ua: 44, fa: 64, ub: 22, fb: 40}),
    crouchPhone: P({t: 18, tf: 80, sf: -22, tb: 30, sb: -76, fba: 150, ua: 30, fa: 122, ub: 22, fb: 112, item: 'phone', head: 'down'}),
    kick: P({tf: 62, sf: 44, ffa: 118, tb: -2, sb: -4, ua: 36, fa: 56, ub: -30, fb: -18, t: -3, head: 'down'}),
    knee: P({tf: 96, sf: 8, ffa: 96, tb: -1, sb: -3, ua: 30, fa: 50, ub: -26, fb: -12, t: 0, head: 'down'}),
    guitar: P({ub: 58, fb: 104, ua: 22, fa: 62, item: 'guitar'}),
    sleepy: P({sit: 17, t: 14, tf: 88, sf: 30, tb: 84, sb: 24, ua: 30, fa: 70, ub: 14, fb: 60, head: 'down'})};

  /* a walk cycle with planted feet: 8 hand-set keys (contact, down, pass, up ...), phase from distance travelled */
  const STRIDE = 38, WALK = [[24, 8, 104], [15, 6, 92], [4, 1, 90], [-9, -7, 80], [-20, -30, 58], [-9, -56, 46], [14, -36, 78], [27, 2, 100]];
  const legAt = p => { const f = p * 8, i = Math.floor(f) % 8, j = (i + 1) % 8, k = ease(f - Math.floor(f)); return WALK[i].map((v, n) => lerp(v, WALK[j][n], k)); };
  function walkPose(dist, extra) {
    const p = (Math.floor(dist / STRIDE * 16) / 16) % 1, [tf, sf, ffa] = legAt(p), [tb, sb, fba] = legAt((p + .5) % 1), s = Math.cos(p * Math.PI * 2);
    return Object.assign(P({t: 1, tf, sf, ffa, tb, sb, fba, ua: -15 * s, fa: -15 * s + 12 + 14 * Math.max(0, -s), ub: 15 * s, fb: 15 * s + 12 + 14 * Math.max(0, s)}), extra || {});
  }
  const mix = (a, b, k) => { const o = Object.assign({}, k < .5 ? a : b);
    for (const key in STAND) if (typeof STAND[key] === 'number') o[key] = lerp(a[key] ?? STAND[key], b[key] ?? STAND[key], k);
    if (a.sit && b.sit) o.sit = lerp(a.sit, b.sit, k); return o; };
  /* keyframes: [[time, pose], ...], eased, sampled at 15 fps for a hand-animated feel */
  const keys = (t, fr) => { t = Math.floor(t * 15) / 15; if (t <= fr[0][0]) return fr[0][1];
    for (let i = 1; i < fr.length; i++) if (t < fr[i][0]) return mix(fr[i - 1][1], fr[i][1], ease((t - fr[i - 1][0]) / (fr[i][0] - fr[i - 1][0])));
    return fr[fr.length - 1][1]; };
  /* a gentle two-frame motion on one joint (talking hands, typing, strumming) */
  const wig = (t, pose, key, amp, hz = 4) => Object.assign({}, pose, {[key]: pose[key] + (Math.floor(t * hz * 2) % 2 ? amp : -amp)});

  /* ---------- hand-held things, pixel by pixel. g = grip point ---------- */
  const ITEMS = {
    latte: {g: [2, 7], rows: ['k.....', '.k....', '..k...', 'cckccc', 'cWWWWc', 'cLILLc', 'cLLLIc', 'cDLDDc', 'cDDDDc', '.cccc.'],
      pal: {k: '#2f7a55', c: '#dce8ec', W: '#f4ece0', I: '#eef7fa', L: '#c99f78', D: '#8a5a3a'}},
    phone: {g: [0, 2], rows: ['KK', 'KZ', 'KZ', 'KK'], pal: {K: '#2a2a2e', Z: '#8fd0ff'}},
    tablet: {g: [1, 3], rows: ['KK', 'KZ', 'KZ', 'KZ', 'KZ', 'KK'], pal: {K: '#2a2a2e', Z: '#cfe8ff'}},
    pad: {g: [1, 2], rows: ['WWW', 'WGW', 'WWW', 'WGW'], pal: {W: PAPER, G: GREY}},
    camera: {g: [0, 1], rows: ['.KK.', 'KKKK', 'KZKK', 'KKKK'], pal: {K: '#2a2a2e', Z: '#8fd0ff'}},
    card: {g: [0, 3], rows: ['WWWWW', 'WKKKW', 'WKZKW', 'WKKKW', 'WWWWW'], pal: {W: PAPER, K: '#2a2a2e', Z: '#8fd0ff'}},
    cash: {g: [0, 1], rows: ['GGGG', 'GgGG', 'GGGG'], pal: {G: '#7fbf73', g: '#4c8f45'}},
    can: {g: [0, 3], rows: ['......K', '.KK..K.', 'KCCCCK.', 'CCCCCC.', 'CCCCCC.', '.CCCC..'], pal: {K: '#6d8a8f', C: '#8fb3b8'}}};

  /* ---------- the figure: tapered limbs, hand-drawn head, outlines in a darker shade of each part ---------- */
  const FW = 88, FH = 100, HX = 44, HY = 60, cache = new Map(), HEADS2 = {};
  function figure(pose, lookName) {
    const key = lookName + JSON.stringify(pose, (k, v) => typeof v === 'number' ? Math.round(v) : v);
    let f = cache.get(key); if (f) return f;
    const L = LOOKS[lookName], K = L.k || 1, FWQ = FW * Q, FHQ = FH * Q, px = new Array(FWQ * FHQ).fill(null);
    /* flat fills. A part drawn over another gets a soft edge where they overlap (inner); the silhouette gets one outline at the end */
    const paint = (m, inner) => { if (inner) m.forEach((c, i) => { const x = i % FWQ, y = (i / FWQ) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (y + dy) * FWQ + x + dx; if (x + dx >= 0 && x + dx < FWQ && y + dy >= 0 && y + dy < FHQ && !m.has(j) && px[j]) px[j] = dark(c, .74); } });
      m.forEach((c, i) => px[i] = c); };
    /* tapered capsule from a to b, radius r0 to r1; col can be a function of (along 0..1, across -1..1) */
    /* sampled on the sub-pixel grid, lit from the upper left: a highlight on the lit rim, a shade on the far one */
    const seg = (m, a, b, r0, r1, col, flat) => { const vx = b[0] - a[0], vy = b[1] - a[1], ll = vx * vx + vy * vy || 1e-6, len = Math.sqrt(ll), R = Math.max(r0, r1);
      for (let y = Math.floor((Math.min(a[1], b[1]) - R - 1) * Q); y <= Math.ceil((Math.max(a[1], b[1]) + R + 1) * Q); y++)
        for (let x = Math.floor((Math.min(a[0], b[0]) - R - 1) * Q); x <= Math.ceil((Math.max(a[0], b[0]) + R + 1) * Q); x++) {
          if (x < 0 || y < 0 || x >= FWQ || y >= FHQ) continue; const cx = (x + .5) / Q - a[0], cy = (y + .5) / Q - a[1];
          const s = cl((cx * vx + cy * vy) / ll), dx = cx - s * vx, dy = cy - s * vy, r = lerp(r0, r1, s);
          if (dx * dx + dy * dy <= r * r) { let c = typeof col === 'function' ? col(s, (vx * cy - vy * cx) / len / r) : col;
            if (!flat && r > 1 && Q > 1) { const l = (-dx * .55 - dy * .83) / r; if (l > .58) c = light(c, .2); else if (l < -.62) c = dark(c, .86); }
            m.set(y * FWQ + x, c); } }
      return m; };
    const add = (a, v, k) => [a[0] + v[0] * k, a[1] + v[1] * k];
    const sit = pose.sit, hip = [HX + .5, HY + .5], up = [Math.sin(rad(pose.t)), -Math.cos(rad(pose.t))];
    const leg = (th, sh, fa) => { const k = add(hip, dir(th), 13 * K), a = add(k, dir(sh), 13 * K); return {k, a, toe: add(a, dir(fa), 4.6), heel: add(a, dir(fa), -1.4)}; };
    const LF = leg(pose.tf, pose.sf, pose.ffa), LB = leg(pose.tb, pose.sb, pose.fba);
    const sh = add(hip, up, 17.5 * K), neck = add(hip, up, 24 * K);
    const arm = (u, f) => { const s0 = add(sh, up, -1), e = add(s0, dir(u), 11 * K), w = add(e, dir(f), 10 * K); return {s0, e, w, h: add(w, dir(f), 1.4)}; };
    const AF = arm(pose.ua, pose.fa), AB = arm(pose.ub, pose.fb);
    const item = (m, name, hand, fa) => { if (!name || name === 'guitar') return;
      if (name === 'pen' || name === 'marker') { const d = dir(fa); for (let i = 1; i <= 3.6; i += .5) { const p = add(hand, d, i + .6); m.set(Math.floor(p[1] * Q) * FWQ + Math.floor(p[0] * Q), name === 'pen' ? '#2a2a2e' : '#c8372d'); } return; }
      const it = ITEMS[name], ox = Math.round((hand[0] - it.g[0] - .5) * Q), oy = Math.round((hand[1] - it.g[1] - .5) * Q);
      (it.r2 || (it.r2 = dbl(it.rows))).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') m.set((oy + y) * FWQ + ox + x, it.pal[ch]); })); };
    const limbArm = (A, far, it, fa) => { const m = new Map(), top = far ? L.topD : L.top, skin = far ? L.skinD : L.skin, sl = L.sleeve;
      seg(m, A.s0, A.e, 1.5, 1.2, s => s < sl * 1.6 ? top : skin); seg(m, A.e, A.w, 1.15, 1, s => sl >= 1 ? (s > .82 ? skin : top) : skin);
      if (sl >= 1) seg(m, A.e, A.w, 1.15, 1.05, s => s > .82 ? skin : top);
      paint(m, !far); const mi = new Map(); item(mi, it, A.h, fa); if (mi.size) paint(mi, true);
      paint(seg(new Map(), A.w, A.h, 1.15, 1.15, skin), !far); };
    const limbLeg = (G, far) => { const m = new Map(), pant = far ? L.pantD : L.pant;
      if (L.skirt) { seg(m, hip, G.k, 2.6, 2.8, pant); seg(m, G.k, G.a, 2.4, 1.3, s => s > .78 ? (far ? L.skinD : L.skin) : pant); }
      else { seg(m, hip, G.k, 2.1, 1.75, pant); seg(m, G.k, G.a, 1.65, 1.3, pant); }
      const sm = new Map(); seg(sm, add(G.heel, [0, 1], 1), add(G.toe, [0, 1], 1), 1.25, 1.1, far ? dark(L.shoe, .9) : L.shoe);
      sm.forEach((c, i) => { m.set(i, sm.has(i + FWQ) ? c : L.sole); }); paint(m, !far); };
    /* back to front: far arm, far leg, near leg, body, neck, head, guitar, near arm */
    limbArm(AB, true, pose.item2 === 'tablet' || pose.item2 === 'pad' ? null : pose.item2, pose.fb);
    limbLeg(LB, true); limbLeg(LF, false);
    /* neck first, so the top and its collar sit over it */
    paint(seg(new Map(), add(sh, up, -.5), add(neck, up, .5), 1.4, 1.3, L.skin));
    const tm = new Map(); seg(tm, add(hip, up, -1.5), sh, 3.5, 3.9, (s, u) => {
      if (L.shirt && s > .55 && u > .35) return L.shirt; if (s < .1 && !L.skirt) return L.topD; return u < -.62 ? L.topD : L.top; });
    paint(tm);
    { const side = [up[1] * -1, up[0]], cm = new Map(); seg(cm, add(add(sh, up, .2), side, -1.9), add(add(sh, up, .2), side, 1.9), 1.05, 1.05, L.top, true); paint(cm, true); }
    if (pose.item2 === 'tablet' || pose.item2 === 'pad') { const mi = new Map(); item(mi, pose.item2, AB.h, pose.fb); paint(mi, true); }
    const hr = HEADS[L.head], hm = new Map();
    const HP = {H: L.hair, h: L.hairHi || L.hair, S: L.skin, s: L.skinD, E: L.skinD, G: '#26201c', L: '#a9c3cf', e: '#1c1b1f', m: '#7b3b2c', M: L.hair, C: L.cap, c: L.capD, T: L.top};
    const tilt = pose.head === 'down' ? [1, 1] : pose.head === 'up' ? [-1, -1] : [0, 0], NK = NECKS[L.head] || NECK;
    const hx = Math.round((neck[0] - NK[0] + tilt[0] * .5) * Q), hy = Math.round((neck[1] - NK[1] + tilt[1]) * Q);
    (HEADS2[L.head] || (HEADS2[L.head] = x2(hr))).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') hm.set((hy + y) * FWQ + hx + x, HP[ch]); })); paint(hm);
    let gtr = null;
    if (pose.item === 'guitar') { const g = new Map(), n = [.87, -.49], c1 = add(add(hip, up, 4.5), [4, 0], 1), c2 = add(c1, n, 5.2), wood = '#d58c47', woodD = '#a8662f';
      seg(g, c1, c1, 5, 5, wood); seg(g, c2, c2, 3.8, 3.8, wood); paint(g, true);
      const nk = new Map(); seg(nk, add(c2, n, 2), add(c2, n, 15), .9, .8, '#5a3a22'); seg(nk, add(c2, n, 15), add(c2, n, 17.5), 1.2, 1.2, '#3c2616'); paint(nk, true);
      const sh2 = new Map(); seg(sh2, add(c1, n, 1.6), add(c1, n, 1.6), 1.2, 1.2, '#2b1a10', true); sh2.forEach((c, i) => px[i] = c);
      const br = add(c1, n, -2.2), bi = Math.floor(br[1] * Q) * FWQ + Math.floor(br[0] * Q); [0, 1, 2, FWQ, FWQ + 1, FWQ + 2].forEach(o => px[bi + o] = woodD); gtr = {c1, n}; }
    limbArm(AF, false, pose.item, pose.fa);
    const solid = px.slice(); for (let i = 0; i < px.length; i++) { if (solid[i]) continue; const x = i % FWQ, y = (i / FWQ) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= FWQ || yy >= FHQ) continue; const c = solid[yy * FWQ + xx]; if (c) { px[i] = dark(c, .5); break; } } }
    let lowQ = 0; px.forEach((c, i) => { if (c) lowQ = Math.max(lowQ, (i / FWQ) | 0); }); const low = (lowQ + 1) / Q - 1;
    const cv = document.createElement('canvas'); cv.width = FWQ; cv.height = FHQ; const x = cv.getContext('2d'), id = x.createImageData(FWQ, FHQ);
    px.forEach((c, i) => { if (!c) return; const [r, gg, b] = rgb(c); id.data[i * 4] = r; id.data[i * 4 + 1] = gg; id.data[i * 4 + 2] = b; id.data[i * 4 + 3] = 255; });
    x.putImageData(id, 0, 0);
    f = {cv, low, sit, hand: AF.h, hand2: AB.h, head: [neck[0] + 1, neck[1] - (NK[1] + 1)], foot: LF.toe, foot2: LB.toe, knee: LF.k};
    if (cache.size > 900) cache.clear(); cache.set(key, f); return f;
  }

  /* ---------- small sprites: the pets (smaller than me now), the ball, notes, hearts ---------- */
  const sprite = (rows, pal, z = Q) => { const c = document.createElement('canvas'); c.width = Math.max(...rows.map(r => r.length)) * z; c.height = rows.length * z; const x = c.getContext('2d');
    rows.forEach((r, y) => [...r].forEach((ch, i) => { if (ch !== '.' && pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i * z, y * z, z, z); } })); return c; };
  /* the pets are the tools each project was built with. Each is its logo, simplified to a few pixels, on two little legs */
  const MINI = {i: '#/./#/#/#', d: '..#/..#/###/#.#/###', e: '.../###/###/#../###'};
  const badge = (txt, w = 9, h = 9, round = 1) => { const g = Array.from({length: h}, () => Array(w).fill('B'));
    if (round) [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].forEach(([x, y]) => g[y][x] = '.');
    const gl = [...txt].map(ch => (MINI[ch] || FONT[ch]).split('/')), tw = gl.reduce((a, r) => a + r[0].length + 1, -1); let x0 = Math.floor((w - tw) / 2) + (w - tw) % 2, y0 = h - 7;
    gl.forEach(r => { r.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') g[y0 + y][x0 + x] = 'F'; })); x0 += r[0].length + 1; }); return g.map(r => r.join('')); };
  let PD = null; const PETDEF = () => PD || (PD = {
    claude: {n: 'Claude', c: {C: '#D97757', K: '#1c1b1f'}, rows: ['.CCCCCC.', '.CKCCKC.', 'CCCCCCCC', '.CCCCCC.'], legs: ['.C.C.CC.', 'C.C..C.C']},
    gpt: {n: 'GPT', c: {T: '#10A37F', W: '#ffffff', K: '#0b3d30'}, rows: ['...TT...', '.TTTTTT.', 'TWWWWWWT', 'TWKWWKWT', 'TWWWWWWT', '.TTTTTT.'], legs: ['..T..T..', '.T....T.']},
    figma: {n: 'Figma', c: {R: '#F24E1E', O: '#FF7262', P: '#A259FF', B: '#1ABCFE', G: '#0ACF83', K: '#1c1b1f'}, rows: ['.RROO.', 'RRROOO', '.RROO.', '.PPBB.', 'PPPBKB', '.PPBB.', '.GG...', 'GGG...', '.G....'], legs: ['.K..K.', 'K....K']},
    html: {n: 'HTML', c: {O: '#E44D26', o: '#F16529', W: '#ffffff'}, rows: ['OOOOoooo', 'OWWWWWWo', 'OWOOoooo', 'OWWWWWWo', 'OOOOooWo', 'OWWWWWWo', '.OOOooo.', '..OOoo..']},
    js: {n: 'JS', c: {B: '#F7DF1E', F: '#1c1b1f'}, rows: badge('JS', 9, 9, 0)},
    usertesting: {n: 'UserTesting', c: {B: '#0B4B8F', F: '#ffffff'}, rows: badge('UT')},
    clevertap: {n: 'CleverTap', c: {B: '#E8462B', F: '#ffffff'}, rows: badge('CT')},
    protopie: {n: 'ProtoPie', c: {P: '#FF4F7B', p: '#d93a62', W: '#ffffff'}, rows: ['..PPPP...', '.PPPPPP..', 'PPPPPP...', 'PPPPP....', 'PPPPPP...', 'PPPPPPP..', '.pPPPPPp.', '..pppp...']},
    sketch: {n: 'Sketch', c: {Y: '#FDB300', O: '#EA6C00', o: '#FDAD00', L: '#FEEEB7'}, rows: ['..YLLLY..', '.YLLYLLY.', 'OoooOoooO', '.OoooooO.', '..OoooO..', '...OoO...', '....O....']},
    illustrator: {n: 'Illustrator', c: {B: '#330000', F: '#FF9A00'}, rows: badge('Ai')},
    xd: {n: 'XD', c: {B: '#470137', F: '#FF61F6'}, rows: badge('Xd')},
    aftereffects: {n: 'After Effects', c: {B: '#00005B', F: '#9999FF'}, rows: badge('Ae')},
    lottie: {n: 'Lottie', c: {B: '#00DDB3', F: '#ffffff'}, rows: ['.BBBBBBB.', 'BBBBBBFFB', 'BBBBBFBBB', 'BBBBFBBBB', 'BBBFFFBBB', 'BBBFBBBBB', 'BBFBBBBBB', 'BFFBBBBBB', '.BBBBBBB.']},
    reactnative: {n: 'React Native', c: {C: '#61DAFB', K: '#1c1b1f'}, rows: ['..C...C..', '..CC.CC..', 'CCCCCCCCC', 'C..CKC..C', 'CCCCCCCCC', '..CC.CC..', '..C...C..']},
    notebook: {n: 'Notebook', c: {N: '#2f3a4a', n: '#232c38', W: '#f4efe2', L: '#c9c1ad', P: '#e0a33a', K: '#1c1b1f'}, rows: ['.......PK', 'NNNNNNPK.', 'NWWWWPLN.', 'NWLLPLLN.', 'NWWWWWWN.', 'NWLLLLLN.', 'NWWWWWWN.', 'NnnnnnnN.']}});
  const PETC = {};
  const petsFor = list => (list || ['figma', 'claude', 'gpt']).map(n => PETC[n] || (PETC[n] = (() => { const s = PETDEF()[n], w = Math.max(...s.rows.map(r => r.length));
    const dk = Object.keys(s.c).find(k => k !== 'W' && k !== 'F' && k !== 'L') , leg = s.legs || [[.25, .7], [.18, .78]].map(p => [...Array(w)].map((_, x) => p.some(f => x === Math.round(f * (w - 1))) ? dk : '.').join(''));
    const pal = s.c; return {n, name: s.n, f: leg.map(l => sprite([...s.rows, l], {...pal, K: pal.K || dark(pal[dk], .6)}, Q)), w, h: s.rows.length + 1}; })()));
  const BALLS = [['..kkk..', '.kWWWk.', 'kWWKWWk', 'kWKKKWk', 'kWWKWgk', '.kWWgk.', '..kkk..'], ['..kkk..', '.kKWWk.', 'kKKWWWk', 'kWWWWWk', 'kWWWKKk', '.kgWKk.', '..kkk..']]
    .map(r => sprite(r, {k: '#3a3a3e', K: '#1c1b1f', W: '#ffffff', g: '#cfcfcf'}));
  const NOTES = [sprite(['..K', '..K', '..K', 'KKK', 'KK.'], {K: INK}), sprite(['.KKK', '.K.K', '.K.K', 'KK.K', 'KKKK'], {K: INK})];
  const HEART = sprite(['.R.R.', 'RRRRR', 'RRRRR', '.RRR.', '..R..'], {R: '#e3728a'});

  /* ---------- 3x5 bitmap font, so in-scene labels stay pixel-sharp ---------- */
  const FONT = {A: '.#./#.#/###/#.#/#.#', B: '##./#.#/##./#.#/##.', C: '.##/#../#../#../.##', D: '##./#.#/#.#/#.#/##.', E: '###/#../##./#../###', F: '###/#../##./#../#..',
    G: '.##/#../#.#/#.#/.##', H: '#.#/#.#/###/#.#/#.#', I: '###/.#./.#./.#./###', J: '..#/..#/..#/#.#/.#.', K: '#.#/#.#/##./#.#/#.#', L: '#../#../#../#../###',
    M: '#...#/##.##/#.#.#/#...#/#...#', N: '#..#/##.#/#.##/#..#/#..#', O: '.#./#.#/#.#/#.#/.#.', P: '##./#.#/##./#../#..', Q: '.#./#.#/#.#/##./.##', R: '##./#.#/##./#.#/#.#',
    S: '.##/#../.#./..#/##.', T: '###/.#./.#./.#./.#.', U: '#.#/#.#/#.#/#.#/###', V: '#.#/#.#/#.#/#.#/.#.', W: '#...#/#...#/#.#.#/##.##/#...#', X: '#.#/#.#/.#./#.#/#.#',
    Y: '#.#/#.#/.#./.#./.#.', Z: '###/..#/.#./#../###', 0: '###/#.#/#.#/#.#/###', 1: '.#./##./.#./.#./###', 2: '##./..#/.#./#../###', 3: '##./..#/.#./..#/##.',
    4: '#.#/#.#/###/..#/..#', 5: '###/#../##./..#/##.', 6: '.##/#../###/#.#/###', 7: '###/..#/.#./.#./.#.', 8: '###/#.#/###/#.#/###', 9: '###/#.#/###/..#/##.',
    '.': './././././#', ',': './././#/#', ':': './#/./#/.', '%': '#.#/..#/.#./#../#.#', '+': '.../.#./###/.#./...', '-': '.../.../###/.../...', '$': '.##/##./.#./.##/##.',
    '!': '#/#/#/./#', '?': '##./..#/.#./.../.#.', '/': '..#/..#/.#./#../#..', '>': '#../.#./..#/.#./#..', '<': '..#/.#./#../.#./..#', "'": '#/#/./././', '=': '.../###/.../###/...', '#': '#.#/###/#.#/###/#.#',
    '→': '..../..#./####/..#./....', '✓': '...#/..#./#.#./.#../....', '×': '.../#.#/.#./#.#/...', '₹': '###/.#./###/.#./..#'};
  const glyph = ch => FONT[ch] ? FONT[ch].split('/') : null, G2 = {}, glyph2 = ch => G2[ch] || (G2[ch] = dbl(glyph(ch) || glyph('?')));
  const textW = s => [...String(s).toUpperCase()].reduce((w, ch) => w + (ch === ' ' ? 3 : (glyph(ch) || ['###'])[0].length) + 1, 0) - 1;

  /* ---------- player ---------- */
  const SCENES = {};
  const SPEED = 72, GAP = 156, BAND = 128, MINW = 236;
  const words = s => String(s).split(/\s+/).length;
  function Player(root, id, meta) {
    const sc = SCENES[id];
    root.innerHTML = `<div class="strip__head"><p class="strip__chap kicker"><span class="strip__k"></span></p><p class="strip__cap" aria-live="polite"></p></div><div class="strip__stage"><canvas class="strip__cv" role="img" aria-label="Pixel animation telling this case study"></canvas><div class="strip__says" aria-hidden="true"></div>
        <div class="strip__intro" aria-hidden="true"><span class="strip__intro-k">The story of</span><strong>${meta.title}</strong><span>${meta.lede}</span></div>
        </div>

      <div class="strip__foot">
        <div class="strip__segs"></div>
        <div class="strip__bar"><span class="strip__n kicker"></span><div class="strip__end" hidden><button type="button" class="cta strip__cta" data-again><span>Watch again</span></button><button type="button" class="cta strip__cta strip__cta--solid" data-read><span>Read the case study</span></button></div><button type="button" class="strip__btn" data-prev aria-label="Previous chapter"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></span></button><button type="button" class="strip__btn strip__btn--play" data-play aria-label="Pause"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="i-pause" d="M9 6v12M15 6v12"/><path class="i-play" d="M8 5.5l11 6.5-11 6.5z"/></svg></span></button><button type="button" class="strip__btn" data-next aria-label="Next chapter"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span></button></div></div>`;
    const stage = root.querySelector('.strip__stage'), cv = root.querySelector('canvas'), out = cv.getContext('2d'), says = root.querySelector('.strip__says');
    const capEl = root.querySelector('.strip__cap'), kEl = root.querySelector('.strip__k'), segs = root.querySelector('.strip__segs'), nEl = root.querySelector('.strip__n'), playB = root.querySelector('[data-play]');
    const intro = root.querySelector('.strip__intro'), end = root.querySelector('.strip__end');
    root.style.setProperty('--accent', sc.accent || INK);
    const PETS = petsFor(sc.pets);
    const buf = document.createElement('canvas'), ctx = buf.getContext('2d');
    let W = 260, H = 140, S = 4, P = 2, dpr = 1, G = 120, cam = 0;

    /* timeline: walk in, act, walk on, act ... then a little finale. Each chapter stays long enough to read its caption. */
    const beats = sc.beats, segsT = []; let T = 1.2, x = -GAP * .62;
    segsT.push({k: 'idle', i: 0, t0: 0, t1: T, x0: x, x1: x});
    beats.forEach((b, i) => { b.X = i * GAP; const to = b.X + (b.at || 0), wd = Math.abs(to - x) / SPEED;
      b.d = Math.max(b.d || 4, words(b.c) / 3.4 + 1 - wd * .55);
      segsT.push({k: 'walk', i, t0: T, t1: T + wd, x0: x, x1: to}); b.w0 = T; T += wd; x = to;
      segsT.push({k: 'act', i, t0: T, t1: T + b.d, x0: x, x1: x}); b.t0 = T; T += b.d; });
    const fin = FINALES[sc.finale || 'coffee'], FX = (beats.length - 1) * GAP + GAP * .8;
    segsT.push({k: 'walk', i: beats.length, t0: T, t1: T + (FX - x) / SPEED, x0: x, x1: FX}); T += (FX - x) / SPEED;
    segsT.push({k: 'fin', i: beats.length, t0: T, t1: T + fin.d, x0: FX, x1: FX}); const finT0 = T; T += fin.d; const TOTAL = T + .4;
    const segAt = t => segsT.find(s => t < s.t1) || segsT[segsT.length - 1];
    const heroX = t => { if (t <= 0) return segsT[0].x0; const s = segAt(t); return s.k === 'walk' ? lerp(s.x0, s.x1, cl((t - s.t0) / (s.t1 - s.t0))) : s.x0; };
    const camC = t => { const s = segAt(Math.max(0, t)), c = i => i >= beats.length ? FX + 16 : beats[i].X + (beats[i].cx ?? 44);
      if (s.k === 'idle') return c(0); if (s.k === 'walk') { if (s.i === 0) return c(0); const k = ease(cl((t - s.t0) / (s.t1 - s.t0))); return lerp(c(s.i - 1), c(s.i), k); } return c(s.i); };
    beats.forEach((b, i) => { const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', `${i + 1}. ${b.k || ''}`); d.title = b.k || '';
      d.addEventListener('click', () => { seek(b.t0 - .01); }); segs.appendChild(d); });

    /* drawing kit, in world pixels */
    let fdt = 0, popN = 0; const sfxQ = [];
    const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(q(x) - cam, q(y), q(w), q(h)); };
    const g = {
      INK, PAPER, GREY, MID, BG, at, cl, ease, lerp, hash, dark, get G() { return G; }, get W() { return W; }, accent: sc.accent || INK, R,
      px: (x, y, c) => R(x, y, 1, 1, c),
      /* lines step on the sub-pixel grid, so diagonals are smooth; boxes get a fine one-sub-pixel edge */
      line(x0, y0, x1, y1, c = INK) { x0 = Math.round(x0 * Q); y0 = Math.round(y0 * Q); x1 = Math.round(x1 * Q); y1 = Math.round(y1 * Q);
        const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1; let e = dx + dy; ctx.fillStyle = c;
        for (;;) { ctx.fillRect(x0 / Q - cam, y0 / Q, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } },
      box(x, y, w, h, fill = PAPER, edge = INK) { const e = 1 / Q; R(x, y, w, h, edge); R(x + e, y + e, w - 2 * e, h - 2 * e, fill); },
      rbox(x, y, w, h, fill = PAPER, edge = INK) { const e = 1 / Q; R(x + 1, y, w - 2, h, edge); R(x + e, y + e, w - 2 * e, h - 2 * e, edge); R(x, y + 1, w, h - 2, edge);
        R(x + 1, y + e, w - 2, h - 2 * e, fill); R(x + e, y + 1, w - 2 * e, h - 2, fill); R(x + .5, y + .5, w - 1, h - 1, fill); },
      text(s, x, y, c = INK, align = 'left', z = 1) { s = String(s).toUpperCase(); const tw = textW(s) * z, h = z / Q; let cx = Math.round(align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x);
        for (const ch of s) { if (ch === ' ') { cx += 3 * z + z; continue; } const gl = glyph2(ch);
          gl.forEach((r, yy) => [...r].forEach((b, xx) => { if (b === '#') R(cx + xx * h, y + yy * h, h, h, c); })); cx += (gl[0].length / Q + 1) * z; } },
      textW,
      /* the result number, in the site's font so $ % & read cleanly; it counts up and pops in */
      stat(x, y, s, k, c = INK, sub) { if (k > 0) stats.push({x, y, s: String(s), k, c, sub}); },
      img(im, x, y, flip, a = 1) { const w = im.width / Q, h = im.height / Q; ctx.globalAlpha = a; if (flip) { ctx.save(); ctx.translate(q(x) - cam + w, q(y)); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0, w, h); ctx.restore(); }
        else ctx.drawImage(im, q(x) - cam, q(y), w, h); ctx.globalAlpha = 1; },
      sprite: (rows, pal) => sprite(rows, pal),
      shadow(x, w) { R(x - w / 2 + 1, G + 1, w - 2, .5, 'rgba(28,27,31,.16)'); R(x - w / 2, G + 1.5, w, .5, 'rgba(28,27,31,.08)'); },
      person(x, pose, look = 'me', face = 1) { const f = figure(pose, look), y = f.sit ? Math.min(Math.round(G - f.sit - HY), G - f.low - 1) : G - f.low - 1;
        const ox = face > 0 ? q(x) - HX : q(x) - (FW - 1 - HX); if (!f.sit) g.shadow(x, 14); g.img(f.cv, ox, y, face < 0);
        const map = p => [face > 0 ? ox + p[0] : ox + FW - p[0], y + p[1]]; return {hand: map(f.hand), hand2: map(f.hand2), head: map(f.head), foot: map(f.foot), knee: map(f.knee)}; },
      /* furniture and props */
      desk(x, w = 34, h = 14) { R(x, G - h, w, 2, '#8a6a4a'); R(x, G - h + 2, w, 1, dark('#8a6a4a')); R(x + 1, G - h + 3, 2, h - 3, '#6e5238'); R(x + w - 3, G - h + 3, 2, h - 3, '#6e5238'); },
      chair(x, face = 1) { const bx = face > 0 ? x - 6 : x + 5; R(x - 5, G - 17, 11, 2, '#3a3a3e'); R(x - 1, G - 15, 2, 12, '#3a3a3e'); R(x - 5, G - 3, 11, 1, '#3a3a3e'); R(x - 5, G - 2, 1, 2, '#3a3a3e'); R(x + 5, G - 2, 1, 2, '#3a3a3e'); R(bx, G - 35, 2, 19, '#3a3a3e'); },
      stool(x) { R(x - 5, G - 17, 11, 2, '#8a6a4a'); R(x - 4, G - 15, 1, 15, '#6e5238'); R(x + 4, G - 15, 1, 15, '#6e5238'); R(x - 4, G - 7, 9, 1, '#6e5238'); },
      monitor(x, y, w, h, fill = PAPER) { g.rbox(x, y, w, h, fill, '#2a2a2e'); R(x + w / 2 - 1, y + h, 2, 2, '#2a2a2e'); R(x + w / 2 - 4, y + h + 2, 8, 1, '#2a2a2e'); },
      laptop(x, y, face = 1) { R(x, y, 10, 1, '#2a2a2e'); if (face > 0) g.line(x + 10, y, x + 13, y - 7, '#2a2a2e'); else g.line(x, y, x - 3, y - 7, '#2a2a2e'); },
      board(x, y, w, h, fill = PAPER) { g.box(x, y, w, h, fill, '#3a3a3e'); R(x + 3, y + h, 1, G - y - h, '#3a3a3e'); R(x + w - 4, y + h, 1, G - y - h, '#3a3a3e'); },
      screen(x, y, w, h, fill = PAPER) { g.rbox(x, y, w, h, fill, '#2a2a2e'); },
      phone(x, y, w = 24, h = 40, fill = PAPER) { g.rbox(x, y, w, h, '#2a2a2e', '#2a2a2e'); R(x + 2, y + 3, w - 4, h - 6, fill); R(x + w / 2 - 2, y + 1, 4, 1, '#55555b'); },
      sticky(x, y, c = '#fdd76b') { R(x, y, 6, 6, c); R(x + 1, y + 2, 4, 1, 'rgba(0,0,0,.16)'); R(x + 1, y + 4, 3, 1, 'rgba(0,0,0,.16)'); },
      lines(x, y, w, n, c = GREY, gap = 3) { for (let i = 0; i < n; i++) R(x, y + i * gap, i % 3 === 2 ? w * .6 : w, 1, c); },
      bars(x, y, w, n, c = GREY) { g.lines(x, y, w, n, c); },
      /* elements: pop fades one in from chapter time a; gone fades one out. While playing, each crossing queues a sound
         (kind: card, tick, stamp, alert, good, type, whoosh). A tag drawn the same frame sets the kind from its colour. */
      pop: (t, a, d = .25, kind) => { if (fdt > 0 && t >= a && t - fdt < a) sfxQ.push({a, kind, out: false}); return cl((t - a) / d); },
      gone: (t, a, d = .25, kind) => { if (fdt > 0 && t >= a && t - fdt < a) sfxQ.push({a, kind: kind || 'out', out: true}); return 1 - cl((t - a) / d); },
      sfx(fill) { const o = sfxQ[sfxQ.length - 1]; if (o && !o.kind && !o.out) o.kind = fill === '#d0402f' ? 'alert' : fill === '#2e9e5b' ? 'good' : 'tag'; },
      night(k) { if (k > 0) { ctx.fillStyle = `rgba(22,26,48,${.5 * k})`; ctx.fillRect(0, 0, W, H); } },
      flash(k) { if (k > 0) { ctx.fillStyle = `rgba(255,255,255,${k})`; ctx.fillRect(0, 0, W, H); } },
      heart: (x, y, a = 1) => g.img(HEART, x, y, false, a), note: (x, y, a, n = 0) => g.img(NOTES[n % 2], x, y, false, a),
      ball(x, y, spin = 0) { g.img(BALLS[Math.floor(spin) % 2], x - 3, y - 3); },
      clock(x, y, ring, t) { const j = ring ? ((Math.floor(t * 16) % 2) ? 1 : -1) : 0; R(x + j, y, 2, 1, INK); R(x + 5 + j, y, 2, 1, INK);
        g.box(x + j, y + 1, 7, 7); R(x + 3 + j, y + 3, 1, 2, INK); R(x + 4 + j, y + 4, 1, 1, INK); if (ring) { R(x + 3, y - 3, 1, 2, g.accent); } },
      toggle(x, y, on, c = '#2e9e5b') { R(x + 1, y, 9, 5, INK); R(x, y + 1, 11, 3, INK); R(x + 1, y + 1, 9, 3, on ? c : GREY); R(on ? x + 6 : x + 1, y + 1, 4, 3, PAPER); }};

    /* speech bubbles: crisp HTML text anchored to pixels */
    const bubs = new Map(), stl = document.createElement('div'); let stats = []; stl.className = 'strip__stat'; stl.hidden = true; stl.innerHTML = '<b></b><span></span>'; says.appendChild(stl);
    const count = (s, k) => s.replace(/\d[\d,]*(\.\d+)?/, m => { const n = parseFloat(m.replace(/,/g, '')), d = (m.split('.')[1] || '').length, v = n * k;
      return d ? v.toFixed(d) : (m.includes(',') ? Math.round(v).toLocaleString('en-US') : String(Math.round(v))); });
    function statLayer() { const o = stats[stats.length - 1]; stats = []; if (!o) { stl.hidden = true; stl.dataset.s = ''; return; }
      const k = S / dpr, ox = cv.offsetLeft, oy = cv.offsetTop; stl.hidden = false; stl.classList.toggle('has-sub', o.k > .55);
      if (stl.dataset.s !== o.s) { stl.dataset.s = o.s; stl.querySelector('span').textContent = o.sub || ''; stl.style.setProperty('--c', o.c); stl.classList.remove('is-in'); void stl.offsetWidth; stl.classList.add('is-in'); meta.sound && meta.sound.stat(); }
      stl.querySelector('b').textContent = count(o.s, ease(o.k)); stl.style.left = (ox + (o.x - cam) * k) + 'px'; stl.style.top = (oy + o.y * k) + 'px'; stl.style.setProperty('--u', k + 'px'); }
    function bubble(list) { const seen = new Set(), k = S / dpr, ox = cv.offsetLeft, oy = cv.offsetTop, sw = stage.clientWidth;
      list.filter(Boolean).forEach(o => { const key = o.text; seen.add(key); let el = bubs.get(key);
        if (!el) { el = document.createElement('span'); el.className = 'strip__say' + (o.who === 'me' ? '' : ' strip__say--npc'); el.textContent = o.text; says.appendChild(el); bubs.set(key, el); meta.sound && meta.sound.say(o.who !== 'me'); requestAnimationFrame(() => el.classList.add('is-on')); }
        const w = el.offsetWidth, ax = ox + (o.x - cam) * k, left = Math.max(8 + w / 2, Math.min(sw - 8 - w / 2, ax));
        el.style.left = left + 'px'; el.style.top = Math.max(el.offsetHeight + 14, oy + o.y * k) + 'px'; el.style.setProperty('--tail', `${cl(50 + (ax - left) / w * 100, 12, 88)}%`); });
      bubs.forEach((el, key) => { if (!seen.has(key)) { bubs.delete(key); meta.sound && meta.sound.unsay(); el.classList.remove('is-on'); setTimeout(() => el.remove(), 200); } }); }

    function resize() { dpr = Math.min(devicePixelRatio || 1, 3); const r = stage.getBoundingClientRect(), dw = Math.floor(r.width * dpr), dh = Math.floor(r.height * dpr); if (dw < 40 || dh < 40) return;
      S = Math.max(2, Math.min(Math.floor(dh / BAND), Math.floor(dw / MINW))); P = S / Q; W = Math.floor(dw / S); H = Math.floor(dh / S);
      G = Math.min(H - 8, Math.round((H + BAND) / 2) - 12);
      buf.width = W * Q; buf.height = H * Q; ctx.setTransform(Q, 0, 0, Q, 0, 0); cv.width = W * S; cv.height = H * S; cv.style.width = (W * S / dpr) + 'px'; cv.style.height = (H * S / dpr) + 'px';
      out.imageSmoothingEnabled = false; }

    let clock = 0, playing = false, curBeat = -1, ended = false, lastK = '';
    function render() {
      if (!stage.isConnected || buf.width < 2) return;
      const t = clock, s = segAt(t), hx = heroX(t); cam = q(camC(t) - W / 2);
      ctx.fillStyle = BG; ctx.fillRect(0, 0, W, G + 1);
      const flr = ctx.createLinearGradient(0, G, 0, H); flr.addColorStop(0, FLOOR); flr.addColorStop(1, '#e3e1da'); ctx.fillStyle = flr; ctx.fillRect(0, G + 1, W, H - G);
      R(cam - 2, G - .5, W + 4, .5, '#e4e2dc');
      R(cam - 2, G, W + 4, 1, '#cfcdc6');
      for (let i = Math.floor(cam / 19) - 1; i < (cam + W) / 19 + 1; i++) { if (hash(i) > .5) R(i * 19 + hash(i + 1) * 16, G + 3 + Math.floor(hash(i + 2) * 7), 2 + Math.floor(hash(i + 3) * 3), 1, '#dddbd3'); }
      let said = [];
      /* props of every chapter near the camera; t is chapter-local (negative before it starts) */
      beats.forEach((b, i) => { if (b.X + 170 < cam || b.X - 110 > cam + W) return; const bt = t - b.t0; b.draw && b.draw(g, s.i > i && s.k !== 'idle' ? Math.max(bt, b.d) : bt, b.X); });
      /* the pets trail behind, using where I was a moment ago */
      let off = 13; PETS.forEach((p, i) => { const lag = .45 + i * .17, px = heroX(t - lag) - off - p.w; off += p.w + 3; const moving = Math.abs(heroX(t - lag) - heroX(t - lag - .05)) > .3;
        let x = px, y = G - p.h + 1, fr = (moving ? Math.floor(Math.abs(t * 9 + i)) : Math.floor(Math.abs(t * 1.2 + i * .3))) % 2;
        if (moving) y -= Math.floor(Math.abs(Math.sin(t * 9 + i)) * 1.6);
        if (s.k === 'fin' && fin.pet) [x, y] = fin.pet(t - finT0, p, i, x, y, hx, g);
        g.shadow(x + p.w / 2, p.w - 1); g.img(p.f[fr], x, Math.round(y)); });
      /* me */
      let pose, face = 1, bt = t - (s.t0 || 0), mode = null, wk = 0;
      if (s.k === 'idle') pose = POSE.cup;
      else if (s.k === 'walk') { wk = cl((t - s.t0) / (s.t1 - s.t0)); mode = s.i === 0 || s.i >= beats.length ? 'cup' : ['guitar', 'sip'][(s.i - 1) % 2];
        const dist = Math.max(0, hx - segsT[0].x0), mid = wk > .14 && wk < .86, ph = Math.floor(t * 5) % 2;
        pose = walkPose(dist, mode === 'cup' ? {ua: 8, fa: 96, item: 'latte'}
          : mode === 'sip' ? (wk > .4 && wk < .64 ? {ua: 12, fa: 160, item: 'latte', t: 0, head: 'up'} : {ua: 8, fa: 96, item: 'latte'})
          : mode === 'guitar' && mid ? {ub: 58, fb: 104, ua: 22, fa: ph ? 70 : 54, item: 'guitar', t: 1} : null); }
      else if (s.k === 'act') { const b = beats[s.i], r = b.me ? b.me(bt, g) : POSE.stand; pose = r.pose || r; face = r.face || 1; said = b.say ? b.say(bt) || [] : []; }
      else { const r = fin.me(t - finT0); pose = r.pose || r; face = r.face || 1; said = fin.say ? fin.say(t - finT0, PETS) || [] : []; }
      const sitX = s.k === 'act' && beats[s.i].seatX != null ? beats[s.i].X + beats[s.i].seatX : null;
      const me = g.person(sitX != null && pose.sit ? sitX : hx, pose, 'me', face);
      if (mode === 'guitar' && wk > .14 && wk < .86) for (let k = 0; k < 4; k++) { const a = (t * .8 + k / 4) % 1; g.note(me.head[0] + 6 + k * 3 + Math.sin(a * 6 + k) * 2, me.head[1] - 2 - a * 16, cl((1 - a) * 1.6), k); }
      if (mode === 'sip' && wk > .44 && wk < .62) { const a = (t * 3) % 1; g.px(me.hand[0] + 4, me.hand[1] - 9 - a * 3, 'rgba(140,200,220,.8)'); }
      if (s.k === 'fin' && fin.fx) { fin.fx(t - finT0, g, me, hx); playing && meta.sound && meta.sound.sparkle(); }
      if (s.k === 'act' && beats[s.i].fx) beats[s.i].fx(bt, g, me, beats[s.i].X);
      if (sfxQ.length && meta.sound) { const seen = new Set(); sfxQ.forEach(o => { const key = o.a + (o.out ? 'o' : 'i'); if (seen.has(key)) return; seen.add(key); meta.sound.el(o.kind || 'card', popN++, o.out); }); }
      sfxQ.length = 0;
      if (fdt > 0 && meta.sound && lastK === 'act' && s.k === 'walk') meta.sound.whoosh();
      lastK = s.k;
      out.drawImage(buf, 0, 0, W * Q, H * Q, 0, 0, W * S, H * S);
      statLayer();
      bubble(said.map(o => o && (o.who === 'me' ? {...o, x: me.head[0] + 1, y: me.head[1] - 2} : {...o, x: beats[s.i].X + o.x, y: G + o.y})));
      const bi = Math.min(beats.length - 1, s.i);
      if (bi !== curBeat) { if (playing && meta.sound && curBeat >= 0 && bi > curBeat) meta.sound.beat(bi); curBeat = bi; popN = 0; 
        let em = false; capEl.innerHTML = beats[bi].c.split(/\s+/).map((w, j) => { const st = w.startsWith('*'), en = /\*[.,!?:;’']*$/.test(w); if (st) em = true; const on = em || /\d/.test(w); if (en) em = false;
          w = w.replace(/\*/g, ''); return `<span class="strip__w${on ? ' is-em' : ''}" style="--i:${j}">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`; }).join(' '); kEl.textContent = beats[bi].k || ''; nEl.innerHTML = '<b>' + String(bi + 1).padStart(2, '0') + '</b> / ' + String(beats.length).padStart(2, '0'); capEl.style.removeProperty('--capf'); const lw = capEl.lastElementChild; for (let f = parseFloat(getComputedStyle(capEl).fontSize), n = 0; lw && lw.offsetTop + lw.offsetHeight > capEl.clientHeight + 2 && n < 14; n++) capEl.style.setProperty('--capf', (f -= 2) + 'px');
        [capEl, kEl.parentNode].forEach(e => { e.classList.remove('is-in'); void e.offsetWidth; e.classList.add('is-in'); });
        [...segs.children].forEach((d, j) => { d.classList.toggle('is-done', j < bi); d.classList.toggle('is-on', j === bi); }); }
      const b = beats[bi], k = s.k === 'idle' ? 0 : cl((t - b.w0) / (b.t0 + b.d - b.w0));
      segs.children[bi].style.setProperty('--k', s.i > bi ? 1 : k);
      /* the narration leaves just before I walk on to the next chapter */
      root.classList.toggle('is-capout', s.k === 'act' && bi < beats.length - 1 && t > b.t0 + b.d - .55);
      intro.classList.toggle('is-on', t < 2.6); root.classList.toggle('is-intro', t < 2.6);
    }
    const seek = t => { clock = cl(t, 0, TOTAL); curBeat = -1; ended = false; end.hidden = true; root.classList.remove('is-ended'); [...segs.children].forEach(d => d.style.setProperty('--k', 0)); render(); };
    const step = d => { const s = segAt(clock), i = Math.min(beats.length - 1, s.i) + (s.k === 'walk' && d > 0 && s.i < beats.length ? 0 : d);
      if (i < 0) return seek(0); if (i >= beats.length) return seek(finT0); seek(beats[i].t0 + (playing ? 0 : Math.min(beats[i].d * .7, 3.2))); };
    const setPlay = v => { if (v && ended) seek(0); playing = v; meta.sound && meta.sound.play(v); playB.classList.toggle('is-paused', !v); playB.setAttribute('aria-label', v ? 'Pause' : 'Play'); };
    playB.addEventListener('click', () => setPlay(!playing));
    root.querySelector('[data-prev]').addEventListener('click', () => { meta.sound && meta.sound.step(-1); step(-1); });
    root.querySelector('[data-next]').addEventListener('click', () => { meta.sound && meta.sound.step(1); step(1); });
    root.querySelector('[data-again]').addEventListener('click', () => { seek(0); setPlay(true); });
    root.querySelector('[data-read]').addEventListener('click', () => meta.onRead && meta.onRead());
    cv.addEventListener('click', () => setPlay(!playing));
    new ResizeObserver(() => { resize(); render(); }).observe(stage);
    let last = 0, raf = 0;
    const loop = now => { const dt = cl((now - last) / 1000, 0, .05); last = now;
      fdt = playing ? dt : 0;
      if (playing) { clock += dt; if (clock >= TOTAL) { clock = TOTAL; setPlay(false); ended = true; meta.sound && meta.sound.end(); end.hidden = false; root.classList.add('is-ended'); } } render(); raf = requestAnimationFrame(loop); };
    resize();
    return {
      start(rm) { cancelAnimationFrame(raf); seek(rm ? beats[0].t0 + Math.min(beats[0].d * .7, 3) : 0); setPlay(!rm); last = performance.now(); raf = requestAnimationFrame(loop); },
      stop() { cancelAnimationFrame(raf); setPlay(false); }, seek, render, step, toggle: () => setPlay(!playing), get total() { return TOTAL; }, beats, finT0, get clock() { return clock; }};
  }

  /* ---------- finales: what I do once the story's told ---------- */
  const FINALES = {
    guitar: {d: 6.6, me: t => t < .4 || t > 6 ? POSE.stand : wig(t, POSE.guitar, 'fa', 8, 3),
      fx(t, g, me) { for (let k = 0; k * .45 < t - .5 && k < 13; k++) { const a = t - .5 - k * .45; if (a > 1.8) continue; g.note(me.head[0] + 5 + (k % 3) * 5 + Math.sin(a * 4) * 2, me.head[1] - 2 - a * 14, cl(1.8 - a), k); } },
      pet: (t, p, i, x, y) => [x, y - (t > .5 && t < 6 ? Math.floor(Math.abs(Math.sin(t * 7 + i)) * 2) : 0)],
      say: t => [at(t, 1, 3.8) && {who: 'me', text: 'Four chords. Played with feeling.'}]},
    pet: {d: 6, me: t => t < .3 || t > 5.4 ? {pose: POSE.stand, face: t < .3 ? 1 : -1} : {pose: wig(t, POSE.crouch, 'fa', 8, 2), face: -1},
      pet: (t, p, i, x, y, hx) => i === 0 && t > .2 ? [lerp(x, hx - 22, cl(t / .6)), y - (t > 5.2 && t < 5.6 ? Math.floor(Math.sin((t - 5.2) * 8) * 4) : 0)] : [x, y],
      fx(t, g, me, hx) { for (let k = 0; k * .7 < t - .8 && k < 7; k++) { const a = t - .8 - k * .7; if (a > 1.5) continue; g.heart(hx - 20 + Math.sin(a * 5 + k) * 2, g.G - 18 - a * 12, cl(1.5 - a)); } },
      say: (t, pets) => [at(t, 1, 4.4) && {who: 'me', text: `Who’s a good little ${pets[0].name}?`}]},
    coffee: {d: 5.4, me: t => t < .4 ? POSE.cup : t < 1.8 ? POSE.sip : t < 2.4 ? POSE.cup : t < 3.6 ? POSE.sip : POSE.cup,
      fx(t, g, me) { if ((t > .5 && t < 1.8) || (t > 2.5 && t < 3.6)) { const a = (t * 3) % 1; g.px(me.hand[0] + 4, me.hand[1] - 9 - a * 3, 'rgba(140,200,220,.8)'); } },
      say: t => [at(t, 1.8, 5) && {who: 'me', text: 'Iced latte. Always.'}]}};

  /* ---------- sound: small original game-like effects, made live with WebAudio (no samples, no background music).
     Soft square and triangle voices on a C major pentatonic, a lowpass and a short echo keep them calm.
     open: rising jingle · chapter: coin-like chime · each element in: a blip that climbs as the chapter builds (tags, alerts, stamps, ticks have their own) · chapter out: whoosh · bubble in/out: soft blip up/down · stat: power-up run ·
     play/pause: tiny up/down tick · finale sparkle · end: short cadence · close: two falling notes. */
  const SND = (() => {
    const KEY = 'sn-strip-sound'; let ac = null, bus = null, on = true, opened = 0; const last = {};
    try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const init = () => { if (ac) return ac; const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      ac = new A(); bus = ac.createGain(); bus.gain.value = on ? .5 : 0;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000;
      const dl = ac.createDelay(1); dl.delayTime.value = .19; const fb = ac.createGain(); fb.gain.value = .2; const wet = ac.createGain(); wet.gain.value = .16;
      bus.connect(lp); lp.connect(ac.destination); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ac.destination); return ac; };
    const tone = (m, t, d, type = 'square', v = .04, glide) => { const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(hz(m), t); if (glide) o.frequency.exponentialRampToValueAtTime(hz(m + glide), t + d * .7);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0008, t + d);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + d + .05); };
    /* filtered noise burst, swept from f0 to f1: whooshes and stamp clicks */
    let nb = null;
    const noise = (t, d, f0, v, f1) => { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const c = nb.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = 'bandpass'; f.Q.value = 1.2;
      f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.exponentialRampToValueAtTime(.0008, t + d);
      s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + d + .05); };
    /* play a sound only when on, set up, and not fired in the last gap seconds (bubbles can come in bursts) */
    const go = (k, gap, fn) => { if (!on || !ac || ac.state !== 'running') return; const now = ac.currentTime; if (last[k] && now - last[k] < gap) return; last[k] = now; fn(now + .02); };
    const api = {
      get on() { return on; },
      set(v) { on = v; try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch (e) {} if (ac) { if (v) ac.resume(); bus.gain.setTargetAtTime(v ? .5 : 0, ac.currentTime, .05); } },
      open() { if (!on || !init()) return; ac.resume(); opened = performance.now(); const t = ac.currentTime + .05;
        [60, 64, 67, 72].forEach((m, i) => tone(m, t + i * .08, .26, 'square', .032)); tone(76, t + .34, .8, 'triangle', .08); tone(48, t + .34, .8, 'triangle', .06); },
      beat(i) { if (i < 1) return; go('beat', .3, t => { tone(83, t, .08, 'square', .022); tone(88, t + .075, .5, 'square', .022); tone(88, t + .075, .5, 'triangle', .04); }); },
      say(npc) { go('say', .14, t => tone(npc ? 69 : 74, t, .12, 'triangle', .07, 7)); },
      unsay() { go('unsay', .18, t => tone(72, t, .1, 'triangle', .035, -5)); },
      stat() { go('stat', .4, t => [60, 67, 72, 76, 79, 84].forEach((m, i) => tone(m, t + i * .045, .12, 'square', .02))); },
      sparkle() { go('spark', 1.1, t => { tone(91, t, .14, 'triangle', .03); tone(96, t + .06, .22, 'triangle', .025); }); },
      play(v) { if (performance.now() - opened < 900) return; go('play', .1, t => tone(v ? 67 : 72, t, .09, 'triangle', .06, v ? 5 : -5)); },
      step(d) { go('step', .1, t => tone(d > 0 ? 76 : 72, t, .07, 'triangle', .045, d > 0 ? 3 : -3)); },
      end() { go('end', 1, t => { [67, 72, 76, 79].forEach((m, i) => tone(m, t + i * .12, .34, 'square', .028)); tone(84, t + .5, 1.2, 'triangle', .07); tone(48, t + .5, 1.2, 'triangle', .06); }); },
      /* elements coming in rise up the pentatonic as a chapter builds; going out falls */
      el(kind, n, out) { const PT = [72, 74, 76, 79, 81, 84, 86, 88], m = PT[Math.min(n, PT.length - 1)];
        go('el' + (out ? 'o' : 'i'), .07, t => {
          if (out || kind === 'out') { tone(m - 5, t, .1, 'triangle', .04, -7); return; }
          if (kind === 'tick') { tone(m + 12, t, .04, 'square', .018); return; }
          if (kind === 'type') { for (let i = 0; i < 4; i++) tone(96 + (i % 2) * 3, t + i * .045, .025, 'square', .012); return; }
          if (kind === 'stamp') { tone(43, t, .16, 'triangle', .11, -6); noise(t, .06, 1800, .05); return; }
          if (kind === 'alert') { tone(70, t, .09, 'square', .024); tone(66, t + .1, .16, 'square', .024); return; }
          if (kind === 'good') { tone(m, t, .08, 'triangle', .05); tone(m + 7, t + .07, .2, 'triangle', .05); return; }
          if (kind === 'whoosh') { noise(t, .28, 900, .05, 3200); return; }
          if (kind === 'tag') { tone(m, t, .07, 'square', .02); tone(m + 5, t + .05, .12, 'triangle', .04); return; }
          tone(m, t, .1, 'triangle', .055, 2); }); },
      whoosh() { go('whoosh', .6, t => noise(t, .35, 2600, .045, 700)); },
      close() { go('close', .5, t => { tone(76, t, .14, 'triangle', .05); tone(67, t + .09, .3, 'triangle', .045); }); },
      stop() { if (ac) setTimeout(() => ac && ac.suspend(), 500); }};
    return api;
  })();
  const SND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path class="w" d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';

  /* ---------- full-screen story, opened from the case study's "Comic Strip" button ---------- */
  let booted = false;
  const boot = () => {
    if (booted) return;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = document.querySelector('[data-comic-strip]'); if (!box) return;
    const img = box.querySelector('img'), id = box.dataset.strip || (img && (img.getAttribute('src') || '').split('/').pop().replace(/\.\w+$/, ''));
    if (!id || !SCENES[id]) return;
    booted = true;
    const title = (document.querySelector('.chero__t') || {}).textContent || document.title, lede = (document.querySelector('.chero__lede') || {}).textContent || '';
    const ov = document.createElement('div'); ov.className = 'story'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', `${title}, as a 12-bit story`); ov.tabIndex = -1;
    ov.innerHTML = `<div class="story__top"><p class="story__ttl"><span class="story__kick">The story</span><span>${title}</span></p><span class="story__acts"><button type="button" class="story__snd" aria-pressed="true" aria-label="Sound">${SND_ON}</button><button type="button" class="story__x" aria-label="Close the story"><span></span><span></span></button></span></div><div class="strip"></div>`;
    document.body.appendChild(ov);
    let opener = null, pl = null;
    const close = () => { if (ov.hidden) return; pl && pl.stop(); SND.close(); SND.stop(); ov.classList.remove('is-open'); setTimeout(() => { ov.hidden = true; }, 260);
      window.SN && SN.lenis && SN.lenis.start(); document.documentElement.style.overflow = ''; opener && opener.focus({preventScroll: true}); };
    const open = btn => { opener = btn; ov.hidden = false; document.documentElement.style.overflow = 'hidden'; window.SN && SN.lenis && SN.lenis.stop();
      requestAnimationFrame(() => { ov.classList.add('is-open'); if (!pl) pl = Player(ov.querySelector('.strip'), id, {title, lede, onRead: close, sound: SND}); SND.open(); window.__strip = pl; pl.start(RM); ov.focus({preventScroll: true}); }); };
    ov.querySelector('.story__x').addEventListener('click', close);
    const sb = ov.querySelector('.story__snd'), sbSync = () => { sb.setAttribute('aria-pressed', String(SND.on)); sb.classList.toggle('is-off', !SND.on); sb.title = SND.on ? 'Sound on' : 'Sound off'; };
    sbSync(); sb.addEventListener('click', () => { SND.set(!SND.on); sbSync(); });
    document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-comic-open]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); open(b); }, true);
    ov.addEventListener('keydown', e => { if (!pl) return;
      if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (e.key === 'ArrowRight') pl.step(1); else if (e.key === 'ArrowLeft') pl.step(-1);
      else if (e.key === ' ' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); pl.toggle(); } });
    if (/[?&]strip/.test(location.search)) open(document.querySelector('[data-comic-open]'));
  };
  window.SNStrip = {scene: (id, def) => { SCENES[id] = def; }, POSE, P, keys, wig, walkPose, figure, LOOKS, Player, boot};
  document.readyState === 'complete' ? setTimeout(boot) : addEventListener('DOMContentLoaded', () => setTimeout(boot));
})();
