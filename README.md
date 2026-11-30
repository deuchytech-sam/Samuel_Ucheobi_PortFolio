# Samuel U. Ucheobi | Portfolio

Personal portfolio website of **Samuel U. Ucheobi**, a Software Engineer in Kano, Nigeria, building mobile and web applications with Flutter, Firebase and Python.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)

![Portfolio preview](docs/preview.png)

## Features

- Responsive layout for desktop and phone
- Light and dark themes
- Animated network background, typed code snippet and rotating job titles
- Scroll-in effects, counting statistics and a scroll progress bar
- Tilting project cards
- Copy buttons for contact details
- Respects the "reduce motion" accessibility setting
- No frameworks and no build step

## Featured Projects

| Project | Description | Stack |
| --- | --- | --- |
| [AttendAI](https://github.com/deuchytech-sam/AttendAI) | University attendance app with course enrollment, lecturer-managed sessions and face liveness checks | Flutter, Firebase |
| [GizmoHub](https://github.com/deuchytech-sam/GizmoHub) | E-commerce app for gadgets and electronics with deals, wishlists and secure sign-in | Flutter, Firebase |

## Getting Started

You need Git, plus Python 3 or any other local web server.

```bash
git clone https://deuchytech-sam.github.io/Samuel_Ucheobi_PortFolio/
cd portfolio
python -m http.server 8000
```

Open <http://localhost:8000>. On some systems the command is `python3`.

> JavaScript modules do not load if you open `index.html` directly from your files. Use a local server, such as the Live Server extension in VS Code.

## Project Structure

```text
.
├── index.html              # Page content
├── README.md
├── docs/
│   └── preview.png         # README screenshot
├── css/
│   ├── tokens.css          # Colors and fonts
│   ├── base.css            # Reset, layout, typography
│   ├── header.css          # Top bar and navigation
│   ├── hero.css            # Hero, buttons, code card, stats
│   ├── sections.css        # Projects, skills, experience, education
│   ├── contact.css         # Contact band and footer
│   ├── responsive.css      # Phone layout and reduced motion
│   └── motion.css          # Animations and hover effects
└── js/
    ├── main.js             # Entry point
    ├── theme.js            # Light and dark switch
    ├── clipboard.js        # Copy buttons
    ├── scroll.js           # Progress bar and active menu link
    └── motion/
        ├── index.js        # Starts the animations
        ├── roles.js        # Rotating job titles
        ├── code-typing.js  # Typed Dart snippet
        ├── reveal.js       # Scroll-in effects
        ├── count-up.js     # Counting figures
        ├── tilt.js         # Project card tilt
        └── network.js      # Background network
```

## Customization

| To change | Edit |
| --- | --- |
| Text, projects, skills, contacts | `index.html` |
| Colors and fonts | `css/tokens.css` (some animation colors are in `css/motion.css` and `js/motion/network.js`) |
| Rotating job titles | `js/motion/roles.js` |

Keep the stylesheets linked in the order used in `index.html`, because later files override earlier ones.

## Deployment (GitHub Pages)

1. Push this project to the `main` branch of your repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then click **Save**.

The site will be published at `https://deuchytech-sam.github.io/Samuel_Ucheobi_PortFolio/`.

## Contact

- **Email:** Samuelucheobi5@gmail.com
- **LinkedIn:** [samuel-ucheobi-a313a3227](https://www.linkedin.com/in/samuel-ucheobi-a313a3227)
- **GitHub:** [@deuchytech-sam](https://github.com/deuchytech-sam)
