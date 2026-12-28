# Portafolio de Russell Soza

## Proyectos en Markdown

Los proyectos se cargan automáticamente desde `src/content/projects/*.md` mediante una colección de contenido de Astro. Para agregar uno, crea un archivo con nombre único, en minúsculas y separado por guiones, por ejemplo `mi-proyecto.md`:

```md
---
name: Mi proyecto
backend: .NET
platform: Web
screenshot: /images/mi-proyecto.webp
order: 2
draft: false
---

Descripción del proyecto con **negritas**, enlaces y listas en Markdown.

### Características

- Primera característica
- Segunda característica
```

`name`, `backend` y `platform` son obligatorios. `screenshot` es opcional: guarda la imagen en `public/images/`; si no existe, se muestra la vista previa de respaldo. `order` ordena de menor a mayor (por defecto, `0`); los empates se ordenan por nombre de archivo. `draft: true` oculta el proyecto (por defecto, `false`). El texto debajo del encabezado se renderiza dentro de la ventana del proyecto.

No hace falta modificar componentes para agregar, editar o eliminar proyectos. En desarrollo los cambios se actualizan automáticamente; en producción debes volver a compilar y desplegar el sitio.

Cada proyecto publicado también genera su propia página en `/proyectos/nombre-del-archivo/`. Por ejemplo, `neograma.md` genera `/proyectos/neograma/`. El enlace «Ver proyecto completo» del selector abre esa página con todos los contenidos del Markdown, sus datos y su vista previa. Los proyectos con `draft: true` tampoco generan páginas individuales. Para imágenes y enlaces internos en el Markdown, utiliza rutas desde la raíz, como `/images/captura.webp`.

Documentación: [colecciones de contenido de Astro](https://docs.astro.build/en/guides/content-collections/).

## Plantilla original

```sh
pnpm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
