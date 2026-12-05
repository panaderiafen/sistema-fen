# Sistema Fën v0.142.1 — + Boleta acepta PDF

**Dónde va:** repo **sistema-fen** en GitHub (Add file → Upload files, todo el contenido del zip, Commit). Reglas y caja: sin cambios.
Incluye la v0.142.0 (Excel para la contadora). Si no la subió, con este zip basta.

## Qué cambia
- **+ Boleta** (en Hoy y en Gastos) acepta **foto o PDF**: sirve para las boletas escaneadas con la app de HP.
  - Al tocar + Boleta, el celular ofrece cámara, fotos o archivos (antes abría la cámara directo: ahora es un toque más).
  - Si es PDF, la ventana muestra una tarjeta "PDF" con el nombre del archivo (se puede abrir para revisarlo) y "Cambiar".
  - El PDF se sube a Drive tal cual (las fotos se siguen achicando). Hasta 10 MB.
  - El enlace queda en la boleta y sale en la columna "foto" del Excel para la contadora.

## Archivos
- Cambian: `vista-gn.js`, `app.js`, `config.js` y el resto solo por el número de versión (`?v=0.142.1`).

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.142.1**.
- [ ] Hoy → **+ Boleta** → elija un PDF escaneado → aparece la tarjeta PDF → monto, cómo pagó → **Guardar boleta**.
- [ ] En Gastos, esa boleta tiene su enlace y abre el PDF en Drive.
- [ ] Con una foto sigue igual que antes.
