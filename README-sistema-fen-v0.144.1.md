# Sistema Fën v0.144.1 — Ver las ventas de una caja, una por una

**Dónde va:** repo **sistema-fen** (Add file → Upload files, todo el contenido del zip, Commit). Reglas: sin cambios.

## Qué cambia
- Ventas en tienda → **Reportes → Por caja**: cada caja se puede **tocar** y abre sus ventas una por una:
  hora, medio de pago (o pago dividido), quién vendió y cuántos productos; al tocar una venta, su detalle
  (cantidad × producto, precio, descuentos, total). Las anuladas se ven en gris.
- **Buscador**: por monto (por ejemplo 12700) o por producto (por ejemplo hogaza). Si hay una sola que coincide, se abre sola.
- Lee las ventas de esa caja solo al abrirla (una lectura por venta).

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.144.1**.
- [ ] Reportes → "Últimos 7 días" (o "Otras fechas" con el sábado 12 dic) → tocar "12 dic · Barros 08:46" → escribir 12700.
- [ ] Si no está ahí, la otra caja del sábado (Barros 14:49).
