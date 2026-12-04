# Sistema Fën v0.142.0 — Excel para la contadora

**Dónde va:** repo **sistema-fen** en GitHub (Add file → Upload files, todo el contenido del zip, Commit). Reglas y caja: sin cambios.

## Qué cambia
- Gastos: botón nuevo **"Excel para la contadora"**, al lado de "+ Boleta".
- Se elige desde qué mes y hasta qué mes, y baja un Excel con tres hojas:
  - **Gastos**: los gastos pagados que no vienen del SII (boletas, efectivo, luz, agua y gas, arriendos, notaría, cargos internacionales, gastos sin documento, cuotas de créditos y del Fondo Esperanza). Una fila por pago, con la fecha del pago y su total (sin repartir entre áreas; el centro de costo sale solo si todo el pago es de un área). Columnas de la plantilla de contable.app y, al final: foto (enlace a Drive), id_categoria y revisar.
  - **Activos fijos**: equipos, habilitación de locales e intangibles del período, también los con factura.
  - **Resumen**: totales por categoría y lo que no se incluyó.
- No van: facturas del SII, sueldos, Previred, F29, boletas de terceros, retiros del dueño.
- La columna **revisar** marca las categorías que la contadora todavía no confirma y los pagos sin clasificar.
- Casilla opcional: agrega una hoja vacía con las mismas columnas, para completar a mano los meses anteriores.
- Lecturas: ninguna nueva. Usa lo que Gastos ya tiene cargado.

## Archivos
- Nuevo: `contadora-modelo.js` (reglas y tabla de categorías).
- Cambian: `vista-gn.js`, `estilos.css`, `config.js` y el resto solo por el número de versión (`?v=0.142.0`).

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.142.0**.
- [ ] Gastos → **Excel para la contadora** → desde 2026-10 hasta 2026-11 → **Bajar el Excel**.
- [ ] Hoja Gastos: revise que estén las boletas, la luz, los arriendos y las cuotas, con su fecha de pago.
- [ ] Hoja Activos fijos: están los equipos comprados en el período.
- [ ] Si dice "pagos sin clasificar", clasifíquelos en la Bandeja y vuelva a bajarlo.
- [ ] Comparta con la contadora la carpeta de Drive de los comprobantes (como Lector), para que abran los enlaces de foto.
