/* Guide: keeps the device frame scaled, mirrors the prototype's notes in the side panel. */
const $ = s => document.querySelector(s);
const site = $('#site'), frame = $('#frame'), vp = $('#vp');
const TITLES = { inicio: 'Inicio', bikinis: 'Bikinis', colecciones: 'Colecciones', ropa: 'Ropa', accesorios: 'Accesorios', collabs: 'Collabs', arma: 'Arma tu bikini', hombre: 'Hombre', ficha: 'Ficha de producto', carrito: 'Carrito', historia: 'Historia', tiendas: 'Dónde encontrarnos' };
let dev = 'desk', active = -1, full = false;

function fit() {
  const narrow = innerWidth <= 700;
  const d = narrow ? 'mob' : dev;
  frame.className = 'frame ' + d;
  const stageW = $('#stage').clientWidth;
  const availH = Math.max(480, innerHeight - (innerWidth <= 1100 ? 190 : 150));
  let W, H, s;
  if (full && !narrow) {
    /* full page: the site at real size, filling the window under the bar, like a normal browser */
    const fh = innerHeight - $('.top').offsetHeight;
    if (d === 'desk') { W = innerWidth; H = fh; s = 1; }
    else { W = 390; H = Math.min(844, fh - 24); s = 1; }
    site.style.width = W + 'px'; site.style.height = H + 'px'; site.style.transform = 'none';
    vp.style.width = W + 'px'; vp.style.height = H + 'px';
    return;
  }
  if (narrow) { W = stageW - 20; H = Math.round(innerHeight * 0.78); s = 1; frame.className = 'frame mob'; }
  else if (d === 'desk') { W = 1440; s = Math.min(1, stageW / 1440); H = Math.round((availH - 28) / s); }
  else { W = 390; H = 800; s = Math.min(1, (availH - 20) / 800); }
  site.style.width = W + 'px'; site.style.height = H + 'px'; site.style.transform = `scale(${s})`;
  vp.style.width = Math.round(W * s) + 'px'; vp.style.height = Math.round(H * s) + 'px';
}
addEventListener('resize', fit);

/* full page view: toggled from the top bar; comments and pins keep working on top of it */

function setFull(on) {
  full = on;
  document.body.classList.toggle('full', on);
  $('#fbt').setAttribute('aria-pressed', on);
  $('#fbt span').textContent = on ? 'Salir de página completa' : 'Página completa';
  if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  if (!on && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  fit();
}
$('#fbt').addEventListener('click', () => setFull(!full));
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && full) setFull(false); else fit(); });

function send(m) { site.contentWindow && site.contentWindow.postMessage(m, '*'); }

$('#dev').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; dev = b.dataset.d; [...$('#dev').children].forEach(x => x.classList.toggle('on', x === b)); fit(); });
document.addEventListener('click', e => {
  if (e.target.closest('[data-admin]')) $('#am').classList.add('on');
  if (e.target.closest('[data-amclose]') || e.target === $('#am')) $('#am').classList.remove('on');
  if (e.target.closest('[data-rec]')) $('#rec').classList.add('on');
  if (e.target.closest('[data-recclose]') || e.target === $('#rec')) $('#rec').classList.remove('on');
});

addEventListener('message', e => {
  const m = e.data || {};
  if (m.t === 'route') {
    send({ t: 'notes', on: false });
  }
  if (m.t === 'route') { send({ t: 'comments', list: numbered().filter(c => c.status !== 'done') }); if (cmode) send({ t: 'cmode', on: true }); }
  if (m.t === 'cnew') openComposer(m);
  if (m.t === 'cfocus') { tab('com'); const li = document.querySelector(`#clist li[data-id="${m.id}"]`); if (li) { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); li.classList.add('hl'); setTimeout(() => li.classList.remove('hl'), 1400); } }
});
site.addEventListener('load', () => { fit(); send({ t: 'notes', on: false }); });


/* ---------------- comments: stored in Supabase (table tigrilo_feedback, bucket tigrilo-feedback).
   If the database is not reachable, comments wait in this browser and are sent on the next visit. ---------------- */
const SB = 'https://amyfljcjdkrxlatgouvx.supabase.co';
const SBK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFteWZsamNqZGtyeGxhdGdvdXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI3NzA3ODAsImV4cCI6MjA5ODM0Njc4MH0.sc9S_R1G2Ae8iHaXc2502kKcf8bD3ZjuFAOz2OB7b_g';
const H = { apikey: SBK, Authorization: 'Bearer ' + SBK };
const VERSION = 'v2.15';
const QKEY = 'tigrilo-comment-queue';
let cmode = false, list = [], online = false, draft = null, files = [];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pageName = r => { const k = r.split('/')[0]; const base = TITLES[k] || 'Inicio'; return k === 'ficha' ? base + ' · ' + r.split('/')[1].replace(/-pre-order|-copy/g, '').replace(/-/g, ' ') : r.includes('/') && k !== 'ficha' ? base + ' · ' + r.split('/')[1].replace(/-/g, ' ') : base; };
const queue = () => { try { return JSON.parse(localStorage.getItem(QKEY) || '[]'); } catch (e) { return []; } };
const setQueue = q => { try { localStorage.setItem(QKEY, JSON.stringify(q)); return true; } catch (e) { return false; } };
const numbered = () => { const all = [...list, ...queue().map((c, i) => ({ ...c, id: 'q' + i, pending: true }))].sort((a, b) => new Date(a.created_at) - new Date(b.created_at)); all.forEach((c, i) => c.n = i + 1); return all; };

async function load() {
  try {
    const r = await fetch(`${SB}/rest/v1/tigrilo_feedback?select=*&order=created_at.asc`, { headers: H });
    if (!r.ok) throw new Error(r.status);
    list = await r.json(); online = true;
    await flush();
  } catch (e) { online = false; }
  drawList();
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
    try { const urls = []; for (const [i, d] of (c.local || []).entries()) urls.push(await upload(dataUrlToFile(d, i))); const { local, created_at, ...row } = c; list.push(await insert({ ...row, images: urls })); }
    catch (e) { left.push(c); }
  }
  setQueue(left);
}
function drawList() {
  const all = numbered();
  const open = all.filter(c => c.status !== 'done').length;
  $('#ccount').textContent = all.length ? open : '';
  $('#cinfo').innerHTML = online || !all.length ? 'Toca «Comentar» y luego el punto de la página que quieres comentar.' : 'Tus comentarios se guardaron en este navegador y se nos envían solos en cuanto se conecte la base de datos.';
  /* resolved comments stay saved in the base but leave the panel and the page: only open and new ones show */
  const vis = all.filter(c => c.status !== 'done');
  $('#clist').innerHTML = vis.slice().reverse().map(c => `<li data-id="${c.id}" class="${c.status === 'done' ? 'done' : ''}">
    <i>${c.n}</i><div><div class="cm"><b>${esc(c.author)}</b><span>${new Date(c.created_at).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })} · ${c.device === 'mob' ? 'Celular' : 'Escritorio'}${c.pending ? ' · Por enviar' : ''}</span></div>
    <button class="cpg" data-cgo="${c.id}">${esc(pageName(c.route))}</button>
    <p>${esc(c.body).replace(/\n/g, '<br>')}</p>
    ${(c.images || c.local || []).length ? `<div class="cims">${(c.images && c.images.length ? c.images : c.local).map(u => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Imagen adjunta"></a>`).join('')}</div>` : ''}
    ${c.pending ? '' : `<label class="cdone"><input type="checkbox" data-done="${c.id}" ${c.status === 'done' ? 'checked' : ''}> Resuelto</label>`}</div></li>`).join('');
  send({ t: 'comments', list: vis });
}
/* comments live in a floating panel, opened from the button at the bottom right */
function panel(on) { $('#panel').classList.toggle('open', on); $('#cfab').setAttribute('aria-expanded', on); }
function tab() { panel(true); }
$('#cfab').addEventListener('click', () => panel(!$('#panel').classList.contains('open')));
$('#pClose').addEventListener('click', () => { if (draft) closeComposer(); panel(false); });
function setCmode(on) { cmode = on; $('#cbt').classList.toggle('on', on); $('#cbt').setAttribute('aria-pressed', on); $('#cbt').lastChild.textContent = on ? 'Toca un punto' : 'Comentar'; send({ t: 'cmode', on }); }
$('#cbt').addEventListener('click', () => { if (draft) closeComposer(); setCmode(!cmode); if (innerWidth <= 1100 && cmode) frame.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
function openComposer(m) {
  draft = m; files = [];
  $('#compWhere').textContent = pageName(m.route) + ' · ' + (m.device === 'mob' ? 'Celular' : 'Escritorio');
  $('#compName').value = localStorage.getItem('tigrilo-comment-name') || 'Carito';
  $('#compTx').value = ''; drawThumbs();
  $('#comp').hidden = false; $('#comp').classList.add('on'); panel(true);
  setTimeout(() => $('#compTx').focus(), 60);
}
function closeComposer() { draft = null; files = []; $('#comp').hidden = true; $('#comp').classList.remove('on'); setCmode(false); }
function drawThumbs() { $('#compThumbs').innerHTML = files.map((f, i) => `<span><img src="${URL.createObjectURL(f)}" alt=""><button type="button" data-rmf="${i}" aria-label="Quitar imagen">&times;</button></span>`).join(''); }
function addFiles(fl) { for (const f of fl) { if (!f.type.startsWith('image/')) continue; if (f.size > 6 * 1024 * 1024) { alert('Cada imagen puede pesar hasta 6 MB.'); continue; } if (files.length < 6) files.push(f); } drawThumbs(); }
$('#compAdd').addEventListener('click', () => $('#compImg').click());
$('#compImg').addEventListener('change', e => { addFiles(e.target.files); e.target.value = ''; });
$('#compThumbs').addEventListener('click', e => { const b = e.target.closest('[data-rmf]'); if (b) { files.splice(+b.dataset.rmf, 1); drawThumbs(); } });
const drop = $('#drop');
['dragover', 'dragenter'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', e => addFiles(e.dataTransfer.files));
$('#comp').addEventListener('paste', e => { const fl = [...(e.clipboardData || {}).items || []].filter(i => i.kind === 'file').map(i => i.getAsFile()); if (fl.length) addFiles(fl); });
$('#compCancel').addEventListener('click', closeComposer);
const toDataUrl = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });
$('#comp').addEventListener('submit', async e => {
  e.preventDefault(); if (!draft) return;
  const body = $('#compTx').value.trim(); if (!body) return;
  const author = $('#compName').value.trim() || 'Carito'; localStorage.setItem('tigrilo-comment-name', author);
  const row = { author, body, route: draft.route, device: draft.device, x: Math.min(1, Math.max(0, draft.x)), y: Math.max(0, Math.round(draft.y)), version: VERSION };
  const btn = $('#compSend'); btn.disabled = true; btn.textContent = 'Enviando…';
  try {
    const urls = []; for (const f of files) urls.push(await upload(f));
    list.push(await insert({ ...row, images: urls })); online = true;
  } catch (err) {
    const local = []; for (const f of files) local.push(await toDataUrl(f));
    if (!setQueue([...queue(), { ...row, local, status: 'open', created_at: new Date().toISOString() }])) setQueue([...queue(), { ...row, local: [], status: 'open', created_at: new Date().toISOString() }]);
  }
  btn.disabled = false; btn.textContent = 'Enviar comentario';
  closeComposer(); tab('com'); drawList();
});
$('#clist').addEventListener('click', e => {
  const g = e.target.closest('[data-cgo]'); if (g) { const c = numbered().find(x => x.id === g.dataset.cgo); if (!c) return; if (c.device !== (frame.classList.contains('mob') ? 'mob' : 'desk') && innerWidth > 700) $(`#dev [data-d="${c.device}"]`).click(); setTimeout(() => send({ t: 'cgo', route: c.route, y: c.y, id: c.id }), 120); }
});
$('#clist').addEventListener('change', async e => {
  const id = e.target.dataset.done; if (!id) return;
  const status = e.target.checked ? 'done' : 'open';
  try { const r = await fetch(`${SB}/rest/v1/tigrilo_feedback?id=eq.${id}`, { method: 'PATCH', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) }); if (!r.ok) throw 0; const c = list.find(x => x.id === id); if (c) c.status = status; } catch (err) { e.target.checked = !e.target.checked; }
  drawList();
});
load();
setInterval(() => { if (!document.hidden && !draft) load(); }, 60000);
fit();
