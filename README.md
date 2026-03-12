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
![GitLab API](https://img.shields.io/badge/GitLab_API-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white)

</div>

---

## Clonar y correr

```bash
git clone https://github.com/NosiDev/portfolio.git
cd portfolio
npm install
npm run dev          # http://localhost:4321
```

```bash
npm run build        # genera /dist
npm run preview      # preview del build
```

---

## Personalizar

Abrí `src/components/Projects.astro` y cambiá estas líneas:

```js
const GITHUB_USER       = "TuUsuario";
const GITLAB_USERNAME   = "TuUsuario";
const githubReposToOmit = ['repositorios-a-ocultar'];
```

El resto del contenido (nombre, skills, contacto) está en los componentes de `src/components/`.

---

## Estructura

```
src/
├── components/
│   ├── Presentation.astro   
│   ├── Projects.astro    
│   ├── Skills.astro         
│   ├── Contact.astro       
│   ├── NavBar.astro
│   └── Footer.astro
├── layouts/
│   └── Layout.astro       
└── pages/
    └── index.astro         
```

---

## Deploy

Funciona en Vercel, Netlify y Cloudflare Pages — solo conectá el repo, sin config extra.

---

<div align="center">
MIT · hecho por <a href="https://github.com/NosiDev">NosiDev</a>
</div>