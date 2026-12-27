# 📓 Kengo's Resume

Kengo's resume site, in English and Japanese.

- cf.) [Kengo's Resume](https://takimotok.github.io/)

## 🚀 Project Structure

This resume uses [Astro](https://astro.build/) with MDX, SolidJS and Tailwind CSS.

<details>
<summary>Click to expand</summary>

```txt
./
├── .github/workflows/deploy.yml  # Deploys to GitHub Pages
├── .vscode/
├── docker/Dockerfile
├── src/
│   ├── assets/
│   ├── components/
│   ├── config/md-to-pdf/         # PDF settings and stylesheet
│   ├── content/
│   │   ├── authors/default.mdx   # Profile
│   │   └── resumes/
│   │       ├── default.mdx       # Resume (English)
│   │       └── ja/index.mdx      # Resume (Japanese)
│   ├── hooks/
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── consts.ts                 # Site metadata and navigation
│   ├── content.config.ts         # Frontmatter schemas
│   └── env.d.ts
├── .env.example
├── astro.config.mjs
├── biome.jsonc
├── compose.yml
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── yarn.lock
```

</details>

## 📄 Pages

| URL          | Content                             |
| :----------- | :---------------------------------- |
| `/`          | `src/components/Welcome.astro`      |
| `/about`     | `src/content/authors/default.mdx`   |
| `/resume`    | `src/content/resumes/default.mdx`   |
| `/ja/resume` | `src/content/resumes/ja/index.mdx`  |

## 🔧 Setup local dev. env

### Prerequisites

`node_modules` dir. is isolated between host machine (e.g.: macOS) and docker container.  
Make sure to use the same versions of `yarn` and `node` as the files below say.

- [package.json](./package.json): `yarn` 4.5.2
- [Dockerfile](./docker/Dockerfile): `node` 22.20.0

```sh
# on host machine (e.g.: macOS)
❯ yarn -v
4.5.2

❯ node -v
v22.20.0
```

### Setup

```sh
# on host machine

$ git clone git@github.com:takimotok/takimotok.github.io.git

$ cd takimotok.github.io

$ cp .env.example .env  # then fill in the values (see below)

$ docker compose down -v

$ rm -rf node_modules .yarn .cache

$ yarn install

$ docker compose build --no-cache

$ docker compose up -d

# start local server
$ docker compose exec app yarn dev
```

Example of `.env`:

```sh
WORK_DIR=/app
NODE_ENV=development
PORT=4321
# for md-to-pdf
PLATFORM=linux/amd64
```

## 💻 Commands

For local dev. env., we can run the commands below from a terminal:

| Command                    | Action                                                   |
| :------------------------- | :------------------------------------------------------- |
| `yarn install`             | Installs dependencies                                    |
| `yarn run dev`             | Starts local dev server at `localhost:4321`              |
| `yarn run check`           | Lint and format check of `./src` by Biome                |
| `yarn run build`           | Type check, Biome check, then build the site to `./dist/` |
| `yarn run preview`         | Preview your build locally, before deploying             |
| `yarn run astro ...`       | Run CLI commands like `astro add`, `astro check`         |
| `yarn run astro -- --help` | Get help using the Astro CLI                             |
| `yarn run build:pdf`       | Render the Japanese resume to `.pdf` by `md-to-pdf`      |
| `yarn run build:pdf:en`    | Render the English resume to `.pdf` (see below)          |

Example:

```sh
docker compose exec app yarn build:pdf
```

The generated PDF is output next to the source file, at `./src/content/resumes/ja/index.pdf` (ignored by Git).

`build:pdf:en` outputs `./src/content/resumes/Kengo_Takimoto_Resume.pdf`. If `RESUME_EMAIL` is set in `.env`, the address is added to the PDF only, not to the published site.

## 🚢 Deployment

Pushing to `main` builds the site and deploys it to GitHub Pages by [GitHub Actions](./.github/workflows/deploy.yml). The workflow can also be run manually.
