import pkg from "pg";
import "dotenv/config";

const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
const client = await pool.connect();

const result = await client.query(`
SELECT
    current_database(),
    current_user,
    current_schema(),
    inet_server_addr(),
    inet_server_port();
`);

console.log(result.rows);

const tables = await client.query(`
SELECT tablename
FROM pg_tables
WHERE schemaname='public';
`);

console.log("Tables:", tables.rows);

client.release();
export default pool;