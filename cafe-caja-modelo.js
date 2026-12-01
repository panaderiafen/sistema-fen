// ═══════════════════════════════════════════════
//  Sistema Fën — Cafés en la caja: el modelo (sin Firebase)  v0.140.0
//  La caja v3.8.0 lee todo de config/tiposLeche (la misma lectura de siempre):
//    lista: ['Entera', …]                       los botones de leche
//    extras: { 'Vegetal': 600 }                 recargo por leche (pesos, con IVA, como el precio de la caja)
//    syrups: [{ id, nombre }]                   las sub recetas marcadas "Se ofrece como extra en la caja"
//    precioSyrup: 400                           lo que suma cada syrup
//    conLeche: [IDs de productos de la caja]    los cafés cuya receta lleva leche (muestran los botones de leche)
//    conLecheEn, conLechePor                    cuándo y quién la armó
// ═══════════════════════════════════════════════
const s = v => String(v == null ? '' : v).trim();
const norm = v => s(v).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Un ingrediente es leche si su nombre empieza con "Leche" ("Leche entera", "Leche descremada"…).
// "Chocolate de leche" NO es leche: no empieza con "leche".
export const esLeche = nombre => /^leche\b/.test(norm(nombre));

// ¿La receta lleva leche? Directo o dentro de una sub receta (la sub receta aparece como ingrediente con su mpId).
export function recetaLlevaLeche(receta, recetas) {
  const porMp = {}, porId = {};
  (recetas || []).forEach(r => { if (r && r.id) { porId[r.id] = r; if (s(r.mpId)) porMp[s(r.mpId)] = r; } });
  const vistos = new Set();
  const mira = r => {
    if (!r || vistos.has(r.id)) return false;
    vistos.add(r.id);
    return (r.ingredientes || []).some(i => esLeche(i && i.nombre) || mira(porMp[s(i && i.id)] || porId[s(i && i.id)]));
  };
  return mira(receta);
}

// Productos de Cafetería de la caja cuya receta (idRecetaFen) lleva leche → [{ id, nombre, receta }]
const esCaf = a => { const x = norm(a); return x === 'caf' || x === 'cafeteria'; };
export function cafesConLeche(productosCaja, recetas) {
  const porId = {}; (recetas || []).forEach(r => { if (r && r.id) porId[r.id] = r; });
  return (productosCaja || [])
    .filter(p => p && esCaf(p.area) && p.activo !== false)
    .map(p => ({ id: p.id, nombre: s(p.nombre) || p.id, receta: porId[s(p.idRecetaFen)] || null }))
    .filter(x => x.receta && recetaLlevaLeche(x.receta, recetas))
    .map(x => ({ id: x.id, nombre: x.nombre, receta: x.receta.id }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}
// Cafés de la caja sin receta unida: no se puede saber si llevan leche (se avisan en Configuración)
export function cafesSinReceta(productosCaja, recetas) {
  const ids = new Set((recetas || []).map(r => r && r.id));
  return (productosCaja || []).filter(p => p && esCaf(p.area) && p.activo !== false && !ids.has(s(p.idRecetaFen)))
    .map(p => s(p.nombre) || p.id).sort((a, b) => a.localeCompare(b, 'es'));
}

// Syrups ofrecidos: lista de { id, nombre } sin repetir, en el orden en que se marcaron
export function syrupsCon(lista, id, nombre, ofrecer) {
  const xs = (Array.isArray(lista) ? lista : []).filter(x => x && s(x.id) && s(x.id) !== s(id));
  if (ofrecer) xs.push({ id: s(id), nombre: s(nombre) || s(id) });
  return xs;
}
export const ofrecido = (lista, id) => (Array.isArray(lista) ? lista : []).some(x => x && s(x.id) === s(id));
export const pesosEnteros = v => { const n = Math.round(Number(String(v ?? '').replace(/[^\d,.-]/g, '').replace(',', '.'))); return isFinite(n) && n >= 0 ? n : NaN; };
