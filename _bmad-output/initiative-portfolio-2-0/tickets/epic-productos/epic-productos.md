---
type: epic
title: "Productos y Audio DSP Lab"
parent: initiative-portfolio-2-0
covers: ["CAP-4"]
okrs: ["OKR-4"]
invariants: ["INV-1","INV-2","INV-3"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: ["epic-identidad"]
refined: false
risk: medium
---

# E04 · Productos y Audio DSP Lab

## Description

Hay cuatro fichas y un laboratorio. Brasa y Temple transfieren unos 6,58 y 4,33 MB en la sesión auditada.

## Outcome

El visitante llega desde la portada a cada producto y puede contrastar la propuesta de audio con mediciones.

## OKRs

**OKR-4** · Cuatro fichas y el laboratorio accesibles desde la portada. Las dos versiones de las pruebas de Filo ofrecen resultados equivalentes.

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.
- El usuario realiza las transferencias a la VPS. El asistente solo activa enlaces tras confirmación y verificación de tamaño y SHA256.
- Los casos y las fichas deben distinguir resultados verificables, candidatos experimentales y versiones aceptadas.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.
- **INV-2 — Publicación manual:** The assistant shall activate links only after user upload confirmation and successful size and SHA256 checks.
- **INV-3 — Evidencia:** The portfolio shall distinguish verified results, experimental candidates and accepted releases.

## Boundaries

Requiere de E02 — Componentes y jerarquía de portada acordados. Conservar los binarios existentes. La publicación de versiones queda fuera del alcance.

## Historias propuestas

- **4.1 · Descubrir productos** — Abrir Filo, Brasa, Temple y FIRULET MAP desde tarjetas utilizables con teclado. Conservar su marca, estado de versión, guías e históricos.
- **4.2 · Explorar la evidencia DSP** — Entrar al laboratorio y a las pruebas de Filo. Cambiar parámetros en ES y EN. Mostrar indisponibilidad en lugar de un gráfico anterior si faltan datos.
- **4.3 · Consultar una descarga** — Simular contador lento, ausente y desordenado. Mantener el enlace usable y evitar cifras falsas. Probar con archivos locales sin incrementar el contador público.

## Done when

- Cuatro fichas y el laboratorio accesibles desde la portada. Las dos versiones de las pruebas de Filo ofrecen resultados equivalentes.
- Recorrer las cinco rutas y comparar una misma selección en pruebas y testing. Repetir con datos bloqueados y registrar bytes por ficha.
- Guardar evidencia de los tres recorridos y verificar INV-1, INV-2, INV-3 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `frontend/filo`, `frontend/brasa`, `frontend/temple`, `frontend/firulet-map`, `frontend/audio-dsp-lab`
