---
type: initiative
status: done
title: Portfolio 2.0
parent: none
okrs: ["OKR-1", "OKR-2", "OKR-3", "OKR-4", "OKR-5", "OKR-6", "OKR-7"]
sources: ["AGENTS.md", "docs/portfolio-publication.md", "_bmad-output/initiative-portfolio-2-0/auditoria.md"]
risk: high
---

# Portfolio 2.0

## Description

Plan de trabajo del 19 de diciembre de 2026. La revisión de la versión `37ebce8` encontró que el menú móvil oculta el nombre de Ariel y que cinco imágenes suman 17,33 MB. La primera entrega debe resolver ambos problemas sin esperar al rediseño.

## Outcome

Quien visita el portfolio puede reconocer el perfil de Ariel Grillo, evaluar su trabajo en arquitectura de software y audio DSP y contactarlo desde un teléfono o una computadora.

## Plan de trabajo

| Épica | Requiere | Esfuerzo relativo |
|---|---|---|
| [E01 · Navegación móvil y rendimiento](tickets/epic-movil/epic-movil.md) | Independiente | Bajo |
| [E02 · Identidad visual y rediseño de portada](tickets/epic-identidad/epic-identidad.md) | E01 | Medio |
| [E03 · Presentación profesional y casos de estudio](tickets/epic-trayectoria/epic-trayectoria.md) | Independiente | Medio |
| [E04 · Productos y Audio DSP Lab](tickets/epic-productos/epic-productos.md) | E02 | Medio |
| [E05 · Internacionalización, SEO y accesibilidad](tickets/epic-idiomas/epic-idiomas.md) | E02 | Medio |
| [E06 · Pruebas automatizadas y despliegue robusto](tickets/epic-entrega/epic-entrega.md) | Independiente | Medio-alto |
| [E07 · Estabilización y preparación para producción](tickets/epic-estabilizacion/epic-estabilizacion.md) | E06 | Alto |

**Primera entrega · Acceso móvil.** Empezar por E01 y reproducir los defectos en 320 y 390 px. En paralelo, E06 prepara pruebas sobre la versión actual y E03 reúne material publicable. Conservar capturas y mediciones antes y después.

**Segunda entrega · Presentación profesional.** Integrar E02 sobre la navegación corregida y sumar los casos de E03. Revisar la primera pantalla y el camino hasta Contacto antes de extender los componentes.

**Tercera entrega · Productos e idiomas.** E04 integra las fichas y el laboratorio. E05 puede preparar navegación, metadatos y accesibilidad en paralelo. Cerrar traducciones después de consolidar textos de E03 y E04.

**Cierre · Verificación integrada.** E06 repite las pruebas sobre la versión candidata, ensaya recuperación y documenta resultados. Coordinar cambios a portada y estilos en ese orden para evitar sobrescrituras. La publicación se tramita aparte.

## OKRs

Metas propuestas para la aceptación. El alcance inicial son las nueve páginas auditadas y las que se agreguen durante la iniciativa.

| ID | Punto de partida | Meta | Comprobación | Responsable |
|---|---|---|---|---|
| OKR-1 | A 390 px el menú tapa el título. A 320 px Contacto termina en x=384. La portada transfiere 17,5 MB de recursos. | Carga inicial inferior a 1 MB y navegación operativa en los cuatro anchos. | Chrome con caché vacía a 390 px, mediana de tres cargas sin scroll. Sumar recursos transferidos y registrar el HTML aparte para comparar con la auditoría. | E01 |
| OKR-2 | La introducción repite la biografía y los botones se tocan en móvil. | Ambos recorridos funcionan en los cuatro anchos sin solapar controles ni perder el presupuesto de carga. | Capturas de la primera pantalla y recorrido con teclado en cada ancho tras integrar la portada. | E02 |
| OKR-3 | Seis fechas con flechas enlazan a #. | Cero enlaces de experiencia sin destino y al menos un caso validado por Ariel. | Inventario de enlaces y revisión de afirmaciones frente al material autorizado antes de publicar. | E03 |
| OKR-4 | Hay cuatro fichas y un laboratorio. Brasa y Temple transfieren unos 6,58 y 4,33 MB en la sesión auditada. | Cuatro fichas y el laboratorio accesibles desde la portada. Las dos versiones de las pruebas de Filo ofrecen resultados equivalentes. | Recorrer las cinco rutas y comparar una misma selección en pruebas y testing. Repetir con datos bloqueados y registrar bytes por ficha. | E04 |
| OKR-5 | Portada sin descripción, idiomas mezclados y avisos de axe en portada, Filo y laboratorio. | Todas las páginas públicas tienen título, descripción e idioma correctos, sin los avisos auditados ni destinos de idioma inexistentes. | Auditar las nueve rutas iniciales y las nuevas con axe, teclado, lector de pantalla y revisión de metadatos en cada idioma. | E05 |
| OKR-6 | El push a main ejecuta el despliegue sin pruebas del frontend. | Una regresión bloquea la entrega, una configuración inválida se revierte y una URL inexistente devuelve 404. | Simular en entorno aislado fallos, dos entregas concurrentes y una ejecución correcta. Guardar revisión, resultados y evidencia de recuperación. | E06 |
| OKR-7 | 28 observaciones de la revisión integral. | Corregir los recorridos y verificar la activación y la recuperación en aislamiento. | Contrastar cada observación con evidencia y explicitar las pendientes. | E07 |

## Capabilities

| ID | Capacidad | Épica | Indicador |
|---|---|---|---|
| CAP-1 | [Navegación móvil y rendimiento](tickets/epic-movil/epic-movil.md) | E01 | OKR-1 |
| CAP-2 | [Identidad visual y rediseño de portada](tickets/epic-identidad/epic-identidad.md) | E02 | OKR-2 |
| CAP-3 | [Presentación profesional y casos de estudio](tickets/epic-trayectoria/epic-trayectoria.md) | E03 | OKR-3 |
| CAP-4 | [Productos y Audio DSP Lab](tickets/epic-productos/epic-productos.md) | E04 | OKR-4 |
| CAP-5 | [Internacionalización, SEO y accesibilidad](tickets/epic-idiomas/epic-idiomas.md) | E05 | OKR-5 |
| CAP-6 | [Pruebas automatizadas y despliegue robusto](tickets/epic-entrega/epic-entrega.md) | E06 | OKR-6 |
| CAP-7 | [Estabilización](tickets/epic-estabilizacion/epic-estabilizacion.md) | E07 | OKR-7 |

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.
- El usuario realiza las transferencias a la VPS. El asistente solo activa enlaces tras confirmación y verificación de tamaño y SHA256.
- Los casos y las fichas deben distinguir resultados verificables, candidatos experimentales y versiones aceptadas.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.
- **INV-2 — Publicación manual:** The assistant shall activate links only after user upload confirmation and successful size and SHA256 checks.
- **INV-3 — Evidencia:** The portfolio shall distinguish verified results, experimental candidates and accepted releases.

## Done when

- Repetir el recorrido portada → experiencia → caso → contacto a 320, 390, 768 y 1440 px y contrastar OKR-1 a OKR-3.
- Recorrer portada → producto → laboratorio → pruebas de Filo en ambos idiomas. Validar OKR-4 y OKR-5 con teclado y datos ausentes.
- Demostrar OKR-6 con un despliegue simulado fallido y otro correcto. Archivar resultados y comprobar INV-1 a INV-3.

## Boundaries

Conservar el sitio estático. E01 y E02 comparten la portada con E03 y E04. E05 coordina los idiomas y E06 controla Nginx y Actions. Quedan fuera una migración de framework, cambios de DSP, nuevas versiones de instaladores y transferencias a producción.

## References

- [Auditoría BMAD de partida](auditoria.md)
- [Procedimiento de publicación](../../docs/portfolio-publication.md)
- [Reglas del repositorio](../../AGENTS.md)
- [Tablero de épicas](tickets/tickets.toml)

## Notes

- Decision: 2026-12-19 · Ariel solicitó iniciar Portfolio 2.0 con las seis épicas de la revisión BMAD.
- Assumption: El esfuerzo es relativo. Las historias propuestas en cada ficha se detallarán antes de implementar. No hay fechas ni responsables individuales asignados.
- Decision: 2026-12-19 · Ariel aprobó C1, con proyectos primero, sin ilustración y con seis tarjetas visibles y capturas reales.
- Decision: Ariel aprobó los casos de accesos para fútbol, Juegos Olímpicos y herramientas para profesionales de coches.net y motos.net.
- Decision: Ariel eligió cubrir todo el sitio en español e inglés, incluido el historial de FIRULET MAP.

## Cierre de implementación

Las siete épicas y 22 historias están terminadas. La [validación final de E05](tickets/epic-idiomas/evidencia/validacion-final.md) cubre el hallazgo 27. La publicación y las verificaciones en la VPS se tramitan por separado.

## Cierre en producción

El 19 de diciembre de 2026 se cerró Portfolio 2.0 tras comprobar la revisión publicada cd2b25b. Se conserva el estado done de las siete épicas y sus 22 historias. El [informe de cierre](../../docs/portfolio-2-0-cierre.md) registra el defecto de navegación entre idiomas que pasa a mantenimiento y las mejoras opcionales.
