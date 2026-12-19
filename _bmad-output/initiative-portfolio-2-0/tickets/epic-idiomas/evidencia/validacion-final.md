# E05 · Validación visual y con lector de pantalla

Se revisó el sitio local de Portfolio 2.0. El commit `3137915` incluye los ajustes y las pruebas de regresión. [Anuncios del lector por página](orca.json) y [auditoría de Chrome](auditoria.json).

## Recorrido visual

Chrome mostró las 16 páginas a 320, 390, 768 y 1440 píxeles. La comprobación de desbordes cubrió títulos, párrafos, enlaces, botones, selectores y resúmenes. Se inspeccionaron capturas de móvil y escritorio. A 320 px la flecha de Audio DSP Lab quedaba aislada. Ahora se mantiene junto a la última palabra y el texto se distribuye en dos líneas.

[Portada de escritorio](portada-1440.png) · [Enlace móvil en español](lab-320-es.png) · [Enlace móvil en inglés](lab-320-en.png)

## Prueba con Orca

Se usaron Orca 43.1, Firefox ESR 153.9, Speech Dispatcher y eSpeak NG en un escritorio Linux aislado. Se enviaron pulsaciones de teclado a Firefox. Se revisó la salida de voz registrada por Orca y se escucharon muestras del audio del menú, de las mediciones y del simulador a través de una salida virtual.

| Recorrido | Resultado |
|---|---|
| Cargar cada página y activar el primer enlace de salto con Tab y Enter | Las ocho páginas por idioma anunciaron el título y el contenido principal. |
| Abrir el menú y salir con Escape | El lector comunicó el estado contraído y expandido. Escape devolvió el foco al botón. |
| Abrir Experiencia, Globant, Juegos Olímpicos y volver al puesto | En ambos idiomas se anunciaron el estado del desplegable, el título del artículo y el control de regreso. |
| Cambiar el idioma de la portada | Firefox expuso el idioma de los textos y el enlace llevó a la otra versión. Orca mantuvo el perfil de voz configurado. Se seleccionaron perfiles español e inglés por separado para comprobar la pronunciación. Algunas funciones del navegador se anunciaron en inglés aun con voz española. |
| Seleccionar 4x en Filo con el tono inicial y pico de 0 dBFS | El lector anunció el estado pulsado y la medición de −87,61 dBc en español y −87.61 dBc en inglés. |
| Activar Paso dos veces y ejecutar la simulación | Se escucharon los pasos 1 y 2 de 16 en ambos idiomas. En inglés se verificó también el anuncio final de resultados idénticos sin una sucesión de avisos automáticos. |

## Incidencia corregida

Orca descartaba eventos del simulador al recibir actualizaciones simultáneas de las 48 celdas. La aplicación ahora agrupa las muestras con una descripción por fila, evita escribir valores idénticos y reserva los anuncios para el avance manual y el resultado. La suite E05 comprueba las descripciones y el estado de la región de avisos. No sustituye una nueva escucha tras cambios importantes.

## Alcance del cierre

Pasaron las 64 auditorías con axe y las pruebas de teclado, tarjetas, casos, mediciones y contador. El servidor de pruebas registró cierres de conexión de Chrome al abandonar páginas. Las pruebas finalizaron con código cero. Esta revisión cubre la combinación de lector y navegador indicada. No acredita otros lectores, cambio automático de voz ni conformidad integral con WCAG. No se publicó en producción.
