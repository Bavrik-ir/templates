# telegram-bot-node

<a href="https://app.bavrik.ir/projects/new?repo=https://github.com/Bavrik-ir/templates&amp;root=telegram-bot-node&amp;name=telegram-bot-node"><picture><source media="(prefers-color-scheme: dark)" srcset="../.github/assets/deploy-on-bavrik.svg"><source media="(prefers-color-scheme: light)" srcset="../.github/assets/deploy-on-bavrik-light.svg"><img src="../.github/assets/deploy-on-bavrik-light.svg" alt="Deploy on Bavrik" height="32"></picture></a>

Node.js 24, native TypeScript, Telegram webhooks.

```sh
export TELEGRAM_WEBHOOK_SECRET="$(node -p 'require("node:crypto").randomBytes(32).toString("base64url")')"
npm start
```

In another terminal:

```sh
curl --fail http://localhost:8080/health
```

Deploy behind HTTPS and set `TELEGRAM_WEBHOOK_SECRET` in the deployment environment. With `TELEGRAM_BOT_TOKEN` set in your shell, register your public webhook URL using the same secret.

```sh
curl --fail-with-body "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
  --data-urlencode 'url=https://your-app.example/webhook' \
  --data-urlencode "secret_token=${TELEGRAM_WEBHOOK_SECRET}" \
  --data-urlencode 'allowed_updates=["message"]'
```

Send `/start` to the bot to test the reply. The app uses the webhook response to reply directly, so the bot token is only needed in the registration shell.

For containers, run `docker build -t telegram-bot-node .` from this directory. The image listens on port 8080 by default. Set runtime variables from `.env.example` as needed and map the container port when running locally.

<div dir="rtl" lang="fa">

## اجرا

دستورهای بالا رو تو پوشه‌ی تمپلیت اجرا کن. مسیر `/health` باید HTTP 200 برگردونه. متغیرهای محیطی رو تو `.env.example` می‌تونی ببینی.

</div>
