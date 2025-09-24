"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  Users,
  BarChart3,
  Settings,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building2,
  User,
  LogOut,
  Download,
  MessageSquare,
} from "lucide-react"

export default function AdminDashboard() {
  const [currentTab, setCurrentTab] = useState("overview")

  const stats = {
    totalStudents: 2847,
    activeUsers: 1923,
    sessionsToday: 456,
    counselorSessions: 89,
    avgMoodScore: 6.8,
    criticalAlerts: 3,
  }

  const moodTrends = [
    { month: "Jan", score: 6.2 },
    { month: "Feb", score: 6.5 },
    { month: "Mar", score: 6.1 },
    { month: "Apr", score: 6.8 },
    { month: "May", score: 7.2 },
    { month: "Jun", score: 6.9 },
  ]

  const counselors = [
    { name: "Dr. Sarah Johnson", status: "Available", sessions: 23, rating: 4.9 },
    { name: "Dr. Michael Chen", status: "Busy", sessions: 31, rating: 4.8 },
    { name: "Dr. Emily Rodriguez", status: "Available", sessions: 19, rating: 4.9 },
    { name: "Dr. James Wilson", status: "Offline", sessions: 27, rating: 4.7 },
  ]

  const handleLogout = () => {
    console.log("[v0] Admin logging out")
    window.location.href = "/login"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Hiewa Admin</h1>
                <p className="text-xs text-muted-foreground">MIT College Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <CheckCircle className="w-3 h-3 mr-1" />
                System Healthy
              </Badge>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="students" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Students
            </TabsTrigger>
            <TabsTrigger value="counselors" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Counselors
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Students</p>
                      <p className="text-2xl font-bold">{stats.totalStudents.toLocaleString()}</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Users</p>
                      <p className="text-2xl font-bold">{stats.activeUsers.toLocaleString()}</p>
                      <p className="text-xs text-green-600">+12% from last week</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Sessions Today</p>
                      <p className="text-2xl font-bold">{stats.sessionsToday}</p>
                    </div>
                    <Clock className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Counselor Sessions</p>
                      <p className="text-2xl font-bold">{stats.counselorSessions}</p>
                    </div>
                    <MessageSquare className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Mood Score</p>
                      <p className="text-2xl font-bold">{stats.avgMoodScore}/10</p>
                      <Progress value={stats.avgMoodScore * 10} className="mt-2" />
                    </div>
                    <Brain className="w-8 h-8 text-teal-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Critical Alerts</p>
                      <p className="text-2xl font-bold text-red-600">{stats.criticalAlerts}</p>
                      <p className="text-xs text-red-600">Requires attention</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts and Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Mood Trends (6 Months)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {moodTrends.map((trend, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{trend.month}</span>
                        <div className="flex items-center gap-2">
                          <Progress value={trend.score * 10} className="w-20" />
                          <span className="text-sm text-muted-foreground">{trend.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-red-800">High-risk student detected</p>
                        <p className="text-xs text-red-600">
                          Anonymous ID: #ST2847 - Immediate counselor assignment recommended
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                      <Clock className="w-5 h-5 text-yellow-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-yellow-800">Counselor capacity warning</p>
                        <p className="text-xs text-yellow-600">Dr. Chen approaching session limit for today</p>
                        <p className="text-xs text-muted-foreground mt-1">4 hours ago</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-green-800">System backup completed</p>
                        <p className="text-xs text-green-600">All student data securely backed up</p>
                        <p className="text-xs text-muted-foreground mt-1">6 hours ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Analytics (Anonymous)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">67%</div>
                    <p className="text-sm text-muted-foreground">Students using AI chat</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">45%</div>
                    <p className="text-sm text-muted-foreground">Regular mood tracking</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">23%</div>
                    <p className="text-sm text-muted-foreground">Counselor sessions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Counselors Tab */}
          <TabsContent value="counselors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Counselor Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {counselors.map((counselor, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{counselor.name}</h3>
                          <p className="text-sm text-muted-foreground">{counselor.sessions} sessions this month</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            counselor.status === "Available"
                              ? "default"
                              : counselor.status === "Busy"
                                ? "secondary"
                                : "outline"
                          }
                          className={
                            counselor.status === "Available"
                              ? "bg-green-100 text-green-800"
                              : counselor.status === "Busy"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                          }
                        >
                          {counselor.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">⭐ {counselor.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Institution Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Anonymous Mode</h3>
                      <p className="text-sm text-muted-foreground">Ensure complete student privacy</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Enabled
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Crisis Detection</h3>
                      <p className="text-sm text-muted-foreground">AI-powered risk assessment</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Data Retention</h3>
                      <p className="text-sm text-muted-foreground">Anonymous data storage period</p>
                    </div>
                    <Badge variant="outline">90 days</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
