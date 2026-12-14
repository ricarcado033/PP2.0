'use strict';
/* =====================================================================
   CONFIGURACIÓN (edita aquí)
   ===================================================================== */
const CONFIG = {
  TIMEZONE: 'America/La_Paz',
  MUSIC_URL: '',               // Ej: 'audio/navidad.mp3'. Vacío = melodía suave generada en el navegador.
  DEV_SIMULATED_DATE: null,    // SOLO PRUEBAS. Ej: '2026-12-05T10:00:00'. Dejar en null en producción.
  KEYS: { progress: 'adviento.progreso.v1', prefs: 'adviento.prefs.v1' }
};

/* =====================================================================
   DATOS DE LAS SORPRESAS (edita libremente; no toques la lógica)
   Campos: e (emoji), t (título), d (descripción), type, text (contenido; \n = salto),
   answer (acertijos), url (canciones/videos, solo http/https), options+correct (preguntas)
   ===================================================================== */
const SURPRISES = [
  { e:'😸', t:'Comienza el show de la maravilla mi nubecita', d:'Esta fue una idea que se me ocurrio, espero que salga bien', type:'El comienzo', text:'Hoy es la primera sorpresa que recibiras mi mujercita, asi que la primera sopresa es esta idea y todo este proyecto que se me ocurrio hacer para ti, por que eres muy importante para mi y me gusta hacerte sentir como una niña chiquita' },
  { e:'🎊', t:'Uyyy 2 de diciembre 🤭', d:'Lo sorprendente', type:'frase', text:'"Lo sorprendente es como te veo, como nos amamos, como nos cuidamos, siemrpe preocupados el uno por el otro, siempre al pendientes sin importar que, te amo mi nubecita bonita, te amo muchisimo y se que hoy sera o fue un dia muy bonito y especial, por que los dos nos encargamos de convertir cada 2 de mes en un dia sin comparacion, te amo mi nubecita y espero que hayas disfrutado las hamburguesitas que te llevare, asi que si todo salio bien ya debiste comer las hamburguesitas ayer primero de diciembre 🤭"' },
  { e:'🎀', t:'', d:'Una explicaion', type:'Informativo', text:'Talvez te preguntaras, que es todo esto¿?, como mi chico se le ocurren todas estas cosas¿?, por que todo esto tan bonito¿?. La respuesta es mas facil de lo que crees, simplemente tu chico te valora un monton y siempre procura que nuestra relacion sea diferente a las demas y se esfuerza un monton para hacer eso, ya sea con cosas pequeñas o detalles como estos, pero lo importante es que el no quiere que seas una mas del monton, el quiere que tu seas y te sientas unica y exclusiva siempre, por que todo esto te lo hace tu niño bonito titatito y un vic mas de metiche 🤭😸' },
  { e:'💌', t:'Reto: Una cartita', d:'Vinito', type:'reto', text:'Escribe una carta y déjala en algun lugar donde yo no la pueda encontrar facilmente, me aviass cuadno la logres colocar y si la encuentro antes de que me avises o mientras la estas escondiendo Pierdes 🤭' },
  { e:'🎅', t:'Una adivinanza ', d:'Curiosidad', type:'curiosidad', text:'Soy jugueton y son muy grandote, solo me viste una vez pero bien me conoces, el nombre que tengo es un nombre muy bueno, ¿Quien soy??? jsjsjsjsj' },
  { e:'🎶', t:'Una cancioncita', d:'Una cancioncita para ti', type:'cancion', text:'Por que no hay otra persona en la que piense cuando empieza a sonar esta cancion, eres tu y solo tu la flaca de mi corazon.', url:'https://open.spotify.com/intl-es/track/2LsbizbOeNa4x6qsi2jAMb?si=50e78003d54e4860', link:'Esta cancion eres tu' },
  { e:'🍪', t:'Galletitas de jengibre', d:'Recetita navideña para que hagamos juntitos', type:'receta', text:'300 g de harina\n100 g de mantequilla\n80 g de azúcar morena\n1 huevo y 2 cdas. de miel\n1 cda. de jengibre y 1 cdita. de canela\nLo mezclamos, lo estiramos y le daremos formita de lo que nostros querramos y horneamos 10 min a 180 °C.' },
  { e:'❓', t:'¿pregunta de matematica?', d:'Pregunta interactiva', type:'pregunta', text:'¿Si tengo 3 rafitas y 2 vics pero upechiño se roba 1 rafita y medio, cuanto te amo🤭?', options:['Infinitos de infinitos te amooo','Demasiado','Mucho'], correct:0 }, 
  { e:'🕯️', t:'Una vela...', d:'Reflexión', type:'reflexion', text:'Una vela no pierde luz al encender otra. Esta es una notita reflexiva por que me parece bonito eso de que una vela no pierde luz al encender otra y incluso en ese momento la luz se vuelve mas fuerte, es como nosotros que siempre nos apoyamos de una o de otra manera, siempre haciendo que brillemos mas y mas. Te amo mi velita que ilumina mis dias y mis noches🤭' },
  { e:'😶‍🌫️', t:'Encuentra al Vic', d:'Mini juego', type:'juego', text:'Una Vic se escondió en uno de estos regalos. jsjsjsjsjs' },
  { e:'🎟️', t:'Cupón de abrazo', d:'Regalo simbólico ', type:'cupon', text:'VALE POR: un abrazo largo y una taza de chocolate caliente.\nCanjeable: cuando quieras, sin fecha de caducidad.' },
  { e:'❄️', t:'Copos de papel', d:'Actividad para hacer juntitos', type:'actividad', text:'Doblamos una hoja en seis, recortamos formas y tendremos nuestros propios copos de nieve. Cada uno es único, igual que tú. Te Amo' },
  { e:'🎬', t:'Maratón navideña', d:'Pedicula', type:'Pediculita', text:'Hoy toca ver algo navideño con una mantita. Aquí tengo una idea para empezar espero que te guste mi princesita te amo.', url:'https://www.youtube.com/watch?v=4nXRb-1-n60&list=PLzbvX1Dg7igqkDmeD1ol9yCh2KD98McNe', link:'Buscar Pelicula' },
  { e:'☃️', t:'Adivinanza', d:'Adivinanza', type:'acertijo', text:'Es un niño muy tierno, solo tu lo podrias querer tal y como es, aunque lo apodaban basura el vale mucho, Quien es?🤭.', answer:'Un frankywin 🐶' },
  { e:'📝', t:'Un mensajito bonito', d:'Para mi pincesita', type:'mensaje', text:'Ohhhh po dios cada dia se acerca la navidad, y ya todo empieza a sonar a musiquita navideña y peliculitas de navidad yujuuuu🎊, te queria recordad que nuestras pijamitas ya estan por cumplir un año 🤭 como que va siendo hora de darles una actualizada.' },
  { e:'🌺', t:'La flor de Nochebuena', d:'Curiosidad navideña', type:'curiosidad', text:'La flor de Pascua o Nochebuena es originaria de México y se asocia con la Navidad desde hace siglos.' },
  { e:'📞', t:'Una llamada', d:'Reto', type:'reto', text:'Sin importar lo que yo este haciendo, sea la hora que sea cuando estes viendo esto me tienes que llamar. Y si tenemos tiempo nos hablamos con muuuucho amor como siempre, Te amooooo.' },
  { e:'☕', t:'Chocolatecito caliente', d:'Receta navideña para que hagamos juntitos', type:'receta', text:'500 ml de leche\n100 g de chocolate ese de barra \nun rollito de canela o tambien canela en polvo \nUnos cuatnos besitos \nCalientamos la leche con la canela, añadimos el chocolate picado y batimos hasta que se vaya derritiendo, y lo disfrutamos juntitoooos🎊😻.' },
  { e:'🦌', t:'Los renos de Santa', d:'Pregunta interactiva', type:'pregunta', text:'Sin contar a Rudolph, ¿cuántos renos tiran del trineo en el poema clásico?', options:['6','8','10'], correct:1 },
  { e:'🌟', t:'Frase de gratitud', d:'Frase inspiradora', type:'frase', text:'"Da gracias por lo que tienes y tendrás más. Si te concentras en lo que no tienes, nunca tendrás suficiente."' },
  { e:'🔔', t:'Cascabeles', d:'Una canción para escuchar', type:'cancion', text:'Sube el volumen y canta aunque desafines. ¡Eso es parte de la magia!', url:'https://www.youtube.com/results?search_query=jingle+bells', link:'Escuchar canción' },
  { e:'🙏', t:'Lista de gratitud', d:'Actividad', type:'actividad', text:'Escribe tres cosas buenas que te pasaron este año y compártelas en la cena de Nochebuena.' },
  { e:'🎅', t:'Acertijo del visitante', d:'Acertijo', type:'acertijo', text:'Entro sin llamar, bajo por donde sale el humo, dejo regalos y nadie me ve llegar. ¿Quién soy?', answer:'Papá Noel 🎅' },
  { e:'🎁', t:'¡Es Nochebuena!', d:'El último regalo', type:'mensaje', text:'Llegaste hasta aquí. Mañana es Navidad: que tu mesa esté llena de cariño y tu corazón de gratitud. ¡Feliz Navidad!' }
];

/* =====================================================================
   ESTADO Y UTILIDADES
   ===================================================================== */
const $ = id => document.getElementById(id);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = { progress: null, prefs: null, lastAdvent: -1, busy: false, storageWarned: false };
let lastFocus = null;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function button(text, cls, onClick) {
  const b = el('button', 'btn ' + (cls || ''), text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}
function safeUrl(u) {
  try { const x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : null; }
  catch { return null; }
}
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove('show'), 4500);
}

/* =====================================================================
   FECHAS (America/La_Paz) — toda la disponibilidad sale de estas funciones
   ===================================================================== */
function getCurrentDateInLaPaz() {
  const sim = CONFIG.DEV_SIMULATED_DATE &&
    /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d)(?::(\d\d))?)?$/.exec(CONFIG.DEV_SIMULATED_DATE);
  if (sim) return { year:+sim[1], month:+sim[2], day:+sim[3], hour:+(sim[4]||0), minute:+(sim[5]||0), second:+(sim[6]||0) };
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: CONFIG.TIMEZONE, hourCycle:'h23',
    year:'numeric', month:'numeric', day:'numeric', hour:'numeric', minute:'numeric', second:'numeric' }).formatToParts(new Date());
  const g = type => Number(parts.find(p => p.type === type).value);
  return { year:g('year'), month:g('month'), day:g('day'), hour:g('hour') % 24, minute:g('minute'), second:g('second') };
}
// Año de la campaña: de enero a marzo se muestra el calendario del diciembre anterior (modo recuerdo).
function getCampaignYear(n = getCurrentDateInLaPaz()) { return n.month <= 3 ? n.year - 1 : n.year; }
// Número de puertas disponibles hoy (0 = antes de Adviento; 24 = todo desbloqueado).
function getCurrentAdventDay(n = getCurrentDateInLaPaz()) {
  if (n.month === 12) return Math.min(n.day, 24);
  return n.month <= 3 ? 24 : 0;
}
function isValidDay(d) { return Number.isInteger(d) && d >= 1 && d <= 24; }
function isDayAvailable(day) { return isValidDay(day) && day <= getCurrentAdventDay(); }

/* =====================================================================
   PERSISTENCIA (progreso y preferencias en claves separadas)
   ===================================================================== */
function freshProgress() { return { year: getCampaignYear(), opened: {}, lastAccess: null, welcomed: false }; }
function readJSON(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
  catch { return null; }
}
function loadProgress() {
  const data = readJSON(CONFIG.KEYS.progress), p = freshProgress();
  if (!data || typeof data !== 'object' || data.year !== p.year || typeof data.opened !== 'object' || !data.opened) return p;
  for (const [k, v] of Object.entries(data.opened)) {
    const day = Number(k);
    // Los datos guardados nunca pueden desbloquear días futuros.
    if (isDayAvailable(day) && Number.isFinite(v)) p.opened[day] = v;
  }
  p.lastAccess = typeof data.lastAccess === 'string' ? data.lastAccess : null;
  p.welcomed = data.welcomed === true;
  return p;
}
function saveProgress() {
  try { localStorage.setItem(CONFIG.KEYS.progress, JSON.stringify(state.progress)); }
  catch { if (!state.storageWarned) { state.storageWarned = true; toast('No se pudo guardar tu progreso en este navegador.'); } }
}
function loadPrefs() {
  const d = readJSON(CONFIG.KEYS.prefs) || {};
  return { music: d.music === true, sfx: d.sfx !== false, snow: typeof d.snow === 'boolean' ? d.snow : !reduced,
    volume: Number.isFinite(d.volume) ? Math.min(1, Math.max(0, d.volume)) : 0.5 };
}
function savePrefs() { try { localStorage.setItem(CONFIG.KEYS.prefs, JSON.stringify(state.prefs)); } catch { /* sin almacenamiento */ } }
const openedCount = () => Object.keys(state.progress.opened).length;

/* =====================================================================
   RENDER DEL CALENDARIO
   ===================================================================== */
function renderCalendar() {
  const ol = $('calendar');
  ol.textContent = '';
  for (let day = 1; day <= 24; day++) {
    const li = el('li');
    const b = el('button', 'door v' + (day % 4));
    b.type = 'button';
    b.dataset.day = day;
    b.append(el('span', 'inside', SURPRISES[day - 1].e));
    const flap = el('span', 'flap');
    flap.append(el('span', 'num', day), el('span', 'mark'));
    b.append(flap);
    li.append(b);
    ol.append(li);
  }
}
function updateDoorStates() {
  const advent = getCurrentAdventDay();
  document.querySelectorAll('.door').forEach(b => {
    const day = Number(b.dataset.day), avail = isDayAvailable(day), opened = !!state.progress.opened[day];
    b.classList.toggle('is-locked', !avail);
    b.classList.toggle('is-available', avail && !opened);
    b.classList.toggle('is-opened', avail && opened);
    b.classList.toggle('today', avail && !opened && day === advent && advent < 25 && getCurrentDateInLaPaz().month === 12);
    b.classList.remove('opening');
    b.setAttribute('aria-disabled', avail ? 'false' : 'true');
    b.querySelector('.mark').textContent = !avail ? '🔒' : '';
    b.setAttribute('aria-label', `Día ${day}: ` + (!avail ? `bloqueado hasta el ${day} de diciembre` : opened ? 'ya descubierto, tocar para volver a verlo' : 'disponible, tocar para abrir'));
  });
}
function updateProgress() {
  const n = openedCount(), unlocked = getCurrentAdventDay(), pending = Math.max(0, unlocked - n);
  $('progressText').textContent = `Has descubierto ${n} de 24 sorpresas`;
  $('barFill').style.width = (n / 24 * 100) + '%';
  $('bar').setAttribute('aria-valuenow', n);
  const last = state.progress.lastAccess ? new Date(state.progress.lastAccess).toLocaleString('es-BO', { timeZone: CONFIG.TIMEZONE, dateStyle:'medium', timeStyle:'short' }) : 'primera visita';
  $('progressDetail').textContent = `${Math.round(n / 24 * 100)}% de Vic completado · Desbloqueadas por fecha: ${unlocked} · Pendientes por abrir: ${pending} · Último acceso: ${last}`;
}
function showDailyMessage() {
  const n = getCurrentDateInLaPaz(), adv = getCurrentAdventDay();
  let msg;
  if (n.month === 12 && n.day >= 25) msg = '🎁 La Navidad ya llegó. Revive tus sorpresas favoritas.';
  else if (adv === 0) msg = '🌲 El Adviento aún no empieza. ¡Prepárate: la puerta 1 se abre el 1 de diciembre!';
  else if (n.month !== 12) msg = '📖 El Adviento pasó, pero tus sorpresas te esperan como recuerdo.';
  else if (state.progress.opened[adv]) msg = `✅ Hoy es ${adv} de diciembre y ya descubriste su sorpresa. ¡Vuelve mañana!`;
  else if (adv === 24) msg = '🎄 ¡Es Nochebuena! La última puerta guarda un regalo muy especial.';
  else msg = `✨ Hoy es ${adv} de diciembre: ¡abre la puerta ${adv} y descubre tu sorpresa!`;
  $('dailyMsg').textContent = msg;
}
function updateCountdown() {
  const n = getCurrentDateInLaPaz();
  $('today').textContent = new Date(Date.UTC(n.year, n.month - 1, n.day, 12)).toLocaleDateString('es-BO', { timeZone:'UTC', dateStyle:'full' });
  const adv = getCurrentAdventDay();
  if (adv !== state.lastAdvent) { state.lastAdvent = adv; updateDoorStates(); updateProgress(); showDailyMessage(); }
  const isXmas = n.month === 12 && n.day >= 25, memory = n.month <= 3;
  $('xmas').hidden = !isXmas;
  $('countdown').hidden = isXmas || memory;
  if (isXmas || memory) return;
  const diff = Math.max(0, Date.UTC(getCampaignYear(n), 11, 25) - Date.UTC(n.year, n.month - 1, n.day, n.hour, n.minute, n.second));
  const s = Math.floor(diff / 1000);
  $('cdD').textContent = Math.floor(s / 86400);
  $('cdH').textContent = Math.floor(s % 86400 / 3600);
  $('cdM').textContent = Math.floor(s % 3600 / 60);
  $('cdS').textContent = s % 60;
}

/* =====================================================================
   MODALES
   ===================================================================== */
function openModal(nodes, lock = false) {
  const m = $('modal');
  if (!m.open) lastFocus = document.activeElement;
  $('mBody').replaceChildren(...nodes);
  m.dataset.lock = lock ? '1' : '';
  if (!m.open) m.showModal();
  m.scrollTop = 0;
}
function closeModal() { const m = $('modal'); if (m.open) m.close(); }
function closeBtn(text = 'Volver al calendario') { const b = button(text, 'close', closeModal); return b; }
function reveal(node, i) { node.classList.add('reveal'); node.style.setProperty('--i', i); return node; }

function buildContent(s) {
  const out = [];
  if (s.type === 'receta' || s.type === 'cupon') {
    const ul = el('ul'); s.text.split('\n').forEach(l => ul.append(el('li', '', l))); out.push(ul);
  } else s.text.split('\n').forEach(l => out.push(el('p', '', l)));
  if (s.answer) {
    const ans = el('p', 'ok', s.answer); ans.hidden = true;
    out.push(button('Ver respuesta', '', e => { ans.hidden = false; e.currentTarget.hidden = true; }), ans);
  }
  if (s.options) {
    const box = el('div', 'opts'), fb = el('p', '');
    fb.setAttribute('aria-live', 'polite');
    s.options.forEach((o, i) => box.append(button(o, '', () => {
      const good = i === s.correct;
      fb.className = good ? 'ok' : 'ko';
      fb.textContent = good ? '¡Correcto! 🎉' : `Pero po que tan poquito si yo te amo ☹️: ${s.options[s.correct]}.`;
    })));
    out.push(box, fb);
  }
  if (s.type === 'juego') {
    const star = Math.floor(Math.random() * 9), fb = el('p', ''), grid = el('div', 'grid9'); let tries = 0;
    for (let i = 0; i < 9; i++) {
      const b = button('🎁', '', () => {
        if (b.disabled) return;
        tries++; b.disabled = true;
        b.textContent = i === star ? '😸' : '💨';
        if (i === star) { fb.className = 'ok'; fb.textContent = `¡Encontraste al Vic en ${tries} intentos!`; grid.querySelectorAll('button').forEach(x => x.disabled = true); sfx('discover'); }
      });
      b.setAttribute('aria-label', `Regalo ${i + 1}`); grid.append(b);
    }
    fb.setAttribute('aria-live', 'polite'); out.push(grid, fb);
  }
  const url = s.url && safeUrl(s.url);
  if (url) { const a = el('a', '', (s.link || 'Abrir enlace') + ' ↗'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; out.push(el('p')); out[out.length - 1].append(a); }
  return out;
}
function showSurprise(day, first) {
  const s = SURPRISES[day - 1];
  const title = el('h2', '', s.t);
  const nodes = [closeBtn(''), el('div', 'big', s.e), reveal(el('span', 'tag', `Día ${day} · ${s.type}`), 0), title, reveal(el('p', '', s.d), 1)];
  buildContent(s).forEach((n, i) => nodes.push(reveal(n, 2 + i)));
  if (openedCount() === 24 && first) nodes.push(reveal(el('p', 'ok', '🎉 ¡Descubriste las 24 sorpresas! Feliz Navidad: lo mejor de este calendario eres tú y quienes te rodean. 🎄'), 6));
  nodes.push(reveal(button('Volver al calendario', '', closeModal), 7));
  openModal(nodes);
  title.tabIndex = -1; title.focus({ preventScroll: true });
  $('modal').setAttribute('aria-label', `Sorpresa del día ${day}: ${s.t}`);
  if (first) sfx('discover');
}
function showWelcome() {
  const n = getCurrentDateInLaPaz(), adv = getCurrentAdventDay();
  const txt = adv === 0 ? 'El Adviento empieza el 1 de diciembre. Vuelve entonces para abrir la primera puerta.' :
    n.month === 12 ? `Hoy es ${adv} de diciembre: puedes abrir las puertas del 1 al ${adv}.` : 'Puedes revivir todas las sorpresas.';
  openModal([closeBtn(''), el('div', 'big', '🎅'), el('h2', '', '¡Bienvenido a tu Calendario de Adviento!'),
    el('p', '', 'Cada día se abre una nueva sorpresa. Los días futuros permanecen cerrados hasta su fecha.'), el('p', 'ok', txt),
    button('Empezar', '', closeModal)]);
  state.progress.welcomed = true; saveProgress();
}
function showHistory() {
  const keys = Object.keys(state.progress.opened).map(Number).sort((a, b) => a - b);
  const nodes = [closeBtn('Volver al calendario'), el('h2', '', 'Mis sorpresas'), el('p', '', `${keys.length} de 24 descubiertas`)];
  if (!keys.length) nodes.push(el('p', '', 'Aún no has abierto ninguna puerta. ¡Empieza hoy!'));
  const list = el('div', 'hist');
  keys.forEach(d => list.append(button(`${SURPRISES[d - 1].e}  Día ${d}: ${SURPRISES[d - 1].t}`, '', () => openDay(d))));
  nodes.push(list);
  openModal(nodes);
}

/* =====================================================================
   APERTURA DE PUERTAS (la fecha se vuelve a comprobar en cada intento)
   ===================================================================== */
function lockedFeedback(day) {
  const b = document.querySelector(`.door[data-day="${day}"]`);
  if (b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
  sfx('locked');
  toast(`¡Todavía es pronto! Esta sorpresa estará disponible el día ${day} de diciembre.`);
}
function openDay(day) {
  day = Number(day);
  if (!isValidDay(day) || state.busy) return;
  if (!isDayAvailable(day)) return lockedFeedback(day);
  const first = !state.progress.opened[day], b = document.querySelector(`.door[data-day="${day}"]`);
  const finish = () => {
    state.busy = false;
    if (!isDayAvailable(day)) { updateDoorStates(); return lockedFeedback(day); }   // nueva comprobación antes de guardar
    if (first) { state.progress.opened[day] = Date.now(); saveProgress(); }
    updateDoorStates(); updateProgress(); showDailyMessage();
    showSurprise(day, first);
    if (first && openedCount() === 24) { sfx('complete'); celebrate(); }
  };
  if (!first || reduced) return finish();
  state.busy = true;
  b.classList.add('opening'); sfx('open'); burst(b);
  setTimeout(finish, 650);
}
function resetProgress() {
  openModal([el('div', 'big', '⚠️'), el('h2', '', '¿Borrar todo el progreso?'),
    el('p', '', 'Se olvidarán las sorpresas que ya abriste. Esta acción no se puede deshacer.'),
    button('Sí, borrar mi progreso', 'danger', () => {
      try { localStorage.removeItem(CONFIG.KEYS.progress); } catch { /* ignorar */ }
      state.progress = freshProgress(); state.progress.welcomed = true;
      state.lastAdvent = -1; updateCountdown(); closeModal(); toast('Progreso reiniciado.');
    }), button('Cancelar', '', closeModal)], true);
}

/* =====================================================================
   EFECTOS VISUALES
   ===================================================================== */
function burst(target) {
  if (reduced) return;
  const r = target.getBoundingClientRect(), fx = $('fx');
  for (let i = 0; i < 14; i++) {
    const s = el('span', 'spark', ['✦', '✧', '❄', '★'][i % 4]), a = i / 14 * Math.PI * 2, d = 50 + Math.random() * 60;
    s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    fx.append(s); setTimeout(() => s.remove(), 1000);
  }
}
function celebrate() {
  if (reduced) return;
  const fx = $('fx');
  for (let i = 0; i < 50; i++) {
    const c = el('span', 'confetti', ['🎉', '⭐', '❄️', '🎁', '🔔'][i % 5]);
    c.style.left = Math.random() * 100 + 'vw'; c.style.animationDelay = Math.random() * 1.5 + 's';
    c.style.fontSize = 16 + Math.random() * 16 + 'px';
    fx.append(c); setTimeout(() => c.remove(), 5500);
  }
}
const snow = { cv: $('snow'), flakes: [], on: false, raf: 0 };
function initSnow() {
  const cv = snow.cv, ctx = cv.getContext('2d');
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  const N = Math.min(80, Math.floor(innerWidth / 14));
  snow.flakes = Array.from({ length: N }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: 1 + Math.random() * 3, v: .4 + Math.random() * 1.1, o: .3 + Math.random() * .6, p: Math.random() * 6 }));
  snow.step = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const f of snow.flakes) {
      f.y += f.v; f.p += .02; f.x += Math.sin(f.p) * .5;
      if (f.y > cv.height + 5) { f.y = -5; f.x = Math.random() * cv.width; }
      ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = '#fff'; ctx.fill();
    }
    snow.raf = requestAnimationFrame(snow.step);
  };
  snow.clear = () => ctx.clearRect(0, 0, cv.width, cv.height);
}
function toggleSnow(force) {
  state.prefs.snow = typeof force === 'boolean' ? force : !state.prefs.snow;
  cancelAnimationFrame(snow.raf);
  if (state.prefs.snow) snow.step(); else snow.clear();
  if ($('snowBtn')) $('snowBtn').setAttribute('aria-pressed', state.prefs.snow);
  if (typeof force !== 'boolean') savePrefs();
}

/* =====================================================================
   AUDIO (música y efectos independientes; compatible con móviles)
   ===================================================================== */
let audioCtx = null, musicGain = null, musicTimer = 0, musicEl = null, noteIdx = 0;
const MELODY = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 523.25];

function ac() {
  if (!audioCtx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    audioCtx = new C();
    musicGain = audioCtx.createGain();
    musicGain.gain.value = state.prefs.volume * 0.5;
    musicGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}
function tone(freq, t0, dur, vol, type = 'sine', dest) {
  const c = audioCtx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + .02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || c.destination); o.start(t0); o.stop(t0 + dur + .05);
}
function sfx(name) {
  if (!state.prefs.sfx || !ac()) return;
  const t = audioCtx.currentTime;
  const seq = { open: [[660, 0, .3], [880, .1, .4]], discover: [[523, 0, .4], [659, .12, .4], [784, .24, .4], [1047, .36, .6]],
    locked: [[130, 0, .25, 'sawtooth'], [110, .15, .3, 'sawtooth']], complete: [[523, 0, .5], [659, .15, .5], [784, .3, .5], [1047, .45, .5], [1319, .6, .9]] }[name] || [];
  seq.forEach(([f, d, l, ty]) => tone(f, t + d, l, name === 'locked' ? .08 : .15, ty));
}
function playNextNote() {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const f = MELODY[noteIdx++ % MELODY.length];
  tone(f, audioCtx.currentTime, 1.8, .35, 'sine', musicGain);
  if (noteIdx % 4 === 1) tone(f / 2, audioCtx.currentTime, 2.4, .2, 'triangle', musicGain);
}
function startMusic() {
  if (CONFIG.MUSIC_URL) {
    const url = safeUrl(new URL(CONFIG.MUSIC_URL, location.href).href);
    if (!url) return;
    if (!musicEl) { musicEl = new Audio(url); musicEl.loop = true; }
    musicEl.volume = state.prefs.volume;
    musicEl.play().catch(() => toast('No se pudo reproducir la música. Revisa MUSIC_URL en script.js.'));
    return;
  }
  const ctx = ac();
  if (!ctx || musicTimer) return;

  musicGain.gain.setValueAtTime(state.prefs.volume * 0.5, ctx.currentTime);

  const launch = () => {
    if (!state.prefs.music || musicTimer) return;
    playNextNote();
    musicTimer = setInterval(playNextNote, 650);
  };

  if (ctx.state === 'suspended') {
    ctx.resume().then(launch).catch(() => {});
  } else {
    launch();
  }
}
function stopMusic() { clearInterval(musicTimer); musicTimer = 0; if (musicEl) musicEl.pause(); }
function toggleMusic() {
  state.prefs.music = !state.prefs.music;
  if ($('musicBtn')) $('musicBtn').setAttribute('aria-pressed', state.prefs.music);
  state.prefs.music ? startMusic() : stopMusic();
  savePrefs();
}
function toggleSounds() {
  state.prefs.sfx = !state.prefs.sfx;
  if ($('sfxBtn')) $('sfxBtn').setAttribute('aria-pressed', state.prefs.sfx);
  savePrefs(); sfx('open');
}
function setVolume(v) {
  state.prefs.volume = Math.min(1, Math.max(0, v));
  if (musicGain) musicGain.gain.value = state.prefs.volume * .5;
  if (musicEl) musicEl.volume = state.prefs.volume;
  savePrefs();
}

/* =====================================================================
   INICIO
   ===================================================================== */
function init() {
  state.prefs = loadPrefs();
  state.progress = loadProgress();
  renderCalendar(); initSnow(); updateCountdown();
  state.progress.lastAccess = new Date().toISOString(); saveProgress();

  $('calendar').addEventListener('click', e => { const b = e.target.closest('.door'); if (b) openDay(b.dataset.day); });
  if ($('musicBtn')) $('musicBtn').addEventListener('click', toggleMusic);
  if ($('sfxBtn')) $('sfxBtn').addEventListener('click', toggleSounds);
  if ($('snowBtn')) $('snowBtn').addEventListener('click', () => toggleSnow());
  if ($('historyBtn')) $('historyBtn').addEventListener('click', showHistory);
  if ($('resetBtn')) $('resetBtn').addEventListener('click', resetProgress);
  if ($('volume')) {
    $('volume').value = state.prefs.volume;
    $('volume').addEventListener('input', e => setVolume(Number(e.target.value)));
  }

  $('modal').addEventListener('click', e => { if (e.target === $('modal') && !$('modal').dataset.lock) closeModal(); });
  $('modal').addEventListener('close', () => { $('modal').dataset.lock = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  // Inicia apagado al cargar para cumplir las reglas de audio en celulares
  state.prefs.music = false;
  if ($('musicBtn')) $('musicBtn').setAttribute('aria-pressed', 'false');
  if ($('sfxBtn')) $('sfxBtn').setAttribute('aria-pressed', state.prefs.sfx);
  toggleSnow(state.prefs.snow);

  setInterval(updateCountdown, 1000);
  document.addEventListener('visibilitychange', updateCountdown);
  if (!state.progress.welcomed) showWelcome();
}
init();
