# Sistema Fën v0.143.0 — Pago por orden y redondeo al conciliar

**Dónde va:** repo **sistema-fen** (Add file → Upload files, todo el contenido del zip, Commit). Reglas: sin cambios.

## Qué cambia

### 1. Elegir qué órdenes de una factura paga cada abono (Ventas a empresas → Conciliación, vista por cliente)
- En un folio con varias órdenes aparece cada orden:
  - las ya pagadas, con un visto y su fecha;
  - las pendientes, con una casilla.
- Al marcar órdenes:
  - el folio se marca solo;
  - el folio aporta solo lo de esas órdenes;
  - el sistema busca el abono que calza.
- Si no se marca ninguna orden, el folio se abona como siempre.
- Al conciliar queda anotado qué órdenes pagó el abono. Las órdenes que faltan siguen por cobrar y se proponen en el próximo pago.

### 2. Estado de cada orden
Solo cuando el abono dijo qué órdenes pagó:
- **Buscar órdenes:** la orden dice "PAGADO" con la fecha, o "PENDIENTE".
- **Cobranza:** el folio dice qué orden falta y cuánto, y "2 de 3 pagadas".
- **Estado de cuenta (pantalla y PDF):**
  - por folio, una línea con cada orden (pagada con su fecha, o pendiente);
  - por orden, cada una con su estado y su saldo.

Un abono suelto, que no dice órdenes, se sigue viendo como antes: abonado, saldo proporcional y PARCIAL.

### 3. Diferencias de redondeo ($1 a $5) al conciliar
Al conciliar, el sistema pregunta en dos casos:
- **Al folio le faltan $1 a $5:** "Cerrar como redondeo" (el folio queda pagado) o "Dejar por cobrar".
- **Al abono le sobran $2 a $5:** "Cerrar como redondeo" o "Dejar a favor del cliente".

Además:
- En Cobranza → "Pagados por el total de la factura" aparecen también los folios a los que les faltan $1 a $5, con el botón "Cerrar por redondeo".
- Los saldos a favor de hasta $5 se pueden cerrar por redondeo (antes, hasta $3).
- "Confirmar todos" no pregunta: deja todo como antes.

## Archivos
- Cambian: `app.js`, `b2b.js`, `pdf-orden.js`, `estilos.css` y `config.js`.
- Los demás archivos cambian solo por el número de versión (`?v=0.143.0`).

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.143.0**.
- [ ] Conciliación → un cliente con un folio de varias órdenes: bajo el folio se ven sus órdenes; las pagadas, con fecha.
- [ ] Marcar una orden: el folio se marca y "Folios marcados" muestra el monto de esa orden.
- [ ] Buscar órdenes → un folio pagado por órdenes: las pagadas dicen "PAGADO" con la fecha, y la que falta, "PENDIENTE".
- [ ] Cobranza → ese folio dice "Falta la orden N° …" y "x de y pagadas".
- [ ] Clientes → Estado de cuenta, por folio: bajo ese folio, una línea con cada orden. El PDF dice "Pagadas: … · Por pagar: …".
- [ ] Cobranza → "Pagados por el total de la factura": aparecen los folios con $1 a $5 por cobrar, con "faltan $…".
