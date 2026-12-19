---
type: epic
title: "Presentación profesional y casos de estudio"
parent: initiative-portfolio-2-0
covers: ["CAP-3"]
okrs: ["OKR-3"]
invariants: ["INV-1","INV-3"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: []
refined: true
status: done
risk: medium
---

# E03 · Presentación profesional y casos de estudio

## Description

E02 sustituyó las seis fechas enlazadas a # por filas desplegables. E03 explica una decisión técnica y su resultado.

## Outcome

Quien evalúa el perfil puede distinguir responsabilidades, decisiones técnicas y resultados respaldados.

## OKRs

**OKR-3** · Cero enlaces de experiencia sin destino y al menos un caso validado por Ariel.

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.
- Los casos y las fichas deben distinguir resultados verificables, candidatos experimentales y versiones aceptadas.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.
- **INV-3 — Evidencia:** The portfolio shall distinguish verified results, experimental candidates and accepted releases.

## Boundaries

Puede comenzar en paralelo con otros frentes. Coordinar la integración de textos con E02. Excluir datos confidenciales.

## Historias

- **3.1 · Consultar la trayectoria** — Mostrar fechas como texto cuando no haya detalle. Cada enlace restante debe abrir el caso correspondiente.
- **3.2 · Entender una decisión de arquitectura** — Preparar un caso con contexto, rol, alternativas, decisión y resultado verificable. Anonimizar datos sensibles y pedir validación a Ariel.
- **3.3 · Pasar del caso al contacto** — Volver a la experiencia sin perder la posición y abrir un canal de contacto. Comprobar la lectura completa en móvil.

## Requirements

- **E03-REQ-01 (OKR-3) — Trayectoria:** The portfolio shall present all six jobs with keyboard-accessible details and no empty links.
- **E03-REQ-02 (OKR-3) — Evidencia:** The portfolio shall describe the role, context, alternatives, decision and outcome of a case approved by Ariel.
- **E03-REQ-03 (OKR-3) — Continuidad:** The case shall provide access to contact and a return path to the originating job.

## Story Coverage Matrix

| Historia | Requisito | Reglas | Indicador |
|---|---|---|---|
| 3.1 · Trayectoria | E03-REQ-01 | INV-1 | OKR-3 |
| 3.2 · Caso | E03-REQ-02 | INV-1, INV-3 | OKR-3 |
| 3.3 · Contacto | E03-REQ-03 | INV-1 | OKR-3 |

## Done when

- Cero enlaces de experiencia sin destino y al menos un caso validado por Ariel.
- Inventario de enlaces y revisión de afirmaciones frente al material autorizado antes de publicar.
- Guardar evidencia de los tres recorridos y verificar INV-1, INV-3 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `frontend/index.html`
- [Pruebas de los seis puestos](evidencia/trayectoria.json)

- [Globant · entradas y accesos](borrador-globant.md)
- [Globant · procesamiento de datos deportivos](borrador-datos-deportivos.md)
- [Adevinta Spain · modernización](borrador-adevinta.md)

## Verificación de cierre

[Resultados de los recorridos](evidencia/casos.json) en Chrome a 320, 390, 768 y 1440 px. Los seis puestos se abren y cierran con teclado. Los tres casos tienen destino propio, permiten volver al puesto abierto y conducen a Contacto, donde está disponible el enlace de correo. Se contrastaron títulos y párrafos con los textos aprobados. No se modificaron las rutas de productos ni las descargas.

Para repetir la prueba, servir frontend/ en 127.0.0.1 con el puerto 8765 y ejecutar `node tooling/scripts/e03.cjs` desde la raíz con Chrome y playwright-core disponibles.

## Contraste con el CV

- Páginas 2 y 3. Los periodos de Globant actual, Grupo Solutio y Adevinta coinciden. El cargo en Adevinta es Senior Developer.
- Páginas 3 y 4. El proyecto de ajustes para una aerolínea pertenece a la primera etapa de Globant, de febrero de 2016 a septiembre de 2019. El proyecto abarcó julio de 2016 a diciembre de 2018.
- Páginas 4 y 5. El seguimiento GPS duró dos meses dentro de Belatrix. No presentar julio de 2007 a noviembre de 2013 como duración del proyecto.
- Página 1. La integración de IA, agentes y MCP aparece en el perfil general. No atribuir el uso de MCP a un cliente concreto.

## Notes

- Decision: Ariel eligió Globant como primer caso y Adevinta Spain como segundo. Este orden corresponde a los casos destacados. Se conserva el orden cronológico de los puestos.
- Parked: El borrador de la aerolínea queda fuera de esta selección.
- Decision: Ariel aprobó el caso de entradas y accesos. Continuar con datos deportivos de Globant antes de Adevinta Spain.
- Decision: Ariel autorizó mencionar los Juegos Olímpicos. El segundo caso de Globant se centra en el liderazgo y el uso de IA para la planificación y el seguimiento, sin detalles técnicos profundos.
- Decision: Ariel aprobó el texto de los Juegos Olímpicos. Ambos casos de Globant están validados. El siguiente caso es Adevinta Spain.
- Adevinta Spain · Ariel confirmó el alcance en coches.net y motos.net, la migración parcial, los tres usos de eventos y su participación como desarrollador sénior. Ariel aprobó el texto y la integración de los tres casos.
