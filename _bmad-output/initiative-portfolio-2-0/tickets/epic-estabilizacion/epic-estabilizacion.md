---
type: epic
title: "Estabilización y preparación para producción"
parent: initiative-portfolio-2-0
covers: ["CAP-7"]
okrs: ["OKR-7"]
invariants: ["INV-1","INV-2","INV-3"]
sources: ["_bmad-output/initiative-portfolio-2-0/revision-integral/revision.md"]
after: ["epic-entrega"]
refined: true
status: done
risk: high
---

# E07 · Estabilización y preparación para producción

## Outcome

Resolver las observaciones de la [revisión integral](../../revision-integral/revision.md) sin publicar ni modificar binarios. Conservar rutas, historial y trazabilidad. La autorización de producción queda separada.

## Requirements

- **E07-REQ-01 (OKR-7) · Trayectoria y navegación** — Corregir la duración del proyecto GPS y conservar el foco y el contexto bilingüe. Probar teclado, cambio de ancho, puestos y sección visible en ES y EN.
- **E07-REQ-02 (OKR-7) · Mediciones y controles de regresión** — Compartir la selección de Filo y controlar rutas, descargas, contador y peso en ambos idiomas. Verificar recarga, contrato HEAD, presupuestos y manifiesto local.
- **E07-REQ-03 (OKR-7) · Caché y CI** — Evitar versiones obsoletas, puertos fijos y falsas confirmaciones de publicación. Simular primer push, cambio de recurso y revisión superada.
- **E07-REQ-04 (OKR-7) · Activación y recuperación** — Validar la candidata antes de activarla y recuperar la entrega incluso ante fallos parciales. Simular recarga fallida, procesos anteriores, señal, restauración parcial y concurrencia.

## Cierre técnico

Código de referencia `c091afd`. Los números corresponden a la posición en [los hallazgos de la revisión](../../revision-integral/hallazgos.json), contando desde uno. Las observaciones repetidas comparten corrección.

| Observaciones | Historia | Resolución y verificación |
|---|---|---|
| 1, 12, 20, 26 | 7.1 | El selector sigue la sección actual y conserva el último puesto abierto. Se probó abrir Globant y Adevinta, cerrar Adevinta, cambiar de idioma y desplazarse a Contacto. |
| 2, 3 | 7.1 | Orden de teclado y visual alineados. El foco pasa entre menú y enlace al redimensionar. Las pruebas esperan el cambio de fragmento antes de enviar la siguiente pulsación. |
| 25 | 7.1 | Las dos portadas distinguen el período en Belatrix del proyecto GPS de dos meses. |
| 4, 19 | 7.2 | La selección de Filo se guarda en la URL y se comprueba al recargar. El contador exige HEAD en la ruta exacta en ambos idiomas. |
| 14, 21, 24 | 7.2 | Se comprueban las tarjetas de ambas portadas, presupuesto por producto y ancho y enlaces de descarga contra el inventario existente. Una misma ruta incorrecta en ambas traducciones falló en una copia local. |
| 5, 6, 15, 28 | 7.3 | Referencias JS y CSS derivadas del contenido, rutas mutables con revalidación y comparación contra el ancestro común en el primer push. Se simuló una base de ceros y un cambio JS sin actualizar la URL. |
| 11, 13 | 7.3 | Una revisión superada sale con error. Las pruebas usan el puerto asignado por el servidor común. |
| 7 | 7.4 | Control de espacio antes de copiar y aviso tras 30 días. La retirada de copias es manual para proteger las recuperaciones. |
| 8, 16, 17, 18 | 7.4 | Renombrado por archivo, tratamiento de HUP y recuperación independiente por destino. Ante error parcial continúa e informa URGENT. No hay transacción atómica entre varios archivos. |
| 9, 10, 22, 23 | 7.4 | Se comprueban los archivos antes de la activación. La raíz identifica una entrega única. Se exigen tres respuestas consecutivas por HTTPS, se simulan recargas fallidas e ineficaces y se bloquea una segunda entrega mientras la primera espera. |
| 27 | 5.3 | Pendiente en E05. El árbol de accesibilidad y axe no sustituyen una prueba de escucha con lector de pantalla real. |

[Resultados locales](evidencia.json). La verificación en GitHub Actions corresponde al push de la rama. El ensayo local no confirma permisos, certificados, espacio ni estado de la VPS. Consultar el [procedimiento](../../../../docs/portfolio-publication.md) antes de cualquier entrega autorizada.
