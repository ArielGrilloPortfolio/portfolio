---
type: epic
title: "Pruebas automatizadas y despliegue robusto"
parent: initiative-portfolio-2-0
covers: ["CAP-6"]
okrs: ["OKR-6"]
invariants: ["INV-1","INV-2"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: []
refined: false
risk: high
---

# E06 · Pruebas automatizadas y despliegue robusto

## Description

El push a main ejecuta el despliegue sin pruebas del frontend.

## Outcome

El equipo detecta regresiones antes de publicar y puede recuperar la configuración anterior si falla una entrega.

## OKRs

**OKR-6** · Una regresión bloquea la entrega, una configuración inválida se revierte y una URL inexistente devuelve 404.

## Reglas comunes

- La web debe conservar las rutas públicas válidas y el acceso a guías y descargas históricas.
- El usuario realiza las transferencias a la VPS. El asistente solo activa enlaces tras confirmación y verificación de tamaño y SHA256.

## Invariants

- **INV-1 — Rutas y archivos:** The site shall preserve valid public routes, guides and historical downloads.
- **INV-2 — Publicación manual:** The assistant shall activate links only after user upload confirmation and successful size and SHA256 checks.

## Boundaries

Puede comenzar en paralelo con otros frentes. Probar en aislamiento. El despliegue real queda fuera de esta planificación.

## Historias propuestas

- **6.1 · Detectar regresiones antes del despliegue** — Probar sintaxis, rutas, anclas, tarjetas, idioma, accesibilidad y peso. Introducir un fallo controlado y comprobar que el paso de despliegue no se inicia.
- **6.2 · Servir la ruta y los recursos correctos** — Comprobar 404 real, parámetros en redirecciones, actualización de recursos inmutables y alias. Con ZIP local solo un GET completo suma dos bytes al contador.
- **6.3 · Recuperar una entrega fallida** — Serializar despliegues, detenerse al primer error, validar Nginx y restaurar archivos y enlaces ante fallo. Verificar revisión y contenido tras la entrega autorizada.

## Done when

- Una regresión bloquea la entrega, una configuración inválida se revierte y una URL inexistente devuelve 404.
- Simular en entorno aislado fallos, dos entregas concurrentes y una ejecución correcta. Guardar revisión, resultados y evidencia de recuperación.
- Guardar evidencia de los tres recorridos y verificar INV-1, INV-2 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `.github/workflows/ci-cd.yml`, `frontend/Deploy/portfolio_fe.config`, `docs/portfolio-publication.md`
