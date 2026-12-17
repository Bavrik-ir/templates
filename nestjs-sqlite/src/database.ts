import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Injectable, type OnApplicationShutdown } from "@nestjs/common";

/** Each entry runs once, in order. Append new ones; never edit an entry that has shipped. */
const MIGRATIONS = [
  "create table notes (id integer primary key, body text not null, created_at text not null default (datetime('now'))) strict",
];

@Injectable()
export class Database implements OnApplicationShutdown {
  readonly sql: DatabaseSync;

  constructor() {
    const file = resolve(process.env.SQLITE_PATH ?? "data/app.db");
    mkdirSync(dirname(file), { recursive: true });
    this.sql = new DatabaseSync(file);
    this.sql.exec("pragma journal_mode = wal; pragma busy_timeout = 5000; pragma foreign_keys = on;");
    this.migrate();
  }

  private migrate() {
    const { user_version: version } = this.sql.prepare("pragma user_version").get() as { user_version: number };
    MIGRATIONS.slice(version).forEach((statement, index) => {
      this.sql.exec(`begin immediate; ${statement}; pragma user_version = ${version + index + 1}; commit;`);
    });
  }

  onApplicationShutdown() {
    this.sql.close();
  }
}
