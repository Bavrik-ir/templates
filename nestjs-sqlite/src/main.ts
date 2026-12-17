import "reflect-metadata";
import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { Database } from "./database.js";
import { NotesController } from "./notes.js";

@Controller()
class HealthController {
  constructor(private readonly db: Database) {}

  @Get("/health")
  health() {
    this.db.sql.prepare("select 1").get();
    return { status: "ok" };
  }
}

@Module({ controllers: [HealthController, NotesController], providers: [Database] })
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  await app.listen(Number(process.env.PORT ?? 8080), "0.0.0.0");
}

void bootstrap();
