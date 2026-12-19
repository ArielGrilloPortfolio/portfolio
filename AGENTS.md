<!-- bmad:context -->
<!-- Verified 2026-12-19 against 4df341a and local docs/portfolio-publication.md. Managed by bmad-project-context. Keep permanent additions outside the markers. -->

## Portfolio de Ariel Grillo

El sitio usa HTML, CSS y JavaScript estáticos. La documentación de publicación está en `docs/`. BMAD guarda la planificación en `_bmad-output/`.

## Publicación

- Antes de publicar, seguí [el procedimiento del portfolio](docs/portfolio-publication.md). Para FIRULET MAP, aplicá también [el acuerdo específico](docs/firulet-map-publication.md).
- Si solo cambia la web, verificá los enlaces afectados y seguí el flujo de despliegue web.
- Para descargas nuevas, prepará en `.local/` los ZIP, sus archivos `.sha256` y el script de instalación. Entregá al usuario los comandos completos. Si solo pidió preparar la versión, detenete ahí.
- Dejá la transferencia de binarios y la ejecución en la VPS a cargo del usuario. No pidas contraseñas ni uses secretos de Actions para subir paquetes.
- Esperá la confirmación del usuario antes de verificar cada ZIP completo por HTTPS. Activá los enlaces solo si obtenés HTTP 200, coincide el tamaño y el SHA256 calculado coincide con el local y el publicado.
- Conservá el acceso a versiones anteriores y distinguí los candidatos experimentales de las versiones aceptadas.

## Archivos de referencia

- Editá la portada en `frontend/index.html` y usá `frontend/styles.css` como referencia visual.
- Al agregar productos, revisá las rutas y los alias de descargas en `frontend/Deploy/portfolio_fe.config`. Definí las rutas del producto antes de la regla general que devuelve la portada.

## Ejecución y verificación

- Serví `frontend/` como raíz local. Validá cada JavaScript modificado con `node --check <archivo>` y probá las páginas afectadas en el navegador.
- Verificá los cambios antes de hacer push a `main`. El [flujo de producción](.github/workflows/ci-cd.yml) exige las pruebas del frontend y la simulación de entrega antes de desplegar. Después, comprobá la ejecución y el contenido de las URL públicas.

## Convenciones

- Mantené sincronizadas las páginas equivalentes en español e inglés. En `frontend/filo/pruebas.html` y `frontend/filo/testing.html`, cargá `filo-110-data.js` antes de `testing.js`.
- Cuando cambies un recurso con caché inmutable, actualizá su URL en todas las páginas que lo cargan.

## Errores conocidos

- Al modificar tarjetas de plugins, conservá `pointer-events: none` en `.plugin-brand` para que la marca no intercepte los clics. Probá los enlaces con ratón y teclado.

<!-- /bmad:context -->
