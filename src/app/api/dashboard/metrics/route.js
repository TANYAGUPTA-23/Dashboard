import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    subscriptions: 4682,
    orders: 1226,
    avgRevenue: 1080,
    totalRevenue: 15231.89,
  })
}

// import { NextResponse } from "next/server";
// import { pool } from "@/lib/db";

// export async function GET() {
//   const subscriptions = await pool.query(`
//     SELECT COUNT(*) AS count
//     FROM subscriptions
//     WHERE started_at >= NOW() - INTERVAL '7 days'
//   `);

//   const orders = await pool.query(`
//     SELECT COUNT(*) AS count
//     FROM orders
//     WHERE created_at >= NOW() - INTERVAL '7 days'
//   `);

//   const avgRevenue = await pool.query(`
//     SELECT ROUND(AVG(total_amount), 2) AS avg
//     FROM orders
//   `);

//   const totalRevenue = await pool.query(`
//     SELECT ROUND(SUM(amount), 2) AS total
//     FROM payments
//     WHERE status = 'success'
//   `);

//   return NextResponse.json({
//     subscriptions: Number(subscriptions.rows[0].count),
//     orders: Number(orders.rows[0].count),
//     avgRevenue: Number(avgRevenue.rows[0].avg ?? 0),
//     totalRevenue: Number(totalRevenue.rows[0].total ?? 0),
//   });
// }
