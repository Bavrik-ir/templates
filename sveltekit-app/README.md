# sveltekit-app

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=sveltekit-app&amp;name=sveltekit-app"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Node.js 24, SvelteKit 3, Svelte 5, TypeScript, rendered on the server with `@sveltejs/adapter-node`.

```sh
npm ci
npm run build
npm start
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
```

Use `npm run dev` while developing and `npm run check` for type errors. Pages live under `src/routes/`.

When forms post to your own domain, set `ORIGIN` (for example `https://example.com`) so SvelteKit accepts them behind a proxy.

For containers, run `docker build -t sveltekit-app .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
