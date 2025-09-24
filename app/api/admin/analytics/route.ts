import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Mock analytics data for college admin dashboard
    const analytics = {
      totalStudents: 1247,
      assessmentsCompleted: 892,
      highRiskStudents: 23,
      mediumRiskStudents: 156,
      lowRiskStudents: 713,
      averageScores: {
        depression: 32,
        anxiety: 28,
        overthinking: 45,
        loneliness: 25,
        happiness: 68,
        sadness: 30,
      },
      monthlyTrends: [
        { month: "Jan", assessments: 145, highRisk: 8 },
        { month: "Feb", assessments: 167, highRisk: 12 },
        { month: "Mar", assessments: 189, highRisk: 15 },
        { month: "Apr", assessments: 203, highRisk: 18 },
        { month: "May", assessments: 188, highRisk: 23 },
      ],
      topConcerns: [
        { concern: "Academic Stress", percentage: 78 },
        { concern: "Social Anxiety", percentage: 45 },
        { concern: "Future Uncertainty", percentage: 67 },
        { concern: "Family Pressure", percentage: 34 },
        { concern: "Financial Stress", percentage: 23 },
      ],
    }

    return NextResponse.json({
      success: true,
      analytics,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to fetch analytics" }, { status: 500 })
  }
}
