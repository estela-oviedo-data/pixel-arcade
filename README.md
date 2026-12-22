# Pixel Arcade

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=for-the-badge) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=for-the-badge) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)

La viborita (Snake) clásica en estética arcade retro: niveles de velocidad, récord guardado y controles táctiles para celular.

**🔗 Demo en vivo:** https://estela-oviedo-data.github.io/pixel-arcade/

![Captura de Pixel Arcade en escritorio](images/captura-escritorio.png)

## ✨ Funcionalidades

- Juego Snake completo en canvas
- Sube de nivel y de velocidad cada 50 puntos
- Récord guardado en localStorage
- Pausa con la barra espaciadora
- Pad táctil para celulares

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid, animaciones, diseño responsive)
- JavaScript moderno (ES6+), sin frameworks ni librerías
- Fuentes de Google Fonts: Press Start 2P + VT323

## 🧠 Lo que practiqué

- Bucle de juego con `setInterval`
- Arrays como estructura de datos (cola de la víbora con `unshift`/`pop`)
- Detección de colisiones
- Eventos de teclado
- Bucle `do...while`

## 🎨 Diseño

- **Paleta:** Violeta `#2B0F54`, rosa `#FF4FD8`, amarillo `#FFE66D`, menta `#3DFFB5`
- **Tipografía:** Press Start 2P + VT323
- Responsive desde 360 px, foco visible con teclado y respeto por `prefers-reduced-motion`.

<img src="images/captura-movil.png" alt="Vista en celular" width="260">

## 📁 Estructura

```
pixel-arcade/
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/main.js
├── docs/DOCUMENTACION.md
├── images/              # capturas
├── tests/               # pruebas automáticas
└── version_history/CHANGELOG.md
```

## ▶️ Cómo verlo

1. Descargá o cloná el repositorio: `git clone https://github.com/estela-oviedo-data/pixel-arcade.git`
2. Abrí `index.html` con doble clic, o usá la extensión **Live Server** de VS Code.

## ✅ Pruebas

Con Node.js instalado, desde la carpeta del proyecto:

```bash
node --test tests/test_estructura.mjs
```

Verifica SEO básico, semántica, accesibilidad de imágenes y que existan los archivos CSS y JS.

## 🚀 Próximas mejoras

- [ ] Obstáculos en niveles altos
- [ ] Efectos de sonido con Web Audio
- [ ] Tabla de récords online

## 👩‍💻 Autora

**Estela Oviedo Cortez** — Desarrolladora Full Stack en formación.
[LinkedIn](https://www.linkedin.com/in/estela-oviedo-cortez-796303228) · [GitHub](https://github.com/estela-oviedo-data)

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).
