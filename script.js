const $ = s => document.querySelector(s);

// ---------- Guardado en el navegador ----------
function leer(clave, def) {
  try { const v = localStorage.getItem('calma_' + clave); return v ? JSON.parse(v) : def; }
  catch { return def; }
}
function guardar(clave, valor) {
  try { localStorage.setItem('calma_' + clave, JSON.stringify(valor)); }
  catch { avisar('No se pudo guardar'); }
}

// ---------- Mi horario: cámbialo aquí ----------
// Formato: ['hora', 'actividad']
const entreSemana = [
  ['07:00', 'Despertar y desayunar'],
  ['09:00', 'Estudiar'],
  ['13:00', 'Almuerzo'],
  ['15:00', 'Aprender algo nuevo'],
  ['18:30', 'Ayudar en casa'],
  ['22:00', 'Dormir']
];
const horarioPorDia = {
  lunes: entreSemana,
  martes: entreSemana,
  miércoles: entreSemana,
  jueves: entreSemana,
  viernes: entreSemana,
  sábado: [['09:00', 'Desayuno'], ['11:00', 'Proyecto 3D'], ['15:00', 'Tiempo libre'], ['23:00', 'Dormir']],
  domingo: [['09:00', 'Desayuno'], ['11:00', 'Descansar'], ['18:00', 'Preparar la semana'], ['22:00', 'Dormir']]
};

// ---------- Rutina: cámbiala aquí ----------
// seg = duración. img = tu foto o gif; si el archivo no existe, sale un dibujo animado.
// El primero es el calentamiento y el último el estiramiento; los del medio se repiten.
const ejercicios = [
  { nombre:'Rotación de hombros', seg:30, img:'img/hombros.gif', poses:['parada','brazos'], desc:'Círculos grandes hacia adelante y hacia atrás, despacio.' },
  { nombre:'Sentadilla sumo', seg:40, img:'img/sentadilla.gif', poses:['sumoAr','sumoAb'], desc:'Pies más anchos que la cadera, puntas hacia afuera. Baja con la espalda recta.' },
  { nombre:'Puente de glúteo', seg:40, img:'img/puente.gif', poses:['puenteAb','puenteAr'], desc:'Boca arriba, rodillas dobladas. Sube la cadera y aprieta arriba.' },
  { nombre:'Flexiones en la pared', seg:40, img:'img/flexiones.gif', poses:['paredA','paredB'], desc:'Manos en la pared, cuerpo recto. Acerca el pecho y empuja.' },
  { nombre:'Remo con morral', seg:40, img:'img/remo.gif', poses:['remoA','remoB'], desc:'Inclínate con la espalda recta y lleva el morral hacia el ombligo.' },
  { nombre:'Plancha', seg:20, img:'img/plancha.gif', poses:['plancha','plancha2'], desc:'Antebrazos en el suelo, cuerpo en línea recta, sin dejar de respirar.' },
  { nombre:'Dead bug', seg:40, img:'img/deadbug.gif', poses:['bugA','bugB'], desc:'Boca arriba, estira brazo y pierna contrarios sin despegar la espalda baja.' },
  { nombre:'Estiramiento', seg:45, img:'img/estiramiento.gif', poses:['estA','estB'], desc:'Estira piernas, espalda y hombros con calma.' }
];
const RONDAS = 3, SEG_DESCANSO = 20;

// Arma la secuencia completa con un descanso entre cada ejercicio
const circuito = ejercicios.slice(1, -1);
const rutina = [ejercicios[0], ...Array(RONDAS).fill(circuito).flat(), ejercicios[ejercicios.length - 1]]
  .flatMap((e, i) => i === 0 ? [e] : [{
    nombre: 'Descanso', seg: SEG_DESCANSO, img: 'img/descanso.gif', poses: ['parada', 'parada'],
    desc: `Respira profundo y toma agua. Sigue: ${e.nombre}.`
  }, e]);

// ---------- Dibujos animados de cada ejercicio ----------
// Cada pose: cabeza, hombro, cadera, codo1, mano1, codo2, mano2, rodilla1, pie1, rodilla2, pie2
const POSES = {
  parada:  [100,38, 100,62, 100,112, 80,88, 74,114, 120,88, 126,114, 90,146, 86,180, 110,146, 114,180],
  brazos:  [100,38, 100,62, 100,112, 70,52, 56,30, 130,52, 144,30, 90,146, 86,180, 110,146, 114,180],
  sumoAb:  [100,62, 100,86, 100,136, 84,108, 98,104, 116,108, 102,104, 58,142, 56,180, 142,142, 144,180],
  sumoAr:  [100,42, 100,66, 100,116, 84,90, 98,86, 116,90, 102,86, 76,148, 60,180, 124,148, 140,180],
  puenteAb:[30,166, 52,172, 108,172, 76,176, 100,178, 76,176, 100,178, 136,138, 150,180, 136,138, 150,180],
  puenteAr:[30,166, 52,170, 104,138, 76,176, 100,178, 76,176, 100,178, 142,132, 150,180, 142,132, 150,180],
  plancha: [38,128, 60,140, 116,154, 60,176, 84,178, 60,176, 84,178, 146,166, 176,178, 146,166, 176,178],
  plancha2:[38,125, 60,137, 116,150, 60,176, 84,178, 60,176, 84,178, 146,164, 176,178, 146,164, 176,178],
  bugA:    [34,168, 58,172, 112,172, 58,144, 58,116, 58,144, 58,116, 112,132, 146,132, 112,132, 146,132],
  bugB:    [34,168, 58,172, 112,172, 36,150, 14,142, 58,144, 58,116, 112,132, 146,132, 146,160, 180,166],
  estA:    [100,80, 100,104, 100,156, 92,132, 96,160, 108,132, 104,160, 140,168, 178,178, 140,168, 178,178],
  estB:    [138,112, 124,126, 100,156, 144,150, 168,164, 144,150, 168,164, 140,168, 178,178, 140,168, 178,178],
  paredA:  [112,44, 106,66, 90,114, 134,76, 164,68, 134,76, 164,68, 76,146, 62,180, 76,146, 62,180],
  paredB:  [136,54, 126,74, 100,118, 130,104, 164,68, 130,104, 164,68, 82,148, 62,180, 82,148, 62,180],
  remoA:   [146,70, 126,82, 82,116, 130,112, 134,142, 130,112, 134,142, 98,148, 84,180, 98,148, 84,180],
  remoB:   [146,70, 126,82, 82,116, 96,86, 114,112, 96,86, 114,112, 98,148, 84,180, 98,148, 84,180]
};

function dibujo([a, b]) {
  const punto = (v, n) => `${v[n * 2]} ${v[n * 2 + 1]}`;
  const trazo = v => [[1, 2], [1, 3, 4], [1, 5, 6], [2, 7, 8], [2, 9, 10]]
    .map(l => 'M' + l.map(n => punto(v, n)).join('L')).join('');
  const A = POSES[a], B = POSES[b];
  const anima = (attr, x, y) => `<animate attributeName="${attr}" values="${x};${y};${x}" dur="3.6s" repeatCount="indefinite"/>`;
  const pared = a.startsWith('pared') ? '<path d="M170 20V182" stroke="#9db4dc" stroke-width="6"/>' : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">
<rect width="200" height="200" rx="18" fill="#eaf2ff"/><path d="M10 182H190" stroke="#9db4dc" stroke-width="3"/>${pared}
<path fill="none" stroke="#24447a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="${trazo(A)}">${anima('d', trazo(A), trazo(B))}</path>
<circle r="14" fill="#24447a" cx="${A[0]}" cy="${A[1]}">${anima('cx', A[0], B[0])}${anima('cy', A[1], B[1])}</circle></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// ---------- Sonido y avisos ----------
let audio;
function activarAudio() {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
}
function alarma(veces = 3) {
  if (!audio) return;
  for (let i = 0; i < veces; i++) {
    const o = audio.createOscillator(), g = audio.createGain();
    const t = audio.currentTime + i * 0.6;
    o.frequency.value = 660;
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.5);
  }
}
let avisoId;
function avisar(texto) {
  $('#aviso').textContent = texto;
  $('#aviso').classList.add('ver');
  clearTimeout(avisoId);
  avisoId = setTimeout(() => $('#aviso').classList.remove('ver'), 5000);
}
const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

// ---------- Fondo, reloj y momento del día ----------
for (let i = 0; i < 70; i++) {
  const e = document.createElement('i');
  const t = 2 + Math.random() * 3 + 'px';
  e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${t};height:${t};animation-delay:${Math.random() * 4}s`;
  $('#estrellas').append(e);
}
const hoy = () => new Date().toLocaleDateString('sv'); // AAAA-MM-DD local
function reloj() {
  const d = new Date(), h = d.getHours();
  const [momento, saludo, frase] =
    h >= 5 && h < 12 ? ['mañana', 'Buenos días', 'Empieza suave, sin afán.'] :
    h >= 12 && h < 18 ? ['tarde', 'Buenas tardes', 'Vas bien, un paso a la vez.'] :
    ['noche', 'Buenas noches', 'Baja el ritmo, ya hiciste bastante.'];
  document.body.className = momento;
  $('#momento').textContent = momento[0].toUpperCase() + momento.slice(1);
  $('#saludo').textContent = `${saludo}, ${$('#nombre').value}`;
  $('#frase').textContent = frase;
  $('#reloj').textContent = d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  $('#fecha').textContent = d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
}

// ---------- Perfil ----------
$('#nombre').value = leer('nombre', 'Nico');
$('#inicial').textContent = $('#nombre').value[0] || '★';
$('#nombre').oninput = e => {
  guardar('nombre', e.target.value);
  $('#inicial').textContent = e.target.value[0] || '★';
  reloj();
};
function ponerFoto(src) {
  if (!src) return;
  $('#foto').src = src;
  $('#foto').hidden = false;
  $('#inicial').hidden = true;
}
$('#subirFoto').onchange = e => {
  const archivo = e.target.files[0];
  if (!archivo) return;
  const img = new Image();
  img.onload = () => { // recorta y reduce para que quepa en el guardado
    const c = document.createElement('canvas');
    c.width = c.height = 300;
    const lado = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 300, 300);
    const datos = c.toDataURL('image/jpeg', 0.85);
    ponerFoto(datos);
    guardar('foto', datos);
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(archivo);
};
ponerFoto(leer('foto', ''));

// ---------- Menú ----------
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button, .vista').forEach(x => x.classList.remove('activo', 'activa'));
  b.classList.add('activo');
  $('#' + b.dataset.vista).classList.add('activa');
});

// ---------- Listas ----------
let tareas = leer('tareas', []);
let aprender = leer('aprender', []);

function fila(texto, detalle) {
  const li = document.createElement('li');
  const info = document.createElement('div');
  info.className = 'info';
  info.textContent = texto;
  if (detalle) {
    const s = document.createElement('small');
    s.textContent = detalle;
    info.append(s);
  }
  li.append(info);
  return li;
}
function boton(texto, accion, clase = '') {
  const b = document.createElement('button');
  b.textContent = texto;
  b.className = clase;
  b.onclick = ev => { ev.stopPropagation(); accion(); };
  return b;
}
const borrar = (arr, i, clave) => boton('✕', () => { arr.splice(i, 1); guardar(clave, arr); pintar(); });

const estados = ['Pendiente', 'Aprendiendo', 'Aprendido'];
function pintar() {
  ['#listaTareas', '#listaAprender'].forEach(s => $(s).replaceChildren());

  tareas.forEach((t, i) => {
    const li = fila(t.texto);
    const c = document.createElement('input');
    c.type = 'checkbox';
    c.checked = t.hecho;
    c.onchange = () => { t.hecho = c.checked; guardar('tareas', tareas); pintar(); };
    li.classList.toggle('hecho', t.hecho);
    li.prepend(c);
    li.append(borrar(tareas, i, 'tareas'));
    $('#listaTareas').append(li);
  });

  aprender.forEach((a, i) => {
    const li = fila(a.texto, a.nota);
    li.append(boton(estados[a.estado], () => {
      a.estado = (a.estado + 1) % 3;
      guardar('aprender', aprender);
      pintar();
    }, 'chip'), borrar(aprender, i, 'aprender'));
    $('#listaAprender').append(li);
  });

  $('#resTareas').textContent = tareas.filter(t => !t.hecho).length;
}

function alEnviar(id, accion) {
  $(id).onsubmit = e => {
    e.preventDefault();
    accion(Object.fromEntries(new FormData(e.target)));
    e.target.reset();
  };
}
alEnviar('#formTarea', d => { tareas.push({ texto: d.texto, hecho: false }); guardar('tareas', tareas); pintar(); });
alEnviar('#formAprender', d => { aprender.push({ ...d, estado: 0 }); guardar('aprender', aprender); pintar(); });

// ---------- Horario del día ----------
let diaPintado = '';
function pintarHorario() {
  const dia = new Date().toLocaleDateString('es-CO', { weekday: 'long' });
  if (dia === diaPintado) return;
  diaPintado = dia;
  $('#tituloHorario').textContent = `Horario del ${dia}`;
  $('#listaHorario').replaceChildren(...(horarioPorDia[dia] || []).map(([hora, texto]) => fila(texto, hora)));
}

// ---------- Pomodoro ----------
let bloques = leer('bloques', [{ nombre: 'Estudio', estudio: 25, descanso: 5 }]);
let actual = 0, fase = 'estudio', restante = 0, fin = 0, idPomo = null;

function conteoHoy() {
  const c = leer('conteo', null);
  return c && c.dia === hoy() ? c : { dia: hoy(), bloques: 0, minutos: 0 };
}
const duracion = () => bloques[actual] ? bloques[actual][fase] * 60 : 0;

function pintarPomo() {
  const b = bloques[actual];
  $('#tiempoPomo').textContent = mmss(restante);
  $('#anillo').style.setProperty('--p', duracion() ? 100 - restante / duracion() * 100 : 0);
  $('#bloqueActual').textContent = b ? `${b.nombre} · ${fase}` : 'Sin bloque';
  $('#pomoIniciar').textContent = idPomo ? 'Pausar' : 'Iniciar';
  document.title = idPomo ? `${mmss(restante)} · ${b.nombre}` : 'Mi espacio';
  const c = conteoHoy();
  $('#resBloques').textContent = c.bloques;
  $('#resMinutos').textContent = c.minutos;
}
function pausarPomo() { clearInterval(idPomo); idPomo = null; }
function preparar(i, f = 'estudio') {
  pausarPomo();
  actual = i;
  fase = f;
  restante = duracion();
  pintarPomo();
  pintarBloques();
}
function siguienteFase(completada) {
  const b = bloques[actual];
  if (!b) return;
  if (fase === 'estudio') {
    if (completada) {
      const c = conteoHoy();
      c.bloques++;
      c.minutos += b.estudio;
      guardar('conteo', c);
    }
    if (b.descanso > 0) return preparar(actual, 'descanso');
  }
  preparar((actual + 1) % bloques.length);
}
function tickPomo() {
  restante = Math.max(0, Math.round((fin - Date.now()) / 1000));
  if (restante === 0) {
    const mensaje = fase === 'estudio' ? '¡Bloque terminado! Descansa.' : 'Fin del descanso.';
    alarma(4);
    avisar(mensaje);
    siguienteFase(true);
  } else pintarPomo();
}
$('#pomoIniciar').onclick = () => {
  activarAudio();
  if (idPomo) pausarPomo();
  else if (restante > 0) {
    fin = Date.now() + restante * 1000;
    idPomo = setInterval(tickPomo, 250);
  }
  pintarPomo();
};
$('#pomoReiniciar').onclick = () => preparar(actual, fase);
$('#pomoSaltar').onclick = () => siguienteFase(false);

function pintarBloques() {
  $('#listaBloques').replaceChildren();
  bloques.forEach((b, i) => {
    const li = fila(b.nombre, `${b.estudio} min estudio · ${b.descanso} min descanso`);
    li.classList.toggle('elegido', i === actual);
    li.append(boton('Usar', () => preparar(i), 'chip'), boton('✕', () => {
      bloques.splice(i, 1);
      guardar('bloques', bloques);
      if (i === actual) preparar(0);
      else { if (i < actual) actual--; pintarBloques(); }
    }));
    $('#listaBloques').append(li);
  });
}
alEnviar('#formBloque', d => {
  bloques.push({ nombre: d.nombre, estudio: Number(d.estudio), descanso: Number(d.descanso) });
  guardar('bloques', bloques);
  if (bloques.length === 1) preparar(0); else pintarBloques();
});

// ---------- Ejercicio ----------
ejercicios.forEach(e => $('#listaRutina').append(fila(e.nombre, `${e.seg} segundos`)));

let paso = 0, ejRestante = 0, ejFin = 0, idEj = null;
function pausarEj() { clearInterval(idEj); idEj = null; $('#ejPausa').textContent = 'Continuar'; }
function seguirEj() {
  clearInterval(idEj);
  ejFin = Date.now() + ejRestante * 1000;
  idEj = setInterval(tickEj, 250);
  $('#ejPausa').textContent = 'Pausar';
}
function pintarEj() {
  $('#ejTiempo').textContent = mmss(ejRestante);
  $('#ejBarra').style.width = 100 - ejRestante / rutina[paso].seg * 100 + '%';
}
function mostrar(i) {
  paso = i;
  const e = rutina[i];
  ejRestante = e.seg;
  $('#ejPaso').textContent = `${i + 1} de ${rutina.length}`;
  $('#ejNombre').textContent = e.nombre;
  $('#ejDesc').textContent = e.desc;
  $('#ejDibujo').hidden = true;
  const img = $('#ejImg');
  img.hidden = false;
  img.alt = e.nombre;
  img.onerror = () => { img.onerror = null; img.src = dibujo(e.poses); };
  img.src = e.img;
  pintarEj();
  seguirEj();
}
function salirEj() {
  pausarEj();
  $('#guia').hidden = true;
  $('#resumenRutina').hidden = false;
  $('#progreso').hidden = false;
}
function siguienteEj() {
  if (paso + 1 < rutina.length) return mostrar(paso + 1);
  salirEj();
  avisar('¡Rutina completa! Muy bien.');
}
function tickEj() {
  ejRestante = Math.max(0, Math.round((ejFin - Date.now()) / 1000));
  pintarEj();
  if (ejRestante === 0) siguienteEj(); // sin sonido, para no despertar a nadie
}
$('#empezar').onclick = () => {
  $('#resumenRutina').hidden = true;
  $('#progreso').hidden = true;
  $('#guia').hidden = false;
  mostrar(0);
};
$('#ejPausa').onclick = () => idEj ? pausarEj() : seguirEj();
$('#ejSaltar').onclick = siguienteEj;
$('#ejSalir').onclick = salirEj;

// ---------- Fotos de progreso ----------
// Se guardan en IndexedDB: solo en este navegador, no se suben a internet
const base = new Promise((ok, mal) => {
  const r = indexedDB.open('calma_fotos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('fotos', { keyPath: 'id', autoIncrement: true });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => mal(r.error);
});
async function fotos(modo, accion) {
  const db = await base;
  return new Promise((ok, mal) => {
    const t = db.transaction('fotos', modo);
    const r = accion(t.objectStore('fotos'));
    t.oncomplete = () => ok(r.result);
    t.onabort = () => mal(t.error);
  });
}
async function pintarGaleria() {
  const lista = await fotos('readonly', s => s.getAll());
  $('#galeria').replaceChildren(...lista.reverse().map(f => {
    const fig = document.createElement('figure');
    const img = document.createElement('img');
    img.src = f.datos;
    img.alt = `Progreso del ${f.fecha}`;
    img.onclick = () => { $('#visor img').src = f.datos; $('#visor').showModal(); };
    const pie = document.createElement('figcaption');
    pie.textContent = f.nota ? `${f.fecha} · ${f.nota}` : f.fecha;
    fig.append(img, pie, boton('Borrar', async () => {
      if (!confirm('¿Borrar esta foto?')) return;
      await fotos('readwrite', s => s.delete(f.id));
      pintarGaleria();
    }));
    return fig;
  }));
}
async function reducir(archivo) {
  const img = await createImageBitmap(archivo);
  const escala = Math.min(1, 1200 / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = img.width * escala;
  c.height = img.height * escala;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.85);
}
$('#formProgreso').onsubmit = async e => {
  e.preventDefault();
  const form = e.target;
  try {
    const datos = await reducir(form.foto.files[0]);
    const fecha = new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
    const nota = form.nota.value;
    await fotos('readwrite', s => s.add({ datos, fecha, nota }));
    form.reset();
    await pintarGaleria();
    avisar('Foto guardada');
  } catch {
    avisar('No se pudo guardar la foto');
  }
};
pintarGaleria().catch(() => avisar('No se pudieron cargar las fotos'));

// ---------- Inicio ----------
pintar();
preparar(0);
reloj();
pintarHorario();
setInterval(() => { reloj(); pintarHorario(); if (!idPomo) pintarPomo(); }, 1000);