---
title: "E01 · Navegación móvil y rendimiento"
type: feature
ticket: ''
created: '2026-12-19'
status: built
baseline_revision: '5e3d845e518f429b0826f36c4014b1f3e57ce7d1'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: ["AGENTS.md", "_bmad-output/initiative-portfolio-2-0/tickets/epic-movil/epic-movil.md"]
---

<frozen-after-approval reason="Alcance de las tres historias confirmado por el usuario">

## Intent

**Traces:** CAP-1, INV-1, OKR-1

**Problem:** A 390 px la barra tapa el nombre y a 320 px se pierde Contacto. Las imágenes de tarjetas dominan los 17,5 MB iniciales.

**Approach:** Recuperar el recorrido desde el inicio hasta las tarjetas y el contacto mediante una cabecera adaptable, navegación nativa por anclas e imágenes diferidas. Éxito si las tres historias pasan en los cuatro anchos y la mediana de recursos móviles queda por debajo de un millón de bytes.

## Boundaries & Constraints

**Always:** INV-1 conserva las rutas públicas, anclas, guías, instaladores históricos y capturas originales. Mantener el sitio estático y la interacción de los plugins.

**Never:** No desplegar, modificar las fichas, descargar instaladores, rediseñar la marca de E02 ni alterar el contenido profesional de E03.

## I/O & Edge-Case Matrix

| ID | Escenario | Entrada | Resultado | Alternativa |
|---|---|---|---|---|
| CAP-1 | 1.1 Menú | Teclado, puntero y Escape | Contacto visible al abrir, Escape devuelve el foco | Sin JS mantener enlaces accesibles |
| CAP-1 | 1.2 Historial | Experiencia, Proyectos, Atrás y recarga | Fragmento y destino coherentes | Con movimiento reducido omitir animaciones |
| INV-1 | 1.3 Tarjetas | Desplazar y activar por teclado o clic | Miniaturas proporcionadas y enlaces originales | JPG para clientes sin WebP |
| OKR-1 | Carga | Tres sesiones limpias sin scroll | Mediana de recursos menor a 1 MB | Registrar HTML aparte y fallos de red |

</frozen-after-approval>

## Code Map

- frontend/index.html contiene la barra, cinco secciones y nueve fondos JPG decorativos.
- frontend/styles.css fija la barra y el alto de las tarjetas. Conservar las reglas de .plugin-brand y el recorte de FIRULET MAP.
- frontend/script.js cancela los fragmentos nativos y asigna animaciones en línea. Eliminar esa interferencia.
- frontend/images contiene los originales. Crear variantes sin sobrescribirlos.

## Tasks & Acceptance

**Execution:**
- [x] frontend/index.html y frontend/styles.css — adaptar cabecera, reservar altura, separar acciones y evitar desbordes.
- [x] frontend/script.js — sincronizar menú, foco, historial, enlace activo y preferencia de movimiento.
- [x] frontend/images y frontend/index.html — generar miniaturas responsivas, diferir peticiones y versionar CSS y JS.
- [x] tooling/scripts — comprobar la matriz en Chrome local, documentar medidas y contrastar destinos.

**Acceptance Criteria:**
- CAP-1: WHEN the viewport changes, the header shall leave the initial title unobscured at 320, 390, 768 and 1440 pixels.
- INV-1: WHEN a user activates a plugin card, the browser shall reach its existing product page.
- OKR-1: WHEN three cold loads finish, the report shall list separate resource and HTML transfer sizes.

## Implementation Notes

Las tres historias se implementaron en una sola entrega de E01. [Pruebas, métricas y capturas](e01/informe.md). Los originales de 500 px conservan el JPG como respaldo sin ampliar. Las cinco imágenes grandes usan variantes de 480 y 960 px.

## Plan Change Log

## Review Triage Log

Quick · Tres hallazgos medios corregidos. Sin pendientes.

- medium / patch · pageshow podía quitar el foco restaurado. Se conserva en BFCache y al llegar hashchange con un enlace ya enfocado. Verificado con retorno real desde Temple.
- medium / patch · Una página de error podía pasar por ficha. El recorrido exige HTTP 200 y título específico para cada producto.
- medium / patch · La medición aceptaba respuestas fallidas. El control comprueba respuestas, transferencias completas y medianas con CDP y Resource Timing.

## Design Notes

Mantener las tarjetas en HTML para que los enlaces funcionen sin JavaScript. Compartir estilos de miniatura y aprovechar la selección de recursos del navegador. Evitar cargar una biblioteca en producción.

## Verification

- node --check frontend/script.js
- Servir frontend como raíz en loopback y probar con Chrome. Registrar anchos, foco, historial, enlaces, recursos y capturas en el informe de E01.
- git diff --check

Herramientas locales de prueba disponibles en C:\Users\Usuario\AppData\Local\Temp/portfolio-bmad-37ebce8/node_modules (playwright-core con Chrome y sharp para conversión de formatos).
