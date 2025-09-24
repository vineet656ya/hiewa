import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, userId, riskLevel, age } = await request.json()

    // AI Support Chat Logic
    const generateSupportResponse = (userMessage: string, risk: string, userAge: number) => {
      const responses = {
        high: [
          "I understand you're going through a really tough time. Your feelings are valid and you're not alone.",
          "It takes courage to reach out. Have you considered talking to a counselor or trusted adult?",
          "You matter, and there are people who want to help. Would you like me to connect you with a psychiatrist?",
          "I'm here to listen. Sometimes talking through our feelings can help us process them better.",
        ],
        medium: [
          "Thank you for sharing that with me. It sounds like you're dealing with some challenging feelings.",
          "It's normal to feel overwhelmed sometimes. What usually helps you feel a bit better?",
          "Have you tried any relaxation techniques like deep breathing or going for a walk?",
          "Remember that it's okay to have difficult days. Tomorrow can be different.",
        ],
        low: [
          "I'm glad you're taking care of your mental health by checking in.",
          "It sounds like you're managing things well. Keep up the good self-care!",
          "What are some things that have been going well for you lately?",
          "Remember to celebrate the small wins in your day.",
        ],
      }

      // Age-appropriate responses
      const ageAppropriate =
        userAge < 18
          ? "Remember, it's always okay to talk to a parent, teacher, or school counselor."
          : "Consider reaching out to campus counseling services or a mental health professional."

      const baseResponses = responses[risk as keyof typeof responses] || responses.medium
      const randomResponse = baseResponses[Math.floor(Math.random() * baseResponses.length)]

      return risk === "high" ? `${randomResponse} ${ageAppropriate}` : randomResponse
    }

    const aiResponse = generateSupportResponse(message, riskLevel, age)

    // Save chat message (mock database)
    const chatEntry = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      userMessage: message,
      aiResponse,
      timestamp: new Date().toISOString(),
      riskLevel,
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
      chatId: chatEntry.id,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Chat service unavailable" }, { status: 500 })
  }
}
