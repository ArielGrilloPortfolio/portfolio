# Revisión integral de Portfolio 2.0

**Recomendación** — Mantener la rama separada de producción hasta comprobar la recuperación ante fallos de recarga y corregir la duración del proyecto GPS. Completar la prueba con lector de pantalla antes de cerrar E05.

Se revisaron 210 archivos modificados entre `37ebce8` y `01422d5`. El [flujo de GitHub Actions](https://github.com/ArielGrilloPortfolio/portfolio/actions/runs/50501100487) aprobó verify y omitió deploy por tratarse de una rama de trabajo. No se conectó a la VPS. El registro avisa que cuatro acciones dirigidas a Node 20 corrieron bajo Node 24. Revisar su actualización en la siguiente revisión del flujo.

## Evidencia por épica

| Épica | Comprobación | Pendiente o límite |
|---|---|---|
| E01 | Mediana de tres cargas de 137 590 bytes de recursos más 28 405 de HTML en Chrome a 390 px. | Foco al pasar entre anchos. |
| E02 | Portada C1, seis tarjetas y recorridos de teclado y ratón. | Repetir el recorrido de tarjetas desde la portada inglesa. |
| E03 | 12 recorridos de casos aprobados. | Distinguir el período laboral de Belatrix de la duración del proyecto GPS. |
| E04 | Productos, 24 combinaciones de mediciones y contador simulado. | Compartir la selección de Filo y controlar el peso de las fichas. |
| E05 | 16 páginas, 456 referencias y 64 auditorías automáticas. | Conservar el contexto y completar la validación con lector de pantalla. |
| E06 | Nginx aislado, 404, alias, pruebas de recuperación y concurrencia. | Comprobar la configuración efectivamente cargada y la recuperación si falla la restauración. |

## Hallazgos BMAD

Las observaciones de los tres enfoques se conservan por separado. Hay coincidencias sobre el cambio de idioma, la restauración y sus pruebas. Los escenarios no ensayados describen riesgos, no incidentes de producción. [Datos en JSON](hallazgos.json).

### Revisión crítica

**`frontend/languages.js:4-11`** — Abrir Globant, abrir Adevinta y cerrar Adevinta restablece el fragmento original aunque Globant siga abierto. El cambio de idioma pierde el puesto que se estaba leyendo.

Al cerrar, conservar el último puesto todavía abierto dentro de Experiencia.

Chrome a 390 px. Al cerrar Adevinta, Globant seguía abierto pero EN apuntaba a #experiencia_compañias.

**`frontend/languages.css:16-19,32-35`** — El selector de idioma se reordena visualmente con CSS, pero conserva su posición original al pulsar Tab. El foco salta de izquierda a derecha y vuelve atrás en la cabecera.

Alinear el orden del DOM con la presentación y probar el recorrido completo en ambos anchos.

**`frontend/script.js:11-18`** — Al pasar de escritorio a móvil con un enlace de navegación enfocado, syncLayout oculta el menú y deja el foco fuera del control visible. Al rotar o ampliar la pantalla el usuario de teclado pierde la posición.

Transferir el foco al botón si se va a ocultar un enlace enfocado y al enlace activo al ocultar el botón.

Con el foco en Inicio, al pasar de 1440 a 390 px en Chrome, document.activeElement pasó a BODY.

**`frontend/filo/testing.js:16-24`** — La selección actualiza solo el enlace al otro idioma. Tras cambiar los parámetros y recargar una URL previamente compartida se restauran los valores antiguos. La URL copiada puede mostrar otra medición.

Sincronizar los parámetros del documento con history.replaceState al modificar controles.

En Chrome, partiendo de 8x, cambiar el tono a 1493 y el modo a 4x mostró −88,13 dBc. Al recargar se volvió a 8x y −87,59 dBc.

**`frontend/Deploy/portfolio_fe.config:2-5,139-140`** — La respuesta para cualquier valor de v es inmutable, pero el servidor sirve siempre el archivo del enlace current. Al recuperar una entrega, un cliente puede conservar durante un año bytes de otra revisión bajo la misma URL.

Usar nombres con huella de contenido y mantener versiones anteriores o exigir revalidación para rutas mutables.

**`tooling/scripts/check_site.py:54-66`** — El control de versiones compara solo la base inmediata. Un recurso que vuelve a usar v=1 tras pasar por v=2 evita el control. Una visita anterior puede seguir usando una versión obsoleta.

Validar la versión contra la huella del archivo y cubrir una secuencia 1 → 2 → 1 con contenido distinto.

**`tooling/scripts/deploy.sh:17-24,66-83`** — Cada ejecución conserva una copia completa incluso si falla la validación. Los reintentos pueden llenar el disco y dificultar la restauración.

Definir retención, verificar espacio libre y depurar solo revisiones inactivas fuera de la ventana de recuperación.

**`tooling/scripts/deploy.sh:41-56`** — La recuperación hereda set -e. Un fallo copiando la primera configuración impide restaurar current y probar Nginx. La recuperación puede quedar a medias sin emitir el aviso previsto.

Intentar cada restauración de forma independiente, acumular errores y alertar con la ruta del respaldo.

**`tooling/scripts/deploy.sh:66-83`** — El enlace current cambia antes de comprobar el contenido de las portadas. El ensayo con en.html ausente expone esa entrega hasta el retorno. Durante el intervalo de verificación la web puede devolver errores a visitantes reales.

Validar los archivos de la candidata antes del cambio y mantener las comprobaciones posteriores.

**`tooling/scripts/deploy.sh:67-83`** — Las comprobaciones de contenido pueden pasar con workers anteriores porque también usan current. La solicitud de recarga no garantiza que hayan arrancado los nuevos workers. El despliegue puede quedar marcado como correcto con reglas de Nginx anteriores.

Generar un identificador de configuración servido por Nginx y exigir que aparezca tras la recarga.

**`.github/workflows/ci-cd.yml:66-70`** — Si main avanzó, la ejecución anterior sale con código cero aunque no haya publicado el commit probado. Una ejecución verde puede interpretarse como una entrega efectivamente publicada.

Registrar explícitamente la omisión en el resumen y distinguirla de una publicación verificada.

**`frontend/index.html:364-372, frontend/en.html:336-342`** — Las dos portadas asocian el proyecto GPS a julio de 2007–noviembre de 2013. El contraste con el CV de E03 indica dos meses dentro de Belatrix. Un lector puede atribuir más de seis años a un proyecto de dos meses.

Mostrar Belatrix como empleador del período y aclarar que el proyecto duró dos meses. No inventar las fechas exactas.

tickets/epic-trayectoria/epic-trayectoria.md, línea 89

### Casos límite

**`frontend/languages.js:6-11`** — Se abre Adevinta desde #datos-deportivos y luego se cierra Globant. El selector vuelve a Experiencia y pierde el puesto de Adevinta abierto.

Al cerrar un puesto, conservar el fragmento del último puesto que siga abierto.

**`tooling/scripts/e01.cjs:8-9`** — El puerto 8764 ya sirve otra copia del portfolio. La prueba puede aprobar una versión distinta de la candidata.

Usar TEST_SITE del servidor dinámico y comprobar que el proceso propio arrancó.

**`tooling/scripts/check_site.py:33-34`** — Ambas traducciones apuntan al mismo ZIP erróneo o inexistente. El enlace roto pasa las comprobaciones sin detectar la pérdida de una descarga.

Comparar rutas /downloads/ con un inventario local aprobado por versión y producto.

**`tooling/scripts/check_site.py:64-65`** — Cambia un GIF, ICO, WOFF o TTF versionado conservando su URL. Clientes con caché inmutable conservan el recurso antiguo hasta un año.

Alinear las extensiones con Nginx y normalizar Path(dest).suffix.lower().

**`tooling/scripts/deploy.sh:59-67`** — La sesión SSH termina por SIGHUP después de sustituir la configuración. El resultado depende de cómo el intérprete procese EXIT ante la señal. El ensayo no demuestra la recuperación en esa situación.

Incluir HUP en las trampas de interrupción y desactivarlas al terminar.

**`tooling/scripts/deploy.sh:42-56`** — La restauración de un archivo falla antes de recuperar el enlace current. Con set -e se interrumpe la recuperación y queda activa la revisión fallida.

Registrar errores por operación, continuar la restauración y emitir URGENT si alguna falla.

**`tooling/scripts/deploy.sh:44-56`** — El commit 02f557b describe una reversión atómica. Solo current cambia con mv. Las configuraciones se borran y copian secuencialmente. Otra recarga concurrente puede observar una configuración incompleta.

Preparar la configuración en una ruta temporal y sustituirla por renombrado. Delimitar en la documentación qué transición es atómica.

claim · high

**`frontend/languages.js:3-13, frontend/script.js:35-45`** — Después de entrar por #proyectos_personales y desplazarse a Contacto, la navegación marca Contacto pero EN mantiene el fragmento anterior. El visitante vuelve a Proyectos al cambiar de idioma.

Usar la sección visible al cambiar de idioma y conservar el fragmento concreto cuando el caso siga a la vista.

Reproducido en Chrome a 390 px con la portada española.

### Cobertura de pruebas

**`frontend/filo/download-count.js:10`** — La prueba sustituye fetch sin comprobar método ni URL. Cambiar HEAD a GET ocultaría el contador real y las respuestas simuladas seguirían mostrando 21.

Con Playwright, interceptar solo /filo/download-count y responder 200 a HEAD y 405 a GET. Verificar que se muestran 21 descargas para 42 bytes en ambos idiomas.

tooling/scripts/e04.cjs:103-114 devuelve respuestas independientes de la solicitud. tooling/scripts/test_delivery.sh:89,97 prueba Nginx por separado.

frontend/filo/index.html:41 · broken-verification-gap

**`frontend/languages.js:6-9`** — La prueba empieza con el fragmento de un caso ya abierto. Si se pierde el evento toggle, una persona que abrió el puesto manualmente vuelve al inicio de Experiencia.

Abrir Adevinta desde Experiencia sin fragmento de caso, cambiar de idioma y comprobar #adevinta abierto y enfocado.

tooling/scripts/e05.cjs:64-69 usa #datos-deportivos. tooling/scripts/e03.cjs:24-28 abre puestos sin cambiar idioma.

frontend/index.html:41 · regression-gap

**`frontend/en.html:83-131`** — Los recorridos de tarjetas empiezan siempre en español. Una tarjeta inglesa dirigida a /filo/es.html seguiría apuntando a una página válida y pasaría las auditorías.

Desde /en.html abrir las cuatro fichas con ratón y teclado. Verificar ruta, idioma inglés y regreso a /en.html#proyectos_personales.

tooling/scripts/e01.cjs:163-174 y e04.cjs:17-22 recorren la portada española. e05.cjs:51-60 valida el selector y los alternates.

frontend/en.html:83 · regression-gap

**`tooling/scripts/deploy.sh:67`** — El simulador no induce un error al recargar Nginx. Si se ignora el error de recarga, el enlace puede mostrar los nuevos archivos con reglas de Nginx anteriores.

Hacer que el sustituto de systemctl falle una sola vez después de cambiar current. Exigir salida fallida y ejecutar check_restore con una respuesta HTTPS de la versión anterior.

tooling/scripts/test_delivery.sh:41-46 solo provoca configuración inválida y ausencia de en.html.

tooling/scripts/test_delivery.sh:35-46 · regression-gap

**`tooling/scripts/deploy.sh:16`** — Dos procesos terminan con una revisión coherente, pero la prueba no fuerza solapamiento en la sección protegida. Sin bloqueo, una ejecución que el sistema operativo serialice por casualidad podría pasar y otra podría mezclar configuraciones y archivos.

Pausar la primera recarga mediante una barrera, iniciar la segunda entrega, comprobar que current y la configuración no cambian hasta liberar la primera y verificar después ambas revisiones.

tooling/scripts/test_delivery.sh:48-55 acepta cualquiera de ambos SHA finales y espera los dos procesos sin observar el estado intermedio.

tooling/scripts/test_delivery.sh:48-55 · broken-verification-gap

**`frontend/brasa/es.html:30`** — La medición de peso de las fichas solo exige una cifra positiva. Brasa y Temple podrían volver a transferir varios MB sin fallar CI.

Definir presupuestos por ficha y ancho, con margen sobre la evidencia de E04. Probar que volver a los PNG originales supera el presupuesto.

tooling/scripts/e04.cjs:27-31 registra los bytes. e01.cjs:69-72 aplica el límite de un MB solo a portada.

tooling/scripts/e04.cjs:27-31 · broken-verification-gap

**`tooling/scripts/e05.cjs, tickets/epic-idiomas/epic-idiomas.md:83`** — Queda pendiente la validación con lector de pantalla en ambos idiomas. Un nombre o aviso puede pasar axe y seguir siendo confuso al escucharlo.

Recorrer menú, casos, cambios de idioma, mediciones y simulador con lector de pantalla y registrar anuncios y foco.

La historia 5.3 sigue en curso. El control de main usa ariaSnapshot.

Visitantes con lector de pantalla · missing-verification-gap

**`.github/workflows/ci-cd.yml:22-31, tooling/scripts/check_site.py:73-75`** — El primer push de una rama aporta una base de ceros y omite la comparación de versiones de caché. La primera ejecución puede aparecer verde sin comparar recursos con main.

Tomar el ancestro común con origin/main para una rama nueva.

La comprobación solo se invoca con una base distinta de 40 ceros. Se comprobó origin/main por separado en local.

Nuevas ramas codex · missing-verification-gap
