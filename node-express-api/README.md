# node-express-api

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=node-express-api&amp;name=node-express-api"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Node.js 24, Express 5.3, native TypeScript.

```sh
npm ci
npm start
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
```

The server stops accepting new connections on SIGTERM and drains active requests.

For containers, run `docker build -t node-express-api .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
