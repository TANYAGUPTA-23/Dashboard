import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const result = await query(`
      SELECT
        id,
        name,
        email,
        role,
        avatar_url AS avatar
      FROM team_members
      ORDER BY created_at ASC
    `)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Team API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch team members" },
      { status: 500 }
    )
  }
}
