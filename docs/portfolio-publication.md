# Publicación del portfolio de Ariel Grillo

Este procedimiento cubre la web de [Ariel Grillo](https://www.arielgrillo.es/) y las descargas que aloja en su VPS. Para FIRULET MAP también se aplica el [acuerdo específico de publicación](firulet-map-publication.md), que detalla los paquetes por plataforma y las responsabilidades del usuario.

## Elegir el flujo

- **Solo web**. Para cambios de contenido, diseño, guías o páginas sin archivos descargables nuevos, pasar directamente a «Desplegar la web». Comprobar los enlaces existentes que se hayan modificado.
- **Versión con descargas nuevas**. Preparar los paquetes, esperar la subida manual y verificar los archivos públicos antes de activar enlaces. Si solo se pidió preparar la versión, detenerse al entregar los comandos.

## Preparar una versión

1. Identificar el producto, la versión, las plataformas y el estado de la entrega. Conservar la distinción entre candidato experimental y versión aceptada en la ficha, las guías y las notas.
2. Preparar en `.local/` los ZIP, un archivo `.sha256` por ZIP y el script de instalación de esa versión. Comprobar la integridad de cada ZIP y que incluya el binario correcto. Registrar nombres, tamaños en bytes y SHA256 locales.
3. Revisar los ejemplos de [scripts de instalación](../tooling/scripts/). El script debe verificar los hashes fijados, admitir `--verify-only` sin escribir, utilizar únicamente archivos subidos por el usuario, rechazar la sobrescritura de contenido distinto y conservar las versiones anteriores.
4. Confirmar la ruta en la [configuración de Nginx](../frontend/Deploy/portfolio_fe.config). Si falta un alias, resolver su despliegue por separado antes de anunciar descargas. Los binarios se sirven fuera del repositorio.

| Producto | Directorio de la VPS | Ruta pública bajo https://www.arielgrillo.es |
|---|---|---|
| FIRULET MAP | `/srv/firulet-map/releases/<versión>/` | `/downloads/firulet-map/<versión>/` |
| Brasa | `/srv/firulet-map/releases/brasa/<versión>/` | `/downloads/brasa/<versión>/` |
| Filo | `/srv/firulet-map/releases/filo/<versión>/` | `/downloads/filo/<versión>/` |
| Temple | `/srv/firulet-map/releases/temple/<versión>/` | `/downloads/temple/<versión>/` |

Usar el nombre exacto de la carpeta de la entrega, incluido el prefijo `v` cuando corresponda. Para productos nuevos, comprobar el alias real antes de elegir el destino.

## Entregar los comandos al usuario

El asistente entrega los comandos completos de la versión con rutas absolutas y nombres reales. Estas plantillas ilustran una entrega con un ZIP. Incluir explícitamente cada ZIP adicional y su archivo de suma en el mismo envío.

En PowerShell, en el equipo del usuario

```powershell
$releaseDir = '<ruta local absoluta de la entrega>'
scp "$releaseDir\<archivo>.zip" "$releaseDir\<archivo>.zip.sha256" "$releaseDir\<script>.sh" <usuario>@<host>:/root/
ssh <usuario>@<host>
```

En la VPS, instalar únicamente si pasa la verificación

```bash
bash /root/<script>.sh /root --verify-only && bash /root/<script>.sh /root
```

El usuario realiza la transferencia y ejecuta los comandos de la VPS. El asistente espera su confirmación. No pedir contraseñas por chat, reutilizar secretos de Actions ni transferir binarios mediante SSH, SCP, GitHub Releases, Actions u otros mecanismos.

## Verificar antes de activar las descargas

Tras la confirmación del usuario, descargar por HTTPS cada ZIP completo y su `.sha256`. Exigir HTTP 200, comparar el tamaño en bytes y cotejar el SHA256 calculado con el valor local y el publicado. Una respuesta 200 por sí sola puede ser la portada HTML.

Si falta un archivo o difiere un valor, informar la URL y los valores esperados y obtenidos. Mantener los enlaces vigentes hasta que se corrija la entrega y se repita la comprobación.

## Desplegar la web

1. Actualizar las páginas afectadas en `frontend/`, incluidas la portada, las traducciones, las guías y las notas que correspondan. Preservar el acceso a descargas anteriores.
2. Probar con `frontend/` como raíz del servidor local. Revisar navegación, enlaces y recursos. Cuando cambie un recurso con caché inmutable, actualizar su URL en las páginas que lo cargan.
3. Revisar el diff y el alcance autorizado. Un push a `main` activa el [despliegue de producción](../.github/workflows/ci-cd.yml). El flujo actualiza el sitio por SSH, instala la configuración de Nginx, ejecuta `nginx -t` y solicita la recarga. No ejecuta pruebas del frontend.
4. Tras el despliegue, comprobar la ejecución de la Action y abrir las URL públicas afectadas. Verificar el contenido esperado, los enlaces finales y la disponibilidad de versiones anteriores. En Filo, tener en cuenta que una descarga completa del instalador puede incrementar el contador público.
5. Registrar en `docs/` la evidencia de la entrega, separando preparación local, confirmación de subida, verificación pública y despliegue. Indicar cualquier paso pendiente. Si falla la web, identificar el último cambio publicado y proponer la corrección o reversión sin borrar paquetes históricos.
