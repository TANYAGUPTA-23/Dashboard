import { Pool } from "pg";

export const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "YOUR_PASSWORD",
  database: "dashboard_db",
  port: 5432,
});
