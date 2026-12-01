# GioTech — Soluciones Tecnológicas

![GioTech - Soluciones Tecnológicas](image/og_giotech.png)

## Descripción

Sitio web oficial de **GioTech — Soluciones Tecnológicas**, dirigido por **George Moreno — Ingeniero de Sistemas**, enfocado en cinco líneas de servicio tecnológico:

1. **Desarrollo Web** — Páginas web profesionales, landing pages, tiendas online y portales a medida.
2. **Desarrollo de Aplicaciones** — Aplicaciones web, paneles administrativos, sistemas internos e integraciones.
3. **Soporte Técnico y Mantenimiento** — Mantenimiento preventivo/correctivo de PCs, redes WiFi y software.
4. **Sistemas de Videovigilancia** — Instalación de cámaras HD/4K con monitoreo remoto desde celular 24/7.
5. **Soluciones Tecnológicas** — Automatización, nube, correos corporativos, respaldos y asesoría TI.

El sitio incluye 6 demos interactivos de desarrollo web, cotizador dinámico por servicio, asesora virtual (**Georgina**) e integración centralizada con WhatsApp.

## Características Principales

### Identidad Visual Oficial
- Diseño oscuro elegante en **azul noche + morado oficial**, con la sección de **Nuestros 5 servicios** destacada sobre fondo blanco de alto contraste.
- Hero con fondo tecnológico de Ingeniería de Sistemas (`hero_tech_dark.jpg`) y red interactiva animada de nodos.
- Logos oficiales transparentes (`logo_giotech.png`, `logo_icon.png`, `logo_george.png`) y diseño 100% responsive con soporte `prefers-reduced-motion`.

### Chatbot Virtual "Georgina"
- Asesora virtual interactiva con flujos dedicados para los 5 servicios oficiales.
- Recomendación de demos según tipo de negocio y redirección directa a WhatsApp.

### Cotizador Dinámico
- Selector con las 5 líneas de servicio.
- Opciones/funcionalidades que cambian dinámicamente según el servicio seleccionado.
- Resumen en tiempo real y envío estructurado por WhatsApp.

### Demos Interactivos (Desarrollo Web)
1. **Página Informativa** — Empresas y consultoras (con formulario conectado a WhatsApp)
2. **Landing Page** — Lanzamiento de productos y captación de clientes
3. **Tienda Online** — Catálogo, carrito de compras y checkout por WhatsApp
4. **Sistema Web** — Panel administrativo con estadísticas e inventario
5. **Restaurante** — Menú digital y reservas por WhatsApp
6. **Negocio Local** — Catálogo, horarios, ubicación y contacto directo

### Métodos de Pago
- Nequi · Daviplata · Ualá (esquema 50% al iniciar / 50% al entregar).

## Tecnologías Utilizadas

- **HTML5** semántico (UTF-8)
- **CSS3** con variables personalizadas y diseño responsive
- **JavaScript** vanilla modular
- **Bootstrap 5.3.0** + **Bootstrap Icons 1.11.0**
- **Google Fonts (Poppins)**

## Estructura del Proyecto

```
GioTechIngenieria/
├── index.html              # Página principal (5 servicios)
├── robots.txt              # Configuración para buscadores
├── sitemap.xml             # Mapa del sitio para SEO
├── .gitignore              # Archivos excluidos de Git
├── css/
│   └── styles.css          # Estilos globales y tema oficial
├── js/
│   ├── whatsapp.js         # Número y mensajes centralizados de WhatsApp
│   ├── app.js              # Scroll unificado, reveal, tooltips y toast
│   ├── cotizador.js        # Lógica del cotizador dinámico
│   └── chatbot.js          # Lógica del chatbot Georgina (5 servicios)
├── demos/
│   ├── informativa.html    # Demo página informativa
│   ├── landing.html        # Demo landing page
│   ├── tienda.html         # Demo tienda online
│   ├── sistema.html        # Demo sistema web
│   ├── restaurante.html    # Demo restaurante
│   └── negocio.html        # Demo negocio local
├── image/
│   ├── logo_giotech.png    # Logo oficial GioTech (modo oscuro transparente)
│   ├── logo_icon.png       # Isotipo G (navbar y favicon)
│   ├── logo_george.png     # Firma George Moreno — Ingeniero de Sistemas
│   └── og_giotech.png      # Imagen Open Graph / Twitter Card (1200x630)
└── README.md
```

## Personalización

### Número de WhatsApp
Editar una sola línea en `js/whatsapp.js` (todos los botones y enlaces con `data-wa` se actualizan automáticamente):
```javascript
var WA_NUMBER = '573203753954';
var WA_NUMBER_SECONDARY = '573104839052';
```

## Uso Local

Abrir `index.html` directamente en el navegador o servir localmente:

```bash
npx http-server .
```

## Contacto

- **WhatsApp:** +57 320 375 3954 / +57 310 483 9052
- **GitHub:** [YorchMorenola](https://github.com/YorchMorenola)

---

**George Moreno — Ingeniero de Sistemas | GioTech — Soluciones Tecnológicas**
# GioTech-Ing
