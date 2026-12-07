# python-fastapi

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=python-fastapi&amp;name=python-fastapi"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Python 3.13, FastAPI, Uvicorn, uv.

```sh
uv sync --locked
uv run python main.py
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
```

Install uv and use Python 3.13 for local development.

For containers, run `docker build -t python-fastapi .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
