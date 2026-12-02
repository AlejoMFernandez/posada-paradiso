import { initKit } from '../kit/kit.js?v=2';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
html.classList.add('js');
const HERO = html.dataset.hero;
const celu = matchMedia('(max-width: 767px)');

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

/* ——— barra: aparece al pasar el hero ——— */
const barra = $('#barra');
new IntersectionObserver(([e]) => barra.classList.toggle('ver', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0.02 }).observe($(`.hero-${HERO}`));

/* ——— firma: el agua baja y destapa cada bloque ——— */
const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.12 });
$$('.rv').forEach(el => { io.observe(el); el.addEventListener('transitionend', () => el.classList.contains('visto') && el.classList.add('fin')); });
new MutationObserver(ms => ms.forEach(m => m.target.classList.contains('visto') && setTimeout(() => m.target.classList.add('fin'), 1300))).observe(document.body, { subtree: true, attributeFilter: ['class'] });

let kit = null;

/* ——— las fotos ——— */
const F = {"doble":[["doble-1",1400,933],["doble-2",1400,934],["doble-3",1400,939],["doble-4",1400,847],["doble-5",1400,933],["doble-6",1400,985],["doble-7",1400,829],["doble-8",1149,1400]],"junior":[["junior-1",1280,677],["junior-2",1280,734],["junior-3",1280,920],["junior-4",1199,900],["junior-5",927,900],["junior-6",1280,778]],"familiar":[["familiar-1",1280,803],["familiar-2",1200,800],["familiar-3",1280,720],["familiar-4",1126,900],["familiar-5",1280,780]],"pileta":[["pileta-1",1400,935],["pileta-2",1400,907],["pileta-3",1400,935],["pileta-4",1400,935],["pileta-5",1280,720],["pileta-6",1280,854],["pileta-7",1200,800],["pileta-8",1200,815],["pileta-9",1200,781],["pileta-10",708,900],["pileta-11",600,900]],"jardin":[["jardin-1",1400,933],["jardin-2",1280,854],["jardin-3",1200,900],["jardin-4",1200,800],["jardin-5",960,1280],["jardin-6",960,1280],["jardin-7",787,1400],["jardin-8",787,1400]],"desayuno":[["desayuno-1",950,1400],["desayuno-2",999,1200],["desayuno-3",966,1200],["desayuno-4",960,1280],["desayuno-5",960,1280],["desayuno-6",720,1280],["desayuno-7",675,900],["desayuno-8",506,900],["desayuno-9",496,900]],"puesto":[["puesto-1",1400,950],["puesto-2",1280,960],["puesto-3",1280,797],["puesto-4",1060,706],["puesto-5",1120,1400],["puesto-6",768,1024],["puesto-7",1200,900],["puesto-8",1280,852],["puesto-9",1280,798],["puesto-10",933,1400],["puesto-11",1024,768],["puesto-12",1280,854],["puesto-13",720,1280],["puesto-14",720,1280],["puesto-15",601,900],["puesto-16",1280,763]],"mansa":[["mansa-1",1400,933],["mansa-2",1200,800],["mansa-3",1280,852],["mansa-4",1200,800],["mansa-5",1400,787]],"faro":[["faro-1",1400,1064],["faro-2",1400,933],["faro-3",1200,900],["faro-4",1400,886],["faro-5",1400,788],["faro-6",899,900]],"brava":[["brava-1",1400,953],["brava-2",1400,1051],["brava-3",1400,1050],["brava-4",1400,928]],"laguna":[["laguna-1",1400,931],["laguna-2",1280,852],["laguna-3",1400,918]]};
const CARPETA = { doble: 'u', junior: 'u', familiar: 'u' };
const src = (g, i, chica) => `img/${CARPETA[g] || 'c'}/${F[g][i][0]}${chica ? '-s' : ''}.webp`;
const ALT = {
  doble: 'Habitación doble con terraza', junior: 'Suite Junior con vista al mar', familiar: 'Suite familiar con terraza',
  pileta: 'La pileta de la posada', jardin: 'El jardín y las galerías', desayuno: 'El desayuno en el jardín', puesto: 'El Puesto Paradiso',
  mansa: 'La playa Mansa', faro: 'El faro de José Ignacio', brava: 'La playa Brava', laguna: 'La laguna José Ignacio',
};
const alt = (g, i) => `${ALT[g]}, foto ${i + 1} de ${F[g].length}`;
const ICO = {
  izq: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  der: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  pers: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="4.6" r="3"/><path d="M2 15c0-3.4 2.7-5.2 6-5.2s6 1.8 6 5.2z"/></svg>',
  cama: '<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M1 2.5h2v5h5V5h7a2 2 0 0 1 2 2v7h-2v-2H3v2H1z"/></svg>',
};

/* arrastre con el mouse (el dedo ya desliza solo) */
function arrastrable(fila, alSoltar) {
  let x0 = 0, s0 = 0, abajo = false, movio = false;
  fila.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; abajo = true; movio = false; x0 = e.clientX; s0 = fila.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!abajo) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { movio = true; fila.classList.add('arrastra'); } if (movio) fila.scrollLeft = s0 - dx; });
  addEventListener('pointerup', (e) => {
    if (!abajo) return; abajo = false;
    if (!movio) return;
    const w = fila.clientWidth, dx = e.clientX - x0;
    let i = Math.round(s0 / w); if (Math.abs(dx) > w * 0.12) i += dx < 0 ? 1 : -1;
    fila.classList.remove('arrastra'); alSoltar(i);
  });
  fila.addEventListener('click', (e) => { if (movio) { e.preventDefault(); e.stopImmediatePropagation(); movio = false; } }, true);
  fila.addEventListener('dragstart', e => e.preventDefault());
}

/* carrusel de tamaño fijo: dedo, mouse, flechas; tocar abre el visor */
function carrusel(caja, g, { onAbrir, primeraEager = false } = {}) {
  const n = F[g].length;
  caja.innerHTML = `<div class="car__tira" tabindex="0" aria-label="${ALT[g]}: ${n} fotos">${F[g].map((f, i) =>
    `<img src="${src(g, i, true)}" width="${Math.round(f[1] / 1.94)}" height="${Math.round(f[2] / 1.94)}" alt="${alt(g, i)}" ${i === 0 && primeraEager ? '' : 'loading="lazy"'} decoding="async" draggable="false">`).join('')}</div>
    <span class="car__n">1 / ${n}</span>
    <button type="button" class="flecha flecha--izq" aria-label="Foto anterior" disabled>${ICO.izq}</button>
    <button type="button" class="flecha flecha--der" aria-label="Foto siguiente">${ICO.der}</button>
    <div class="car__puntos" aria-hidden="true">${F[g].map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>`;
  const tira = $('.car__tira', caja), cont = $('.car__n', caja), ant = $('.flecha--izq', caja), sig = $('.flecha--der', caja), puntos = $$('.car__puntos i', caja);
  let i = 0;
  const ir = (k) => { k = Math.max(0, Math.min(n - 1, k)); tira.scrollTo({ left: k * tira.clientWidth, behavior: 'smooth' }); };
  const marcar = () => {
    const k = Math.round(tira.scrollLeft / (tira.clientWidth || 1)); if (k === i) return; i = k;
    cont.textContent = `${i + 1} / ${n}`; ant.disabled = i === 0; sig.disabled = i === n - 1;
    puntos.forEach((p, j) => p.classList.toggle('on', j === i));
  };
  tira.addEventListener('scroll', marcar, { passive: true });
  ant.addEventListener('click', (e) => { e.stopPropagation(); ir(i - 1); });
  sig.addEventListener('click', (e) => { e.stopPropagation(); ir(i + 1); });
  tira.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); ir(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); ir(i - 1); } if (e.key === 'Enter') onAbrir?.(i); });
  arrastrable(tira, ir);
  tira.addEventListener('click', () => onAbrir?.(i));
  return { reset() { tira.scrollLeft = 0; i = -1; marcar(); } };
}

/* ——— VISOR a pantalla completa ——— */
const visor = $('#visor'), vTira = $('#visorTira'), vMinis = $('#visorMinis');
let vG = null, vI = 0, vUni = null, vVuelta = null;
function vMarcar() {
  const k = Math.round(vTira.scrollLeft / (vTira.clientWidth || 1));
  vI = Math.max(0, Math.min(F[vG].length - 1, k));
  $('#visorN').textContent = `${vI + 1} / ${F[vG].length}`;
  $('#visorAnt').disabled = vI === 0; $('#visorSig').disabled = vI === F[vG].length - 1;
  $$('button', vMinis).forEach((b, j) => b.setAttribute('aria-current', j === vI));
  vMinis.children[vI]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
const vIr = (k, suave = true) => { k = Math.max(0, Math.min(F[vG].length - 1, k)); vTira.scrollTo({ left: k * vTira.clientWidth, behavior: suave ? 'smooth' : 'instant' }); };
function abrirVisor(g, i = 0, { titulo, info = '', uni = null } = {}) {
  vG = g; vUni = uni; vVuelta = document.activeElement;
  $('#visorT').textContent = titulo || ALT[g];
  $('#visorInfo').textContent = info;
  visor.classList.toggle('con-fechas', !!uni);
  vTira.innerHTML = F[g].map((f, j) => `<figure><img src="${src(g, j)}" width="${f[1]}" height="${f[2]}" alt="${alt(g, j)}" ${Math.abs(j - i) > 1 ? 'loading="lazy"' : ''} draggable="false"></figure>`).join('');
  vMinis.innerHTML = F[g].map((_, j) => `<button type="button" aria-label="Ver foto ${j + 1}"><img src="${src(g, j, true)}" alt="" loading="lazy"></button>`).join('');
  visor.showModal(); html.classList.add('visor-abierto');
  requestAnimationFrame(() => { vIr(i, false); vMarcar(); });
}
vTira.addEventListener('scroll', () => vG && vMarcar(), { passive: true });
vMinis.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) vIr([...vMinis.children].indexOf(b)); });
$('#visorAnt').addEventListener('click', () => vIr(vI - 1));
$('#visorSig').addEventListener('click', () => vIr(vI + 1));
$('#visorX').addEventListener('click', () => visor.close());
visor.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); vIr(vI + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); vIr(vI - 1); } });
visor.addEventListener('close', () => { html.classList.remove('visor-abierto'); vTira.innerHTML = ''; vVuelta?.focus?.({ preventScroll: true }); });
addEventListener('resize', () => { if (visor.open) vIr(vI, false); }, { passive: true });
arrastrable(vTira, (k) => vIr(k));
$('#visorFechas').addEventListener('click', () => { const u = vUni; visor.close(); verFechas(u); });

/* ——— DÓNDE DORMIR ——— */
const UNIS = [
  { id: 'doble', g: 'doble', sobre: 'La mayoría de los cuartos', nombre: 'Doble con terraza', cap: 2, cama: 'Matrimonial o 2 camas', tiene: 'Terraza al jardín · aire acondicionado · baño privado' },
  { id: 'junior', g: 'junior', sobre: 'Vista al mar', nombre: 'Suite Junior', cap: 2, cama: 'Cama extragrande', tiene: 'Kitchenette · deck con reposeras · vista al mar' },
  { id: 'familiar', g: 'familiar', sobre: 'Para la familia', nombre: 'Suite familiar', cap: 5, capTxt: '4 a 5', cama: 'Doble + camas', tiene: 'Cocina · terraza propia con mesa · galería al jardín' },
];
const infoUni = (u) => `Hasta ${u.capTxt || u.cap} · ${u.tiene.toLowerCase()}`;
$('#unis').innerHTML = UNIS.map(u => `<article class="uni" data-cap="${u.cap}" aria-labelledby="u-${u.id}">
  <div class="car" data-car="${u.id}"></div>
  <div class="uni__ficha">
    <p class="uni__sobre" data-sobre>${u.sobre}</p>
    <h3 id="u-${u.id}">${u.nombre}</h3>
    <p class="uni__cap"><span>${ICO.pers}Hasta ${u.capTxt || u.cap}</span><span>${ICO.cama}${u.cama}</span></p>
    <p class="uni__tiene">${u.tiene}</p>
    <div class="uni__acc"><button type="button" class="link link--btn" data-fotos="${u.id}">Ver las ${F[u.g].length} fotos</button><button type="button" class="btn btn--rojo" data-fechas="${u.id}">Ver fechas</button></div>
  </div></article>`).join('');
UNIS.forEach(u => carrusel($(`[data-car="${u.id}"]`), u.g, { onAbrir: (i) => abrirVisor(u.g, i, { titulo: u.nombre, info: infoUni(u), uni: u.id }) }));
$('#unis').addEventListener('click', (e) => {
  const f = e.target.closest('[data-fotos]'), v = e.target.closest('[data-fechas]');
  if (f) { const u = UNIS.find(x => x.id === f.dataset.fotos); abrirVisor(u.g, 0, { titulo: u.nombre, info: infoUni(u), uni: u.id }); }
  if (v) verFechas(v.dataset.fechas);
});
$$('.cuantos button').forEach(b => b.addEventListener('click', () => {
  $$('.cuantos button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const n = +b.dataset.n;
  $$('.uni').forEach((el, k) => { const u = UNIS[k]; const no = u.cap < n; el.classList.toggle('no-entra', no); el.style.order = no ? 1 : 0; $('[data-sobre]', el).textContent = no ? `Para hasta ${u.cap}` : u.sobre; });
}));

/* ——— WOW: el poste ——— */
const PLANES = [
  { id: 'desayuno', g: 'desayuno', t: 'Desayuno', s: 'en el jardín', c: '#C8102E', dist: 'En el jardín · todas las mañanas', h: 'Desayuno completo', txt: 'Frutas, mermeladas caseras, pan y jugos, en las mesas del jardín o al lado de la pileta.' },
  { id: 'pileta', g: 'pileta', t: 'Pileta', s: 'acá nomás', c: '#0F6670', dist: 'En el medio de la posada', h: 'La pileta', txt: 'Rodeada de jardín, sombrillas y reposeras. Abierta en temporada, y de noche se prende verde.' },
  { id: 'mansa', g: 'mansa', t: 'Playa Mansa', s: '150 m', c: '#2E5E8C', dist: 'A 150 m · caminando', h: 'La playa Mansa', txt: 'La playa calma de la bahía, con los barcos de los pescadores. Se llega en un par de minutos.' },
  { id: 'faro', g: 'faro', t: 'El faro', s: 'a pie', c: '#8A3A33', dist: 'En la punta del pueblo · a pie', h: 'El faro', txt: 'El faro de José Ignacio, sobre las piedras. Al atardecer el cielo se prende entero.' },
  { id: 'brava', g: 'brava', t: 'Playa Brava', s: 'a pie', c: '#3F6B3A', dist: 'Del otro lado de la punta · a pie', h: 'La playa Brava', txt: 'Olas, médanos y kilómetros de arena para caminar del lado del océano.' },
  { id: 'laguna', g: 'laguna', t: 'La laguna', s: 'en bici', c: '#8A5A12', dist: 'En bici · la posada alquila', h: 'La laguna José Ignacio', txt: 'Agua quieta, kitesurf y atardeceres. Se llega en bici por los caminos del pueblo.' },
  { id: 'puesto', g: 'puesto', t: 'Puesto Paradiso', s: '20:00 hs', c: '#0E1B2C', dist: 'En la posada · desde las 20:00 hs', h: 'Puesto Paradiso', txt: 'El bar de la posada: platitos para compartir, paellas y cócteles bajo las luces del jardín, todos los días.' },
];
const palo = $('#palo'), postal = $('#postal'), poste = $('#poste');
const angosto = matchMedia('(max-width: 999px)');
palo.innerHTML = PLANES.map((p, k) => `<button type="button" class="tabla tabla--${k % 2 ? 'i' : 'd'}" role="tab" id="t-${p.id}" aria-selected="false" aria-controls="postal" style="--c1:${p.c};top:${20 + k * (angosto.matches ? 78 : 82)}px" data-plan="${p.id}">${p.t} <small>${p.s}</small></button>`).join('');
const ubicarTablas = () => $$('.tabla', palo).forEach((b, k) => b.style.top = `${20 + k * (angosto.matches ? 78 : 82)}px`);
angosto.addEventListener('change', ubicarTablas);
const pCar = { r: null };
let planActual = null;
function verPlan(id, { animar = true, foco = false } = {}) {
  const p = PLANES.find(x => x.id === id); if (!p) return;
  planActual = p;
  $$('.tabla', palo).forEach(b => { const on = b.dataset.plan === id; b.setAttribute('aria-selected', on); if (on && animar) { b.classList.remove('mece'); void b.offsetWidth; b.classList.add('mece'); } });
  pCar.r = carrusel($('#postalCar'), p.g, { onAbrir: (i) => abrirVisor(p.g, i, { titulo: p.h, info: p.dist }) });
  $('#postalDist').textContent = p.dist; $('#postalT').textContent = p.h; $('#postalTxt').textContent = p.txt;
  $('#postalVer').textContent = `Ver las ${F[p.g].length} fotos`;
  $('#postalN').textContent = `${PLANES.indexOf(p) + 1} de ${PLANES.length} planes`;
  postal.setAttribute('aria-labelledby', `t-${p.id}`);
  postal.hidden = false; poste.classList.add('abierta'); html.classList.toggle('postal-abierta', angosto.matches);
  if (animar) { postal.classList.remove('entra'); void postal.offsetWidth; postal.classList.add('entra'); }
  if (foco) $('#postalX').focus({ preventScroll: true });
}
function cerrarPostal() { postal.hidden = true; poste.classList.remove('abierta'); html.classList.remove('postal-abierta'); const t = $(`#t-${planActual?.id}`); t?.setAttribute('aria-selected', 'false'); t?.focus({ preventScroll: true }); }
palo.addEventListener('click', (e) => { const b = e.target.closest('.tabla'); if (b) verPlan(b.dataset.plan, { foco: angosto.matches }); });
$('#postalX').addEventListener('click', cerrarPostal);
$('#postalVer').addEventListener('click', () => planActual && abrirVisor(planActual.g, 0, { titulo: planActual.h, info: planActual.dist }));
postal.addEventListener('animationend', () => postal.classList.remove('entra'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && angosto.matches && !postal.hidden && !visor.open && !document.querySelector('.kit-pop')) cerrarPostal(); });
document.addEventListener('click', (e) => { if (!angosto.matches || postal.hidden || visor.open || e.target.closest('.postal, .tabla, dialog, [role=dialog]')) return; cerrarPostal(); });
// en desktop la postal arranca colgada del desayuno; en el celu, cerrada con invitación
if (!angosto.matches) verPlan('desayuno', { animar: false });
angosto.addEventListener('change', () => { if (!angosto.matches && postal.hidden) verPlan(planActual?.id || 'desayuno', { animar: false }); });
// el link del hero al Puesto abre esa tabla
$$('[data-plan="puesto"]').forEach(a => a.tagName === 'A' && a.addEventListener('click', () => setTimeout(() => verPlan('puesto'), 500)));
// invitación: las tablas se mecen una vez al entrar
new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); $$('.tabla', palo).forEach((b, k) => setTimeout(() => { if (b.getAttribute('aria-selected') === 'true') return; b.style.setProperty('--rot', k % 2 && !angosto.matches ? '2deg' : '-2deg'); b.classList.add('mece'); setTimeout(() => { b.style.removeProperty('--rot'); }, 900); }, 500 + k * 110)); }, { threshold: 0.4 }).observe(palo);
palo.addEventListener('animationend', (e) => e.target.classList.remove('mece'));

/* ——— LA CASA ——— */
const LUGARES = [['pileta', 'Pileta'], ['jardin', 'Jardín y galerías'], ['desayuno', 'Desayuno'], ['puesto', 'Puesto Paradiso']];
const mos = $('#mosaico'), lugares = $('#lugares');
lugares.innerHTML = LUGARES.map(([g, t], k) => `<button type="button" class="lugar" role="tab" aria-selected="${!k}" aria-controls="mosaico" data-g="${g}">${t}<sup>${F[g].length}</sup></button>`).join('');
mos.setAttribute('role', 'tabpanel');
let gCasa = 'pileta';
function pintarCasa(g) {
  gCasa = g; const n = F[g].length;
  mos.innerHTML = F[g].slice(0, 5).map((f, i) => `<button type="button" data-i="${i}" aria-label="Ver ${alt(g, i).toLowerCase()}"><img src="${src(g, i, i > 0)}" width="${f[1]}" height="${f[2]}" alt="" loading="lazy" decoding="async">${i === 4 && n > 5 ? `<span class="mosaico__mas">Ver las ${n}<br>fotos</span>` : ''}</button>`).join('');
  $('#casaTodas').textContent = `Ver las ${n} fotos`;
}
pintarCasa('pileta');
lugares.addEventListener('click', (e) => {
  const b = e.target.closest('.lugar'); if (!b || b.dataset.g === gCasa) return;
  $$('.lugar', lugares).forEach(x => x.setAttribute('aria-selected', x === b));
  mos.classList.add('cambia'); setTimeout(() => { pintarCasa(b.dataset.g); requestAnimationFrame(() => mos.classList.remove('cambia')); }, 220);
});
const tituloCasa = () => LUGARES.find(x => x[0] === gCasa)[1];
mos.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) abrirVisor(gCasa, +b.dataset.i, { titulo: tituloCasa() }); });
$('#casaTodas').addEventListener('click', () => abrirVisor(gCasa, 0, { titulo: tituloCasa() }));

/* ——— la píldora del panel no tapa el hero, el poste ni el pie ——— */
{ const vis = new Map();
  const pintar = () => html.classList.toggle('pill-fuera', [...vis.values()].some(Boolean));
  const obs = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); pintar(); }, { threshold: 0.05 });
  [$(`.hero-${HERO}`), $('#palo'), $('.pie')].forEach(el => el && obs.observe(el));
  // las acciones solo la esconden cuando caen en la franja de abajo, donde vive la píldora
  const abajo = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); pintar(); }, { rootMargin: '-72% 0px 0px 0px' });
  [...$$('.uni__acc'), $('#mosaico'), $('#casaTodas'), $('.llegar__acc')].forEach(el => el && abajo.observe(el)); }

/* ——— reserva: el popup de estadías del kit, sale por WhatsApp ——— */
kit = await initKit({ config: 'cliente.json', imagenes: { lqip: 'img/lqip.json' } }).catch(e => { console.error(e); return null; });
function verFechas(id) {
  if (kit?.estadias) kit.estadias.abrir({ habitacion: id });
  else open(`https://wa.me/59891754778?text=${encodeURIComponent('Hola, quiero consultar fechas en Paradiso')}`, '_blank', 'noopener');
}
