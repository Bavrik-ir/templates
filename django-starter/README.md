# django-starter

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=django-starter&amp;name=django-starter"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Python 3.13, Django 5.2, Gunicorn, WhiteNoise, uv.

```sh
uv sync --locked
export DJANGO_SETTINGS_MODULE=settings
export DJANGO_SECRET_KEY="$(uv run python -c 'import secrets; print(secrets.token_urlsafe(48))')"
uv run python -m django runserver 0.0.0.0:8080
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
```

Set `DJANGO_SECRET_KEY` in the deployment environment and set `DJANGO_ALLOWED_HOSTS` to a comma-separated list including your deployment domain and health-probe host. The Docker image collects static files at build time and serves them with WhiteNoise. Gunicorn reads `PORT` in production.

For containers, run `docker build -t django-starter .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
