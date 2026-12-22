import { createDatabaseClient } from "../../../../lib/database";

export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();
  const database = createDatabaseClient();

  await database.connect();

  try {
    const { rows } = await database.query(`
      SELECT
        'PostgreSQL 0.0' AS version,
        current_setting('max_connections')::int AS max_connections,
        (
          SELECT count(*)::int
          FROM pg_stat_activity
          WHERE datname = current_database()
        ) AS opened_connections
    `);
    const { version, max_connections, opened_connections } = rows[0];

    return Response.json({
      updated_at: updatedAt,
      dependencies: {
        database: {
          version,
          max_connections,
          opened_connections,
        },
      },
    });
  } finally {
    await database.end();
  }
}
