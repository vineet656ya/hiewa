"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Brain,
  MessageCircle,
  Users,
  AlertTriangle,
  Calendar,
  Send,
  ArrowLeft,
  User,
  Clock,
  Shield,
  Phone,
  Video,
  FileText,
  TrendingUp,
  Heart,
} from "lucide-react"

export default function PsychiatristDashboard() {
  const [activePatients, setActivePatients] = useState([
    {
      id: "P001",
      age: "20",
      status: "High Risk",
      lastActive: "2 min ago",
      riskLevel: "critical",
      symptoms: ["Anxiety", "Depression", "Sleep Issues"],
      sessionCount: 3,
    },
    {
      id: "P002",
      age: "19",
      status: "Moderate Risk",
      lastActive: "15 min ago",
      riskLevel: "moderate",
      symptoms: ["Stress", "Academic Pressure"],
      sessionCount: 1,
    },
    {
      id: "P003",
      age: "22",
      status: "Low Risk",
      lastActive: "1 hour ago",
      riskLevel: "low",
      symptoms: ["Mild Anxiety"],
      sessionCount: 5,
    },
  ])

  const [selectedPatient, setSelectedPatient] = useState(null)
  const [chatMessage, setChatMessage] = useState("")
  const [sessionNotes, setSessionNotes] = useState("")

  const handleLogout = () => {
    localStorage.removeItem("userType")
    window.location.href = "/login"
  }

  const handleBackToLogin = () => {
    window.location.href = "/login"
  }

  const startSession = (patient) => {
    setSelectedPatient(patient)
  }

  const sendMessage = () => {
    if (chatMessage.trim()) {
      console.log("[v0] Psychiatrist message sent:", chatMessage)
      setChatMessage("")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" onClick={handleBackToLogin}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Hiewa Professional</h1>
                <p className="text-xs text-muted-foreground">Mental Health Professional Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                <Shield className="w-3 h-3 mr-1" />
                Licensed Professional
              </Badge>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <User className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="patients" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="patients">Active Patients</TabsTrigger>
            <TabsTrigger value="sessions">Sessions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Active Patients */}
          <TabsContent value="patients" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activePatients.map((patient) => (
                <Card
                  key={patient.id}
                  className={`border-l-4 ${
                    patient.riskLevel === "critical"
                      ? "border-l-red-500"
                      : patient.riskLevel === "moderate"
                        ? "border-l-yellow-500"
                        : "border-l-green-500"
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Patient {patient.id}</CardTitle>
                      <Badge
                        variant={
                          patient.riskLevel === "critical"
                            ? "destructive"
                            : patient.riskLevel === "moderate"
                              ? "secondary"
                              : "default"
                        }
                      >
                        {patient.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Age:</span>
                        <span>{patient.age} years</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Last Active:</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {patient.lastActive}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Sessions:</span>
                        <span>{patient.sessionCount}</span>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium">Current Symptoms:</p>
                        <div className="flex flex-wrap gap-1">
                          {patient.symptoms.map((symptom, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {symptom}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="flex-1" onClick={() => startSession(patient)}>
                              <MessageCircle className="w-4 h-4 mr-1" />
                              Chat
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Session with Patient {patient.id}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="h-64 border rounded-lg p-4 overflow-y-auto bg-muted/20">
                                <div className="space-y-3">
                                  <div className="flex justify-start">
                                    <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg max-w-xs">
                                      Hello Doctor, I've been feeling really anxious lately about my exams.
                                    </div>
                                  </div>
                                  <div className="flex justify-end">
                                    <div className="bg-purple-500 text-white px-3 py-2 rounded-lg max-w-xs">
                                      I understand. Can you tell me more about what specifically is causing this
                                      anxiety?
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Input
                                  placeholder="Type your message..."
                                  value={chatMessage}
                                  onChange={(e) => setChatMessage(e.target.value)}
                                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                                />
                                <Button onClick={sendMessage}>
                                  <Send className="w-4 h-4" />
                                </Button>
                              </div>

                              <div className="space-y-2">
                                <label className="text-sm font-medium">Session Notes:</label>
                                <Textarea
                                  placeholder="Add your professional notes here..."
                                  value={sessionNotes}
                                  onChange={(e) => setSessionNotes(e.target.value)}
                                  rows={3}
                                />
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button size="sm" variant="outline">
                          <Video className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sessions */}
          <TabsContent value="sessions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Today's Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { time: "10:00 AM", patient: "P001", type: "Crisis Intervention", status: "Completed" },
                    { time: "11:30 AM", patient: "P003", type: "Follow-up", status: "In Progress" },
                    { time: "2:00 PM", patient: "P002", type: "Initial Assessment", status: "Scheduled" },
                    { time: "3:30 PM", patient: "P004", type: "Therapy Session", status: "Scheduled" },
                  ].map((session, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <div>
                          <p className="font-medium">
                            {session.time} - Patient {session.patient}
                          </p>
                          <p className="text-sm text-muted-foreground">{session.type}</p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          session.status === "Completed"
                            ? "default"
                            : session.status === "In Progress"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {session.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Patients</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Sessions This Week</p>
                      <p className="text-2xl font-bold">18</p>
                    </div>
                    <Calendar className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Crisis Interventions</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resources */}
          <TabsContent value="resources" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Treatment Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <FileText className="w-4 h-4 mr-2" />
                      CBT Worksheets
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Heart className="w-4 h-4 mr-2" />
                      Mindfulness Exercises
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Progress Tracking Tools
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Emergency Protocols</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <h4 className="font-semibold text-red-800">Crisis Hotline</h4>
                      <p className="text-sm text-red-700">1-800-CRISIS (24/7)</p>
                    </div>
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <h4 className="font-semibold text-orange-800">Emergency Services</h4>
                      <p className="text-sm text-orange-700">911 for immediate danger</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
