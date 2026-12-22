import { describe, expect, inject, it } from "vitest";
import { createDatabaseClient } from "../lib/database.js";
import "./load-env.js";

async function queryDatabaseStatus() {
  const database = createDatabaseClient();

  await database.connect();

  try {
    const { rows } = await database.query(`
      SELECT
        version() AS version,
        current_setting('max_connections')::int AS max_connections
    `);
    return rows[0];
  } finally {
    await database.end();
  }
}

describe("/api/v1/status", () => {
  it("retorna data/hora atual e status do banco de dados", async () => {
    const requestedAt = Date.now();
    const response = await fetch(`${inject("baseUrl")}/api/v1/status`);

    expect(response.status).toBe(200);

    const body = await response.json();
    const updatedAt = new Date(body.updated_at).getTime();
    expect(updatedAt).toBeGreaterThanOrEqual(requestedAt);
    expect(updatedAt).toBeLessThanOrEqual(Date.now());

    const database = await queryDatabaseStatus();
    const status = body.dependencies.database;

    expect(status.version).toBe(database.version);
    expect(status.max_connections).toBe(database.max_connections);
    expect(status.max_connections).toBeGreaterThan(0);
    expect(Number.isInteger(status.opened_connections)).toBe(true);
    expect(status.opened_connections).toBeGreaterThanOrEqual(1);
    expect(status.opened_connections).toBeLessThanOrEqual(
      status.max_connections,
    );
  });
});
