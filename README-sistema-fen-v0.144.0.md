# Sistema Fën v0.144.0 — Estado de cuenta en PDF, en orden de fecha

**Dónde va:** repo **sistema-fen** (Add file → Upload files, todo el contenido del zip, Commit). Reglas: sin cambios.

## Qué cambia
El PDF del estado de cuenta (Ventas a empresas → Clientes → Estado de cuenta → Descargar PDF) ahora es como la pantalla:
- **Una sola tabla, de lo más antiguo a lo más nuevo**: Folio · Fecha · Órdenes · Total · Estado · Pago · Saldo
  (con "Por orden": una fila por orden y la columna Folio).
- Arriba: Comprado, Pagado y Pendiente.
- **Aviso en rojo** si hay pendientes anteriores al último pago del cliente ("se saltaron"), con cuántas son y cuánto suman;
  esas filas van marcadas en rojo.
- Las facturas pagadas en parte por orden dicen qué orden falta ("Pagadas: … · Por pagar: …").
- Al final, el total del período y el saldo.

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.144.0**.
- [ ] Estado de cuenta de un cliente (por ejemplo, Café Los Contadores desde el 1 de noviembre) → Descargar PDF: la tabla va en
      orden de fecha y las órdenes 2918 y 2980 aparecen en rojo con el aviso arriba.
- [ ] Probar también "Por orden".
