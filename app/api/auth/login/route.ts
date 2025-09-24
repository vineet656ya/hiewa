import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, userType, age, collegeCode } = await request.json()

    // Mock authentication logic - replace with real database
    const users = {
      student: { email: "student@college.edu", password: "student123" },
      admin: { email: "admin@college.edu", password: "admin123" },
      psychiatrist: { email: "doctor@hiewa.com", password: "doctor123" },
    }

    const user = users[userType as keyof typeof users]

    if (user && user.email === email && user.password === password) {
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        userType,
        age: userType === "student" ? age : null,
        collegeCode: userType === "student" ? collegeCode : null,
        loginTime: new Date().toISOString(),
      }

      return NextResponse.json({
        success: true,
        user: userData,
        token: "mock-jwt-token-" + userData.id,
      })
    }

    return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 })
  }
}
