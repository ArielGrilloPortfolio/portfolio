---
type: epic
title: "Identidad visual y rediseño de portada"
parent: initiative-portfolio-2-0
covers: ["CAP-2"]
okrs: ["OKR-2"]
invariants: ["INV-1"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: ["epic-movil"]
refined: true
status: done
risk: medium
---

# E02 · Identidad visual y rediseño de portada

## Description

La introducción repite la biografía y los botones se tocan en móvil.

## Outcome

El visitante identifica a Ariel, su especialidad y los caminos hacia la experiencia profesional y los proyectos.

## OKRs

**OKR-2** · Ambos recorridos funcionan en los cuatro anchos sin solapar controles ni perder el presupuesto de carga.

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.

## Boundaries

Requiere de E01 — Navegación móvil operativa y presupuesto de carga medido. Entrega a E04 y E05 componentes compartidos y una jerarquía de portada.

## Historias

- **2.1 · Reconocer el perfil** — Comparar propuestas de portada en móvil y escritorio. Registrar la elección de Ariel sobre jerarquía, identidad y texto inicial.
- **2.2 · Elegir un recorrido** — Llegar desde la cabecera a experiencia y proyectos con dos acciones diferenciadas. Verificar estados de foco, pulsación y contraste.
- **2.3 · Contactar desde la portada** — Abrir correo, GitHub y LinkedIn aun con la fuente de iconos bloqueada. Retirar cualquier mensaje de éxito de envío ficticio.

## Requirements

- **E02-REQ-01 (OKR-2) — Reconocer el perfil:** The homepage shall present Ariel Grillo as a .NET architect, technical lead and musician above six visible projects.
- **E02-REQ-02 (OKR-2) — Elegir un recorrido:** The homepage shall link directly to projects and professional experience through distinct keyboard-accessible actions.
- **E02-REQ-03 (OKR-2) — Contactar desde la portada:** The contact section shall expose email, GitHub and LinkedIn links without an icon font or JavaScript.

## Story Coverage Matrix

| Historia | Entrega | Requisito | Regla | Objetivo |
|---|---|---|---|---|
| 2.1 | Reconocer el perfil | E02-REQ-01 | INV-1 | OKR-2 |
| 2.2 | Elegir un recorrido | E02-REQ-02 | INV-1 | OKR-2 |
| 2.3 | Contactar desde la portada | E02-REQ-03 | INV-1 | OKR-2 |

## Done when

- Ambos recorridos funcionan en los cuatro anchos sin solapar controles ni perder el presupuesto de carga.
- Capturas de la primera pantalla y recorrido con teclado en cada ancho tras integrar la portada.
- Guardar evidencia de los tres recorridos y verificar INV-1 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `frontend/index.html`, `frontend/styles.css`
- [Plan de implementación](../../plan-e02-portada.md)
- [Diseño C1](ux-epic-portada/ux-epic-portada.md)
- [Evidencia de cierre](evidencia/informe.md)

## Notes

- Decision: 2026-12-19 · Ariel aprobó la implementación de C1 y solicitó cerrar E02. Las tres historias superaron las comprobaciones locales.
