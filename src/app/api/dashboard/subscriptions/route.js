import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const from = searchParams.get("from")
    const to = searchParams.get("to")

    const isFiltered = Boolean(from && to)

    /* --------------------------------------------------
       1️⃣ Chart data (ALWAYS all-time, month-wise)
    -------------------------------------------------- */
    const chartResult = await query(`
      SELECT
        TO_CHAR(started_at, 'Mon') AS month,
        COUNT(*) FILTER (WHERE status = 'active') AS active,
        COUNT(*) FILTER (WHERE status = 'inactive') AS inactive
      FROM subscriptions
      GROUP BY month
      ORDER BY MIN(started_at)
    `)

    let total = 0
    let growth = null

    /* --------------------------------------------------
       2️⃣ TOTAL + GROWTH LOGIC
    -------------------------------------------------- */
    if (isFiltered) {
      // ✅ FILTERED MODE

      const currentResult = await query(
        `
        SELECT COUNT(*) AS count
        FROM subscriptions
        WHERE started_at BETWEEN $1 AND $2
        `,
        [from, to]
      )

      const prevResult = await query(
        `
        SELECT COUNT(*) AS count
        FROM subscriptions
        WHERE started_at BETWEEN
          ($1::date - ($2::date - $1::date))
          AND $1
        `,
        [from, to]
      )

      const current = Number(currentResult.rows[0].count)
      const previous = Number(prevResult.rows[0].count)

      total = current
      growth =
        previous === 0
          ? 100
          : ((current - previous) / previous) * 100
    } else {
      // ✅ ALL-TIME MODE (NO DATE FILTER)

      const totalResult = await query(`
        SELECT COUNT(*) AS count FROM subscriptions
      `)

      total = Number(totalResult.rows[0].count)
    }

    /* --------------------------------------------------
       3️⃣ FINAL RESPONSE
    -------------------------------------------------- */
    return NextResponse.json({
      chart: chartResult.rows,
      total,
      growth: isFiltered ? Number(growth.toFixed(1)) : null,
      isFiltered,
    })
  } catch (error) {
    console.error("Subscriptions API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch subscriptions data" },
      { status: 500 }
    )
  }
}
