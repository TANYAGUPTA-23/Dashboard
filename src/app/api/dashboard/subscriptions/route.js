import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json([
    { name: "Jan", active: 400, inactive: 200 },
    { name: "Feb", active: 600, inactive: 300 },
    { name: "Mar", active: 300, inactive: 150 },
    { name: "Apr", active: 500, inactive: 250 },
    { name: "May", active: 700, inactive: 300 },
    { name: "Jun", active: 450, inactive: 200 },
  ])
}

// import { NextResponse } from "next/server";
// import { pool } from "@/lib/db";

// export async function GET() {
//   const result = await pool.query(`
//     SELECT
//       TO_CHAR(started_at, 'Mon') AS name,
//       COUNT(*) FILTER (WHERE status = 'active') AS active,
//       COUNT(*) FILTER (WHERE status = 'inactive') AS inactive
//     FROM subscriptions
//     GROUP BY name
//     ORDER BY MIN(started_at)
//   `);

//   return NextResponse.json(result.rows);
// }
