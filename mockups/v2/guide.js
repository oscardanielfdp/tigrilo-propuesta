/* Guide: keeps the device frame scaled, mirrors the prototype's notes in the side panel. */
const $ = s => document.querySelector(s);
const site = $('#site'), frame = $('#frame'), vp = $('#vp');
const TITLES = { inicio: 'Inicio', coleccion: 'Colección', estampado: 'Página por estampado', ficha: 'Ficha de producto', carrito: 'Carrito', historia: 'Historia', tiendas: 'Dónde encontrarnos' };
let dev = 'desk', active = -1;

function fit() {
  const narrow = innerWidth <= 700;
  const d = narrow ? 'mob' : dev;
  frame.className = 'frame ' + d;
  const stageW = $('#stage').clientWidth;
  const availH = Math.max(480, innerHeight - (innerWidth <= 1100 ? 190 : 150));
  let W, H, s;
  if (narrow) { W = stageW - 20; H = Math.round(innerHeight * 0.78); s = 1; frame.className = 'frame mob'; }
  else if (d === 'desk') { W = 1440; s = Math.min(1, stageW / 1440); H = Math.round((availH - 28) / s); }
  else { W = 390; H = 800; s = Math.min(1, (availH - 20) / 800); }
  site.style.width = W + 'px'; site.style.height = H + 'px'; site.style.transform = `scale(${s})`;
  vp.style.width = Math.round(W * s) + 'px'; vp.style.height = Math.round(H * s) + 'px';
}
addEventListener('resize', fit);

function send(m) { site.contentWindow && site.contentWindow.postMessage(m, '*'); }

$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) send({ t: 'go', route: b.dataset.r }); });
$('#dev').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; dev = b.dataset.d; [...$('#dev').children].forEach(x => x.classList.toggle('on', x === b)); fit(); });
$('#notesTg').addEventListener('change', e => send({ t: 'notes', on: e.target.checked }));
$('#nl').addEventListener('click', e => { const li = e.target.closest('li'); if (!li) return; if (!$('#notesTg').checked) { $('#notesTg').checked = true; send({ t: 'notes', on: true }); } send({ t: 'focus', i: +li.dataset.i }); mark(+li.dataset.i); if (innerWidth <= 1100) frame.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
document.addEventListener('click', e => {
  if (e.target.closest('[data-admin]')) $('#am').classList.add('on');
  if (e.target.closest('[data-amclose]') || e.target === $('#am')) $('#am').classList.remove('on');
});
function mark(i) { active = i; [...$('#nl').children].forEach(li => li.classList.toggle('on', +li.dataset.i === i)); }

addEventListener('message', e => {
  const m = e.data || {};
  if (m.t === 'route') {
    const key = m.route.split('-')[0];
    $('#pTitle').textContent = TITLES[key] || 'Inicio';
    [...$('#tabs').children].forEach(b => b.classList.toggle('on', b.dataset.r.split('-')[0] === key));
    $('#nl').innerHTML = m.notes.map(([t, x], i) => `<li data-i="${i}"><i>${i + 1}</i><div><b>${t}</b><p>${x}</p></div></li>`).join('');
    send({ t: 'notes', on: $('#notesTg').checked });
    active = -1;
  }
  if (m.t === 'pin') mark(m.i);
});
site.addEventListener('load', () => { fit(); send({ t: 'notes', on: $('#notesTg').checked }); });
fit();
