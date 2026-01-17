import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json([
    {
      id: 1,
      status: "Success",
      email: "ken99@yahoo.com",
      amount: 316,
    },
    {
      id: 2,
      status: "Success",
      email: "abe45@gmail.com",
      amount: 242,
    },
    {
      id: 3,
      status: "Processing",
      email: "monserrat44@gmail.com",
      amount: 837,
    },
    {
      id: 4,
      status: "Failed",
      email: "carmella@hotmail.com",
      amount: 721,
    },
  ])
}

// import { NextResponse } from "next/server";
// import { pool } from "@/lib/db";

// export async function GET() {
//   const result = await pool.query(`
//     SELECT
//       id,
//       status,
//       email,
//       amount
//     FROM payments
//     ORDER BY created_at DESC
//     LIMIT 10
//   `);

//   const formatted = result.rows.map(row => ({
//     ...row,
//     amount: Number(row.amount), 
//   }));

//   return NextResponse.json(formatted);
// }

