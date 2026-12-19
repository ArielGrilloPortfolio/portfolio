---
type: epic
title: "Navegación móvil y rendimiento"
parent: initiative-portfolio-2-0
covers: ["CAP-1"]
okrs: ["OKR-1"]
invariants: ["INV-1"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: []
refined: true
status: done
risk: medium
---

# E01 · Navegación móvil y rendimiento

## Description

A 390 px el menú tapa el título. A 320 px Contacto termina en x=384. La portada transfiere 17,5 MB de recursos.

## Outcome

El visitante puede leer el nombre, ir a Contacto y explorar proyectos sin descargar todas las imágenes de entrada.

## OKRs

**OKR-1** · Carga inicial inferior a 1 MB y navegación operativa en los cuatro anchos.

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.

## Boundaries

Puede comenzar en paralelo con otros frentes. Entrega a E02 una navegación probada y una línea base de transferencia.

## Historias

- **1.1 · Navegar desde un teléfono** — Probar 320, 390, 768 y 1440 px. Nombre y Contacto visibles, menú operable con teclado, Escape y foco restaurado si se usa un desplegable.
- **1.2 · Volver a una sección** — Abrir Experiencia, pasar a Proyectos y volver con Atrás. Comprobar fragmentos, recarga, foco y movimiento reducido.
- **1.3 · Explorar tarjetas sin descarga anticipada** — Comparar bytes antes y después, cargar variantes al desplazarse y conservar proporciones. Verificar los enlaces de plugins con ratón y teclado.

## Requirements

- **E01-REQ-01 (OKR-1) — Navegar desde un teléfono:** The homepage shall keep the title visible below the navigation bar.
- **E01-REQ-02 (OKR-1) — Volver a una sección:** The browser shall restore the destination section after back navigation.
- **E01-REQ-03 (OKR-1) — Explorar tarjetas con carga diferida:** The homepage shall transfer less than one megabyte of median initial resources at 390 pixels.

## Story Coverage Matrix

| Historia | Entrega | Requisito | Regla | Objetivo |
|---|---|---|---|---|
| 1.1 | Navegar desde un teléfono | E01-REQ-01 | INV-1 | OKR-1 |
| 1.2 | Volver a una sección | E01-REQ-02 | INV-1 | OKR-1 |
| 1.3 | Explorar tarjetas con carga diferida | E01-REQ-03 | INV-1 | OKR-1 |

## Done when

- Carga inicial inferior a 1 MB y navegación operativa en los cuatro anchos.
- Chrome con caché vacía a 390 px, mediana de tres cargas sin scroll. Sumar recursos transferidos y registrar el HTML aparte para comparar con la auditoría.
- Guardar evidencia de los tres recorridos y verificar INV-1 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `frontend/index.html`, `frontend/styles.css`, `frontend/script.js`, `frontend/images`
- [Plan de implementación](../../plan-e01-movil.md)
- [Verificación de E01](../../e01/informe.md)

## Notes

- Decision: Cierre registrado al iniciar E02. Las pruebas corresponden a la revisión ea3b557fa43720bde69214b523309351ca075a61. La nueva portada conserva el presupuesto y adelanta las tarjetas a la primera pantalla.
