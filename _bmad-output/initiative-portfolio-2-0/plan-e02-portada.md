---
title: "E02 · Portada C1 de Ariel Grillo"
type: feature
ticket: ''
created: '2026-12-19'
status: built
baseline_revision: 'ea3b557fa43720bde69214b523309351ca075a61'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: ["AGENTS.md", "_bmad-output/initiative-portfolio-2-0/tickets/epic-identidad/epic-identidad.md"]
---

<frozen-after-approval reason="C1 aprobada por Ariel">

## Intent

**Traces:** CAP-2, OKR-2, INV-1

**Problem:** La portada de E01 repite la biografía y esconde los productos. Ariel aprobó C1 con todas las correcciones y pidió implementarla y cerrar las tres historias.

**Approach:** Reproducir la variante aprobada local .local/e02-preview/proyectos.html en el frontend estático real. Mantener el diseño, contenido, orden y navegación de esa variante. Éxito si se llega al perfil, proyectos, experiencia y contacto desde los cuatro anchos.

## Boundaries & Constraints

**Always:** INV-1 mantiene rutas, fragmentos, guías, descargas y fichas. Seis tarjetas visibles Filo, Temple, Brasa, FIRULET MAP, Trama con laboratorio (encuadre 51%) y Goal Tracker con captura real. Mantener Audio DSP Lab, estados de candidato, 6 puestos desplegables, habilidades y contacto textual. Mantener funcionalidad E01 sin JS y por teclado.

**Never:** Sin ilustración inicial, enlaces a variantes, formulario, Harmonizer ni Backery Admin en la portada. No borrar archivos históricos. Sin cambios en productos, servidor, Git ni despliegue.

## I/O & Edge-Case Matrix

| ID | Escenario | Entrada | Resultado | Alternativa |
|---|---|---|---|---|
| CAP-2 | Perfil | Abrir inicio | Marca, texto y acciones C1 | Sin iconos externos |
| OKR-2 | Acciones | Ratón y Enter | Foco y destino correctos | Atrás y Escape |
| INV-1 | Tarjetas | Abrir fichas | Rutas y títulos vigentes | Enlaces externos comprobados sin enviar datos |
| CAP-2 | Contacto | Sin JS o CDN | Correo, GitHub y LinkedIn disponibles | Dirección visible |
| OKR-2 | Rendimiento | Tres cargas limpias a 390 px | Mediana de recursos inferior a 1 MB | Fallar ante recursos perdidos |

</frozen-after-approval>

## Code Map

- .local/e02-preview/proyectos.html, styles.css, e02.css, distribucion.css y orden.js constituyen la referencia aprobada. No cambiar la vista previa.
- frontend/index.html, styles.css y script.js son el sitio real. Mantener semántica HTML válida, foco, menú móvil, anclas y accesibilidad. Consolidar CSS legible sin reglas de prototipos descartados. Evitar selectores sin uso y duplicación. Versionar recursos.
- Copiar las seis miniaturas finales desde la vista previa a frontend/images con nombres descriptivos. Usar imágenes responsivas y carga diferida. Mantener respaldo JPEG cuando corresponda.
- tooling/scripts/e01.cjs verifica E01. Adaptar el script a las seis tarjetas de C1 conservando comprobaciones relevantes y separando la evidencia nueva de E01. No alterar mediciones históricas.

## Tasks & Acceptance

**Execution:**
- [x] frontend/index.html y frontend/styles.css — integrar el diseño C1 y las miniaturas reales en frontend/images.
- [x] frontend/script.js — mantener navegación, movimiento reducido, foco e historial con el nuevo orden y secciones cortas.
- [x] tooling/scripts/e01.cjs — actualizar regresión y verificar las tres historias. Guardar capturas y resultados en _bmad-output/initiative-portfolio-2-0/tickets/epic-identidad/evidencia sin editar la planificación ni otros artefactos BMAD.

**Acceptance Criteria:**
- CAP-2: WHEN the homepage loads, the visitor shall see the approved introduction and six directly accessible projects.
- OKR-2: WHEN users select either action, focus shall reach the corresponding section without obstruction.
- INV-1: WHEN users navigate the site, the existing product and contact destinations shall remain available.

## Implementation Notes

C1 integrada. [Informe de cierre](tickets/epic-identidad/evidencia/informe.md). La medición CDP incluye las miniaturas que Chrome anticipa al estar los proyectos junto al inicio.

## Plan Change Log

## Review Triage Log

Revisión rápida · tres hallazgos medios y uno descartado.

- medium / patch · Se registraron las comprobaciones externas por separado para mantener la prueba local. LinkedIn devolvió HTTP 999. Se verificó el enlace original, sin confirmar el perfil remoto.
- medium / patch · El test acepta ambos PNG de Goal Tracker y decodifica las seis variantes grandes con DPR 2.
- medium / patch · El test exige que el título de destino esté dentro de la pantalla y debajo del menú.
- false · La implementación se limitó al sitio, pruebas y evidencia. El cierre de las historias es trabajo de gestión solicitado aparte. La regularización de E01 se registró en otro commit.

## Design Notes

C1 sin enlace de comparación. Conservar AG, azul noche, ámbar y menú compacto. Comprobar que la cabecera activa represente correctamente el ancla incluso al final de página.

## Verification

- node --check frontend/script.js
- node --check tooling/scripts/e01.cjs
- node tooling/scripts/e01.cjs con NODE_PATH=C:/Users/Usuario/AppData/Local/Temp/portfolio-bmad-37ebce8/node_modules (playwright-core y sharp disponibles). Usar Chrome de sistema y servidor temporal separado. No detener servidores 8765/8766.
- git diff --check
- Comprobar visualmente y guardar capturas a 320, 390, 768 y 1440 px, validar recorridos de teclado y recursos.
