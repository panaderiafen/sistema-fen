// ═══════════════════════════════════════════════
//  Sistema Fën — Conexión con Asistencia  v0.141.0
//  Usa la sesión del panel admin de Asistencia guardada en este navegador (las dos apps están en
//  panaderiafen.github.io, así que la comparten). No hay claves nuevas: si no hay sesión, se pide abrir
//  Asistencia admin e iniciar sesión ahí. La dirección del script es pública (está en config.js de Asistencia).
// ═══════════════════════════════════════════════
export const URL_SCRIPT = 'https://script.google.com/macros/s/AKfycbxiePnuf-lVZYeSipFgRLjFZpukCF78j4Bl6aQsQt6bkDOznOZXXsIi9YntXM0b101F/exec';
export const URL_ADMIN = 'https://panaderiafen.github.io/fen-asistencia/admin.html';
const CLAVE = 'fen_asis_admin';

const sinSesion = () => { const e = new Error('Abra Asistencia admin en este computador e inicie sesión; después vuelva aquí.'); e.code = 'sin_sesion'; return e; };
export const haySesion = () => { try { return !!localStorage.getItem(CLAVE); } catch (e) { return false; } };

export async function llamar(action, datos = {}) {
  let token = null;
  try { token = localStorage.getItem(CLAVE); } catch (e) { /* sin almacenamiento */ }
  if (!token) throw sinSesion();
  const idem = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(36).slice(2);
  const cuerpo = JSON.stringify({ ...datos, action, token, idem });
  let r;
  try {
    r = await (await fetch(URL_SCRIPT, { method: 'POST', body: cuerpo })).json();
    if (r && r.code === 'version') r = await (await fetch(URL_SCRIPT + '?p=' + encodeURIComponent(cuerpo))).json();
  } catch (e) { const x = new Error('No se pudo conectar con Asistencia. Revise el internet e intente de nuevo.'); x.code = 'red'; throw x; }
  if (r && (r.code === 'sesion' || r.code === 'permiso')) throw sinSesion();
  if (r && r.code === 'accion') { const x = new Error('Asistencia todavía no tiene la versión 5.5.0: publique la versión nueva del Apps Script.'); x.code = 'version'; throw x; }
  if (!r || r.error) throw new Error((r && r.error) || 'Asistencia no respondió.');
  return r;
}
