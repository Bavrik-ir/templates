FROM python:3.13-slim
COPY --from=ghcr.io/astral-sh/uv:0.13.13 /uv /usr/local/bin/uv
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8080
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project --no-cache && useradd --uid 10001 app
ENV PATH="/app/.venv/bin:$PATH"
COPY settings.py urls.py wsgi.py gunicorn.conf.py ./
COPY static ./static
RUN DJANGO_SECRET_KEY="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')" \
    python -m django collectstatic --settings=settings --noinput
USER app
EXPOSE 8080
CMD ["gunicorn", "wsgi:application"]
