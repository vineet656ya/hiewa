"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Brain,
  MessageCircle,
  BarChart3,
  Heart,
  Users,
  Send,
  Calendar,
  Play,
  Pause,
  Volume2,
  Shield,
  User,
  Wind,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Phone,
  Sparkles,
  Star,
} from "lucide-react"
import { BreathingExercise } from "@/components/breathing-exercise"

const activities = [
  { name: "Breathing Exercise", duration: "5 min", type: "Relaxation", component: "breathing" },
  { name: "Mindful Walking", duration: "10 min", type: "Movement", component: null },
  { name: "Gratitude Journal", duration: "8 min", type: "Reflection", component: null },
  { name: "Progressive Muscle Relaxation", duration: "15 min", type: "Relaxation", component: null },
]

const assessmentQuestions = [
  {
    question: "How often have you been feeling down, depressed, or hopeless in the past 2 weeks?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: "depression",
  },
  {
    question: "How often have you been feeling nervous, anxious, or on edge?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: "anxiety",
  },
  {
    question: "How often do you find yourself overthinking or unable to stop worrying thoughts?",
    options: ["Rarely", "Sometimes", "Often", "Almost always"],
    category: "overthinking",
  },
  {
    question: "How connected do you feel to friends, family, or your community?",
    options: ["Very connected", "Somewhat connected", "Not very connected", "Very isolated"],
    category: "loneliness",
  },
  {
    question: "How would you rate your overall happiness and life satisfaction recently?",
    options: ["Very happy", "Mostly happy", "Somewhat unhappy", "Very unhappy"],
    category: "happiness",
  },
]

export default function HiewaApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentTab, setCurrentTab] = useState("assessment")
  const [chatMessage, setChatMessage] = useState("")
  const [mood, setMood] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [userAge, setUserAge] = useState("")
  const [loading, setLoading] = useState(true)

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [assessmentAnswers, setAssessmentAnswers] = useState([])
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const [emotionReport, setEmotionReport] = useState(null)
  const [showSupportChat, setShowSupportChat] = useState(false)
  const [supportChatMessages, setSupportChatMessages] = useState([])

  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      message: "Hi! I'm your AI wellness companion. I'm here to support you through your mental health journey.",
    },
  ])

  useEffect(() => {
    const initializeApp = () => {
      try {
        const age = localStorage.getItem("userAge")
        const userType = localStorage.getItem("userType")
        if (age && userType === "student") {
          setUserAge(age)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error("Error loading user data:", error)
      } finally {
        setLoading(false)
      }
    }

    initializeApp()
  }, [])

  const ageContent = useMemo(() => {
    switch (userAge) {
      case "16-18":
        return {
          welcomeMessage: "Welcome! As a high school student, we understand the unique pressures you face.",
          stressFactors: ["Academic pressure", "College applications", "Social dynamics", "Identity formation"],
          recommendations: ["Study techniques", "Time management", "Social skills", "Future planning"],
        }
      case "18-22":
        return {
          welcomeMessage: "Welcome! College life brings new challenges and opportunities for growth.",
          stressFactors: ["Academic workload", "Social adjustment", "Financial concerns", "Career uncertainty"],
          recommendations: ["Study-life balance", "Social connections", "Financial planning", "Career guidance"],
        }
      case "22-26":
        return {
          welcomeMessage: "Welcome! Graduate studies and early career can be overwhelming.",
          stressFactors: ["Research pressure", "Job market", "Relationships", "Life transitions"],
          recommendations: [
            "Research management",
            "Professional networking",
            "Work-life balance",
            "Relationship skills",
          ],
        }
      default:
        return {
          welcomeMessage: "Welcome! Professional life brings its own set of mental health challenges.",
          stressFactors: ["Work pressure", "Career growth", "Family responsibilities", "Life balance"],
          recommendations: ["Stress management", "Leadership skills", "Family balance", "Personal growth"],
        }
    }
  }, [userAge])

  const handleAssessmentAnswer = useCallback(
    (answer: string) => {
      const newAnswers = [
        ...assessmentAnswers,
        {
          question: currentQuestion,
          answer,
          category: assessmentQuestions[currentQuestion].category,
        },
      ]
      setAssessmentAnswers(newAnswers)

      if (currentQuestion < assessmentQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        generateEmotionReport(newAnswers)
        setAssessmentComplete(true)
        setCurrentTab("report")
      }
    },
    [assessmentAnswers, currentQuestion],
  )

  const generateEmotionReport = useCallback((answers) => {
    const scores = {
      depression: 0,
      anxiety: 0,
      overthinking: 0,
      loneliness: 0,
      happiness: 0,
      sadness: 0,
    }

    answers.forEach((answer) => {
      const score =
        answer.answer === "Not at all" ||
        answer.answer === "Rarely" ||
        answer.answer === "Very connected" ||
        answer.answer === "Very happy"
          ? 0
          : answer.answer === "Several days" ||
              answer.answer === "Sometimes" ||
              answer.answer === "Somewhat connected" ||
              answer.answer === "Mostly happy"
            ? 1
            : answer.answer === "More than half the days" ||
                answer.answer === "Often" ||
                answer.answer === "Not very connected" ||
                answer.answer === "Somewhat unhappy"
              ? 2
              : 3

      if (answer.category === "loneliness") {
        scores.loneliness = score
      } else if (answer.category === "happiness") {
        scores.happiness = 3 - score // Reverse score for happiness
        scores.sadness = score
      } else {
        scores[answer.category] = score
      }
    })

    const totalRisk = scores.depression + scores.anxiety + scores.overthinking + scores.loneliness + scores.sadness
    const riskLevel = totalRisk <= 3 ? "low" : totalRisk <= 8 ? "moderate" : "high"

    setEmotionReport({
      scores,
      riskLevel,
      recommendations: generateRecommendations(scores, riskLevel),
    })

    if (riskLevel === "high") {
      setShowSupportChat(true)
      setSupportChatMessages([
        {
          type: "bot",
          message:
            "I notice you're going through a difficult time. I'm here to help you work through these feelings. Would you like to talk about what's bothering you most?",
        },
      ])
    }
  }, [])

  const generateRecommendations = useCallback((scores, riskLevel) => {
    const recs = []

    if (scores.depression > 1) recs.push("Consider speaking with a counselor about depression")
    if (scores.anxiety > 1) recs.push("Try breathing exercises and mindfulness for anxiety")
    if (scores.overthinking > 1) recs.push("Practice thought-stopping techniques")
    if (scores.loneliness > 1) recs.push("Engage in social activities or support groups")
    if (scores.sadness > 1) recs.push("Focus on activities that bring you joy")

    if (riskLevel === "high") {
      recs.push("Strongly recommend connecting with a professional counselor")
    }

    return recs
  }, [])

  const sendSupportMessage = useCallback(() => {
    if (chatMessage.trim()) {
      setSupportChatMessages((prev) => [...prev, { type: "user", message: chatMessage }])
      setChatMessage("")

      setTimeout(() => {
        const responses = [
          "I hear you, and what you're feeling is completely valid. Many students go through similar experiences.",
          "It takes courage to reach out. Let's work through this together. What would help you feel a bit better right now?",
          "Your mental health matters. Have you considered talking to one of our professional counselors? They can provide specialized support.",
          "Remember, you're not alone in this. Would you like me to connect you with someone who can provide professional help?",
        ]
        const randomResponse = responses[Math.floor(Math.random() * responses.length)]
        setSupportChatMessages((prev) => [...prev, { type: "bot", message: randomResponse }])
      }, 500)
    }
  }, [chatMessage])

  const sendMessage = useCallback(() => {
    if (chatMessage.trim()) {
      setChatMessages((prev) => [...prev, { type: "user", message: chatMessage }])
      setChatMessage("")

      setTimeout(() => {
        const responses = [
          "I understand you're looking for support. How can I help you today?",
          "That sounds challenging. Would you like to try a breathing exercise or talk more about it?",
          "I'm here to listen. What's been on your mind lately?",
          "Thank you for sharing. Let's work through this together.",
        ]
        const randomResponse = responses[Math.floor(Math.random() * responses.length)]
        setChatMessages((prev) => [...prev, { type: "bot", message: randomResponse }])
      }, 500)
    }
  }, [chatMessage])

  const handleBackNavigation = useCallback(() => {
    if (currentTab === "report" && !assessmentComplete) {
      setCurrentTab("assessment")
    } else if (currentTab === "assessment" && currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setAssessmentAnswers(assessmentAnswers.slice(0, -1))
    } else {
      setCurrentTab("assessment")
    }
  }, [currentTab, assessmentComplete, currentQuestion, assessmentAnswers])

  const handleLogout = useCallback(() => {
    try {
      localStorage.removeItem("userAge")
      localStorage.removeItem("userType")
      setIsAuthenticated(false)
      window.location.href = "/login"
    } catch (error) {
      console.error("Error during logout:", error)
      window.location.href = "/login"
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-4 float-animation">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <p className="text-muted-foreground">Loading your wellness platform...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center card-glow border-0 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="w-20 h-20 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 float-animation">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-3 text-gradient">Welcome to Hiewa</h1>
            <p className="text-muted-foreground mb-8 text-lg">Your Mental Wellness Platform</p>
            <div className="space-y-4">
              <Button
                onClick={() => (window.location.href = "/login")}
                className="w-full gradient-bg hover:opacity-90 text-white text-lg py-6 rounded-2xl shadow-lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Start Your Wellness Journey
              </Button>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-green-500" />
                  Secure
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3 text-blue-500" />
                  Anonymous
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-red-500" />
                  Confidential
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/10 pb-20 md:pb-0">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {(currentTab === "report" || currentQuestion > 0) && (
                <Button variant="ghost" size="sm" onClick={handleBackNavigation} className="hover:bg-primary/10">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}
              <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center shadow-lg">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">Hiewa</h1>
                <p className="text-xs text-muted-foreground">Your Mental Wellness Companion</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                <Shield className="w-3 h-3 mr-1" />
                Anonymous
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-primary">
                Age: {userAge}
              </Badge>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="hover:bg-destructive/10">
                <User className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6 bg-card/50 backdrop-blur-sm p-1 rounded-2xl shadow-lg">
            <TabsTrigger
              value="assessment"
              className="flex items-center gap-2 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Brain className="w-4 h-4" />
              Assessment
            </TabsTrigger>
            <TabsTrigger
              value="report"
              disabled={!assessmentComplete}
              className="rounded-xl data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              <BarChart3 className="w-4 h-4" />
              Report
            </TabsTrigger>
            <TabsTrigger
              value="chat"
              disabled={!assessmentComplete}
              className="rounded-xl data-[state=active]:bg-chart-1 data-[state=active]:text-white"
            >
              <MessageCircle className="w-4 h-4" />
              AI Chat
            </TabsTrigger>
            <TabsTrigger
              value="activities"
              disabled={!assessmentComplete}
              className="rounded-xl data-[state=active]:bg-chart-2 data-[state=active]:text-white"
            >
              <Heart className="w-4 h-4" />
              Activities
            </TabsTrigger>
            <TabsTrigger
              value="counselor"
              disabled={!assessmentComplete}
              className="rounded-xl data-[state=active]:bg-chart-3 data-[state=active]:text-white"
            >
              <Users className="w-4 h-4" />
              Counselor
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assessment" className="space-y-4">
            <Card className="card-glow border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-gradient">Mental Wellness Assessment</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{ageContent.welcomeMessage}</p>
              </CardHeader>
              <CardContent className="p-6">
                {!assessmentComplete ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Question {currentQuestion + 1} of {assessmentQuestions.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <Progress value={(currentQuestion / assessmentQuestions.length) * 100} className="w-32 h-2" />
                        <span className="text-xs text-muted-foreground">
                          {Math.round((currentQuestion / assessmentQuestions.length) * 100)}%
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-balance">
                        {assessmentQuestions[currentQuestion].question}
                      </h3>

                      <RadioGroup onValueChange={handleAssessmentAnswer}>
                        {assessmentQuestions[currentQuestion].options.map((option, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-2 p-4 border-2 border-border/50 rounded-xl hover:border-primary/50 hover:bg-primary/5 cursor-pointer transition-all duration-200"
                          >
                            <RadioGroupItem value={option} id={`option-${index}`} className="border-primary" />
                            <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1 text-sm">
                              {option}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-6 py-8">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-gradient mb-2">Assessment Complete!</h3>
                      <p className="text-muted-foreground">Your personalized mental wellness report is ready.</p>
                    </div>
                    <Button
                      onClick={() => setCurrentTab("report")}
                      className="gradient-bg hover:opacity-90 text-white px-8 py-3 rounded-xl"
                    >
                      <Star className="w-4 h-4 mr-2" />
                      View Your Report
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="report" className="space-y-4">
            {emotionReport && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="card-glow border-0 bg-card/80 backdrop-blur-sm">
                  <CardHeader className="bg-gradient-to-r from-accent/10 to-chart-1/10 rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-accent" />
                      </div>
                      <span className="text-gradient">Your Mental Wellness Report</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div
                        className={`p-6 rounded-2xl border-2 ${
                          emotionReport.riskLevel === "high"
                            ? "bg-gradient-to-r from-red-50 to-red-100 border-red-200"
                            : emotionReport.riskLevel === "moderate"
                              ? "bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200"
                              : "bg-gradient-to-r from-green-50 to-green-100 border-green-200"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          {emotionReport.riskLevel === "high" ? (
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                              <AlertTriangle className="w-5 h-5 text-red-600" />
                            </div>
                          ) : emotionReport.riskLevel === "moderate" ? (
                            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                              <AlertTriangle className="w-5 h-5 text-yellow-600" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                          )}
                          <h4 className="font-bold text-lg capitalize">{emotionReport.riskLevel} Risk Level</h4>
                        </div>
                        <p className="text-sm">
                          {emotionReport.riskLevel === "high"
                            ? "We recommend connecting with a professional counselor soon."
                            : emotionReport.riskLevel === "moderate"
                              ? "Some areas need attention. Consider our wellness activities."
                              : "You're doing well! Keep up the good mental health practices."}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Emotional Analysis:</h4>
                        {Object.entries(emotionReport.scores).map(([emotion, score]) => (
                          <div key={emotion} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="capitalize font-medium">{emotion}</span>
                              <span className="font-semibold">{score}/3</span>
                            </div>
                            <div className="relative">
                              <Progress value={(score / 3) * 100} className="h-3 rounded-full" />
                              <div className="absolute inset-0 bg-gradient-to-r from-chart-1/20 to-chart-2/20 rounded-full"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-glow border-0 bg-card/80 backdrop-blur-sm">
                  <CardHeader className="bg-gradient-to-r from-chart-2/10 to-chart-3/10 rounded-t-lg">
                    <CardTitle className="text-gradient">Personalized Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {emotionReport.recommendations.map((rec, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10"
                        >
                          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center mt-0.5">
                            <CheckCircle className="w-4 h-4 text-primary" />
                          </div>
                          <p className="text-sm text-foreground font-medium">{rec}</p>
                        </div>
                      ))}
                    </div>

                    {emotionReport.riskLevel === "high" && (
                      <div className="mt-8 space-y-3">
                        <Button
                          onClick={() => setCurrentTab("counselor")}
                          className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 rounded-xl shadow-lg"
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Connect with Professional Help
                        </Button>
                        {showSupportChat && (
                          <Button
                            onClick={() => setCurrentTab("chat")}
                            variant="outline"
                            className="w-full border-red-200 text-red-700 hover:bg-red-50 py-3 rounded-xl"
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Talk to Support AI
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="chat" className="space-y-4">
            <Card className="card-glow border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-chart-1/10 to-chart-2/10 rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-chart-1/20 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-chart-1" />
                  </div>
                  <span className="text-gradient">
                    {showSupportChat ? "Crisis Support AI" : "AI Wellness Assistant"}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-4 h-96 overflow-y-auto bg-gradient-to-b from-muted/20 to-muted/5 rounded-xl p-4">
                  {(showSupportChat ? supportChatMessages : chatMessages).map((msg, index) => (
                    <div key={index} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                          msg.type === "user"
                            ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground"
                            : showSupportChat
                              ? "bg-gradient-to-r from-red-100 to-red-50 text-red-800 border border-red-200"
                              : "bg-gradient-to-r from-muted to-muted/80 text-foreground border border-border/50"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Input
                    placeholder="Type your message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (showSupportChat ? sendSupportMessage() : sendMessage())}
                    className="flex-1 h-12 rounded-xl border-2 border-border/50 focus:border-primary"
                  />
                  <Button
                    onClick={showSupportChat ? sendSupportMessage : sendMessage}
                    size="icon"
                    className={`h-12 w-12 rounded-xl shadow-lg ${
                      showSupportChat
                        ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                        : "bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                    }`}
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>

                <div
                  className={`mt-4 p-4 rounded-xl border-2 ${
                    showSupportChat
                      ? "bg-gradient-to-r from-red-50 to-red-100 border-red-200"
                      : "bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20"
                  }`}
                >
                  <p className={`text-sm font-medium ${showSupportChat ? "text-red-800" : "text-primary"}`}>
                    {showSupportChat
                      ? "🆘 You're in crisis support mode. I'm here to help you through this difficult time. If you're in immediate danger, please call emergency services."
                      : "💡 I can help you with stress management, study tips, breathing exercises, and connecting you with professional support when needed."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activities" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Stress Relief Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activities.map((activity, index) => (
                    <Card key={index} className="border-2 hover:border-blue-200 transition-colors cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{activity.name}</h3>
                          <Badge variant="outline">{activity.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{activity.duration}</p>

                        {activity.component === "breathing" ? (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" className="w-full">
                                <Wind className="w-4 h-4 mr-2" />
                                Start Breathing Exercise
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle>Breathing Exercise</DialogTitle>
                              </DialogHeader>
                              <BreathingExercise />
                            </DialogContent>
                          </Dialog>
                        ) : (
                          <Button size="sm" className="w-full">
                            <Play className="w-4 h-4 mr-2" />
                            Start Activity
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold mb-1">Guided Meditation</h3>
                        <p className="text-sm text-muted-foreground">10-minute calming session</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="outline" onClick={() => setIsPlaying(!isPlaying)}>
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <Button size="icon" variant="outline">
                          <Volume2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    {isPlaying && (
                      <div className="mt-4">
                        <Progress value={35} className="mb-2" />
                        <p className="text-xs text-muted-foreground">3:30 / 10:00</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="counselor" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-orange-500" />
                    Connect with Professional Help
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Dr. Sarah Johnson</h3>
                          <p className="text-sm text-muted-foreground">Licensed Therapist</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Specializes in anxiety, depression, and academic stress
                      </p>
                      <div className="flex gap-2">
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Available
                        </Badge>
                        <Badge variant="outline">Anonymous Chat</Badge>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Dr. Michael Chen</h3>
                          <p className="text-sm text-muted-foreground">Clinical Psychologist</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Expert in cognitive behavioral therapy and mindfulness
                      </p>
                      <div className="flex gap-2">
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                          Busy
                        </Badge>
                        <Badge variant="outline">Video Call</Badge>
                      </div>
                    </div>

                    <Button className="w-full bg-orange-500 hover:bg-orange-600">Request Anonymous Session</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-500" />
                    Crisis Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <h3 className="font-semibold text-red-800 mb-2">Emergency Support</h3>
                      <p className="text-sm text-red-700 mb-3">
                        If you're having thoughts of self-harm or suicide, please reach out immediately.
                      </p>
                      <Button variant="destructive" className="w-full">
                        Get Immediate Help
                      </Button>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h3 className="font-semibold text-blue-800 mb-2">24/7 Helpline</h3>
                      <p className="text-sm text-blue-700 mb-3">Anonymous support available round the clock</p>
                      <Button variant="outline" className="w-full border-blue-300 text-blue-700 bg-transparent">
                        Call Now: 1-800-HIEWA
                      </Button>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h3 className="font-semibold text-green-800 mb-2">Peer Support Groups</h3>
                      <p className="text-sm text-green-700 mb-3">
                        Connect with other students facing similar challenges
                      </p>
                      <Button variant="outline" className="w-full border-green-300 text-green-700 bg-transparent">
                        Join Group Chat
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border md:hidden">
        <div className="flex justify-around py-2">
          {[
            { id: "chat", icon: MessageCircle, label: "Chat" },
            { id: "mood", icon: BarChart3, label: "Mood" },
            { id: "activities", icon: Heart, label: "Activities" },
            { id: "counselor", icon: Users, label: "Help" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                currentTab === tab.id ? "text-blue-500 bg-blue-50" : "text-muted-foreground"
              }`}
            >
              <tab.icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
