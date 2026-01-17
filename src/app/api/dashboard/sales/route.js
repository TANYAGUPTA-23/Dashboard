import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json([
    { month: "Jan", sales: 4000, profit: 2400 },
    { month: "Feb", sales: 5200, profit: 3100 },
    { month: "Mar", sales: 4300, profit: 2800 },
    { month: "Apr", sales: 3900, profit: 2600 },
    { month: "May", sales: 4700, profit: 3000 },
    { month: "Jun", sales: 5000, profit: 3200 },
  ])
}

// import { NextResponse } from "next/server";
// import { pool } from "@/lib/db";

// export async function GET() {
//   const result = await pool.query(`
//     SELECT
//       TO_CHAR(created_at, 'Mon') AS month,
//       SUM(amount) AS sales
//     FROM payments
//     WHERE status = 'success'
//     GROUP BY month
//     ORDER BY MIN(created_at)
//   `);

//   return NextResponse.json(result.rows);
// }
