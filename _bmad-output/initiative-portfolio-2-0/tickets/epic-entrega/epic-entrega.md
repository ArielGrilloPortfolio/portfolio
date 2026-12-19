---
type: epic
title: "Pruebas automatizadas y despliegue robusto"
parent: initiative-portfolio-2-0
covers: ["CAP-6"]
okrs: ["OKR-6"]
invariants: ["INV-1","INV-2"]
sources: ["_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md"]
after: []
refined: true
status: done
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

## Historias

- **6.1 · Detectar regresiones antes del despliegue** — Probar sintaxis, rutas, anclas, tarjetas, idioma, accesibilidad y peso. Introducir un fallo controlado y comprobar que el paso de despliegue no se inicia.
- **6.2 · Servir la ruta y los recursos correctos** — Comprobar 404 real, parámetros en redirecciones, actualización de recursos inmutables y alias. Con ZIP local solo un GET completo suma dos bytes al contador.
- **6.3 · Recuperar una entrega fallida** — Serializar despliegues, detenerse al primer error, validar Nginx y restaurar archivos y enlaces ante fallo. Verificar revisión y contenido tras la entrega autorizada.

## Requirements

- **E06-REQ-01 (OKR-6) — Detectar regresiones antes del despliegue** — Probar sintaxis, rutas, anclas, tarjetas, idioma, accesibilidad y peso. Introducir un fallo controlado y comprobar que el paso de despliegue no se inicia.
- **E06-REQ-02 (OKR-6) — Servir la ruta y los recursos correctos** — Comprobar 404 real, parámetros en redirecciones, actualización de recursos inmutables y alias. Con ZIP local solo un GET completo suma dos bytes al contador.
- **E06-REQ-03 (OKR-6) — Recuperar una entrega fallida** — Serializar despliegues, detenerse al primer error, validar Nginx y restaurar archivos y enlaces ante fallo. Verificar revisión y contenido tras la entrega autorizada.

## Done when

- Una regresión bloquea la entrega, una configuración inválida se revierte y una URL inexistente devuelve 404.
- Simular en entorno aislado fallos, dos entregas concurrentes y una ejecución correcta. Guardar revisión, resultados y evidencia de recuperación.
- Guardar evidencia de los tres recorridos y verificar INV-1, INV-2 antes de cerrar.

## References

- [Iniciativa y criterios comunes](../../initiative-portfolio-2-0.md)
- Archivos de trabajo — `.github/workflows/ci-cd.yml`, `frontend/Deploy/portfolio_fe.config`, `docs/portfolio-publication.md`

## Cierre en aislamiento

Se exportó el commit `02f557b124843aac738308003eab2dbf7dee0c8e` con git archive. [Resultados locales](evidencia/verificacion.json) y [procedimiento](../../../../docs/portfolio-publication.md).

- **6.1** · Se comprobó la sintaxis de JavaScript y la definición de Actions con actionlint. Una copia temporal con la referencia #missing-e06 produjo código 1. El trabajo deploy requiere verify y está limitado a push sobre main. Se verificó esta condición localmente. GitHub Actions no se ejecutó en este ensayo.
- **6.2** · Nginx en Docker sin red externa sirvió las 16 páginas del sitemap con contenido idéntico. Se verificaron los 404, los argumentos de las cinco redirecciones, ambas políticas de caché y los cuatro alias. Con ZIP local, HEAD, rango parcial y archivo ausente dejaron el contador vacío. Un GET completo agregó dos bytes. No se consultaron descargas públicas.
- **6.3** · Se usaron certificado y revisiones de prueba. Se reemplazó systemctl por nginx -s reload dentro del contenedor. Se comprobó la recuperación del enlace heredado en una primera entrega inválida. Con una versión activa, se restauraron la configuración, los enlaces y la revisión tras rechazar una directiva inválida y tras detectar la falta de en.html. Dos entregas concurrentes terminaron con revisiones verificadas y coherencia entre el enlace activo y la respuesta HTTPS.

Las credenciales, permisos de sudo, certificados de la VPS y la revisión pública solo podrán comprobarse durante la entrega autorizada. El despliegue real queda fuera de E06.
