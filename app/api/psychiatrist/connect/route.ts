import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { patientId, psychiatristId, message } = await request.json()

    // Mock connection logic
    const connection = {
      id: Math.random().toString(36).substr(2, 9),
      patientId,
      psychiatristId,
      status: "pending",
      initialMessage: message,
      createdAt: new Date().toISOString(),
      sessionType: "chat", // or 'video', 'phone'
    }

    // In real app, this would notify the patient
    const notification = {
      id: Math.random().toString(36).substr(2, 9),
      patientId,
      type: "psychiatrist_connection",
      message: "A mental health professional would like to connect with you",
      timestamp: new Date().toISOString(),
      read: false,
    }

    return NextResponse.json({
      success: true,
      connection,
      message: "Connection request sent to patient",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to initiate connection" }, { status: 500 })
  }
}
