import { initKit } from '../kit/kit.js?v=2';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
html.classList.add('js');
const HERO = html.dataset.hero;
const celu = matchMedia('(max-width: 767px)');
const usd = (n) => 'U$S ' + Math.round(n).toLocaleString('es-UY');

/* ——— punto del faro: centro de la linterna de la i ——— */
function centroFaro(svg, caja) {
  const r = svg.getBoundingClientRect(), c = caja.getBoundingClientRect();
  return { x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height * 0.16 };
}

/* ——— el nombre del hero A ocupa el ancho justo ——— */
function ajustarMarca() {
  const m = $('#marcaA'); if (!m || HERO !== 'a') return;
  m.style.setProperty('--fs', '100px');
  const ancho = m.parentElement.clientWidth - parseFloat(getComputedStyle(m.parentElement).paddingLeft) * 2;
  const k = m.scrollWidth / 100;
  const fs = Math.min(ancho / k, innerHeight * (celu.matches ? 0.2 : 0.36));
  m.style.setProperty('--fs', fs.toFixed(1) + 'px');
}
ajustarMarca(); document.fonts.ready.then(ajustarMarca); addEventListener('resize', ajustarMarca, { passive: true });

/* ——— INTRO ——— */
const intro = $('#intro');
function abrir() { html.classList.add('abierto'); }
if (html.classList.contains('con-intro')) {
  const img = $(`.hero-${HERO} img`);
  const listoImg = img.complete ? Promise.resolve() : new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); });
  Promise.race([Promise.all([document.fonts.ready, listoImg]), new Promise(r => setTimeout(r, 2200))]).then(() => {
    // la intro corre por CSS; el hero entra mientras baja el agua
    setTimeout(abrir, celu.matches ? 800 : 950);
  });
  intro.addEventListener('animationend', (e) => {
    if (e.target !== intro || e.animationName !== 'introFuera') return;
    intro.classList.add('listo'); html.classList.remove('con-intro'); abrir();
  });
  setTimeout(() => { intro.classList.add('listo'); html.classList.remove('con-intro'); abrir(); }, 4200);
} else abrir();

/* ——— HERO A: el agua de la pileta sube y trae otra foto ——— */
if (HERO === 'a') {
  const hero = $('.hero-a'), fotos = $$('.hero-a__foto');
  let i = 0, enPantalla = true;
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; }).observe(hero);
  // precargar las otras fotos después de abrir
  setTimeout(() => fotos.forEach(f => { const im = f.querySelector('img'); im.loading = 'eager'; }), 2500);
  setInterval(() => {
    if (!enPantalla || document.hidden || !html.classList.contains('abierto')) return;
    const sig = fotos[(i + 1) % fotos.length], act = fotos[i];
    const im = sig.querySelector('img'); if (!im.complete) return;
    sig.classList.remove('es-base'); void sig.offsetWidth; sig.classList.add('entra');
    sig.addEventListener('animationend', function fin(e) {
      if (e.target !== sig || e.animationName !== 'sube') return; sig.removeEventListener('animationend', fin);
      act.classList.remove('es-base', 'entra'); sig.classList.remove('entra'); sig.classList.add('es-base');
    });
    i = (i + 1) % fotos.length;
  }, 6500);
}

/* ——— la píldora del panel no tapa el hero ni el plano ——— */
{ const vis = new Map();
  const obs = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); html.classList.toggle('pill-fuera', [...vis.entries()].some(([el, v]) => v)); }, { threshold: 0.05 });
  obs.observe($(`.hero-${HERO}`)); obs.observe($('#mapa')); obs.observe($('#noches')); obs.observe($('.pie')); }

/* ——— barra: aparece al pasar el hero ——— */
const barra = $('#barra');
new IntersectionObserver(([e]) => barra.classList.toggle('ver', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0.02 }).observe($(`.hero-${HERO}`));

/* ——— firma: el agua baja y destapa cada bloque ——— */
const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.18 });
$$('.rv').forEach(el => { io.observe(el); el.addEventListener('transitionend', () => el.classList.contains('visto') && el.classList.add('fin')); });
new MutationObserver(ms => ms.forEach(m => m.target.classList.contains('visto') && setTimeout(() => m.target.classList.add('fin'), 1300))).observe(document.body, { subtree: true, attributeFilter: ['class'] });

/* ——— LAS HABITACIONES: dos tipos, mismo tamaño ——— */
const TIPOS = {
  doble: { cant: '18 habitaciones', t: 'Doble con terraza', cta: 'Ver noches libres',
    d: 'Paredes blancas, techos de madera y una terraza propia que da al jardín y a la pileta. Para despertarse con los pájaros y bajar al mar caminando.',
    chips: ['2 personas', 'Matrimonial o dos singles', 'Terraza al jardín', 'Aire acondicionado', 'Desayuno incluido'],
    fotos: [['r-doble-1', 'Habitación doble con lámpara de fibra y ropa de cama a rayas'], ['r-doble-2', 'Cama doble con almohadones a rayas y flores amarillas'], ['r-doble-4', 'Detalle de la habitación con frase escrita a mano en la pared'], ['r-doble-3', 'Habitación doble blanca con aplique de pared']] },
  suite: { cant: '2 suites', t: 'Suite familiar', cta: 'Ver noches libres',
    d: 'Más espacio para venir en familia o con amigos: dormitorio, living con sillones, una cocina chica para el día a día y la terraza propia.',
    chips: ['Hasta 5 personas', 'Cocina equipada', 'Living', 'Terraza propia', 'Desayuno incluido'],
    fotos: [['r-suite-1', 'Suite con cocina blanca y ventanal'], ['r-suite-2', 'Living de la suite con sillón blanco y alfombra roja'], ['r-suite-3', 'Dormitorio de la suite con ventana al jardín'], ['r-suite-4', 'Cama de la suite con lámpara de fibra']] },
};
$$('.tab').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.tipo, d = TIPOS[k];
  $$('.tab').forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
  $('#cuarto').setAttribute('aria-labelledby', b.id);
  $('#cuartoCant').textContent = d.cant; $('#cuartoT').textContent = d.t; $('#cuartoD').textContent = d.d;
  $('#cuartoChips').innerHTML = d.chips.map(c => `<li>${c}</li>`).join('');
  $$('#cuartoFotos img').forEach((im, n) => {
    const [f, alt] = d.fotos[n]; const nueva = new Image(); nueva.src = `img/${f}.webp`;
    im.parentElement.classList.add('cambia');
    nueva.decode().catch(() => {}).then(() => { im.src = nueva.src; im.alt = alt; requestAnimationFrame(() => im.parentElement.classList.remove('cambia')); });
  });
  $('#cuarto').classList.remove('entra'); void $('#cuarto').offsetWidth; $('#cuarto').classList.add('entra');
}));
// precarga de la suite cuando la sección se acerca
new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); TIPOS.suite.fotos.forEach(([f]) => { const i = new Image(); i.src = `img/${f}.webp`; }); }, { rootMargin: '400px' }).observe($('#habitaciones'));

/* ——— filas deslizables: arrastre con el mouse desde cualquier punto ——— */
function arrastrable(fila) {
  let x0 = 0, s0 = 0, abajo = false, movio = false;
  fila.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || fila.scrollWidth <= fila.clientWidth) return; abajo = true; movio = false; x0 = e.clientX; s0 = fila.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!abajo) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) { movio = true; fila.classList.add('arrastra'); } fila.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { if (!abajo) return; abajo = false; fila.classList.remove('arrastra'); });
  fila.addEventListener('click', (e) => { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true);
  fila.addEventListener('dragstart', e => e.preventDefault());
}
['#pueblo-fila', '#cuartoFotos'].forEach(s => arrastrable($(s)));

/* ——— WOW: la posada desde arriba ——— */
const kit = await initKit({ config: 'cliente.json', imagenes: { lqip: 'img/lqip.json' } }).catch(e => { console.error(e); return null; });
const E = kit?.estadias;
if (E) await E.listo;

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const fNum = (f) => Date.UTC(+f.slice(0, 4), +f.slice(5, 7) - 1, +f.slice(8, 10)) / 864e5;
const fDe = (n) => new Date(n * 864e5).toISOString().slice(0, 10);
const fTxt = (f) => { const d = new Date(fNum(f) * 864e5); return `${DIAS[d.getUTCDay()]} ${d.getUTCDate()} ${MESES[d.getUTCMonth()]}`; };
const hoy = kit ? kit.hoy() : new Date().toISOString().slice(0, 10);
const N = 45;
const dias = Array.from({ length: N }, (_, k) => fDe(fNum(hoy) + k));
const st = { a: fDe(fNum(hoy) + 8), b: fDe(fNum(hoy) + 12), hab: null };

// tira de noches
const tira = $('#tira');
tira.innerHTML = dias.map((f, k) => {
  const d = new Date(fNum(f) * 864e5);
  const mesIni = k > 0 && d.getUTCDate() === 1;
  return `<button type="button" class="dia${mesIni ? ' mes-ini' : ''}" role="option" data-f="${f}" aria-label="${fTxt(f)}"><small>${d.getUTCDate() === 1 || k === 0 ? MESES[d.getUTCMonth()] : DIAS[d.getUTCDay()]}</small><b>${d.getUTCDate()}</b></button>`;
}).join('');
let arrastro = false;
tira.addEventListener('click', (e) => {
  const b = e.target.closest('.dia'); if (!b || arrastro) return;
  const f = b.dataset.f;
  if (!st.a || (st.a && st.b) || f <= st.a) { st.a = f; st.b = null; }
  else st.b = f;
  if (st.a && st.b) { cerrarFicha(); ondear(); } else pintar();
});
// arrastre con el mouse
{ let x0 = 0, s0 = 0, abajo = false;
  tira.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; abajo = true; arrastro = false; x0 = e.clientX; s0 = tira.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!abajo) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { arrastro = true; tira.classList.add('arrastra'); } tira.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { if (!abajo) return; abajo = false; tira.classList.remove('arrastra'); setTimeout(() => { arrastro = false; }, 0); });
  tira.addEventListener('dragstart', e => e.preventDefault());
}
$$('.flecha').forEach(b => b.addEventListener('click', () => tira.scrollBy({ left: +b.dataset.dir * tira.clientWidth * 0.8, behavior: 'smooth' })));

// habitaciones en el plano: 9 arriba / 9 abajo + suites a los costados (desktop); columnas en el celu
const HABS = E ? E.habitaciones : [];
const habsBox = $('#habs');
habsBox.innerHTML = HABS.map(h => `<button type="button" class="hab${h.id.startsWith('s') ? ' suite' : ''}" data-id="${h.id}">${h.id.startsWith('s') ? 'Suite ' + h.id.slice(1) : h.id.slice(1)}</button>`).join('');
function ubicarHabs() {
  const m = celu.matches;
  HABS.forEach((h, k) => {
    const b = habsBox.children[k]; let x, y, w, hh, lado;
    if (h.id === 'sA') { [x, y, w, hh, lado] = m ? [30, 1.6, 40, 8.6, 'n'] : [1.4, 34, 9.5, 32, 'o']; }
    else if (h.id === 'sB') { [x, y, w, hh, lado] = m ? [30, 89.8, 40, 8.6, 's'] : [89.1, 34, 9.5, 32, 'e']; }
    else {
      const n = +h.id.slice(1) - 1, fila = n < 9 ? 0 : 1, j = n % 9;
      if (m) { w = 15; hh = 8; x = fila ? 83 : 2; y = 11.6 + j * 8.5; lado = fila ? 'e' : 'o'; }
      else { w = 7.8; hh = 15.5; x = 13 + j * 8.4; y = fila ? 81.5 : 3; lado = fila ? 's' : 'n'; }
    }
    Object.assign(b.style, { '--x': x + '%' }); b.style.setProperty('--x', x + '%'); b.style.setProperty('--y', y + '%'); b.style.setProperty('--w', w + '%'); b.style.setProperty('--h', hh + '%'); b.dataset.lado = lado;
  });
}
ubicarHabs(); celu.addEventListener('change', ubicarHabs);

function libre(id) {
  if (!E || !st.a || !st.b) return true;
  const occ = E.ocupadas(id);
  for (let n = fNum(st.a); n < fNum(st.b); n++) if (occ.has(fDe(n))) return false;
  return true;
}
function pintar() {
  $$('.dia', tira).forEach(b => {
    const f = b.dataset.f;
    b.classList.toggle('ext', f === st.a || f === st.b);
    b.classList.toggle('en-rango', !!(st.a && st.b && f > st.a && f < st.b));
    b.setAttribute('aria-selected', f === st.a || f === st.b ? 'true' : 'false');
  });
  let libres = 0;
  $$('.hab', habsBox).forEach(b => {
    const ok = libre(b.dataset.id); if (ok) libres++;
    b.classList.toggle('libre', !!(st.a && st.b) && ok);
    b.classList.toggle('ocu', !ok);
    b.classList.toggle('sel', b.dataset.id === st.hab);
    b.setAttribute('aria-label', `${b.dataset.id.startsWith('s') ? 'Suite familiar ' + b.dataset.id.slice(1) : 'Habitación ' + b.dataset.id.slice(1)}: ${ok ? 'libre' : 'ocupada'}`);
  });
  const r = $('#resumen');
  if (st.a && st.b) { const n = fNum(st.b) - fNum(st.a); r.innerHTML = `<span>${fTxt(st.a)} → ${fTxt(st.b)}</span> · <span>${n} noches · <em>${libres} libres</em></span>`; }
  else r.innerHTML = `<span>Llegada ${fTxt(st.a)}</span> · <span><em>ahora tocá la salida</em></span>`;
  const inv = $('#invita'); if (inv && ficha.hidden) { inv.textContent = st.b ? 'Tocá una habitación con luz' : 'Elegí la noche de salida'; inv.classList.remove('fuera'); }
}

function ondear() {
  const pil = $('.mapa__pileta'), mapa = $('#mapa'); pintar();
  const c = pil.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2, diag = Math.hypot(mapa.clientWidth, mapa.clientHeight) / 2;
  pil.classList.remove('ondea'); void pil.offsetWidth; pil.classList.add('ondea');
  $$('.hab.libre', habsBox).forEach(b => { const r = b.getBoundingClientRect(); const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy) / diag; b.style.setProperty('--dl', (0.1 + d * 0.55).toFixed(2) + 's'); b.classList.remove('moja'); void b.offsetWidth; b.classList.add('moja'); });
}
// ficha sobre el plano
const ficha = $('#ficha');
function abrirFicha(id) {
  const h = HABS.find(x => x.id === id); if (!h) return;
  st.hab = id; pintar();
  const n = fNum(st.b) - fNum(st.a);
  const q = E.cotizar(id, st.a, st.b);
  $('#fichaImg').src = h.foto; $('#fichaImg').alt = 'Foto de ' + h.nombre;
  $('#fichaNum').textContent = id.startsWith('s') ? 'Suite familiar' : 'Habitación doble';
  $('#ficha-t').textContent = h.nombre;
  $('#fichaD').textContent = h.descripcion;
  $('#fichaNoches').textContent = `${n} noches`;
  $('#fichaTotal').textContent = q && q.total != null ? usd(q.total) : 'Tarifa a consultar';
  $('#fichaCta').textContent = id.startsWith('s') ? 'Consultar la suite' : `Reservar la ${id.slice(1)}`;
  ficha.hidden = false; ficha.style.animation = 'none'; void ficha.offsetWidth; ficha.style.animation = '';
  $('#invita').classList.add('fuera');
  requestAnimationFrame(() => { const r = ficha.getBoundingClientRect(); if (r.bottom > innerHeight - 12 || r.top < 70) ficha.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
}
function cerrarFicha() { ficha.hidden = true; st.hab = null; pintar(); }
habsBox.addEventListener('click', (e) => {
  const b = e.target.closest('.hab'); if (!b || b.classList.contains('ocu') || !st.b) return;
  abrirFicha(b.dataset.id);
});
$('#fichaX').addEventListener('click', cerrarFicha);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !ficha.hidden) cerrarFicha(); });
document.addEventListener('click', (e) => { if (ficha.hidden || e.target.closest('.ficha, .hab, [role=dialog], dialog')) return; cerrarFicha(); });
$('#fichaCta').addEventListener('click', () => E && E.abrir({ habitacion: st.hab, llegada: st.a, salida: st.b }));

pintar();
requestAnimationFrame(() => { const d = tira.querySelector(`[data-f="${st.a}"]`); if (d) tira.scrollLeft = d.offsetLeft - tira.offsetLeft - 8; });
// invitación: las libres laten de a una cuando el plano entra en pantalla
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return; o.disconnect();
  $$('.hab.libre', habsBox).slice(0, 8).forEach((b, k) => setTimeout(() => { b.classList.add('invita'); b.addEventListener('animationend', () => b.classList.remove('invita'), { once: true }); }, 600 + k * 140));
}, { threshold: 0.4 }).observe($('#mapa'));
