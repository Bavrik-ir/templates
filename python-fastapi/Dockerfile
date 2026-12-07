FROM python:3.13-slim
COPY --from=ghcr.io/astral-sh/uv:0.13.13 /uv /usr/local/bin/uv
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8080
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project --no-cache && useradd --uid 10001 app
ENV PATH="/app/.venv/bin:$PATH"
COPY main.py .
USER app
EXPOSE 8080
CMD ["python", "main.py"]
