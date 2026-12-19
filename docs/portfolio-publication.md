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
3. Revisar el diff y el alcance autorizado. Un push a `main` activa el [despliegue de producción](../.github/workflows/ci-cd.yml). El flujo exige que pase el trabajo `verify` antes de abrir la sesión SSH. Los pull requests y los pushes a ramas `codex/**` ejecutan solo las verificaciones.
4. Tras el despliegue, comprobar la ejecución de la Action y abrir las URL públicas afectadas. Verificar el contenido esperado, los enlaces finales y la disponibilidad de versiones anteriores. En Filo, tener en cuenta que una descarga completa del instalador puede incrementar el contador público.
5. Registrar en `docs/` la evidencia de la entrega, separando preparación local, confirmación de subida, verificación pública y despliegue. Indicar cualquier paso pendiente. Si falla la web, identificar el último cambio publicado y proponer la corrección o reversión sin borrar paquetes históricos.

## Controles de Portfolio 2.0

Desde la raíz, con Node 24, Python 3.12 o posterior, Chrome, OpenSSL y Docker disponibles, ejecutar los siguientes comandos. El servidor de pruebas elige un puerto libre para todas las suites. Los informes de navegador se guardan en `.local/ci/`.

```sh
npm ci --prefix tooling --ignore-scripts
python tooling/scripts/check_site.py
python tooling/scripts/browser_checks.py
python tooling/scripts/test_delivery.py
```

En CI, `BASE_SHA` identifica la base de la comparación de recursos. El primer push compara contra el ancestro común con origin/main. Para actualizar las referencias de JS y CSS que usan `?v=`, ejecutar `python tooling/scripts/check_site.py --refresh`. El valor se calcula a partir del contenido. Para nuevos recursos añadir primero `?v=1`. Nginx pide revalidar las rutas mutables. El inventario `tooling/downloads.json` conserva los enlaces existentes por página, incluidas las repeticiones. Modificarlo únicamente al revisar una publicación autorizada y verificada. La coincidencia local no acredita que el ZIP esté disponible en la VPS. El simulador de entrega usa un contenedor sin red, un certificado local y un ZIP de prueba. Los errores de configuración y los 404 intencionales forman parte de la simulación.

## Activación y recuperación

Antes del primer push autorizado a main, confirmar que la VPS dispone de Git, tar, flock, curl, cmp, Nginx y systemd. La cuenta SSH debe poder leer el remoto desde `/var/www/portfolio` y ejecutar el script de entrega con sudo no interactivo. Confirmar espacio libre para dos copias de la web más 64 MiB y que la VPS puede validar el certificado de www.arielgrillo.es sobre 127.0.0.1. La plantilla de configuración necesita la ruta de revisión que genera la entrega. No copiarla por separado al servidor anterior.

El flujo serializa las entregas y marca como fallidas las revisiones superadas por otra punta de main. Exporta el commit probado con `git archive` sin actualizar el árbol de trabajo de la VPS. El [script de activación](../tooling/scripts/deploy.sh) toma un bloqueo, prepara una carpeta por revisión, guarda la configuración y los enlaces anteriores, comprueba los destinos del sitemap y fija la raíz de Nginx a la carpeta específica de la revisión. Reemplaza cada archivo mediante renombrado, ejecuta `nginx -t` y solicita la recarga. Verifica por HTTPS local el identificador de la carpeta de entrega, el SHA de `/revision.txt`, ambas portadas y el sitemap. Solo después actualiza `current`. Cada renombrado es atómico por separado. El conjunto de configuración y enlaces requiere recuperación ante fallos intermedios. Después de una publicación autorizada, comparar también el SHA público con el commit de Actions y comprobar las rutas afectadas.

Si falla la validación, recarga o comprobación de contenido, el script restaura la configuración y el enlace anteriores y vuelve a validar y recargar. Revisar la salida de Actions y confirmar la revisión servida. Si aparece `URGENT`, detener nuevas entregas y revisar en la VPS la copia indicada en el registro, la configuración y el destino de current antes de recargar. Para revertir una entrega ya aceptada, preparar un commit de reversión y repetir el flujo autorizado. Las carpetas de versiones y copias se conservan en `/var/www/portfolio-live/`. Revisar manualmente las copias con más de 30 días que indica el registro. Conservar la revisión activa, la anterior y sus respaldos. Si falla una restauración, el script continúa con las demás y evita recargar una configuración incompleta. El directorio externo de binarios y el contador quedan fuera del cambio de versión.
