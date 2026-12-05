# Sistema Fën v0.142.2 — Cerradas sin arqueo

**Dónde va:** repo **sistema-fen** (Add file → Upload files, todo el contenido del zip, Commit). Reglas: sin cambios.
Va junto con **Caja v3.8.1** (repo fen-ventas), que corrige la causa.

## Qué pasó (5 dic 2026, Barros Arana)
La caja de la mañana se cerró sola a los minutos de abrirse: el cierre automático de "medianoche" de la caja se disparaba tarde
cuando el equipo estuvo suspendido, y cerraba la caja del día recién abierta. La tablet siguió vendiendo en esa caja (24 ventas,
$84.800), pero el resumen quedó con 1 venta y sin arqueo, y no llegó el correo del cierre.
Ya se regeneró el resumen (Reportes → Por caja → Revisar con las ventas → Regenerar).

## Qué cambia
- Ventas en tienda → Cierres: sección nueva **"Cerradas sin arqueo"** (cajas cerradas que no tienen lo contado), con
  **"Agregar arqueo"**: mismo formulario que "Cerrar con arqueo" (efectivo, débito, crédito, transferencia, retirado).
  - Usa las ventas de la caja y lo contado; calcula la diferencia como siempre.
  - No cambia las ventas ni la hora del cierre; la caja queda marcada "arqueo agregado".
  - "Se cerró sola" aparece en las que cerró el cierre automático.

## Archivos
- Cambian: `caja.js`, `app.js`, `config.js` y el resto solo por el número de versión (`?v=0.142.2`).

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.142.2**.
- [ ] Ventas en tienda → Cierres: aparece "Cerradas sin arqueo" con **5 dic · Barros Arana**.
- [ ] Agregar arqueo: efectivo **38.900**, débito **52.200**, crédito **12.900**, transferencia 0 → Revisar → debe decir **cuadra** → Guardar arqueo.
- [ ] Después aparece en Arqueos como "Cuadrada".
