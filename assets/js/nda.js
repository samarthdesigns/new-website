/* NDA gate on the Work page. The password is checked by the server (/api/nda/login);
   this file holds no password and no NDA content. After unlock the server sends the project list:
   the locked card flips to the first project, and any others slide out from under it, pushing the
   rest of Real World Projects along. */
(function(){
  const card = document.getElementById('nda-card'); if (!card) return;
  const grp = card.closest('.wgroup'), grid = card.closest('.wgrid'), dlg = document.getElementById('nda-dlg');
  const front = card.querySelector('.nda-front'), inner = card.querySelector('.nda-inner'), out = grp.querySelector('.nda-out');
  const form = dlg.querySelector('form'), input = dlg.querySelector('input'), err = dlg.querySelector('.err'), go = dlg.querySelector('button[type=submit]');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safe = (u) => /^\/nda\/[A-Za-z0-9._\/-]*$/.test(String(u)) ? u : '#';

  const face = (it, tag, cls) => `<${tag} class="wcard ${cls}" data-cursor-pill="Open" data-go="${safe(it.href)}">
  <a class="wcard__frame" href="${safe(it.href)}" aria-label="${esc(it.title)}"><span class="wcard__img">${it.video ? `<video class="cvid" muted loop playsinline preload="none" poster="${safe(it.cover)}" data-src="${safe(it.video)}" aria-hidden="true"></video>` : `<img alt="" src="${safe(it.cover)}">`}</span></a>
  <div class="wcard__cap">
    <span class="wcard__no">${esc(it.no)}</span>
    <h3 class="wcard__t"><a href="${safe(it.href)}">${esc(it.title)}</a></h3>
    <p class="wcard__d muted">${esc(it.sub)}</p>
    <div class="chips">${(it.chips || []).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>
    <a class="wcard__open" href="${safe(it.href)}">Open <span aria-hidden="true">&#8599;</span></a>
  </div></${tag}>`;
  /* Cover reel, same behaviour as the public cards: poster first, video loads on hover (desktop) or when on screen (touch). */
  const reel = (el) => {
    const v = el.querySelector('video[data-src]'); if (!v || RM) return;
    const load = () => { if (v.dataset.on) return; v.dataset.on = 1; const b = v.dataset.src;
      v.innerHTML = `<source src="${b}.webm" type="video/webm"><source src="${b}.mp4" type="video/mp4">`; v.load(); };
    const play = () => { load(); v.play().catch(() => {}); }, stop = () => { v.pause(); if (v.readyState) v.currentTime = 0; };
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      el.addEventListener('mouseenter', play); el.addEventListener('mouseleave', stop);
      el.addEventListener('focusin', play); el.addEventListener('focusout', stop);
    } else new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? play() : v.pause()), {threshold: .6}).observe(v);
  };
  const wire = (el) => { reel(el); el.addEventListener('click', (e) => { if (!e.target.closest('a')) location.href = el.dataset.go; }); };

  /* Cards in reading order (row by row across the columns), then dealt back out the same way. */
  function relayout(extra){
    const cols = [...grid.querySelectorAll(':scope > .wcol')];
    const lists = cols.map((c) => [...c.children]), flat = [];
    for (let i = 0; lists.some((l) => l[i]); i++) lists.forEach((l) => l[i] && flat.push(l[i]));
    flat.splice(flat.indexOf(card) + 1, 0, ...extra);
    const before = new Map(flat.filter((el) => el.isConnected).map((el) => [el, el.getBoundingClientRect()]));
    const from = card.getBoundingClientRect();
    /* Phone: the columns stack, so dealing across them would push NDA projects far down. Keep them right under the card. */
    const stacked = cols.length < 2 || cols[1].getBoundingClientRect().top >= cols[0].getBoundingClientRect().bottom - 1;
    if (stacked) card.after(...extra); else flat.forEach((el, i) => cols[i % cols.length].appendChild(el));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    if (RM || !window.gsap) return;
    flat.forEach((el) => {
      const now = el.getBoundingClientRect(), was = before.get(el);
      if (was) { const dx = was.left - now.left, dy = was.top - now.top; if (dx || dy) gsap.fromTo(el, {x: dx, y: dy}, {x: 0, y: 0, duration: 1, ease: 'expo.out', clearProps: 'transform'}); }
      else gsap.fromTo(el, {x: from.left - now.left, y: from.top - now.top, opacity: 0, zIndex: 0}, {x: 0, y: 0, opacity: 1, duration: 1.1, delay: .35, ease: 'expo.out', clearProps: 'transform,zIndex'});
    });
  }

  function reveal(items, animate){
    if (!items.length) return;
    inner.insertAdjacentHTML('beforeend', face(items[0], 'div', 'nda-back nda-item'));
    wire(inner.querySelector('.nda-back'));
    front.setAttribute('aria-hidden', 'true'); front.tabIndex = -1;
    card.style.zIndex = 2;
    if (!animate) inner.style.transition = 'none';
    card.classList.add('is-open');
    if (!animate) { inner.offsetWidth; inner.style.transition = ''; }
    const extra = items.slice(1).map((it) => { const t = document.createElement('template'); t.innerHTML = face(it, 'article', 'nda-item'); const el = t.content.firstElementChild; el.style.position = 'relative'; el.style.opacity = 1; wire(el); return el; });
    if (extra.length) (animate && !RM) ? setTimeout(() => relayout(extra), 500) : relayout(extra);
    const k = grp.querySelector('.kicker'), n = k && k.textContent.match(/\((\d+)\)/);
    if (n && !k.dataset.base) { k.dataset.base = n[1]; k.textContent = `(${String(+n[1] + items.length).padStart(2, '0')})`; }
    if (out) out.hidden = false;
    const pill = document.querySelector('.cursor-pill'); if (pill && window.gsap) gsap.to(pill, {autoAlpha: 0, scale: .6, duration: .3});
  }
  async function load(animate){
    try { const r = await fetch('/api/nda/list', {credentials: 'same-origin', cache: 'no-store'}); if (r.ok) { reveal((await r.json()).items || [], animate); return true; } } catch {}
    return false;
  }
  function open(){ err.textContent = ''; input.value = ''; dlg.showModal(); input.focus(); }
  front.addEventListener('click', (e) => { e.preventDefault(); open(); });
  dlg.querySelector('button[value=cancel]').addEventListener('click', (e) => { e.preventDefault(); dlg.close(); });
  if (out) out.querySelector('button').onclick = async () => { await fetch('/api/nda/logout', {method: 'POST', credentials: 'same-origin'}); location.reload(); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); err.textContent = ''; go.disabled = true;
    try {
      const r = await fetch('/api/nda/login', {method: 'POST', credentials: 'same-origin', headers: {'content-type': 'application/json'}, body: JSON.stringify({password: input.value})});
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { err.textContent = j.error || 'That did not work. Try again.'; input.select(); return; }
      dlg.close(); card.scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'center'});
      setTimeout(() => load(true), RM ? 0 : 450);
    } catch { err.textContent = 'Could not reach the server. Try again.'; }
    finally { go.disabled = false; }
  });
  load(false).then((ok) => { if (!ok && location.hash === '#nda') open(); });
})();
