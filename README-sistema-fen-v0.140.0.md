# Sistema Fën v0.140.0 — Cafés en la caja: leche con recargo y syrups

**Dónde va:** repo **sistema-fen** en GitHub (Add file → Upload files, todo el contenido del zip, Commit).
**Después:** subir **Caja v3.8.0** (zip aparte, repo fen-ventas). Reglas de Firebase: sin cambios.

## Qué cambia
- **Configuración → Tipos de leche:** cada leche tiene su **recargo** (+$). Vacío o 0 = sin recargo.
- **Configuración → Cafés en la caja** (tarjeta nueva):
  - **Precio de cada syrup** (parte en $400).
  - **Syrups que se ofrecen** (los marcados en Producción → Recetas).
  - **Cafés con leche**: los productos de Cafetería de la caja cuya receta lleva leche. Se rearma solo al aprobar una receta de Cafetería o al guardar un café en el Catálogo. "Actualizar desde las recetas" lo rearma a mano.
- **Producción → Recetas**, en cada sub receta de Cafetería: casilla **"Se ofrece como extra en la caja"**.
- Todo se guarda en config/tiposLeche, el documento que la caja ya leía: la caja no suma lecturas.

## Dejarlo listo (una vez, antes de subir la caja)
1. Configuración → Tipos de leche: dejar **Entera, Descremada, Sin lactosa, Vegetal** (agregar Vegetal, quitar las que no van). Recargo de Vegetal: **600**.
2. Configuración → Cafés en la caja: precio de cada syrup **400** → Guardar.
3. Producción → Recetas → Cafetería: abrir **Syrup chai**, **Syrup hibisco** y **Syrup lavanda** y marcar "Se ofrece como extra en la caja".
4. Configuración → Cafés en la caja → **Actualizar desde las recetas**. Deben salir 9 cafés con leche.

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.140.0**.
- [ ] Configuración muestra el recargo de cada leche y la tarjeta Cafés en la caja.
- [ ] En una sub receta de syrup aparece la casilla y al marcarla queda en la lista de la tarjeta.
