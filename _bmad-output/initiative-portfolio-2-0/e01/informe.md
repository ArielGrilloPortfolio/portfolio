# E01 · Pruebas locales de portada

Chrome local, raíz frontend en 127.0.0.1, altura 844 px y escala 1. Para repetir las comprobaciones históricas en la revisión ea3b557fa43720bde69214b523309351ca075a61, ejecutar `node tooling/scripts/e01.cjs` desde la raíz con Python, Chrome y playwright-core disponible en NODE_PATH.

## Transferencia inicial a 390 px

Tres contextos nuevos sin desplazamiento, hasta inactividad de red. Suma de transferSize de Resource Timing y documento por separado mediante Navigation Timing. [Registro por solicitud](transfer.json).

| Carga | Recursos Timing | HTML Timing | Recursos CDP | HTML CDP | Fallos |
|---|---:|---:|---:|---:|---:|
| 1 | 37.139 | 28.511 | 296.786 | 28.399 | 0 |
| 2 | 37.139 | 28.511 | 296.760 | 28.399 | 0 |
| 3 | 37.139 | 28.511 | 296.782 | 28.399 | 0 |

La mediana de recursos fue de **296.782 bytes** según encodedDataLength de Chrome DevTools Protocol (CDP), incluidas dos fuentes que no aparecen en los 37.139 bytes de Resource Timing. Ambas medianas quedan por debajo de un millón de bytes frente a los 17,5 MB de referencia del plan. Todas las respuestas HTTP fueron 200. No hubo solicitudes iniciales de tarjetas.

En una sesión adicional a 390 px con movimiento normal se comprobaron animaciones activas y se decodificaron las nueve imágenes JPG tras retirar las fuentes WebP del DOM.

## Recorridos con movimiento reducido

| Ancho y captura inicial | Inicio del título (px) | Navegación | Destino |
|---|---:|---|---|
| [320](320-inicio.png) | 136 | [Menú](320-menu.png) | [Proyectos](320-proyectos.png) |
| [390](390-inicio.png) | 136 | [Menú](390-menu.png) | [Proyectos](390-proyectos.png) |
| [768](768-inicio.png) | 193 | [Menú](768-menu.png) | [Proyectos](768-proyectos.png) |
| [1440](1440-inicio.png) | 167 | Barra completa | [Proyectos](1440-proyectos.png) |

1. En los cuatro anchos el título quedó debajo de la barra y el ancho del documento coincidió con la ventana. Contacto quedó visible y funcionó también sin JavaScript. En los tres anchos compactos, Enter abrió el menú, Escape devolvió el foco al botón y el clic permitió volver a abrirlo.
2. Experiencia → Proyectos → Atrás → recarga recuperó Experiencia. Se comprobaron destino del fragmento, foco, posición y enlace activo. Chrome no detectó animaciones iniciales con movimiento reducido.
3. Al desplazar se decodificaron las nueve miniaturas con object-fit cover. Clic y Enter en los enlaces de las tarjetas abrieron filo/, temple/, brasa/ y firulet-map/ en cada ancho con estado HTTP 200 y título del producto correspondiente. Los href de navegación y contenido coinciden con la revisión de partida. Las fichas, guías, descargas y capturas originales permanecen intactas. No se descargaron instaladores ni se publicó.

También pasaron node --check para ambos scripts y git diff --check.

## Comprobaciones complementarias

Con Chrome táctil emulado a escala 2, el menú y el título se comprobaron entre 320 y 1440 px. Al activar Temple inmediatamente después de entrar en Proyectos y volver con Atrás, Chrome restauró la página desde BFCache y conservó el foco en el enlace de Temple. Sin las fuentes WebP de picture, las nueve miniaturas cargaron como JPG en Chrome con movimiento normal.

La comparación local con la revisión de partida (5e3d845e518f429b0826f36c4014b1f3e57ce7d1) dio una mediana de 17.791.229 bytes totales antes y 325.181 después, incluyendo HTML y fuentes en CDP. La reducción inicial es del 98,2 %. Esta prueba no mide el tráfico acumulado tras desplazarse ni el rendimiento de producción.
