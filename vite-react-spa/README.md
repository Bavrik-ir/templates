# vite-react-spa

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=vite-react-spa&amp;name=vite-react-spa"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Vite 8, React 19.3, TypeScript.

```sh
npm ci
npm run dev
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
```

Run `npm run build` and deploy `dist/` to a static host. Serve `dist/health` directly, before any SPA fallback. Use `npm run preview` to check the build locally. Copy `.env.example` to `.env` to set the local port.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
