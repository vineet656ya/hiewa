import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, answers, age } = await request.json()

    // Emotion analysis logic based on answers
    const analyzeEmotions = (answers: number[], userAge: number) => {
      const scores = {
        depression: Math.max(0, (answers[0] + answers[3]) * 10 - (userAge < 18 ? 5 : 0)),
        anxiety: Math.max(0, (answers[1] + answers[4]) * 10),
        overthinking: Math.max(0, (answers[0] + answers[2]) * 12),
        loneliness: Math.max(0, (answers[2] + answers[3]) * 8),
        happiness: Math.max(0, 100 - (answers[0] + answers[1] + answers[3]) * 8),
        sadness: Math.max(0, (answers[0] + answers[4]) * 9),
      }

      // Calculate overall risk level
      const totalNegative =
        scores.depression + scores.anxiety + scores.overthinking + scores.loneliness + scores.sadness
      const riskLevel = totalNegative > 200 ? "high" : totalNegative > 100 ? "medium" : "low"

      return { scores, riskLevel }
    }

    const analysis = analyzeEmotions(answers, age)

    // Generate personalized recommendations
    const getRecommendations = (scores: any, age: number) => {
      const recommendations = []

      if (scores.depression > 50) {
        recommendations.push(
          age < 18
            ? "Talk to a trusted adult or school counselor about your feelings"
            : "Consider speaking with a mental health professional",
        )
      }

      if (scores.anxiety > 50) {
        recommendations.push("Try breathing exercises and mindfulness techniques")
      }

      if (scores.overthinking > 60) {
        recommendations.push("Practice grounding techniques and limit social media before bed")
      }

      if (scores.loneliness > 40) {
        recommendations.push(
          age < 18
            ? "Join school clubs or activities to meet like-minded peers"
            : "Consider joining study groups or campus organizations",
        )
      }

      return recommendations
    }

    const recommendations = getRecommendations(analysis.scores, age)

    // Save assessment data (mock database)
    const assessmentResult = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      timestamp: new Date().toISOString(),
      answers,
      analysis: analysis.scores,
      riskLevel: analysis.riskLevel,
      recommendations,
      age,
    }

    return NextResponse.json({
      success: true,
      result: assessmentResult,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Assessment processing failed" }, { status: 500 })
  }
}
