import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: 1,
      name: "Dale Komen",
      email: "dale@example.com",
      role: "Member",
      avatar: "/avatars/1.avif",
    },
    {
      id: 2,
      name: "Sofia Davis",
      email: "m@example.com",
      role: "Owner",
      avatar: "/avatars/2.avif",
    },
    {
      id: 3,
      name: "Jackson Lee",
      email: "p@example.com",
      role: "Member",
      avatar: "/avatars/3.avif",
    },
    {
      id: 4,
      name: "Isabella Nguyen",
      email: "i@example.com",
      role: "Member",
      avatar: "/avatars/4.avif",
    },
    {
      id: 5,
      name: "Hugan Romex",
      email: "kai@example.com",
      role: "Member",
      avatar: "/avatars/5.webp",
    },
  ]);
}

// import { NextResponse } from "next/server";
// import { pool } from "@/lib/db";

// export async function GET() {
//   const result = await pool.query(`
//     SELECT
//       id,
//       name,
//       email,
//       role,
//       avatar_url AS avatar
//     FROM team_members
//   `);

//   return NextResponse.json(result.rows);
// }
