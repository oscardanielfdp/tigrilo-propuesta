/* Review tools: comments on the page, and the computer / phone switch (v2.24, 2026-12-25).
   index.html (computer): the site fills the window in an iframe, the bubble sits on top. "Celular" shows it inside a phone.
   site.html opened directly (every phone does this): no iframe, the same bubble runs on the page itself.
   Comments are stored in Supabase (table tigrilo_feedback, bucket tigrilo-feedback). If the database is not reachable,
   they wait in this browser and are sent on the next visit.
   The size tables she edits in the site are saved in the same table with route tallas/<kind>/<model>. They are not comments:
   they never show in the panel and do not count in the numbers. site.js checks that each one carries her signature. */
(() => {
const VERSION = 'v2.24';
const frame = document.getElementById('site'), shell = !!frame;
const TITLES = { inicio: 'Inicio', bikinis: 'Bikinis', enteras: 'Enteras', colecciones: 'Colecciones', ropa: 'Ropa', accesorios: 'Accesorios', collabs: 'Collabs', arma: 'Arma tu bikini', hombre: 'Hombre', ficha: 'Ficha de producto', carrito: 'Carrito', historia: 'Historia', artesana: 'Historia', tiendas: 'Dónde encontrarnos', notas: 'Notas del estudio', contacto: 'Contacto', envios: 'Envíos y cambios' };
const root = document.createElement('div'); root.id = 'tk'; root.lang = 'es';
const BUB = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v10H9l-4 3v-3H3z"/></svg>';
root.innerHTML = `
  <div class="pan" role="dialog" aria-label="Comentarios">
    <div class="v1"><div class="ph1"><h2>Comentarios</h2><button data-x aria-label="Cerrar">&times;</button></div>
      <button class="main1" data-new>Comentar en la página</button>
      <p class="inf"></p><ol></ol></div>
    <form hidden><div class="ph1"><h2>Nuevo comentario</h2><button type="button" data-cancel aria-label="Cerrar">&times;</button></div>
      <span class="wh"></span>
      <textarea rows="4" placeholder="¿Qué cambiarías aquí?" aria-label="Tu comentario" required></textarea>
      <div class="drop"><input type="file" accept="image/*" multiple hidden><button type="button" data-add0>Adjuntar imágenes</button>${matchMedia('(pointer:fine)').matches ? '<span>o arrástralas o pégalas aquí</span>' : ''}</div>
      <div class="cths"></div>
      <label class="nm">Tu nombre <input class="who" maxlength="60"></label>
      <div class="cft"><button type="button" data-cancel>Cancelar</button><button type="submit">Enviar</button></div></form>
  </div>
  <div class="dock">
    ${shell ? `<div class="dev" role="group" aria-label="Ver como"><button data-d="desk" class="on" aria-pressed="true"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 4h16v10H2zM7 17h6"/></svg>Escritorio</button><button data-d="mob" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 2h8v16H6zM9 15.500h2"/></svg>Celular</button></div>` : ''}
    <button class="bub0" aria-expanded="false" aria-label="Comentarios">${BUB}<span>Comentarios</span><b></b></button>
  </div>`;
document.body.appendChild(root);
const q = s => root.querySelector(s);
const pan = q('.pan'), form = q('form'), list1 = q('.v1'), bub = q('.bub0'), file = q('[type=file]'), thumbs = q('.cths'), drop = q('.drop');
const send = m => { const w = shell ? frame.contentWindow : window; if (w) w.postMessage(m, '*'); };

/* ---------- computer / phone ---------- */
let dev = 'desk';
function fit() { if (shell) document.getElementById('frame').style.setProperty('--s', Math.min(1, (innerHeight - 28) / 868).toFixed(4)); }
function setDev(d) {
  dev = d; document.body.classList.toggle('mob', d === 'mob');
  root.querySelectorAll('[data-d]').forEach(b => { const on = b.dataset.d === d; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
}
if (shell) { fit(); addEventListener('resize', fit); frame.src = 'site.html' + location.search + location.hash; if (/^#editar=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); addEventListener('hashchange', () => { if (/^#editar=/.test(location.hash)) location.reload(); }); }

/* ---------- comments ---------- */
const SB = 'https://amyfljcjdkrxlatgouvx.supabase.co';
const SBK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFteWZsamNqZGtyeGxhdGdvdXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI3NzA3ODAsImV4cCI6MjA5ODM0Njc4MH0.sc9S_R1G2Ae8iHaXc2502kKcf8bD3ZjuFAOz2OB7b_g';
const H = { apikey: SBK, Authorization: 'Bearer ' + SBK };
const QKEY = 'tigrilo-comment-queue';
const isSz = c => (c.route || '').startsWith('tallas/');
let cmode = false, list = [], sizes = [], online = false, draft = null, files = [];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pageName = r => { const k = r.split('/')[0]; const base = TITLES[k] || 'Inicio'; return k === 'ficha' ? base + ' · ' + r.split('/')[1].replace(/-pre-order|-copy/g, '').replace(/-/g, ' ') : r.includes('/') && k !== 'ficha' ? base + ' · ' + r.split('/')[1].replace(/-/g, ' ') : base; };
const queue = () => { try { return JSON.parse(localStorage.getItem(QKEY) || '[]'); } catch (e) { return []; } };
const setQueue = q => { try { localStorage.setItem(QKEY, JSON.stringify(q)); return true; } catch (e) { return false; } };
const numbered = () => { const all = [...list, ...queue().filter(c => !isSz(c)).map((c, i) => ({ ...c, id: 'q' + i, pending: true }))].sort((a, b) => new Date(a.created_at) - new Date(b.created_at)); all.forEach((c, i) => c.n = i + 1); return all; };

async function load() {
  try {
    const r = await fetch(`${SB}/rest/v1/tigrilo_feedback?select=*&order=created_at.asc`, { headers: H });
    if (!r.ok) throw new Error(r.status);
    const rows = await r.json(); list = rows.filter(c => !isSz(c)); sizes = rows.filter(isSz); online = true;
    await flush();
  } catch (e) { online = false; }
  drawList(); sendSizes();
}
async function upload(file) {
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `v2/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const r = await fetch(`${SB}/storage/v1/object/tigrilo-feedback/${path}`, { method: 'POST', headers: { ...H, 'Content-Type': file.type || 'image/jpeg', 'x-upsert': 'false' }, body: file });
  if (!r.ok) throw new Error('upload ' + r.status);
  return `${SB}/storage/v1/object/public/tigrilo-feedback/${path}`;
}
async function insert(row) {
  const r = await fetch(`${SB}/rest/v1/tigrilo_feedback`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: JSON.stringify(row) });
  if (!r.ok) throw new Error('insert ' + r.status);
  return (await r.json())[0];
}
const dataUrlToFile = (d, i) => { const [h, b] = d.split(','); const type = h.match(/:(.*?);/)[1]; const bin = atob(b); const a = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) a[j] = bin.charCodeAt(j); return new File([a], `img${i}.${type.split('/')[1]}`, { type }); };
async function flush() {
  const q = queue(); if (!q.length) return;
  const left = [];
  for (const c of q) {
    try { const urls = []; for (const [i, d] of (c.local || []).entries()) urls.push(await upload(dataUrlToFile(d, i))); const { local, created_at, ...row } = c; (isSz(row) ? sizes : list).push(await insert({ ...row, images: urls })); }
    catch (e) { left.push(c); }
  }
  setQueue(left);
}
function sendSizes() {
  send({ t: 'sizes', rows: [...sizes, ...queue().filter(isSz)].map(c => [c.route.slice(7), c.body]) });
}
async function saveSize(m) {
  const row = { author: localStorage.getItem('tigrilo-comment-name') || 'Carito', body: String(m.body), route: 'tallas/' + m.key, device: m.device === 'mob' ? 'mob' : 'desk', x: 0, y: 0, version: VERSION };
  try { sizes.push(await insert({ ...row, images: [] })); }
  catch (e) { setQueue([...queue(), { ...row, local: [], status: 'open', created_at: new Date().toISOString() }]); }
  sendSizes();
}
function drawList() {
  const all = numbered(), vis = all.filter(c => c.status !== 'done');
  q('.bub0 b').textContent = vis.length || '';
  q('.inf').textContent = online || !all.length ? 'Toca el botón y luego el punto que quieres comentar.' : 'Tus comentarios se guardaron en este navegador. Se envían solos en cuanto vuelva la conexión.';
  /* resolved comments stay saved in the base but leave the panel and the page */
  q('ol').innerHTML = vis.slice().reverse().map(c => `<li data-id="${esc(c.id)}"><i>${c.n}</i><div>
    <div class="cm"><b>${esc(c.author)}</b><span>${new Date(c.created_at).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })} · ${c.device === 'mob' ? 'Celular' : 'Escritorio'}${c.pending ? ' · Por enviar' : ''}</span></div>
    <button class="cpg" data-cgo="${esc(c.id)}">${esc(pageName(c.route))}</button>
    <p>${esc(c.body).replace(/\n/g, '<br>')}</p>
    ${(c.images || c.local || []).length ? `<div class="cims">${(c.images && c.images.length ? c.images : c.local).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="Imagen adjunta" loading="lazy"></a>`).join('')}</div>` : ''}
    ${c.pending ? '' : `<label class="cdone"><input type="checkbox" data-done="${esc(c.id)}"> Resuelto</label>`}</div></li>`).join('');
  send({ t: 'comments', list: vis });
}
function panel(on) { pan.classList.toggle('on', on); bub.setAttribute('aria-expanded', on); }
function setCmode(on) { cmode = on; bub.classList.toggle('go', on); bub.querySelector('span').textContent = on ? 'Cancelar' : 'Comentarios'; send({ t: 'cmode', on }); }
function openComposer(m) {
  draft = m; files = [];
  q('.wh').textContent = pageName(m.route) + ' · ' + (m.device === 'mob' ? 'Celular' : 'Escritorio');
  q('.who').value = localStorage.getItem('tigrilo-comment-name') || 'Carito';
  q('textarea').value = ''; drawThumbs();
  list1.hidden = true; form.hidden = false; panel(true);
  setTimeout(() => q('textarea').focus(), 60);
}
function closeComposer() { draft = null; files = []; form.hidden = true; list1.hidden = false; setCmode(false); }
function drawThumbs() { thumbs.innerHTML = files.map((f, i) => `<span><img src="${URL.createObjectURL(f)}" alt=""><button type="button" data-rmf="${i}" aria-label="Quitar imagen">&times;</button></span>`).join(''); }
function addFiles(fl) { for (const f of fl) { if (!f.type.startsWith('image/')) continue; if (f.size > 6 * 1024 * 1024) { alert('Cada imagen puede pesar hasta 6 MB.'); continue; } if (files.length < 6) files.push(f); } drawThumbs(); }
const toDataUrl = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });

root.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.d) return setDev(t.dataset.d);
  if (t === bub) { if (cmode) { closeComposer(); return panel(false); } return panel(!pan.classList.contains('on')); }
  if (t.hasAttribute('data-x')) return panel(false);
  if (t.hasAttribute('data-new')) { panel(false); return setCmode(true); }
  if (t.hasAttribute('data-cancel')) { closeComposer(); return panel(false); }
  if (t.hasAttribute('data-add0')) return file.click();
  if (t.dataset.rmf !== undefined) { files.splice(+t.dataset.rmf, 1); return drawThumbs(); }
  if (t.dataset.cgo) {
    const c = numbered().find(x => x.id === t.dataset.cgo); if (!c) return;
    if (shell && c.device !== dev) setDev(c.device);
    if (innerWidth < 820) panel(false);
    setTimeout(() => send({ t: 'cgo', route: c.route, y: c.y, id: c.id }), 200);
  }
});
root.addEventListener('change', async e => {
  if (e.target === file) { addFiles(file.files); file.value = ''; return; }
  const id = e.target.dataset.done; if (!id) return;
  try { const r = await fetch(`${SB}/rest/v1/tigrilo_feedback?id=eq.${id}`, { method: 'PATCH', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'done' }) }); if (!r.ok) throw 0; const c = list.find(x => x.id === id); if (c) c.status = 'done'; } catch (err) { e.target.checked = false; }
  drawList();
});
['dragover', 'dragenter'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', e => addFiles(e.dataTransfer.files));
form.addEventListener('paste', e => { const fl = [...(e.clipboardData || {}).items || []].filter(i => i.kind === 'file').map(i => i.getAsFile()); if (fl.length) addFiles(fl); });
form.addEventListener('submit', async e => {
  e.preventDefault(); if (!draft) return;
  const body = q('textarea').value.trim(); if (!body) return;
  const author = q('.who').value.trim() || 'Carito'; localStorage.setItem('tigrilo-comment-name', author);
  const row = { author, body, route: draft.route, device: draft.device, x: Math.min(1, Math.max(0, draft.x)), y: Math.max(0, Math.round(draft.y)), version: VERSION };
  const btn = q('[type=submit]'); btn.disabled = true; btn.textContent = 'Enviando…';
  try {
    const urls = []; for (const f of files) urls.push(await upload(f));
    list.push(await insert({ ...row, images: urls })); online = true;
  } catch (err) {
    const local = []; for (const f of files) local.push(await toDataUrl(f));
    const wait = l => ({ ...row, local: l, status: 'open', created_at: new Date().toISOString() });
    if (!setQueue([...queue(), wait(local)])) setQueue([...queue(), wait([])]);
  }
  btn.disabled = false; btn.textContent = 'Enviar';
  closeComposer(); drawList(); panel(true);
});
addEventListener('message', e => {
  const m = e.data || {};
  if (m.t === 'route') { send({ t: 'comments', list: numbered().filter(c => c.status !== 'done') }); sendSizes(); if (cmode) send({ t: 'cmode', on: true }); }
  if (m.t === 'szsave') saveSize(m);
  if (m.t === 'cnew') openComposer(m);
  if (m.t === 'cfocus') { panel(true); const li = [...root.querySelectorAll('li')].find(x => x.dataset.id === m.id); if (li) { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); li.classList.add('hl'); setTimeout(() => li.classList.remove('hl'), 1400); } }
});
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (cmode || draft) closeComposer(); panel(false); if (shell) send({ t: 'esc' }); });
load();
setInterval(() => { if (!document.hidden && !draft) load(); }, 60000);
})();
