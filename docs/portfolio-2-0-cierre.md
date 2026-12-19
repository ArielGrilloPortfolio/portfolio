# Portfolio 2.0 · Cierre en producción

**19 de diciembre de 2026 · Cerrada con seguimiento de mantenimiento.** Las siete épicas y 22 historias de la [iniciativa](../_bmad-output/initiative-portfolio-2-0/initiative-portfolio-2-0.md) terminaron. La revisión detectó una pérdida de posición recuperable al cambiar de idioma. El contenido sigue disponible y los recorridos principales funcionan.

## Entrega verificada

La comprobación local cubrió 16 páginas y 456 referencias. El [despliegue de main](https://github.com/ArielGrilloPortfolio/portfolio/actions/runs/50503560395) terminó correctamente. La revisión pública de [arielgrillo.es](https://www.arielgrillo.es/) coincidió con cd2b25b217f093e9e85e752837cdc48af9c0e756 en revision.txt, sitemap, 16 documentos HTML y 15 recursos CSS y JavaScript. Las 28 URL de descarga respondieron 200 a HEAD. No hubo subida de paquetes ni comprobación de contenido o SHA256 de binarios.

| Épicas | Evidencia |
| --- | --- |
| E01 y E02 | Chrome a 390 px, tres contextos nuevos sin desplazamiento. Mediana de 145 321 bytes transferidos frente al límite de 1 MB. Seis tarjetas en portada. |
| E03 | Con teclado se accedió a Experiencia, Globant, caso de fútbol y Contacto a 320, 390, 768 y 1440 px. |
| E04 | Se comprobaron fichas, laboratorio y pruebas en ambos idiomas. Para la equivalencia de mediciones y datos ausentes se conserva la [evidencia de E04](../_bmad-output/initiative-portfolio-2-0/tickets/epic-productos/epic-productos.md). |
| E05 | tooling/scripts/e05.cjs contra producción completó 64 combinaciones de página y ancho sin infracciones de axe ni desbordamiento horizontal. Verificó metadatos, salto al contenido y navegación. El contador se bloqueó durante la prueba. El [ensayo con Orca](../_bmad-output/initiative-portfolio-2-0/tickets/epic-idiomas/evidencia/validacion-final.md) corresponde a la validación previa. |
| E06 y E07 | Actions verificó el sitio y ensayó Nginx y recuperación en aislamiento antes de publicar. /portfolio-revision-404 devolvió 404 en producción. No se provocaron fallos en la VPS. |

## Mantenimiento posterior

1. **Prioridad media.** Abrir Globant y después Adevinta. Volver mediante el enlace del caso de fútbol sin cerrar Adevinta. En los cuatro anchos el selector EN apunta a /en.html#adevinta en lugar de /en.html#accesos-futbol. Priorizar el caso visible seleccionado y probar los dos idiomas, incluido el desplazamiento posterior a Contacto.
2. **Cobertura.** Interceptar clic y Enter en Trama y GoalTracker para comprobar la navegación además del href. La disponibilidad de los servicios externos queda fuera de esta prueba.
3. **Opcionales.** Revisar la imagen social, su descripción y el favicon. Evaluar la señalización de destinos y casos, las flechas decorativas, la URL del laboratorio, el peso de GoalTracker y la coherencia editorial.

[Auditoría por página](../_bmad-output/initiative-portfolio-2-0/auditoria-produccion.json) · [Doce observaciones BMAD con ubicación y acción sugerida](../_bmad-output/initiative-portfolio-2-0/revision-produccion.json)
