<div align="center">

# Ultra Streaming

**Catálogo interactivo para ver, escuchar, jugar y crear.**

Explora planes de entretenimiento y productividad, arma tu pedido y envíalo por WhatsApp.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-Fondo_3D-990000?style=flat-square&logo=webgl&logoColor=white)
![WhatsApp](https://img.shields.io/badge/Pedidos-por_WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)

</div>

## Acerca del proyecto

Ultra Streaming es una página web estática diseñada para presentar planes de video, música, deportes, aplicaciones, juegos, estudio e inteligencia artificial.

El sitio permite:

- Buscar plataformas por nombre.
- Filtrar el catálogo por categorías.
- Seleccionar distintas duraciones o tipos de pantalla.
- Agregar productos y combos al pedido.
- Ajustar cantidades y calcular el total aproximado.
- Guardar el pedido en `localStorage`.
- Enviar el resumen por WhatsApp.
- Activar o silenciar efectos y música de fondo.
- Navegar con una interfaz adaptada a móviles y escritorio.

## Ejecutar el proyecto

No requiere instalar dependencias ni ejecutar un proceso de compilación. Puede abrirse directamente o servirse con HTTP para evitar restricciones locales del navegador.

Desde la raíz del proyecto:

```bash
python -m http.server 8000
```

Después abre <http://localhost:8000>.

Si tienes Node.js, puedes usar también:

```bash
npx serve .
```

## Tecnologías

- HTML5 y JavaScript moderno.
- CSS3 con diseño adaptable y animaciones.
- WebGL para el fondo 3D.
- Web Audio API para efectos y música.
- `localStorage` para conservar el pedido.
- API de WhatsApp mediante enlaces `wa.me`.

## Estructura

```text
.
├── index.html
├── README.md
├── frontend/
│   ├── css/
│   │   ├── styles.css
│   │   └── musica.css
│   └── js/
│       ├── script.js
│       ├── escena3d.js
│       └── musica.js
└── resources/
    ├── fonts/
    ├── images/
    └── sounds/
```

## Personalización

Los datos principales se encuentran en [frontend/js/script.js](frontend/js/script.js):

- `P`: catálogo de plataformas, planes, precios e imágenes.
- `CATS`: categorías visibles en los filtros.
- `COMBOS`: combinaciones de planes destacadas.
- `TEL`: número de WhatsApp utilizado en los enlaces y mensajes.
- `TEL` usa el formato internacional sin espacios ni signos, por ejemplo `573136194040`.

Otros puntos de mantenimiento:

- Diseño principal: [frontend/css/styles.css](frontend/css/styles.css).
- Estilos del control de música: [frontend/css/musica.css](frontend/css/musica.css).
- Fondo WebGL: [frontend/js/escena3d.js](frontend/js/escena3d.js).
- Música de fondo: [frontend/js/musica.js](frontend/js/musica.js).
- Imágenes e iconos: [resources/images/](resources/images/).
- Fuentes locales: [resources/fonts/](resources/fonts/).
- Sonidos y música: [resources/sounds/](resources/sounds/).

Al modificar el catálogo, cada imagen debe coincidir con el nombre indicado en el campo `img` y existir dentro de `resources/images/`.

## Despliegue

Es posible publicar el proyecto en GitHub Pages, Netlify, Vercel o cualquier hosting de archivos estáticos.

Importante: conserva las rutas relativas de `index.html` y los archivos dentro de `frontend/` y `resources/`.

## Nota comercial

Ultra Streaming es un negocio independiente. Los nombres y logotipos mostrados pertenecen a sus respectivos propietarios y se utilizan únicamente para identificar las plataformas y planes ofrecidos.
