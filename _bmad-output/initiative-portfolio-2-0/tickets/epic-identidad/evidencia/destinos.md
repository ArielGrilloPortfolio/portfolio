# Destinos externos de la portada

Comprobación puntual con curl mediante solicitudes GET públicas siguiendo redirecciones, sin iniciar sesión ni enviar formularios. La regresión automática se ejecuta en local.

| Destino | HTTP |
| --- | --- |
| https://trama.arielgrillo.es/ | 200 |
| https://www.goaltracker.es/ | 200 |
| https://github.com/arielgrillo | 200 |
| https://www.linkedin.com/in/arielgrillo/ | 999 |

LinkedIn devolvió 999 a la consulta automatizada. No se pudo confirmar la disponibilidad del perfil. Las respuestas 200 verifican la carga de las páginas públicas y no comprueban el acceso autenticado.
