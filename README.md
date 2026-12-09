# Valhalla – Landing Page

Landing page de **Valhalla**, una startup ubicada en Medellín, Colombia, enfocada en la auditoría de calidad y seguridad del software para pequeñas y medianas empresas de Latinoamérica.

El proyecto presenta los servicios de auditoría de código, análisis de rendimiento, detección de vulnerabilidades y acompañamiento técnico, mediante una interfaz moderna y adaptable a diferentes dispositivos.

## Demo

**[Visitar Valhalla](https://juanpab53.github.io/valhalla-landing-juan-aparicio/)**

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura y semántica del contenido. |
| CSS3 | Estilos, distribución y adaptación responsive. |
| Tailwind CSS 3 | Utilidades para construir y personalizar la interfaz. |
| Google Fonts – Inter | Tipografía del proyecto. |
| GitHub Pages | Publicación y alojamiento del sitio web. |

## Identidad visual

El diseño utiliza una paleta oscura con acentos en verde lima, buscando transmitir modernidad, tecnología y confianza.

| Color | Código | Uso |
|---|---|---|
| Fondo | `#0D121C` | Fondo principal. |
| Superficie | `#1C2333` | Tarjetas y componentes. |
| Footer | `#1E293B` | Pie de página. |
| Acento | `#D6F98A` | Botones, destacados e íconos. |
| Texto secundario | `#8A93A6` | Descripciones y textos complementarios. |
| Texto principal | `#FFFFFF` | Títulos y contenido principal. |

La tipografía principal es **Inter**, acompañada de bordes redondeados y componentes visuales que mantienen la consistencia de la interfaz.

##  Estructura del proyecto

```text
valhalla-landing-juan-aparicio/
│
├── .github/
│   └── workflows/
│
├── assets/
│   ├── icons/
│   └── img/
│
├── css/
│   └── styles.css
│
├── src/
│   └── output.css
│
├── .gitignore
├── PROMPTS.md
├── index.html
├── package.json
├── package-lock.json
└── tailwind.config.js
```

- **assets/:** recursos gráficos, imágenes e íconos.
- **css/:** hoja de estilos personalizada.
- **src/:** archivos relacionados con los estilos de Tailwind CSS.
- **index.html:** estructura principal de la landing page.
- **tailwind.config.js:** configuración de Tailwind CSS y personalización del tema.
- **PROMPTS.md:** registro de los prompts utilizados durante el desarrollo y de las decisiones tomadas.
- **.github/workflows/:** configuración de automatizaciones de GitHub Actions.

## ⚙️ Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/juanpab53/valhalla-landing-juan-aparicio.git
```

### 2. Ingresar al directorio

```bash
cd valhalla-landing-juan-aparicio
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar el proyecto

Puedes iniciar un servidor local con Python:

```bash
python -m http.server 8000
```

Después, abre en tu navegador:

```text
http://localhost:8000
```

También puedes abrir directamente el archivo `index.html` en el navegador.

## Autor

**Juan Pablo Aparicio**

- GitHub: [@juanpab53](https://github.com/juanpab53)
- Repositorio: [valhalla-landing-juan-aparicio](https://github.com/juanpab53/valhalla-landing-juan-aparicio)
