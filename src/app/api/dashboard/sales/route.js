import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const from = searchParams.get("from")
    const to = searchParams.get("to")

    const dateFilter =
      from && to
        ? `AND created_at >= $1 AND created_at < ($2::date + INTERVAL '1 day')`
        : ""

    const params = from && to ? [from, to] : []

    const result = await query(
      `
      SELECT
        TO_CHAR(created_at, 'Mon YYYY') AS month,
        SUM(amount)::float AS sales,
        ROUND(SUM(amount) * 0.3, 2)::float AS profit
      FROM payments
      WHERE status = 'success'
      ${dateFilter}
      GROUP BY month
      ORDER BY MIN(created_at)
    `,
      params
    )

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Sales API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch sales data" },
      { status: 500 }
    )
  }
}
