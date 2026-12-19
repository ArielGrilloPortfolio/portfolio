# Revisión BMAD del portfolio de Ariel Grillo

19 de diciembre de 2026 · revisión 37ebce8 · Chrome sin interfaz gráfica

Las nueve páginas respondieron HTTP 200 a 390 y 1440 px. No hubo errores de JavaScript sin capturar en la carga. axe-core se ejecutó a 390 px. Las mediciones de transferencia corresponden a una sesión por ancho con caché compartida entre páginas. No son métricas de visitantes reales. Se probaron además las dimensiones del menú a 320 y 768 px. No se descargaron instaladores ni se ejecutó el despliegue.

Las coincidencias entre perspectivas se conservan para mostrar dónde convergen el análisis del código y los escenarios de uso. Los riesgos condicionales de despliegue y de datos incompletos surgen de la lectura del código, no de fallos observados en producción.


## Revisión crítica

**`frontend/index.html:141,159,270,289,308`**  
Cinco fondos JPG transfieren 17,33 MB al abrir la portada. El visitante descarga las tarjetas antes de verlas. Usar picture, srcset, WebP o AVIF y carga diferida bajo el primer pliegue.

**`frontend/styles.css:48-71,574-589`**  
A 390 px el menú fijo termina en y=110 y el título empieza en y=75. A 320 px Contacto termina en x=384. Se oculta el nombre y en pantallas pequeñas se pierde Contacto. Reservar espacio real para la cabecera y colapsar el menú con botón accesible.

**`frontend/index.html:99,116,135,153,171,189`**  
Seis fechas con flecha apuntan a #. El clic devuelve al inicio. Mostrar las fechas con time y quitar la flecha o enlazar a casos reales.

**`frontend/script.js:9-18`**  
El menú cancela la navegación nativa. La URL queda sin la sección elegida. Conservar los fragmentos nativos y usar scroll-margin-top.

**`frontend/index.html:354-356`**  
El contacto depende de iconos externos. Sin la fuente externa se pierde la identificación visual. Mostrar también GitHub, LinkedIn y correo como texto.

**`frontend/index.html:6-8`**  
La portada se llama Mi Portfolio y carece de descripción. La pestaña y los resultados de búsqueda aportan poca información. Incluir nombre, arquitectura .NET y audio DSP en título y descripción.

**`frontend/index.html:28-53`**  
El primer bloque repite la biografía. En móvil cuesta llegar a los proyectos. Dejar una frase de experiencia y un enlace directo a un trabajo demostrado.

**`frontend/index.html:224-227`**  
La tarjeta de Temple mezcla idiomas. La lectura asistida puede pronunciar mal la descripción. Traducir el estado y la descripción o marcar lang=en.

**`frontend/script.js:16,37-51`**  
Las animaciones ignoran la preferencia de movimiento reducido. Persisten animaciones para quienes las desactivaron. Respetar prefers-reduced-motion en JS y CSS.

**`frontend/script.js:54-82`**  
Si se reactiva el formulario comentado, simula éxito sin enviar. Podrían perderse consultas y quedar datos en consola. Retirar el controlador inactivo o confirmar la entrega antes de limpiar.

**`frontend/index.html:370`**  
script.js se sirve sin versión con caché inmutable anual. Un visitante recurrente puede ejecutar una versión anterior. Versionar la URL al cambiar el contenido.

**`frontend/Deploy/portfolio_fe.config:126-129`**  
El fallback devuelve la portada para rutas desconocidas. Los controles por código HTTP pueden pasar por alto enlaces rotos. Probar una respuesta 404 real conservando los alias y las rutas válidas.

**`.github/workflows/ci-cd.yml:18-33`**  
El script remoto no exige explícitamente éxito en cada paso. Un fallo intermedio podría pasar inadvertido. Usar set -eu, git pull --ff-only y condicionar la recarga a nginx -t.

**`frontend/index.html:25-365`**  
axe detecta contenido fuera de regiones y ausencia de main. Se dificulta navegar por regiones. Envolver el contenido principal en main y añadir salto al contenido.

**`frontend/filo/index.html:34-150`**  
axe marca una discrepancia de nombre en .lab-figure. Un comando por voz puede no identificar el enlace. Incluir el texto visible en el nombre accesible.

**`frontend/audio-dsp-lab/index.html:1-100`**  
axe encuentra regiones de navegación sin nombre único. El lector de pantalla no las distingue fácilmente. Distinguir las navegaciones mediante aria-label.

## Casos límite

**`frontend/script.js:9-18`**  
Se navega entre secciones y se pulsa Atrás. No se restaura la sección previa. Usar fragmentos nativos.

**`frontend/script.js:11-51`**  
El visitante pide movimiento reducido. Continúa el movimiento. Omitir animaciones y usar desplazamiento instantáneo.

**`frontend/script.js:101-124`**  
Se abre una sección sin otro evento de scroll. Puede faltar el indicador de sección. Inicializar el enlace activo al cargar.

**`frontend/filo/testing.js:9-33`**  
Falta el fichero de datos o una combinación de mediciones. Puede quedar un gráfico vacío o anterior. Validar datos y mostrar un estado de indisponibilidad.

**`frontend/filo/download-count.js:18-20`**  
La descarga tarda más de cinco segundos. La cifra puede quedar desactualizada. Actualizar al recuperar foco con reintentos limitados.

**`frontend/filo/download-count.js:2-12`**  
Dos consultas terminan en orden inverso. El total visible puede retroceder. Descartar respuestas de peticiones anteriores.

**`frontend/Deploy/portfolio_fe.config:57-114`**  
Una URL de producto sin barra recibe parámetros de campaña. Se puede perder la atribución. Preservar $is_args$args como en Audio DSP Lab.

**`frontend/Deploy/portfolio_fe.config:126-129`**  
Un enlace inexistente alcanza el fallback. Se muestra la portada en lugar de un error. Probar una URL inexistente y exigir 404.

**`.github/workflows/ci-cd.yml:18-33`**  
Falla cd, git pull o cp. Podría quedar publicada una revisión anterior. Abortar al primer error y comprobar la revisión.

**`.github/workflows/ci-cd.yml:22-33`**  
La nueva configuración es inválida tras la copia. El siguiente arranque puede fallar. Respaldar y restaurar archivos y enlaces si falla nginx -t.

**`.github/workflows/ci-cd.yml:2-20`**  
Dos pushes disparan despliegues simultáneos. Las ejecuciones compiten por los mismos archivos. Serializar el trabajo con concurrency.

## Pruebas faltantes

**`frontend/styles.css:298-318`**  
La marca puede interceptar clics en tarjetas. Enlaces visibles pero inutilizables. Probar ratón y Tab + Enter en Filo, Temple y Brasa.

regression-gap · `frontend/index.html:214,227,240` · El flujo solo despliega y AGENTS.md pide verificación manual.

**`frontend/filo/download-count.js:5-12`**  
Cambia la conversión de bytes a transferencias. Cifras falsas. Simular HEAD de 10 bytes, 11 bytes y HTML. Esperar 5, oculto y oculto.

regression-gap · `frontend/filo/index.html:34` · No hay pruebas del consumidor en el repositorio.

**`frontend/Deploy/portfolio_fe.config:4-6,103`**  
Se modifica el filtro de transferencias. Se infla el contador. Con ZIP local comprobar que solo GET completo suma dos bytes. Excluir HEAD, 206 y sumas.

regression-gap · `frontend/filo/download-count.js:5-10` · nginx -t comprueba sintaxis y no el comportamiento.

