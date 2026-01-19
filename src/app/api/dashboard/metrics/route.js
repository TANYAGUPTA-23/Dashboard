import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const from = searchParams.get("from")
    const to = searchParams.get("to")
    const isFiltered = Boolean(from && to)

    /* ================================
       DEFAULT → ALL TIME
    ================================ */
    if (!isFiltered) {
      const result = await query(`
        SELECT
          (SELECT COUNT(*) FROM subscriptions WHERE status='active') AS subscriptions,
          (SELECT COUNT(*) FROM orders) AS orders,
          (SELECT COALESCE(AVG(total_amount),0) FROM orders) AS avgRevenue,
          (SELECT COALESCE(SUM(amount),0)
            FROM payments WHERE status='success') AS totalRevenue
      `)

      return NextResponse.json({
        values: {
          subscriptions: Number(result.rows[0].subscriptions),
          orders: Number(result.rows[0].orders),
          avgRevenue: Math.round(result.rows[0].avgrevenue),
        },
        totalRevenue: Number(result.rows[0].totalrevenue),
        growth: null,
        isFiltered: false,
      })
    }

    /* ================================
       FILTERED MODE
    ================================ */

const startDate = `${from} 00:00:00`
const endDate = `${to} 23:59:59`


    // CURRENT PERIOD
    const current = await query(
      `
      SELECT
        (SELECT COUNT(*) FROM subscriptions
          WHERE status='active'
          AND started_at BETWEEN $1 AND $2) AS subscriptions,

        (SELECT COUNT(*) FROM orders
          WHERE created_at BETWEEN $1 AND $2) AS orders,

        (SELECT COALESCE(AVG(total_amount),0) FROM orders
          WHERE created_at BETWEEN $1 AND $2) AS avgRevenue,

        (SELECT COALESCE(SUM(amount),0) FROM payments
          WHERE status='success'
          AND created_at BETWEEN $1 AND $2) AS totalRevenue
      `,
      [startDate, endDate]
    )

    // PREVIOUS PERIOD
    const previous = await query(
      `
      SELECT
        (SELECT COUNT(*) FROM subscriptions
          WHERE status='active'
          AND started_at BETWEEN
            ($1::date - ($2::date - $1::date)) AND $1) AS subscriptions,

        (SELECT COUNT(*) FROM orders
          WHERE created_at BETWEEN
            ($1::date - ($2::date - $1::date)) AND $1) AS orders,

        (SELECT COALESCE(AVG(total_amount),0) FROM orders
          WHERE created_at BETWEEN
            ($1::date - ($2::date - $1::date)) AND $1) AS avgRevenue,

        (SELECT COALESCE(SUM(amount),0) FROM payments
          WHERE status='success'
          AND created_at BETWEEN
            ($1::date - ($2::date - $1::date)) AND $1) AS totalRevenue
      `,
      [startDate, endDate]
    )

    const calcGrowth = (c, p) =>
      p === 0 ? 100 : ((c - p) / p) * 100

    return NextResponse.json({
      values: {
        subscriptions: Number(current.rows[0].subscriptions),
        orders: Number(current.rows[0].orders),
        avgRevenue: Math.round(current.rows[0].avgrevenue),
      },
      totalRevenue: Number(current.rows[0].totalrevenue),
      growth: {
        subscriptions: calcGrowth(
          current.rows[0].subscriptions,
          previous.rows[0].subscriptions
        ),
        orders: calcGrowth(
          current.rows[0].orders,
          previous.rows[0].orders
        ),
        avgRevenue: calcGrowth(
          current.rows[0].avgrevenue,
          previous.rows[0].avgrevenue
        ),
        totalRevenue: calcGrowth(
          current.rows[0].totalrevenue,
          previous.rows[0].totalrevenue
        ),
      },
      isFiltered: true,
    })
  } catch (err) {
    console.error("Metrics API Error:", err)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
