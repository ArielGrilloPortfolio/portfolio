# E02 · Verificación de C1

La portada implementada coincide con el [diseño aprobado](../ux-epic-portada/ux-epic-portada.md). Se compararon orden, texto y destinos de las acciones, las seis tarjetas y los contactos, además de la altura de las cinco secciones en los cuatro anchos. Se eliminó el enlace de comparación del prototipo.

| Ancho | Perfil | Proyectos | Experiencia | Contacto |
|---|---|---|---|---|
| 320 px | [Inicio](320-inicio.png) | [Tarjetas](320-proyectos.png) | [Puesto abierto](320-experiencia.png) | [Canales](320-contacto.png) |
| 390 px | [Inicio](390-inicio.png) | [Tarjetas](390-proyectos.png) | [Puesto abierto](390-experiencia.png) | [Canales](390-contacto.png) |
| 768 px | [Inicio](768-inicio.png) | [Tarjetas](768-proyectos.png) | [Puesto abierto](768-experiencia.png) | [Canales](768-contacto.png) |
| 1440 px | [Inicio](1440-inicio.png) | [Tarjetas](1440-proyectos.png) | [Puesto abierto](1440-experiencia.png) | [Canales](1440-contacto.png) |

## Criterios de cierre

- 2.1 · Marca AG, perfil y seis imágenes decodificadas sin superposición. Se verificaron también los recursos grandes a doble densidad y el respaldo JPG.
- 2.2 · Ratón y teclado en las acciones y fichas, foco visible, teclado en los seis desplegables, historial, Escape y navegación con movimiento reducido. El laboratorio conserva su destino.
- 2.3 · Los canales se muestran sin JavaScript y sin CDN. [Comprobaciones externas y limitación de LinkedIn](destinos.md).
- OKR-2 · Chrome a 390 × 844, tres contextos limpios, sin desplazamiento. Las tres cargas transfirieron 132.766 bytes de recursos y 19.881 de HTML según CDP. Total de 152.647 bytes por carga. [Registro](transfer.json).
- INV-1 · Se preservan las rutas de producto, guías e instaladores. No se descargaron binarios ni se desplegó el sitio.

Ejecutar `node tooling/scripts/e01.cjs` desde la raíz con Chrome, Python y playwright-core disponible en Node. La comprobación complementaria con axe-core no encontró violaciones en la vista inicial en los cuatro anchos. No sustituye una auditoría manual completa.
