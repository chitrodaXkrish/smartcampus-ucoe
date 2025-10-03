import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, fullName, studentId, department, year, phone } = body

    // Validate required fields
    if (!email || !password || !fullName || !studentId || !department || !year) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await sql`
      SELECT id FROM campus_users WHERE email = ${email} OR student_id = ${studentId}
    `

    if (existingUser.length > 0) {
      return NextResponse.json({ error: "User with this email or student ID already exists" }, { status: 409 })
    }

    // Insert new user
    const result = await sql`
      INSERT INTO campus_users (email, password, full_name, student_id, department, year, phone)
      VALUES (${email}, ${password}, ${fullName}, ${studentId}, ${department}, ${year}, ${phone || null})
      RETURNING id, email, full_name, student_id, department, year, phone, created_at
    `

    const user = result[0]

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.full_name,
        studentId: user.student_id,
        rollNo: user.student_id,
        branch: user.department,
        year: user.year,
        phone: user.phone,
        validUntil: "May 2025",
        isAuthenticated: true,
        registrationDate: user.created_at,
      },
    })
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Failed to create account" }, { status: 500 })
  }
}
