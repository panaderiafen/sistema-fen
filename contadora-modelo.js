// ═══════════════════════════════════════════════
//  Sistema Fën — Excel para la contadora (gastos fuera del SII y activos fijos)  v0.146.0 · reglas puras, sin red
//  Pedido por Emmanuel el 4 dic 2026, después de reunirse con la contadora. Decidido ese día:
//  · Van los gastos PAGADOS que no vienen del registro de compras del SII: boletas, pagos en efectivo, luz/agua/gas, arriendos,
//    notaría, cargos internacionales, gastos sin documento y las cuotas de créditos (también las del Fondo Esperanza: préstamo del
//    dueño, respaldado por el contrato de mutuo y el comprobante de pago).
//  · La fecha es la del PAGO. Un documento pagado en dos veces sale en dos filas.
//  · La categoría es la de contable.app (tabla del doc "Fën · Clasificación de gastos para contable.app", 1 nov), y al lado la cuenta
//    del plan de la contadora. Sin columna "revisar" (pedido de Emmanuel, 4 dic): las dudas se cuentan aparte.
//  · No van: facturas del SII (ella ya las tiene), sueldos, Previred, F29 y boletas de terceros (las hace o las tiene ella),
//    retiros del dueño (no son gasto).
//  · Habilitación de locales (materiales, arreglos) va como gasto, no como activo: va en "Otros gastos del giro" de contable.app
//    y en la cuenta 404002 "Gastos Mantención Local" de la contadora (dato de Emmanuel, 4 dic). El resto de los nombres, tal cual de la plantilla de contable.app.
//  · Los activos fijos van además en una hoja aparte, TODOS (también los con factura), para que ella sepa qué registrar como activo.
//  · Sin reparto por área: una fila por pago, categoría y cuenta.
//  Columnas de la hoja "Gastos": las de su plantilla (plantilla_gastos.xlsx) sin centro_costo (pedido de Emmanuel, 4 dic), y al final foto, id_categoria y cuenta_contadora.
// ═══════════════════════════════════════════════
const s = v => String(v == null ? '' : v).trim();
const entero = v => { const x = Math.round(Number(v)); return isFinite(x) ? x : 0; };
const norm = t => s(t).toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const esIso = f => /^\d{4}-\d{2}-\d{2}$/.test(s(f));
export const fechaCl = f => (esIso(f) ? `${f.slice(8, 10)}-${f.slice(5, 7)}-${f.slice(0, 4)}` : s(f));

export const COLUMNAS = ['fecha', 'monto', 'descripcion', 'categoria', 'comentario', 'proveedor', 'rut_proveedor', 'tipo_documento', 'numero_documento', 'neto', 'iva', 'exento', 'foto', 'id_categoria', 'cuenta_contadora'];
export const COLUMNAS_AF = ['fecha_pago', 'fecha_documento', 'que_es', 'item', 'proveedor', 'rut_proveedor', 'tipo_documento', 'numero_documento', 'neto', 'iva', 'total', 'categoria', 'foto_o_documento'];

export const AREAS = { PAN: 'Panadería', BOL: 'Bollería', PAS: 'Pastelería', CAF: 'Cafetería', ADMIN: 'Administración', B2B: 'Ventas a empresas', 'B2C-BA': 'Tienda Barros Arana', 'B2C-AI': 'Tienda Ainavillo' };

// Ítem de Fën → categoría de contable.app { cat, id, ok }. ok = false: la contadora todavía no la confirma (o no hay una que calce).
const C = (cat, id, ok = false) => ({ cat, id, ok });
const OTROS_GIRO = C('Otros gastos del giro', 22);
export const CATEGORIAS = {
  'MATERIA PRIMA': C('Otras compras', 43), 'PRODUCTOS DE REVENTA': C('Otras compras', 43), 'PACKAGING': C('Otras compras', 43), 'FLETE DE COMPRA': C('Traslados', 32),
  'ARRIENDO': C('Contrato de Arriendo', 12, true), 'PATENTE Y DERECHOS MUNICIPALES': C('Patente Municipal', 28, true), 'TRAMITES Y PERMISOS': OTROS_GIRO,
  'LUZ': C('Boleta de Luz', 15, true), 'AGUA': C('Boleta de Agua', 18, true), 'GAS': C('Boleta de Gas', 21, true), 'INTERNET Y TELEFONIA': C('Boleta de Internet', 24, true),
  'INSUMOS DE ASEO Y OPERACION': OTROS_GIRO, 'UTENSILIOS Y MENAJE': C('Materiales', 77), 'MANTENCION PREVENTIVA': OTROS_GIRO, 'REPARACIONES': OTROS_GIRO,
  'CONTABILIDAD': C('SERVICIOS CONTABLES', 59, true), 'SOFTWARE Y SUSCRIPCIONES': C('Software', 58, true), 'SEGUROS': OTROS_GIRO, 'MARKETING Y PUBLICIDAD': OTROS_GIRO,
  'TRANSPORTE Y COMBUSTIBLE': C('Combustible', 34, true), 'COMISIONES DE TARJETA Y MERCADO PAGO': C('Facturas de transbank', 20), 'ARRIENDO DE POS TRANSBANK': C('Facturas de transbank', 20, true),
  'BIENESTAR DE LOS TRABAJADORES': C('Alimentación', 73), 'CAPACITACION Y UNIFORMES': OTROS_GIRO, 'COMISIONES BANCARIAS': OTROS_GIRO,
  'CONVENIO TGR': C('Multas o partes', 42), 'MULTAS E INTERESES': C('Multas o partes', 42),
  'CUOTA DE CREDITO': C('Credito Bancario', 50), 'CAPITAL DE CREDITO': C('Credito Bancario', 50), 'INTERESES DE CREDITO': C('Credito Bancario', 50),
  'PRESTAMO DEL DUENO DEVOLUCION': C('Credito Bancario', 50),
  'EQUIPOS Y MAQUINARIA': C('Compras de activos fijos con factura', 17, true), 'HABILITACION DE LOCALES': OTROS_GIRO, 'ACTIVO INTANGIBLE': C('', 0)
};
// Habilitación de locales es mantención para la contadora, no activo fijo (Emmanuel, 4 dic)
// Ítem de Fën → cuenta del plan de la contadora (las que se ven en su balance de contable.app, revisado el 4 dic 2026).
// ok = true: la cuenta calza clara o la dijo Emmanuel. Las demás son sugerencia ("Cuenta por confirmar"). '' = no hay cuenta en su balance.
const K = (cod, nom, ok = false) => ({ cuenta: cod ? `${cod} - ${nom}` : '', ok });
const GG = K(405020, 'Gastos Generales');
export const CUENTAS = {
  'MATERIA PRIMA': K(404001, 'Costo De Ventas', true), 'PRODUCTOS DE REVENTA': K(404001, 'Costo De Ventas', true), 'PACKAGING': K(404001, 'Costo De Ventas'), 'FLETE DE COMPRA': K(404001, 'Costo De Ventas'),
  'ARRIENDO': K(405029, 'Arriendos', true), 'PATENTE Y DERECHOS MUNICIPALES': K(405005, 'Patentes', true), 'TRAMITES Y PERMISOS': GG,
  'LUZ': K(), 'AGUA': K(), 'GAS': K(), 'INTERNET Y TELEFONIA': K(405031, 'Telefonia Y Comunicaciones', true),
  'INSUMOS DE ASEO Y OPERACION': GG, 'UTENSILIOS Y MENAJE': GG, 'MANTENCION PREVENTIVA': K(404002, 'Gastos Mantención Local'), 'REPARACIONES': K(404002, 'Gastos Mantención Local'),
  'HABILITACION DE LOCALES': K(404002, 'Gastos Mantención Local', true),
  'CONTABILIDAD': K(405040, 'Servicios Contables', true), 'SOFTWARE Y SUSCRIPCIONES': GG, 'SEGUROS': GG, 'MARKETING Y PUBLICIDAD': GG,
  'TRANSPORTE Y COMBUSTIBLE': K(405054, 'Traslados'), 'COMISIONES DE TARJETA Y MERCADO PAGO': K(404012, 'Comisiones Transbank', true), 'ARRIENDO DE POS TRANSBANK': K(404012, 'Comisiones Transbank'),
  'BIENESTAR DE LOS TRABAJADORES': K(405057, 'Gastos De Alimentacion En Terreno'), 'CAPACITACION Y UNIFORMES': GG, 'COMISIONES BANCARIAS': K(405021, 'Gastos Bancarios', true),
  'CONVENIO TGR': K(405022, 'Intereses Y Multas'), 'MULTAS E INTERESES': K(405022, 'Intereses Y Multas', true), 'INTERESES DE CREDITO': K(405022, 'Intereses Y Multas'),
  'CUOTA DE CREDITO': K(), 'CAPITAL DE CREDITO': K(), 'PRESTAMO DEL DUENO DEVOLUCION': K(), 'EQUIPOS Y MAQUINARIA': K(), 'ACTIVO INTANGIBLE': K()
};
export const cuentaDe = item => CUENTAS[norm(item)] || K();
export const ACTIVOS = ['EQUIPOS Y MAQUINARIA', 'ACTIVO INTANGIBLE'];
// Ítems que no van (sueldos, imposiciones e impuestos: los hace la contadora)
export const NO_VAN = ['REMUNERACIONES', 'FINIQUITO', 'COTIZACIONES PREVISIONALES', 'MULTAS E INTERESES PREVIRED', 'IVA F29', 'PPM F29', 'OTROS IMPUESTOS F29', 'IMPUESTOS F29',
  'RETENCION BOLETAS DE TERCEROS F29', 'IMPUESTO UNICO TRABAJADORES F29', 'MULTAS E INTERESES F29', 'RETIRO DEL DUENO'];
// Orígenes que no van: el SII (ella ya lo tiene) y lo que ella misma prepara
export const ORIGEN_FUERA = { sii: 'Facturas del SII (ya están en su registro de compras)', liquidacion: 'Liquidaciones de sueldo', previred: 'Previred', f29: 'F29', bte: 'Boletas de terceros (están en el SII)' };

// La categoría de un ítem (y de un documento: con boleta, un activo fijo va a la categoría "con boleta")
export function categoriaDe(item, d) {
  const k = norm(item), c = CATEGORIAS[k];
  if (!c) return { cat: OTROS_GIRO.cat, id: OTROS_GIRO.id, ok: false, sinTabla: true };
  if (k === 'EQUIPOS Y MAQUINARIA') {
    const conFactura = d && d.origen === 'sii' && ['33', '34', '46'].includes(s(d.tipo));
    if (!conFactura) return { cat: 'Compra de Activos Fijo con boleta', id: 36, ok: false };
  }
  if (k === 'TRAMITES Y PERMISOS' && /NOTAR/.test(norm(`${d && d.razon} ${d && (d.detalle || []).map(x => x.descripcion).join(' ')}`))) return { cat: 'Notario', id: 45, ok: false };
  return { ...c };
}

// Reparte un monto entre partes según su peso (el redondeo va a la última)
export function repartir(monto, partes) {
  const base = partes.reduce((a, p) => a + Math.abs(entero(p.monto)), 0);
  if (!partes.length) return [];
  if (!base) return partes.map((p, i) => ({ ...p, monto: i === 0 ? monto : 0 }));
  let usado = 0;
  return partes.map((p, i) => { const m = i === partes.length - 1 ? monto - usado : Math.round(monto * Math.abs(entero(p.monto)) / base); usado += m; return { ...p, monto: m }; });
}

const MEDIO = { cargo: 'Cargo en', efectivo: 'En efectivo', personal: 'Con plata del dueño', credito: 'Tarjeta de crédito', descuento: 'Descontado de las ventas' };
export function textoPago(p) {
  if (p.medio === 'cargo' || p.movId) return `Pagado con cargo en ${s(p.cuenta) || 'el banco'}`;
  return MEDIO[p.medio] ? `Pagado: ${MEDIO[p.medio].toLowerCase()}` : 'Pagado';
}
function descripcion(d, parte) {
  const det = (d.detalle || []).map(x => s(x.descripcion)).filter(Boolean);
  if (d.origen === 'credito') return `${s(d.razon)} · ${s(d.tipoTexto)}${parte ? ' · ' + parte.item.toLowerCase() : ''}`;
  if (d.origen === 'compromiso') return `${s(d.tipoTexto)}${d.periodo && d.periodo.desde ? ` · ${fechaCl(d.periodo.desde)} al ${fechaCl(d.periodo.hasta)}` : ''}`;
  const base = det.length ? det.slice(0, 3).join(', ') + (det.length > 3 ? ` y ${det.length - 3} más` : '') : `${s(d.tipoTexto)} · ${s(d.razon)}`;
  return base.slice(0, 200);
}
function tipoDoc(d) {
  if (d.origen === 'credito') return 'Cuota de crédito';
  if (d.origen === 'compromiso') return norm(d.clasif && d.clasif.item).includes('ARRIENDO') ? 'Contrato de arriendo' : 'Compromiso';
  return s(d.tipoTexto) || 'Sin documento';
}
// v0.146.0 · Hoja "Ainavillo" (pedido de Emmanuel, 25 dic): el arriendo, la luz y el agua de Ainavillo van en su propia hoja y salen de "Gastos".
// Se reconoce por el documento: el compromiso "Arriendo Ainavillo", o la boleta de CGE / ESSBIO con dirección Ainavillo.
export const ITEMS_AINAVILLO = ['ARRIENDO', 'LUZ', 'AGUA'];
export const esAinavillo = d => /AINAVILLO/.test(norm([d.tipoTexto, d.direccion, d.razon, d.periodo && d.periodo.nota, ...((d.detalle || []).map(x => x.descripcion))].filter(Boolean).join(' ')));
const vaAinavillo = (d, items) => d.origen !== 'sii' && items.length > 0 && items.every(it => ITEMS_AINAVILLO.includes(norm(it))) && esAinavillo(d);
const esMutuo = (d, item) => norm(item) === 'PRESTAMO DEL DUENO DEVOLUCION' || (/FONDO ESPERANZA/.test(norm(d.razon)) && norm(item) === 'INTERESES DE CREDITO');

// D: lo que entrega gn-fs.leer() (docs, pagos). clasifDe: (doc) → { partes } (gn-bandeja.clasifDe con provs y repartos).
// desde, hasta: 'AAAA-MM-DD' (incluidos). → { gastos: [filas], activos: [filas], fuera: { motivo: n }, sinClasificar: [docs], revisar: n }
export function armar(D, clasifDe, desde, hasta) {
  const docs = Object.fromEntries((D.docs || []).map(d => [d.id, d]));
  const pagos = (D.pagos || []).filter(p => p.estado !== 'deshecho');
  const enRango = f => esIso(f) && f >= desde && f <= hasta;
  const gastos = [], ainavillo = [], fuera = {}, sinClasificar = [], primerPago = {};
  let porRevisar = 0;
  pagos.forEach(p => { const f = s(p.fecha); if (esIso(f) && (!primerPago[p.docId] || f < primerPago[p.docId])) primerPago[p.docId] = f; });
  const contar = m => { fuera[m] = (fuera[m] || 0) + 1; };
  pagos.filter(p => enRango(p.fecha)).sort((a, b) => s(a.fecha).localeCompare(s(b.fecha))).forEach(p => {
    const d = docs[p.docId]; if (!d || d.estado === 'no_va' || d.nc) return;
    if (ORIGEN_FUERA[d.origen]) { contar(ORIGEN_FUERA[d.origen]); return; }
    const c = clasifDe(d), partes0 = c && c.partes && c.partes.length ? c.partes : null;
    if (!partes0) { sinClasificar.push({ fecha: p.fecha, razon: d.razon, monto: entero(p.monto) }); }
    const partes = repartir(entero(p.monto), partes0 || [{ item: '', area: '', monto: entero(p.monto) }]);
    // v0.142.0: sin reparto por área (eso es gestión interna de Fën): una fila por pago y por categoría, con su total
    const grupos = new Map();
    partes.forEach(pt => {
      if (!pt.monto) return;
      if (NO_VAN.includes(norm(pt.item))) { contar('Sueldos, imposiciones e impuestos'); return; }
      const cat = pt.item ? categoriaDe(pt.item, d) : { cat: '', id: '', ok: false };
      const cu = cuentaDe(pt.item), k = `${cat.cat}|${cat.id}|${cu.cuenta}`, g = grupos.get(k) || { cat, cu, monto: 0, items: [], areas: [], mutuo: false };
      g.monto += pt.monto; if (pt.item && !g.items.includes(pt.item)) g.items.push(pt.item); if (pt.area && !g.areas.includes(pt.area)) g.areas.push(pt.area);
      g.mutuo = g.mutuo || esMutuo(d, pt.item); grupos.set(k, g);
    });
    const varias = grupos.size > 1;
    grupos.forEach(g => {
      const cat = g.cat, item = g.items[0] || '';
      const com = [textoPago(p), g.mutuo ? 'Préstamo del dueño a la empresa (contrato de mutuo), crédito Fondo Esperanza' : '', s(p.nota)].filter(Boolean).join(' · ');
      const rev = !item ? 'Sin clasificar en Fën' : [cat.sinTabla ? `Ítem "${item}" sin categoría en la tabla` : !cat.id ? 'Sin categoría que calce' : !cat.ok ? 'Categoría por confirmar' : '',
        !g.cu.cuenta ? 'Sin cuenta en su balance' : !g.cu.ok ? 'Cuenta por confirmar' : ''].filter(Boolean).join(' · ');
      (vaAinavillo(d, g.items) ? ainavillo : gastos).push([fechaCl(p.fecha), g.monto, descripcion(d, varias ? { item: g.items.join(' y ') } : null), cat.cat, com, s(d.razon), s(d.rut), tipoDoc(d), s(d.folio),
        '', '', '', (d.foto && d.foto.url) || '', cat.id || '', g.cu.cuenta]);
      if (rev) porRevisar += 1;
    });
  });
  // Activos fijos: todos los documentos con un ítem de activo (también los del SII), por la fecha del primer pago (o la del documento).
  // v0.146.0: de TODO el año del "hasta" (no solo los meses elegidos), para que entren los equipos comprados antes del inicio de Sistema Fën.
  const anio = s(hasta).slice(0, 4), enAnio = f => esIso(f) && f.slice(0, 4) === anio;
  const activos = [];
  (D.docs || []).forEach(d => {
    if (d.estado === 'no_va' || d.nc) return;
    const c = clasifDe(d); if (!c || !c.partes) return;
    const partesAF = c.partes.filter(pt => ACTIVOS.includes(norm(pt.item))); if (!partesAF.length) return;
    const f = primerPago[d.id] || s(d.fecha); if (!enAnio(f)) return;
    const det = (d.detalle || []).map(x => s(x.descripcion)).filter(Boolean).join(', ').slice(0, 250) || s(d.tipoTexto);
    const neto = partesAF.reduce((t, pt) => t + entero(pt.monto), 0), areas = [...new Set(partesAF.map(pt => pt.area).filter(Boolean))];
    const iva = d.origen === 'sii' && entero(d.neto) ? Math.round(entero(d.iva) * neto / entero(d.neto)) : 0, item = [...new Set(partesAF.map(pt => s(pt.item)))].join(' y ');
    activos.push([primerPago[d.id] ? fechaCl(primerPago[d.id]) : '', fechaCl(d.fecha), det, item, s(d.razon), s(d.rut), s(d.tipoTexto), s(d.folio), neto, iva, neto + iva,
      categoriaDe(partesAF[0].item, d).cat, (d.foto && d.foto.url) || (d.origen === 'sii' ? 'En el registro de compras del SII' : '')]);
  });
  activos.sort((a, b) => s(a[0] || a[1]).split('-').reverse().join('').localeCompare(s(b[0] || b[1]).split('-').reverse().join('')));
  return { gastos, ainavillo, activos, fuera, sinClasificar, revisar: porRevisar };
}

// v0.142.0: el resumen no muestra sueldos, Previred ni F29 (pedido por Emmanuel el 4 dic)
const OCULTOS = [ORIGEN_FUERA.liquidacion, ORIGEN_FUERA.previred, ORIGEN_FUERA.f29, 'Sueldos, imposiciones e impuestos'];
// El libro: hojas { nombre, columnas, filas } (respaldo.libro las pasa a SheetJS)
export function libro(r, desde, hasta, { vacia = false } = {}) {
  const ain = r.ainavillo || [], sum = l => l.reduce((a, f) => a + f[1], 0), total = sum(r.gastos), totalAin = sum(ain);
  const porCat = {}; r.gastos.forEach(f => { const k = f[3] || '(sin categoría)'; porCat[k] = (porCat[k] || 0) + f[1]; });
  const resumen = [
    ['Período', `${fechaCl(desde)} al ${fechaCl(hasta)}`], ['Fecha de cada fila', 'La del pago'], ['Gastos fuera del SII', `${r.gastos.length} filas · $${total.toLocaleString('es-CL')}`],
    ['Ainavillo (arriendo, luz y agua)', `${ain.length} filas · $${totalAin.toLocaleString('es-CL')} · en su hoja, no en "Gastos"`],
    ['Activos fijos', `${r.activos.length} filas · todo el año ${s(hasta).slice(0, 4)}`], ['', ''], ['Total por categoría (hoja Gastos)', ''],
    ...Object.entries(porCat).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v]), ['', ''], ['No incluido', 'Facturas del SII, sueldos, Previred, F29, boletas de terceros y retiros del dueño'],
    ...Object.entries(r.fuera).filter(([k]) => !OCULTOS.includes(k)).map(([k, v]) => [k, `${v} ${v === 1 ? 'pago' : 'pagos'}`]),
    ...(r.sinClasificar.length ? [['', ''], ['Pagos sin clasificar en Fën', `${r.sinClasificar.length}: van con categoría vacía`]] : []),
    ['', ''], ['Notas', 'cuenta_contadora es la cuenta de su plan (la del balance de contable.app). "foto" es el enlace a la boleta en Drive; en "Activos fijos", foto_o_documento es el enlace al PDF de la factura (si se subió).']
  ];
  const hojas = [{ nombre: 'Gastos', columnas: COLUMNAS, filas: r.gastos }, { nombre: 'Ainavillo', columnas: COLUMNAS, filas: ain },
    { nombre: 'Activos fijos', columnas: COLUMNAS_AF, filas: r.activos }, { nombre: 'Resumen', columnas: ['', ''], filas: resumen }];
  if (vacia) hojas.push({ nombre: 'Para completar a mano', columnas: COLUMNAS, filas: [] });
  return hojas;
}
