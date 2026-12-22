<div align="center">

# Ultra Streaming

**Cuentas premium para ver, escuchar y crear.**
Elige tus planes, arma tu pedido y envíalo por WhatsApp en un solo mensaje.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)]()
[![WhatsApp](https://img.shields.io/badge/Pedidos-por_WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)]()
[![Sitio estático](https://img.shields.io/badge/Sitio-estático-4CAF50?style=flat-square)]()
[![Sin cuentas](https://img.shields.io/badge/Sin-registro_ni_formularios-E11D48?style=flat-square)]()

</div>

---

## 🎬 ¿Qué es?

**Ultra Streaming** es la página web de un negocio que ofrece planes de plataformas de video, música, juegos, estudio e inteligencia artificial, **por mes o por año**, desde **$6.500 al mes**.

La idea es que pedir sea tan fácil como armar un carrito: no hay registros, no hay formularios largos. Eliges lo que quieres, la página arma el mensaje y **tú solo lo envías por WhatsApp**. Ahí te responden y coordinan el pago.

---

## 🛒 Cómo pedir (3 pasos)

| Paso | Qué haces |
|---|---|
| **1. Elige tus planes** | Toca el botón de cada carta del catálogo para sumarla. |
| **2. Revisa el total** | En *Mi pedido* ajustas cantidades y escribes tu nombre. Verás un total aproximado. |
| **3. Envíalo por WhatsApp** | Se abre el chat con el mensaje listo. Te responden y coordinan el pago. |

> 💾 Tu pedido se guarda en tu propio navegador: si cierras la pestaña sin querer, lo que habías agregado sigue ahí.

---

## 📚 El catálogo

Cada plan es una **carta** con su imagen, duración y precio. Se puede **buscar por nombre** y **filtrar por categoría**:

| Categoría | Ejemplos |
|---|---|
| 🎞️ Video | Netflix, Prime Video, Disney+, Paramount, HBO, Crunchyroll, YouTube Premium, Apple TV, Plex, IPTV |
| 🎵 Música | Spotify Premium |
| ⚽ Deportes | Win Sports+ |
| 🧰 Apps y productividad | CapCut, Canva, Office |
| 🎮 Juegos | Xbox Game Pass |
| 📖 Estudio | Duolingo Pro |
| 🤖 Inteligencia artificial | ChatGPT |

Muchas plataformas tienen varias duraciones (1, 3, 6 o 12 meses) con mejor precio a mayor plazo. Los planes largos de algunos servicios indican en su carta que se vinculan al correo del cliente.

> Los precios y el catálogo están en el código (`frontend/js/script.js`) y pueden cambiar; la página siempre muestra los valores vigentes.

---

## ✨ Detalles de la experiencia

- 🔖 **Entrada con sello:** una pantalla de bienvenida donde se rompe un sello (manteniéndolo presionado o con el botón), con efecto de fragmentos y sonido.
- 🔎 **Buscador** con mensaje amigable si no encuentra la plataforma.
- 🧺 **Pedido con contador** y total calculado en pesos colombianos.
- 💬 **Mensaje de WhatsApp generado solo**, con tu nombre y el detalle de cada plan.
- 🔗 **Botón para copiar el enlace** del sitio y compartirlo.
- 🔊 **Sonidos** de clic y de entrada, con opción de silenciarlos.
- 🍔 **Menú a pantalla completa** en celulares.
- 🌀 **Animaciones suaves** al hacer scroll que respetan la preferencia del sistema *"reducir movimiento"*.
- 📱 **Pensado para celular**, donde llega la mayoría de los pedidos.
- ⚡ **Ligero:** sin frameworks ni servidor; las tipografías van incluidas.

---

## 🛠️ Tecnologías

| Tecnología | Para qué |
|---|---|
| HTML5 | Estructura de la página |
| CSS3 | Diseño propio y adaptable |
| JavaScript (sin librerías) | Catálogo, filtros, carrito, sonido y mensaje de WhatsApp |
| `localStorage` | Recordar el pedido y la preferencia de sonido |
| `IntersectionObserver` | Animaciones al hacer scroll |
| Web Audio | Sonidos de clic y entrada |
| WhatsApp (`wa.me`) | Canal de pedidos |

---

## 🚀 Verlo en tu computador

No requiere instalación. Descarga o clona el proyecto y abre `index.html` con doble clic, o usa un servidor local:

```bash
python -m http.server 8000
# luego visita http://localhost:8000
```

---

## ✏️ Cómo actualizar el catálogo

Todo el catálogo es una lista al inicio de `frontend/js/script.js`. Cada línea es un plan:

```js
["video", "Netflix", "1 mes", 12000, "netflix.jpg"],
//  categoría · nombre · duración · precio (COP) · imagen
```

| Quiero... | Dónde |
|---|---|
| Agregar, quitar o cambiar un plan o precio | La lista `P` en `frontend/js/script.js` |
| Agregar una categoría | La lista `CATS` en `frontend/js/script.js` |
| Cambiar el número de WhatsApp | La constante `TEL` en `frontend/js/script.js` y los enlaces `wa.me` de `index.html` |
| Cambiar colores y diseño | `frontend/css/styles.css` |
| Cambiar la imagen de un plan | Reemplaza el archivo conservando el nombre en `resources/images/` |
| Agregar un logo para Jelly, YouTube Premium o Plex | Guarda `jelly.png`, `youtubepremium.png` o `plex.png` en `resources/images/` |

---

## 📁 Estructura

```
ultra-streaming/
├── index.html
├── frontend/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── script.js
└── resources/
    ├── fonts/
    │   ├── font_archivo.woff2
    │   ├── font_b400.woff2
    │   ├── font_b500.woff2
    │   └── font_b600.woff2
    ├── images/
    │   ├── icono.svg
    │   └── logos del catálogo (.png, .jpg, .jpeg, etc.)
    └── sounds/
        ├── click.wav
        └── whoosh.wav
```

---

## ⚖️ Aviso

Ultra Streaming es un negocio independiente. Los nombres y logotipos de las plataformas pertenecen a sus respectivos dueños y se muestran solo para identificar cada plan; no implican afiliación ni respaldo de las marcas.

---

<div align="center">

Hecho por **[Sergio Bustos](https://github.com/Sergio-Bustos)**
*Elige, escribe y disfruta.* 🍿

</div>
