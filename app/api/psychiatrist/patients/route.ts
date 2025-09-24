import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Mock patient data for psychiatrist dashboard
    const patients = [
      {
        id: "p1",
        name: "Anonymous Student #1",
        age: 19,
        college: "ABC University",
        riskLevel: "high",
        lastAssessment: "2024-01-15",
        scores: {
          depression: 75,
          anxiety: 68,
          overthinking: 82,
          loneliness: 45,
          happiness: 25,
          sadness: 70,
        },
        needsAttention: true,
      },
      {
        id: "p2",
        name: "Anonymous Student #2",
        age: 20,
        college: "XYZ College",
        riskLevel: "medium",
        lastAssessment: "2024-01-14",
        scores: {
          depression: 35,
          anxiety: 45,
          overthinking: 50,
          loneliness: 30,
          happiness: 60,
          sadness: 40,
        },
        needsAttention: false,
      },
      {
        id: "p3",
        name: "Anonymous Student #3",
        age: 18,
        college: "DEF Institute",
        riskLevel: "low",
        lastAssessment: "2024-01-13",
        scores: {
          depression: 15,
          anxiety: 20,
          overthinking: 25,
          loneliness: 10,
          happiness: 80,
          sadness: 15,
        },
        needsAttention: false,
      },
    ]

    return NextResponse.json({
      success: true,
      patients,
      totalPatients: patients.length,
      highRiskCount: patients.filter((p) => p.riskLevel === "high").length,
      needsAttentionCount: patients.filter((p) => p.needsAttention).length,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to fetch patients" }, { status: 500 })
  }
}
