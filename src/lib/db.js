import { Pool } from "pg"

const pool = new Pool({
  host: "localhost",
  user: "webninjaz-developer",
  database: "dashboard_db",
  port: 5432,
})

export async function query(text, params) {
  return pool.query(text, params)
}
