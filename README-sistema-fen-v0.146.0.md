# Sistema Fën v0.146.0 — Excel para la contadora: hoja Ainavillo y PDF de los equipos

Incluye también lo de la v0.145.0 (Recetas combinables), que todavía no estaba subida.

## Qué cambia
- **Excel para la contadora**
  - Hoja nueva **"Ainavillo"**: el arriendo, la luz y el agua de Ainavillo. Ya no salen en la hoja "Gastos".
  - **"Activos fijos"** trae todos los equipos del año, no solo los de los meses elegidos (así entra el freezer y el mesón de septiembre).
  - En "Activos fijos", la columna `foto_o_documento` trae el enlace al PDF de la factura, si se subió.
- **Gastos → Bandeja**: las facturas de "Equipos y maquinaria" tienen **"Agregar PDF de la factura"** (después: "Ver documento").
- (v0.145.0) Recetas combinables en Producción → Configuración.

## Dónde va
Repo **sistema-fen**: subir todos los archivos del zip (Add file → Upload files → Commit). Después, Cocina v0.18.0.
Puede borrar del repo el README-sistema-fen-v0.144.3.md (opcional).

## Revisar
- [ ] Sistema Fën dice v0.146.0.
- [ ] Gastos → Bandeja → deuda anterior → la factura del freezer: botón "Agregar PDF de la factura" → subir el PDF → aparece "Ver documento".
- [ ] Gastos → "Excel para la contadora": el Excel tiene las hojas Gastos, Ainavillo, Activos fijos y Resumen.
- [ ] En "Activos fijos" está la factura del freezer con el enlace al PDF.
- [ ] En "Ainavillo" están el arriendo, la luz y el agua de Ainavillo pagados en esos meses; en "Gastos", no.
- [ ] (v0.145.0) Producción → Configuración → Recetas combinables → Revisar → Prepararlas.
