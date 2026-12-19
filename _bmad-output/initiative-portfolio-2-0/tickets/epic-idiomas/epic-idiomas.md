---
type: epic
title: "Internacionalización, SEO y accesibilidad"
parent: initiative-portfolio-2-0
covers: ["CAP-5"]
okrs: ["OKR-5"]
invariants: ["INV-1","INV-3"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: ["epic-identidad"]
refined: true
status: in-progress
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

## Historias

- **5.1 · Cambiar de idioma** — Inventariar las páginas ES y EN, acordar cobertura y conservar el contexto al cambiar de idioma. No ofrecer traducciones inexistentes.
- **5.2 · Encontrar y compartir páginas** — Validar títulos, descripciones, URL canónica, tarjetas sociales, sitemap y alternates recíprocos. Excluir duplicados y rutas de error.
- **5.3 · Navegar sin ratón** — Comprobar salto al contenido, región principal, nombres accesibles, idioma de textos y navegación diferenciada. Repetir axe y verificar manualmente el foco.

## Requirements

- **E05-REQ-01 (OKR-5) — Cambiar de idioma** — Inventariar las páginas ES y EN, acordar cobertura y conservar el contexto al cambiar de idioma. No ofrecer traducciones inexistentes.
- **E05-REQ-02 (OKR-5) — Encontrar y compartir páginas** — Validar títulos, descripciones, URL canónica, tarjetas sociales, sitemap y alternates recíprocos. Excluir duplicados y rutas de error.
- **E05-REQ-03 (OKR-5) — Navegar sin ratón** — Comprobar salto al contenido, región principal, nombres accesibles, idioma de textos y navegación diferenciada. Repetir axe y verificar manualmente el foco.

## Done when

- Todas las páginas públicas tienen título, descripción e idioma correctos, sin los avisos auditados ni destinos de idioma inexistentes.
- Auditar las nueve rutas iniciales y las nuevas con axe, teclado, lector de pantalla y revisión de metadatos en cada idioma.
- Guardar evidencia de los tres recorridos y verificar INV-1, INV-3 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `frontend/index.html`, `frontend/filo`, `frontend/audio-dsp-lab`, `frontend/Deploy/portfolio_fe.config`

## Cobertura y verificación

Ariel eligió todas las páginas públicas. Cada par tiene dos URL estáticas, etiquetas de idioma recíprocas y una URL canónica propia. Las descargas conservan sus rutas y los documentos externos mantienen el idioma de origen.

| Página | Español | Inglés |
|---|---|---|
| Portada | / | /en.html |
| Filo | /filo/es.html | /filo/ |
| Brasa | /brasa/es.html | /brasa/ |
| Temple | /temple/es.html | /temple/ |
| FIRULET MAP | /firulet-map/ | /firulet-map/en.html |
| Historial | /firulet-map/changelog.html | /firulet-map/changelog-en.html |
| Laboratorio | /audio-dsp-lab/ | /audio-dsp-lab/en.html |
| Mediciones | /filo/pruebas.html | /filo/testing.html |

- **5.1** · Se conservan el fragmento de los casos, los parámetros de Filo y el paso y desplazamiento del simulador. La ruta anterior del laboratorio con ?lang=en conduce a la nueva versión inglesa con JavaScript.
- **5.2** · Sitemap con 16 páginas. Se verificaron metadatos, imágenes sociales, enlaces recíprocos y los mismos 33 enlaces de descarga por idioma. No se descargaron instaladores.
- **5.3** · [Auditoría de 16 páginas a cuatro anchos](evidencia/auditoria.json). Chrome verificó el salto al contenido con Tab y Enter, el foco en main y el árbol de accesibilidad. Axe no detectó infracciones. La validación con lector de pantalla real sigue pendiente. Comprobar la pronunciación al cambiar de idioma, los nombres de las regiones, el estado del menú y los anuncios de mediciones y simulador.

Para repetir la auditoría, servir frontend/ en 127.0.0.1 con el puerto 8765 y ejecutar `node tooling/scripts/e05.cjs` desde la raíz con Chrome, playwright-core y axe-core. La entrega HTTP de producción queda para E06.
