// ═══════════════════════════════════════════════
//  Sistema Fën — Jornada y vacaciones del trabajador  v0.141.0 · reglas puras, sin red
//  Aprobado por Emmanuel el 1 dic ("las 3!" y "me parece bien!"):
//  · La ficha del trabajador es la fuente de la jornada: horas semanales, horario pactado por día, la persona
//    en Asistencia (su correo) y el saldo inicial de vacaciones a una fecha. Al guardar se envía a Asistencia
//    (acción setJornada), que la usa en "mis horas", en el cierre del 25 y para el saldo.
//  · El saldo lo calcula Asistencia (allá están las vacaciones pedidas y autorizadas): saldo inicial + 1,25
//    días hábiles por mes completo desde esa fecha − vacaciones autorizadas o firmadas desde esa fecha.
//  · Los comprobantes de vacaciones firmados en Asistencia se copian a los Documentos de la ficha
//    (tipo "Comprobante de vacaciones"), una sola vez cada uno (asisId).
//  En la ficha se guarda "jornada": { correo, horasSemana, horario: { 1..7: 'HH:MM-HH:MM' }, saldoInicial, saldoDesde, enviadoEn }
// ═══════════════════════════════════════════════
const s = v => String(v == null ? '' : v).trim();
const esIso = f => /^\d{4}-\d{2}-\d{2}$/.test(s(f));
export const DIAS = ['', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const TRAMO = /^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/;
const min = h => Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5));

// "7:00", "0700", "7.00" → "07:00"; lo que no se entiende queda tal cual (y la validación lo rechaza)
export function hora(v) {
  const t = s(v).replace(/\s/g, '').replace('.', ':'), m = t.match(/^(\d{1,2}):?(\d{2})$/);
  return m ? m[1].padStart(2, '0') + ':' + m[2] : t;
}
export const horasTramo = t => (TRAMO.test(t) ? (min(t.slice(6)) - min(t.slice(0, 5))) / 60 : 0);

// Los campos { 1: { e, s }, ... } → { horario } o { error }
export function horarioDeCampos(campos) {
  const out = {};
  for (let d = 1; d <= 7; d++) {
    const c = (campos && campos[d]) || {}, e = hora(c.e), x = hora(c.s);
    if (!e && !x) continue;
    if (!e || !x) return { error: `${DIAS[d]}: escriba la entrada y la salida, o deje los dos vacíos si es libre.` };
    const t = e + '-' + x;
    if (!TRAMO.test(t)) return { error: `${DIAS[d]}: escriba las horas como 07:00.` };
    if (min(x) <= min(e)) return { error: `${DIAS[d]}: la salida debe ser después de la entrada.` };
    out[d] = t;
  }
  return { horario: out };
}
export const sumaHorario = h => Object.values(h || {}).reduce((a, t) => a + horasTramo(t), 0);

const red2 = x => Math.round(x * 100) / 100;
// "7,5" o "7.5" → 7.5
export const numero = v => { let t = s(v); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); return t === '' ? NaN : Number(t); };

// d: { correo, horasSemana, horario, saldoInicial, saldoDesde }; ficha: la del trabajador (trae ingreso)
export function validarJornada(d, ficha) {
  if (!ficha || !esIso(ficha.ingreso)) throw new Error('Primero anote la fecha de ingreso en "Datos del trabajador".');
  const correo = s(d.correo).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) throw new Error('Elija la persona en Asistencia.');
  const hs = numero(d.horasSemana);
  if (!(hs > 0 && hs <= 45)) throw new Error('Las horas semanales deben estar entre 1 y 45.');
  const h = d.horario || {};
  for (const [k, t] of Object.entries(h)) if (!(k >= 1 && k <= 7) || !TRAMO.test(t) || horasTramo(t) <= 0) throw new Error('Revise el horario.');
  const si = numero(d.saldoInicial);
  if (!(si >= 0 && si <= 200) || red2(si) !== si) throw new Error('Escriba el saldo inicial en días hábiles (por ejemplo 7,5). Si no tiene días pendientes, escriba 0.');
  const desde = s(d.saldoDesde) || ficha.ingreso;
  if (!esIso(desde)) throw new Error('Revise la fecha del saldo inicial.');
  if (desde < ficha.ingreso) throw new Error('La fecha del saldo no puede ser antes del ingreso.');
  return { correo, horasSemana: hs, horario: { ...h }, saldoInicial: si, saldoDesde: desde };
}

// Lo que se envía a Asistencia (setJornada)
export const paraAsistencia = (j, ficha) => ({ email: j.correo, horasSemana: j.horasSemana, horario: j.horario, ingreso: ficha.ingreso, saldoInicial: j.saldoInicial, saldoDesde: j.saldoDesde });

// ¿Lo que tiene Asistencia es distinto de la ficha? → lista de diferencias (vacía si calza)
export function diferencias(j, ficha, p) {
  if (!j || !p) return [];
  const out = [];
  if (Number(p.horasSemana) !== Number(j.horasSemana)) out.push('horas semanales');
  const a = p.horario || {}, b = j.horario || {};
  if ([1, 2, 3, 4, 5, 6, 7].some(d => s(a[d]) !== s(b[d]))) out.push('horario');
  const pj = p.jornada || {};
  if (!p.jornada) out.push('saldo de vacaciones');
  else {
    if (Number(pj.saldoInicial) !== Number(j.saldoInicial) || s(pj.saldoDesde) !== s(j.saldoDesde)) out.push('saldo inicial');
    if (ficha && s(pj.ingreso) !== s(ficha.ingreso)) out.push('fecha de ingreso');
  }
  return out;
}

// Comprobantes firmados de Asistencia de esta persona que todavía no están en Documentos
export function comprobantesNuevos(documentos, comprobantes, correo) {
  const ya = new Set((documentos || []).map(d => s(d.asisId)).filter(Boolean));
  return (comprobantes || []).filter(c => c && s(c.email).toLowerCase() === s(correo).toLowerCase() && s(c.id) && !ya.has(s(c.id)) && s(c.url).startsWith('https://'));
}
export const docDeComprobante = c => ({ tipo: 'vacaciones', fecha: s(c.desde), url: s(c.url), nombre: s(c.archivoNombre) || 'Comprobante de vacaciones',
  nota: `Hasta el ${fechaCorta(c.hasta)} · ${Number(c.dias) || 0} días hábiles · desde Asistencia`, asisId: s(c.id) });

export const fechaCorta = f => (esIso(f) ? `${Number(f.slice(8, 10))}-${f.slice(5, 7)}-${f.slice(0, 4)}` : '');
export const dias = x => (Number(x) || 0).toLocaleString('es-CL', { maximumFractionDigits: 2 });
export function textoSaldo(sv) {
  if (!sv) return '';
  return `${dias(sv.inicial)} al ${fechaCorta(sv.desde)} + ${dias(sv.ganados)} ganados − ${dias(sv.tomados)} tomados` + (sv.pedidos ? ` · ${dias(sv.pedidos)} pedidos sin autorizar` : '');
}
