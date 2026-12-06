# FIRULET MAP 0.8.0 — Windows x64

Paquetes aceptados en Full UAT, con instalación y actualización comprobadas por el usuario. Descargas públicas verificadas por SHA256.

Guitar roll aparece encima del piano, con selección y cursor compartidos,
divisor ajustable y tabla plegada inicialmente. Ofrece guitarra 6/7 y bajo 5/6
en afinación estándar. El número es el traste (0–24): borde discontinuo para
sugerencias y continuo para asignaciones manuales. Un cambio de cuerda conserva
altura y tiempos; cambiar altura desde el piano o por octava recalcula el traste
y busca otra cuerda válida. Undo/Redo incluye instrumento, cuerda y altura.

Grid Detect utiliza la caja de un compás para proponer BPM con compás fijo o
compás/resolución con BPM fijo. Revisá antes de Apply. Play loop repite el rango;
Stop, cambiar bordes o cerrar el documento detiene el loop. No cuantiza notas.

Los documentos anteriores schema 1 se abren sin reescribirlos. Save escribe
schema 2 con instrumento y posiciones; una app anterior puede rechazarlo.
Conservá una copia del documento anterior y su WAV. No se altera el audio ni
la curva medida. No se persiste el historial Undo/Redo entre aperturas.

Portable: extraer todo el ZIP y ejecutar FiruletMap.Desktop.exe. Instalador:
extraer y ejecutar el setup con administrador; cerrar la app antes de actualizar.
Ambos incluyen .NET/Python privados y guías ES/EN, sin cambios a runtimes globales.
App y setup sin firma propia. No se afirma prueba en Windows limpio.

La transcripción sigue siendo aproximada y monofónica. Sin acordes, grabación,
mapas de tempo ni macOS en esta entrega. Las posiciones sugeridas no prueban
la digitación real ni garantizan que un bend sea físicamente ejecutable.
