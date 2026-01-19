import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)

    const from = searchParams.get("from")
    const to = searchParams.get("to")

    let sql = `
      SELECT
        email,
        amount,
        status,
        created_at
      FROM payments
    `

    const params = []

    if (from && to) {
      sql += ` WHERE created_at BETWEEN $1 AND $2`
      params.push(from, to)
    }

    sql += ` ORDER BY created_at DESC`

    const result = await query(sql, params)

    const formatted = result.rows.map((row) => ({
      ...row,
      amount: Number(row.amount),
    }))

    return NextResponse.json(formatted)
  } catch (error) {
    console.error("Payments API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch payments" },
      { status: 500 }
    )
  }
}
