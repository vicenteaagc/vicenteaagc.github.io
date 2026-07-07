# Elitemedica — sitio web

Proyecto estático (HTML + CSS + JS) para abrir directamente en Visual Studio Code.

## Cómo verlo
1. Descomprime el proyecto.
2. Abre la carpeta en VS Code.
3. Instala la extensión **Live Server** (opcional) y haz clic derecho en `index.html` → "Open with Live Server". También puedes abrir `index.html` directamente en el navegador con doble clic.

## Estructura
```
elitemedica/
├── index.html
├── css/styles.css
├── js/script.js
├── assets/img/productos/   ← aquí van las fotos reales de los equipos
└── README.md
```

## Agregar fotos reales de los equipos
Por derechos de autor, el sitio no incluye fotografías de los fabricantes (GE, Philips,
Samsung, Siemens): esas imágenes son propiedad de cada marca. En su lugar, cada tarjeta
de producto usa una ilustración vectorial propia como respaldo automático.

Para mostrar la foto real de un equipo, solo agrega un archivo `.jpg` con el nombre exacto
dentro de `assets/img/productos/`. La imagen aparecerá automáticamente y reemplazará la
ilustración (no hay que tocar el código):

| Equipo                        | Nombre de archivo esperado                  |
|--------------------------------|----------------------------------------------|
| GE Voluson Expert 22           | `ge-voluson-expert-22.jpg`                    |
| GE Voluson S10                 | `ge-voluson-s10.jpg`                          |
| GE Voluson E10 BT21            | `ge-voluson-e10.jpg`                          |
| GE Vivid iq                    | `ge-vivid-iq.jpg`                             |
| GE Vivid Pioneer               | `ge-vivid-pioneer.jpg`                        |
| GE Vivid E95                   | `ge-vivid-e95.jpg`                            |
| GE Logiq E10                   | `ge-logiq-e10.jpg`                            |
| Philips EPIQ Elite             | `philips-epiq-elite.jpg`                      |
| Philips Affiniti CVx           | `philips-affiniti-cvx.jpg`                    |
| Philips EPIQ CVx               | `philips-epiq-cvx.jpg`                        |
| Samsung HERA W10                | `samsung-hera-w10.jpg`                        |
| Siemens Acuson Freestyle       | `siemens-acuson-freestyle.jpg`                |

Recomendaciones para las fotos:
- Usa imágenes propias, de tu distribuidor autorizado, o material que la marca te haya
  autorizado a usar comercialmente (muchos fabricantes entregan kits de prensa a sus
  distribuidores oficiales).
- Formato horizontal, mínimo 800×600px, fondo neutro.
- Comprímelas (por ejemplo con [squoosh.app](https://squoosh.app)) antes de subirlas al
  sitio final para que cargue rápido.

## Datos a personalizar antes de publicar
- Teléfono y WhatsApp: buscar `+56223456789` / `56223456789` en `index.html`.
- Correo: buscar `contacto@elitemedica.cl`.
- Dirección y mapa: sección `#contacto` (ya configurada con Av. Vitacura 2909, Las Condes).
- El formulario de contacto es una simulación (no envía correos todavía). Para que funcione
  en producción, conéctalo a un servicio como Formspree, EmailJS, o un backend propio.

## Personalización de marca
Todos los colores y tipografías están centralizados como variables CSS al inicio de
`css/styles.css` (bloque `:root`), para poder ajustarlos sin tocar el resto del código.
