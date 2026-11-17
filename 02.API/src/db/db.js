// Connection to the Supabase Postgres database.
import pg from 'pg';

// Return DATE columns as text like '1990-05-17' instead of a JavaScript Date object.
// (1082 is Postgres' id for the DATE type.)
pg.types.setTypeParser(1082, (value) => value);

const db = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }, // Supabase only accepts SSL connections
});

export default db;