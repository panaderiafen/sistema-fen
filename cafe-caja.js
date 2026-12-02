// ═══════════════════════════════════════════════
//  Sistema Fën — Cafés en la caja: lectura y escritura  v0.140.0
//  Todo en config/tiposLeche de fen-ventas (el mismo documento que la caja ya lee al abrirse: la caja no lee nada nuevo).
//  Armar "cafés con leche" usa las recetas y los productos de la caja que Sistema Fën ya tiene en memoria.
// ═══════════════════════════════════════════════
import { auth } from './firebase.js?v=0.141.0';
import { productos, olvidarProductos } from './caja.js?v=0.141.0';
import * as Ajustes from './ajustes.js?v=0.141.0';
import * as CM from './cafe-caja-modelo.js?v=0.141.0';

const correo = () => (auth.currentUser && auth.currentUser.email) || '';

// Lee la ficha (1 lectura)
export async function leer() { return Ajustes.leerUno('tiposLeche'); }

// Arma y guarda la lista de cafés con leche. recetas: las de la memoria (Producción). → { conLeche: [{id,nombre,receta}], sinReceta: [nombres] }
export async function actualizarConLeche({ recetas = null, releerProductos = false } = {}) {
  if (!recetas) { const P = await import('./produccion.js?v=0.141.0'); recetas = await P.recetasCatalogo(); }
  if (releerProductos) olvidarProductos();
  const ps = await productos();
  const con = CM.cafesConLeche(ps, recetas), sin = CM.cafesSinReceta(ps, recetas);
  await Ajustes.cambiarCafe(d => ({ ...d, conLeche: con.map(x => x.id), conLecheEn: new Date().toISOString(), conLechePor: correo() }));
  return { conLeche: con, sinReceta: sin };
}
export async function guardarPrecioSyrup(monto) {
  const n = CM.pesosEnteros(monto);
  if (!isFinite(n)) throw new Error('Escribe el precio del syrup en pesos (por ejemplo, 400).');
  await Ajustes.cambiarCafe(d => ({ ...d, precioSyrup: n }));
  return n;
}
export async function ofrecerSyrup(id, nombre, ofrecer) {
  await Ajustes.cambiarCafe(d => {
    const x = { ...d, syrups: CM.syrupsCon(d.syrups, id, nombre, ofrecer) };
    if (ofrecer && !(Number(d.precioSyrup) > 0)) x.precioSyrup = 400;   // la primera vez parte con $400
    return x;
  });
}
