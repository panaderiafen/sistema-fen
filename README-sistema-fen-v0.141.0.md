# Sistema Fën v0.141.0 — Jornada y vacaciones (con Asistencia)

**Dónde va:** repo **sistema-fen** en GitHub (Add file → Upload files, todo el contenido del zip, Commit). Reglas y caja: sin cambios.
**Antes:** instale **Asistencia v5.5.0** (Apps Script con versión nueva). Sin ella, la ficha avisa "Asistencia todavía no tiene la versión 5.5.0".

## Qué cambia
- Gastos → Equipo → ficha del trabajador: sección nueva **"Jornada y vacaciones"**.
  - **Anotar / Cambiar jornada**: persona en Asistencia, horas semanales del contrato, horario pactado por día (entrada y salida; el día libre vacío) y **saldo inicial de vacaciones** (días hábiles) **al día** que usted elija. Si la persona es nueva: 0 y su fecha de ingreso.
  - **Guardar y enviar a Asistencia**: se envía primero a Asistencia y después se guarda en la ficha (queda en el historial de la ficha).
  - **Saldo de vacaciones hoy**: lo calcula Asistencia (saldo inicial + 1,25 por mes completo − vacaciones autorizadas o firmadas). El mismo número se ve en la tablet.
  - Si Asistencia tiene otro dato (horas, horario, saldo o fecha de ingreso), avisa y ofrece **"Enviar de nuevo"**.
- **Comprobantes de vacaciones firmados** en Asistencia se copian solos a **Documentos** de la ficha (tipo nuevo "Comprobante de vacaciones"), una sola vez cada uno, al abrir la ficha.
- Para hablar con Asistencia usa **la sesión del panel admin de Asistencia** en este computador. Si no hay sesión, la ficha lo dice y trae un enlace para abrir Asistencia admin; después, "Reintentar".
- Una persona de Asistencia solo puede estar unida a una ficha.
- Lecturas: ninguna lectura nueva de Firebase. Asistencia se consulta una vez por visita a Gastos, al abrir una ficha del equipo.

## Archivos
- Nuevos: `jornada-modelo.js` (reglas), `asistencia-api.js` (conexión con Asistencia).
- Cambian: `vista-gn.js`, `gn-fs.js`, `trabajadores.js`, `estilos.css`, `config.js` y el resto solo por el número de versión (`?v=0.141.0`).

## Revisar después de subir
- [ ] Abajo a la izquierda dice **v0.141.0**.
- [ ] Abra Asistencia admin en este computador (sesión iniciada).
- [ ] Gastos → Equipo → una persona con contrato → **Anotar jornada** → elija la persona → revise horas y horario (se traen de Asistencia) → escriba el saldo inicial y la fecha de corte → **Guardar y enviar**.
- [ ] La ficha muestra "Saldo de vacaciones hoy" y "Al día con Asistencia".
- [ ] Si esa persona tiene vacaciones firmadas en Asistencia, aparecen en Documentos como "Comprobante de vacaciones".
- [ ] En Asistencia admin → trabajadores → horario pactado, esa persona dice "se edita en Sistema Fën".
