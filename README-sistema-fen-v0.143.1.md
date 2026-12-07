# Sistema Fën v0.143.1 — Facturar antes de que logística cobre ya no esconde la orden

**Dónde va:** repo **sistema-fen** (Add file → Upload files, todo el contenido del zip, Commit). Reglas: sin cambios.

## Qué pasaba
Al facturar un folio que juntaba órdenes ya cobradas por logística con una orden todavía sin cobrar, esa orden quedaba
marcada "parcial". La app de logística solo cobra órdenes pendientes, así que la orden desaparecía de Cobros.

## Qué cambia
- **Al facturar**, la orden sin cobrar queda **pendiente** (el folio igual se ve con su abono). Si con los pagos ya se cubre
  la factura, queda pagada como antes.
- **Cobranza → "Órdenes que logística no puede cobrar"**: muestra las que quedaron "parcial" por esto y el botón
  **"Dejarlas pendientes"**. Al tocarlo, vuelven a aparecer en Cobros de la app de logística.

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.143.1**.
- [ ] Cobranza: aparece la sección con la orden afectada. Tocar "Dejarlas pendientes".
- [ ] En la app de logística → Cobros, la orden aparece con su "F" y su folio, y se puede marcar Pagado.
