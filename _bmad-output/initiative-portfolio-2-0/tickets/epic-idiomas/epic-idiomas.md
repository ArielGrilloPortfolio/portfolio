---
type: epic
title: "Internacionalización, SEO y accesibilidad"
parent: initiative-portfolio-2-0
covers: ["CAP-5"]
okrs: ["OKR-5"]
invariants: ["INV-1","INV-3"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: ["epic-identidad"]
refined: false
risk: medium
---

# E05 · Internacionalización, SEO y accesibilidad

## Description

Portada sin descripción, idiomas mezclados y avisos de axe en portada, Filo y laboratorio.

## Outcome

El visitante puede encontrar la página adecuada, entender su idioma y recorrerla con tecnologías de asistencia.

## OKRs

**OKR-5** · Todas las páginas públicas tienen título, descripción e idioma correctos, sin los avisos auditados ni destinos de idioma inexistentes.

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.
- Los casos y las fichas deben distinguir resultados verificables, candidatos experimentales y versiones aceptadas.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.
- **INV-3 — Evidencia:** The portfolio shall distinguish verified results, experimental candidates and accepted releases.

## Boundaries

Requiere de E02 — Componentes y jerarquía de portada acordados. Coordinar las traducciones finales con E03 y E04. E06 verifica el comportamiento HTTP.

## Historias propuestas

- **5.1 · Cambiar de idioma** — Inventariar las páginas ES y EN, acordar cobertura y conservar el contexto al cambiar de idioma. No ofrecer traducciones inexistentes.
- **5.2 · Encontrar y compartir páginas** — Validar títulos, descripciones, URL canónica, tarjetas sociales, sitemap y alternates recíprocos. Excluir duplicados y rutas de error.
- **5.3 · Navegar sin ratón** — Comprobar salto al contenido, región principal, nombres accesibles, idioma de textos y navegación diferenciada. Repetir axe y verificar manualmente el foco.

## Done when

- Todas las páginas públicas tienen título, descripción e idioma correctos, sin los avisos auditados ni destinos de idioma inexistentes.
- Auditar las nueve rutas iniciales y las nuevas con axe, teclado, lector de pantalla y revisión de metadatos en cada idioma.
- Guardar evidencia de los tres recorridos y verificar INV-1, INV-3 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `frontend/index.html`, `frontend/filo`, `frontend/audio-dsp-lab`, `frontend/Deploy/portfolio_fe.config`
