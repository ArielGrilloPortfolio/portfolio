# FIRULET MAP 0.8.1 - Windows x64

Paquetes Windows aceptados, incluyendo instalación y actualización, y descargas públicas verificadas el 9 de diciembre de 2026.

- Editar notas con zoom horizontal conserva la región temporal visible.
- Los tooltips interfieren menos con notas pequeñas y gestos de edición.
- Arrastrar entre cuerdas conserva la selección múltiple en guitar roll.
- Las sugerencias iniciales de cuerdas priorizan mantener la mano en una zona
  cercana del mástil. Al abrir proyectos se respetan las cuerdas ya guardadas.
- El arrastre MIDI de Windows se ejecuta en un proceso auxiliar aislado. Un fallo
  nativo de la transferencia informa el error y conserva documento e historial
  Undo en el editor. Exportación completa, Use range y cancelación con Esc fueron
  aceptadas en 0.8.1-dev.4.

La causa exacta del cierre nativo intermitente histórico sigue sin demostrarse.
Las pruebas con fallo nativo controlado verifican la contención; no reproducen
aquel cierre. No se garantiza el éxito con todos los destinos externos.

Extraé todo el ZIP portable antes de ejecutar FiruletMap.Desktop.exe. Para el
instalador, cerrá la app y ejecutá el setup como administrador. Ambos incluyen
.NET/Python privados y guías ES/EN. App y setup siguen sin firma digital propia.
Las comprobaciones de arranque/runtime no sustituyen probar instalación y actualización.

Conservá los documentos .firulet y sus WAV originales. Se mantienen compatibilidad
schema 2 y el alcance de análisis monofónico aproximado de la versión anterior.
