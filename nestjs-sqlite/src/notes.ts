import { BadRequestException, Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Post } from "@nestjs/common";
import { Database } from "./database.js";

const MAX_LENGTH = 2000;

@Controller("/notes")
export class NotesController {
  constructor(private readonly db: Database) {}

  @Get()
  list() {
    return this.db.sql.prepare("select id, body, created_at from notes order by id desc limit 100").all();
  }

  @Post()
  create(@Body() input: { body?: unknown }) {
    const body = typeof input?.body === "string" ? input.body.trim() : "";
    if (!body || body.length > MAX_LENGTH) throw new BadRequestException(`body must be 1 to ${MAX_LENGTH} characters`);
    return this.db.sql.prepare("insert into notes (body) values (?) returning id, body, created_at").get(body);
  }

  @Delete("/:id")
  @HttpCode(204)
  remove(@Param("id", ParseIntPipe) id: number) {
    if (!this.db.sql.prepare("delete from notes where id = ?").run(id).changes) throw new NotFoundException();
  }
}
