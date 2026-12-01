<div align="center">

```
███╗   ██╗ ██████╗ ███████╗██╗██████╗ ███████╗██╗   ██╗
████╗  ██║██╔═══██╗██╔════╝██║██╔══██╗██╔════╝██║   ██║
██╔██╗ ██║██║   ██║███████╗██║██║  ██║█████╗  ██║   ██║
██║╚██╗██║██║   ██║╚════██║██║██║  ██║██╔══╝  ╚██╗ ██╔╝
██║ ╚████║╚██████╔╝███████║██║██████╔╝███████╗ ╚████╔╝
╚═╝  ╚═══╝ ╚═════╝ ╚══════╝╚═╝╚═════╝ ╚══════╝  ╚═══╝
```

**Portfolio personal · Astro + Tailwind CSS**

![Astro](https://img.shields.io/badge/Astro-0C1222?style=for-the-badge&logo=astro&logoColor=FDFDFE)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GitHub API](https://img.shields.io/badge/GitHub_API-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

---

## Clonar y correr

```bash
git clone https://github.com/NosiDev/portafolio-nosi-dev.git
cd portafolio-nosi-dev
npm install
npm run dev          # http://localhost:4321
```

```bash
npm run build        # genera /dist
npm run preview      # preview del build
```

---

## Personalizar

### Contenido, textos e idiomas

Todo el contenido vive en **`src/data/content.ts`**:

- `NETWORKS`: comunidades de Minecraft.
- `STACK`: grupos y tecnologías.
- `PROJECTS`: proyectos destacados con descripción en ES/EN.
- `T`: todos los textos de la interfaz en español e inglés.

Los componentes de `src/components/` solo se encargan de la estructura y los estilos.

### Sección de GitHub

La sección `gh repo list NosiDev` usa la **API pública de GitHub**, sin token ni key. Por defecto **no carga sola**: muestra un botón `▶ cargar desde GitHub`.

Para cambiar el usuario, la cantidad de repos o activar la carga automática, editá esta línea en `src/data/content.ts`:

```ts
export const GH = {
  user: "NosiDev",
  auto: false, // cambiá a true para que cargue al abrir la página
  max: 6,      // cantidad de repos destacados
};
```

Qué muestra cuando carga:

- Repos públicos, estrellas totales (sin forks) y seguidores.
- Ranking de los 5 lenguajes más usados, con barra y porcentaje.
- Los `max` repos con más estrellas.
- Últimos commits publicados (`PushEvent`), si hay actividad reciente.

La API sin autenticar permite unas **60 requests por hora por IP**; cada carga hace 3. Si se supera el límite o no hay conexión, la sección muestra el error y un botón para reintentar. El idioma se puede cambiar sin perder los datos ya cargados.

> No pongas un token de GitHub en el frontend: quedaría visible para cualquiera.

---

## Estructura

```text
src/
├── components/
│   ├── Section.astro       # prompt + cuerpo de cada sección
│   ├── NavBar.astro        # barra de ventana y selector ES/EN
│   ├── Presentation.astro  # whoami + efecto de tipeo
│   ├── About.astro
│   ├── Projects.astro
│   ├── Skills.astro
│   ├── Minecraft.astro
│   ├── GitHub.astro        # API pública + estados de carga
│   ├── Education.astro
│   ├── Contact.astro
│   └── Footer.astro
├── data/
│   └── content.ts          # contenido, traducciones y config de GitHub
├── layouts/
│   └── Layout.astro
├── pages/
│   └── index.astro
├── scripts/
│   └── i18n.ts             # cambio de idioma y persistencia
└── styles/
    └── global.css          # tema terminal
```

---

## Deploy

El proyecto compila a HTML/CSS/JS estático (`dist/`), así que funciona en Vercel, Netlify, Cloudflare Pages o GitHub Pages sin configuración extra. Solo conectá el repo y usá `npm run build` como comando de build y `dist` como directorio de salida.

---

<div align="center">
MIT · hecho por <a href="https://github.com/NosiDev">NosiDev</a>
</div>
