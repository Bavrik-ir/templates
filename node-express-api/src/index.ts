import express from "express";

const app = express();
app.disable("x-powered-by");
app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

const server = app.listen(Number(process.env.PORT ?? 8080), "0.0.0.0");
process.once("SIGTERM", () => server.close());
process.once("SIGINT", () => server.close());
