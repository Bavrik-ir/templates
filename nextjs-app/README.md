# nextjs-app

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=nextjs-app&amp;name=nextjs-app"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Next.js 16, React 19.3, TypeScript.

```sh
npm ci
export PORT=8080
npm run dev
```

In another terminal:

```sh
curl --fail http://localhost:8080/api/health
```

Use the Dockerfile for the standalone server. For local development on another port, export `PORT` before starting Next.js.

For containers, run `docker build -t nextjs-app .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/api/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
