# nestjs-sqlite

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=nestjs-sqlite&amp;name=nestjs-sqlite"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Node.js 24, NestJS 12, TypeScript, and a SQLite database through the built-in `node:sqlite` module. No database server and no native dependencies.

```sh
npm ci
npm run build
npm start
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
curl --fail --json '{"body":"hello"}' http://localhost:8080/notes
curl --fail http://localhost:8080/notes
```

Tables are created by the numbered list in `src/database.ts`; append a statement to change the schema. The notes API is open to everyone, so add authentication before you store anything private.

## Keep the data on Bavrik

A container's own files are replaced on every deployment. To keep the database, open the project's **SQLite** tab, enable it, and deploy again. Bavrik then mounts a durable volume, sets `SQLITE_PATH`, and backs the file up every six hours when it changed. With the [CLI](https://github.com/Bavrik-ir/bavrik-cli):

```sh
bavrik sqlite enable nestjs-sqlite
bavrik deploy nestjs-sqlite --yes --wait
```

Run one instance of the app: SQLite allows a single writer.

For containers, run `docker build -t nestjs-sqlite .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

برای اینکه داده‌ها با هر دیپلوی پاک نشن، از تب SQLite پروژه فعالش کن و یه بار دیگه دیپلوی کن. باوریک فایل رو روی فضای ماندگار نگه می‌داره و خودش ازش نسخهٔ پشتیبان می‌گیره.

</div>
