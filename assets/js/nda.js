/* NDA gate on the Work page. The password is checked by the server (/api/nda/login);
   this file holds no password and no NDA content. After unlock the server sends the card list. */
(function(){
  const grp = document.getElementById('nda'); if (!grp) return;
  const grid = grp.querySelector('.wgrid'), card = grp.querySelector('.wcard--nda'), dlg = document.getElementById('nda-dlg');
  const form = dlg.querySelector('form'), input = dlg.querySelector('input'), err = dlg.querySelector('.err'), go = dlg.querySelector('button[type=submit]');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safe = (u) => /^\/nda\/[A-Za-z0-9._\/-]*$/.test(String(u)) ? u : '#';

  function render(items){
    grid.className = 'wgrid container wgrid--1 nda-list';
    grid.innerHTML = '<div class="wcol wcol--0" data-col="0">' + items.map((it) => `<article class="wcard" data-cursor-pill="Open">
  <a class="wcard__frame" href="${safe(it.href)}" aria-label="${esc(it.title)}"><span class="wcard__img"><img alt="${esc(it.title)}" src="${safe(it.cover)}"></span></a>
  <div class="wcard__cap">
    <span class="wcard__no">${esc(it.no)}</span>
    <h3 class="wcard__t"><a href="${safe(it.href)}">${esc(it.title)}</a></h3>
    <p class="wcard__d muted">${esc(it.desc)}</p>
    <div class="chips">${(it.chips || []).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>
    <a class="wcard__open" href="${safe(it.href)}">Open <span aria-hidden="true">&#8599;</span></a>${it.deck ? ` <a class="wcard__open" href="${safe(it.deck)}">Interview deck <span aria-hidden="true">&#8599;</span></a>` : ''}
  </div></article>`).join('') + '</div><div class="nda-out"><button type="button">Lock again</button></div>';
    grid.querySelector('.nda-out button').onclick = async () => { await fetch('/api/nda/logout', {method: 'POST', credentials: 'same-origin'}); location.reload(); };
  }
  async function load(){
    try { const r = await fetch('/api/nda/list', {credentials: 'same-origin', cache: 'no-store'}); if (r.ok) { render((await r.json()).items || []); return true; } } catch {}
    return false;
  }
  function open(){ err.textContent = ''; input.value = ''; dlg.showModal(); input.focus(); }
  card.querySelector('.wcard__frame').addEventListener('click', (e) => { e.preventDefault(); open(); });
  card.addEventListener('click', (e) => { if (!e.target.closest('.wcard__frame')) open(); });
  dlg.querySelector('button[value=cancel]').addEventListener('click', (e) => { e.preventDefault(); dlg.close(); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); err.textContent = ''; go.disabled = true;
    try {
      const r = await fetch('/api/nda/login', {method: 'POST', credentials: 'same-origin', headers: {'content-type': 'application/json'}, body: JSON.stringify({password: input.value})});
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { err.textContent = j.error || 'That did not work. Try again.'; input.select(); return; }
      dlg.close(); await load(); grp.scrollIntoView({behavior: 'smooth', block: 'start'});
    } catch { err.textContent = 'Could not reach the server. Try again.'; }
    finally { go.disabled = false; }
  });
  load().then((ok) => { if (!ok && location.hash === '#nda') open(); });
})();
