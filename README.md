<div align="center">

# Ultra Streaming

**Cuentas premium para ver, escuchar y crear.**
Elige tus planes, arma tu pedido y envíalo por WhatsApp en un solo mensaje.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![WhatsApp](https://img.shields.io/badge/Pedidos-por_WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)

</div>

## ¿Qué es?

Ultra Streaming es una página estática para ofrecer planes de video, música, juegos, productividad, estudio e inteligencia artificial por mes o por año.

Los usuarios pueden buscar y filtrar plataformas, elegir una duración, guardar cantidades en un pedido y enviar el resumen por WhatsApp.

## Ejecutar

No requiere instalación ni servidor:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

## Actualizar

- Catálogo y precios: `frontend/js/script.js`, variable `P`.
- Categorías: `frontend/js/script.js`, variable `CATS`.
- Combos: `frontend/js/script.js`, variable `COMBOS`.
- WhatsApp: constante `TEL` en `frontend/js/script.js`.
- Diseño: `frontend/css/styles.css`.
- Imágenes: `resources/images/`.

## Estructura

```text
index.html
frontend/
  css/styles.css
  js/escena3d.js
  js/script.js
resources/
  fonts/
  images/
  sounds/
```
