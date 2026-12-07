import { timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";

const secret = process.env.TELEGRAM_WEBHOOK_SECRET ?? "";
if (!/^[A-Za-z0-9_-]{32,256}$/.test(secret)) {
  throw new Error("Set TELEGRAM_WEBHOOK_SECRET to 32–256 URL-safe characters");
}
const expected = Buffer.from(secret);

const server = createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/health") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }
  if (request.method !== "POST" || request.url !== "/webhook") {
    response.writeHead(404).end();
    return;
  }

  const header = request.headers["x-telegram-bot-api-secret-token"];
  const received = Buffer.from(typeof header === "string" ? header : "");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    response.writeHead(403).end();
    return;
  }

  const chunks: Buffer[] = [];
  let bytes = 0;
  let update: { message?: { chat?: { id?: number }; text?: string } } | null;
  try {
    for await (const chunk of request.iterator({ destroyOnReturn: false })) {
      bytes += chunk.length;
      if (bytes > 1024 * 1024) {
        response.writeHead(413, { Connection: "close" }).end();
        return;
      }
      chunks.push(chunk);
    }
    update = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    if (!response.destroyed) response.writeHead(400).end();
    return;
  }

  const message = update?.message;
  if (message?.text === "/start" && Number.isSafeInteger(message.chat?.id)) {
    // Telegram accepts a Bot API call in the webhook response.
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify({
      method: "sendMessage",
      chat_id: message.chat?.id,
      text: "ربات آماده است.",
    }));
    return;
  }

  response.writeHead(200).end();
});

server.listen(Number(process.env.PORT ?? 8080), "0.0.0.0");
