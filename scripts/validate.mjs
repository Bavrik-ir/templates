import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const templates = {
  "nextjs-app": ["package.json", "package-lock.json", "next.config.mjs", "tsconfig.json", "app/layout.tsx", "app/page.tsx", "app/api/health/route.ts"],
  "vite-react-spa": ["package.json", "package-lock.json", "tsconfig.json", "vite.config.ts", "index.html", "src/main.tsx", "public/health"],
  "node-express-api": ["package.json", "package-lock.json", "tsconfig.json", "src/index.ts"],
  "nestjs-api": ["package.json", "package-lock.json", "tsconfig.json", "src/main.ts"],
  "nestjs-sqlite": ["package.json", "package-lock.json", "tsconfig.json", "src/main.ts", "src/database.ts", "src/notes.ts"],
  "sveltekit-app": ["package.json", "package-lock.json", "tsconfig.json", "vite.config.ts", "src/app.html", "src/routes/+page.svelte", "src/routes/health/+server.ts"],
  "python-fastapi": ["pyproject.toml", "uv.lock", "main.py"],
  "django-starter": ["pyproject.toml", "uv.lock", "settings.py", "wsgi.py", "urls.py", "gunicorn.conf.py", "static/site.css"],
  "go-fiber-api": ["go.mod", "main.go"],
  "telegram-bot-node": ["package.json", "src/index.ts"],
};

const skip = new Set(["node_modules", "dist", ".next", ".svelte-kit", "build", "data", ".git", ".venv", "__pycache__", "staticfiles"]);
const secretPatterns = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[A-Z0-9]{16})\b/,
  /\b\d{6,15}:[A-Za-z0-9_-]{35,}\b/,
  /^[ \t]*(?:[A-Z0-9_]*(?:SECRET|TOKEN|PASSWORD|API_KEY)[A-Z0-9_]*)=[^\s#]+/m,
];

function validateFiles(dir) {
  for (const entry of readdirSync(resolve(root, dir), { withFileTypes: true })) {
    const file = dir + "/" + entry.name;
    if (entry.isDirectory()) {
      if (!skip.has(entry.name)) validateFiles(file);
      continue;
    }
    assert(entry.isFile(), "expected a regular file: " + file);
    assert(!/^\.env(?:$|\.(?!example$))/.test(entry.name), "local environment file: " + file);
    const source = readFileSync(resolve(root, file), "utf8");
    if (file.endsWith(".json")) JSON.parse(source);
    assert(!secretPatterns.some((pattern) => pattern.test(source)), "possible credential in " + file);
  }
}

function validateDockerfile(read) {
  const lines = read("Dockerfile").replace(/\\\r?\n/g, " ").split(/\r?\n/)
    .map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
  assert.match(lines[0], /^FROM\s+\S+/i, "Dockerfile must start with FROM");
  for (const line of lines) {
    const [, keyword, args] = /^(FROM|WORKDIR|COPY|RUN|ENV|USER|EXPOSE|CMD|ENTRYPOINT)\s+(.+)$/i.exec(line) ?? [];
    assert(keyword, "invalid or unsupported Dockerfile instruction");
    if (/^(CMD|ENTRYPOINT)$/i.test(keyword)) {
      const command = JSON.parse(args);
      assert(Array.isArray(command) && command.length && command.every((arg) => typeof arg === "string"), "expected a Docker exec-form command");
    }
  }
  const runtime = lines.slice(lines.findLastIndex((line) => /^FROM\s/i.test(line)));
  assert(runtime.some((line) => /^(CMD|ENTRYPOINT) /i.test(line)), "missing final-stage command");
}

let failures = 0;
for (const [name, required] of Object.entries(templates)) {
  const read = (file) => readFileSync(resolve(root, name, file), "utf8");
  try {
    const health = name === "nextjs-app" ? "/api/health" : "/health";
    assert(read("README.md").includes(health), "README must document " + health);
    assert.match(read(".env.example"), /^PORT=\d+$/m, "missing example PORT");
    const sources = required.map(read);
    if (name === "nextjs-app") {
      assert.match(read("app/api/health/route.ts"), /export function GET\b/);
    } else if (name === "vite-react-spa") {
      assert.equal(read("public/health").trim(), "ok");
    } else if (name === "sveltekit-app") {
      assert.match(read("src/routes/health/+server.ts"), /export const GET\b/);
    } else {
      assert(sources.some((source) => /["'](?:GET )?\/?health["']/.test(source)), "missing health handler");
    }
    if (name !== "vite-react-spa") validateDockerfile(read);
    validateFiles(name);
    console.log("OK   " + name);
  } catch (error) {
    console.error("FAIL " + name + ": " + error.message);
    failures++;
  }
}

if (failures) process.exitCode = 1;
else console.log("\nAll " + Object.keys(templates).length + " Bavrik templates validated cleanly.");
