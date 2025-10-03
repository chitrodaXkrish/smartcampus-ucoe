import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Find user by email
    const users = await sql`
      SELECT id, email, password, full_name, student_id, department, year, phone, created_at
      FROM campus_users
      WHERE email = ${email}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "No account found with this email" }, { status: 404 })
    }

    const user = users[0]

    // Check password (in production, use bcrypt for hashed passwords)
    if (user.password !== password) {
      return NextResponse.json({ error: "Incorrect password" }, { status: 401 })
    }

    // Return user data (excluding password)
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
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Failed to login" }, { status: 500 })
  }
}
