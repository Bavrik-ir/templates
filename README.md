<picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/bavrik-wordmark-en-alpha.png"><source media="(prefers-color-scheme: light)" srcset=".github/assets/bavrik-wordmark-dark.png"><img src=".github/assets/bavrik-wordmark-dark.png" alt="Bavrik" height="36"></picture>

# Bavrik templates

Copy one template into a new repository and follow its README. Each folder is its own build context.

| Template | Stack | Health | Deploy |
| --- | --- | --- | --- |
| [nextjs-app](nextjs-app) | Next.js 16, React 19.3, TypeScript | /api/health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=nextjs-app&amp;name=nextjs-app"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [vite-react-spa](vite-react-spa) | Vite 8, React 19.3, TypeScript | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=vite-react-spa&amp;name=vite-react-spa"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [sveltekit-app](sveltekit-app) | SvelteKit 3, Svelte 5, TypeScript | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=sveltekit-app&amp;name=sveltekit-app"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [node-express-api](node-express-api) | Node.js 24, Express 5.3, native TypeScript | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=node-express-api&amp;name=node-express-api"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [nestjs-api](nestjs-api) | Node.js 24, NestJS 12, TypeScript | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=nestjs-api&amp;name=nestjs-api"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [nestjs-sqlite](nestjs-sqlite) | Node.js 24, NestJS 12, built-in SQLite, TypeScript | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=nestjs-sqlite&amp;name=nestjs-sqlite"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [python-fastapi](python-fastapi) | Python 3.13, FastAPI, Uvicorn, uv | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=python-fastapi&amp;name=python-fastapi"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [django-starter](django-starter) | Python 3.13, Django 5.2, Gunicorn, WhiteNoise, uv | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=django-starter&amp;name=django-starter"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [go-fiber-api](go-fiber-api) | Go 1.26, standard-library HTTP | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=go-fiber-api&amp;name=go-fiber-api"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |
| [telegram-bot-node](telegram-bot-node) | Node.js 24, native TypeScript, Telegram webhooks | /health | <a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=telegram-bot-node&amp;name=telegram-bot-node"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset=".github/assets/deploy-on-bavrik-light.svg"><img src=".github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a> |

Every template ships a Dockerfile, so it runs anywhere Docker does. `nestjs-sqlite` keeps its data only when `SQLITE_PATH` points to a durable volume; its README shows how.

Your own project does not need a Dockerfile on Bavrik: the build is detected from `package.json`, `pyproject.toml`, `requirements.txt`, `composer.json` or `go.mod`. Commit your lockfile so every build installs the same versions.

Run `node scripts/validate.mjs` from the repository root. GitHub Actions also builds each template and checks its health endpoint.

[Website](https://bavrik.ir) · [Console](https://app.bavrik.ir) · [Service status](https://status.bavrik.ir)

<div dir="rtl" lang="fa">

## تمپلیت‌های باوریک

با دکمه‌ی Deploy می‌تونی هر تمپلیت رو مستقیم روی باوریک دیپلوی کنی. برای شروع از یه ریپوی جدید هم می‌تونی پوشه‌ی تمپلیت رو کپی کنی و طبق README همون پوشه جلو بری. برای چک کردن همه‌ی تمپلیت‌ها، دستور `node scripts/validate.mjs` را تو ریشه‌ی ریپو اجرا کن.

</div>
