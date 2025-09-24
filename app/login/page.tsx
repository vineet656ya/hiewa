"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Brain,
  Building2,
  Mail,
  Lock,
  Shield,
  Users,
  GraduationCap,
  ArrowRight,
  Stethoscope,
  Sparkles,
  Star,
} from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const [studentEmail, setStudentEmail] = useState("")
  const [studentPassword, setStudentPassword] = useState("")
  const [adminEmail, setAdminEmail] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [psychiatristEmail, setPsychiatristEmail] = useState("")
  const [psychiatristPassword, setPsychiatristPassword] = useState("")
  const [collegeCode, setCollegeCode] = useState("")
  const [age, setAge] = useState("")

  const handleStudentLogin = () => {
    if (!age) {
      alert("Please select your age group")
      return
    }
    console.log("[v0] Student login:", { studentEmail, collegeCode, age })
    localStorage.setItem("userAge", age)
    localStorage.setItem("userType", "student")
    window.location.href = "/"
  }

  const handleAdminLogin = () => {
    console.log("[v0] Admin login:", { adminEmail })
    localStorage.setItem("userType", "admin")
    window.location.href = "/admin"
  }

  const handlePsychiatristLogin = () => {
    console.log("[v0] Psychiatrist login:", { psychiatristEmail })
    localStorage.setItem("userType", "psychiatrist")
    window.location.href = "/psychiatrist"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 float-animation shadow-2xl">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gradient mb-3">Welcome to Hiewa</h1>
          <p className="text-muted-foreground text-lg">Your Mental Wellness Platform</p>
        </div>

        {/* Main Card */}
        <Card className="card-glow border-0 bg-card/80 backdrop-blur-md shadow-2xl">
          <CardContent className="p-8">
            {/* Tabs */}
            <Tabs defaultValue="student" className="w-full">
              {/* Tabs List */}
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-secondary/30 backdrop-blur-sm p-1 rounded-2xl">
                <TabsTrigger
                  value="student"
                  className="flex items-center gap-2 text-xs rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <GraduationCap className="w-4 h-4" />
                  Student
                </TabsTrigger>
                <TabsTrigger
                  value="admin"
                  className="flex items-center gap-2 text-xs rounded-xl data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                >
                  <Building2 className="w-4 h-4" />
                  Admin
                </TabsTrigger>
                <TabsTrigger
                  value="psychiatrist"
                  className="flex items-center gap-2 text-xs rounded-xl data-[state=active]:bg-chart-3 data-[state=active]:text-white"
                >
                  <Stethoscope className="w-4 h-4" />
                  Psychiatrist
                </TabsTrigger>
              </TabsList>

              {/* Student Login */}
              <TabsContent value="student" className="space-y-6">
                <div className="text-center mb-6">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20 px-4 py-2 rounded-full"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Anonymous & Secure
                  </Badge>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="age" className="text-sm font-semibold">
                      Age Group
                    </Label>
                    <Select value={age} onValueChange={setAge}>
                      <SelectTrigger className="h-12 rounded-xl border-2 border-border/50 hover:border-primary/50 transition-colors">
                        <SelectValue placeholder="Select your age group" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="16-18">16-18 years (High School)</SelectItem>
                        <SelectItem value="18-22">18-22 years (Undergraduate)</SelectItem>
                        <SelectItem value="22-26">22-26 years (Graduate)</SelectItem>
                        <SelectItem value="26+">26+ years (Professional)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Age helps us provide personalized mental health support
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="college-code" className="text-sm font-semibold">
                      College Code
                    </Label>
                    <Input
                      id="college-code"
                      placeholder="Enter your college code (e.g., MIT2024)"
                      value={collegeCode}
                      onChange={(e) => setCollegeCode(e.target.value)}
                      className="h-12 text-center font-mono rounded-xl border-2 border-border/50 hover:border-primary/50 focus:border-primary transition-colors"
                    />
                    <p className="text-xs text-muted-foreground">Get this code from your college administration</p>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="student-email" className="text-sm font-semibold">
                      Student Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="student-email"
                        type="email"
                        placeholder="your.email@college.edu"
                        value={studentEmail}
                        onChange={(e) => setStudentEmail(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-2 border-border/50 hover:border-primary/50 focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="student-password" className="text-sm font-semibold">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="student-password"
                        type="password"
                        placeholder="Enter your password"
                        value={studentPassword}
                        onChange={(e) => setStudentPassword(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-2 border-border/50 hover:border-primary/50 focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  {/* Login Button */}
                  <Button
                    onClick={handleStudentLogin}
                    className="w-full gradient-bg hover:opacity-90 text-white h-12 text-lg rounded-xl shadow-lg"
                    disabled={!collegeCode || !studentEmail || !studentPassword || !age}
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Access Wellness Platform
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="text-center">
                    <Link href="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                      Forgot password?
                    </Link>
                  </div>
                </div>

                {/* Privacy Section */}
                <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-2xl border border-green-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 text-sm mb-2">Privacy Guaranteed</h4>
                      <p className="text-xs text-green-700 leading-relaxed">
                        Your identity remains completely anonymous. No personal data is linked to your wellness
                        activities.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Admin Login */}
              <TabsContent value="admin" className="space-y-6">
                <div className="text-center mb-6">
                  <Badge
                    variant="secondary"
                    className="bg-accent/10 text-accent border-accent/20 px-4 py-2 rounded-full"
                  >
                    <Building2 className="w-4 h-4 mr-2" />
                    Institution Dashboard
                  </Badge>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="admin-email" className="text-sm font-semibold">
                      Admin Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="admin@college.edu"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-2 border-border/50 hover:border-accent/50 focus:border-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="admin-password" className="text-sm font-semibold">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="admin-password"
                        type="password"
                        placeholder="Enter admin password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-2 border-border/50 hover:border-accent/50 focus:border-accent transition-colors"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleAdminLogin}
                    className="w-full bg-gradient-to-r from-accent to-chart-1 hover:from-accent/90 hover:to-chart-1/90 text-white h-12 text-lg rounded-xl shadow-lg"
                    disabled={!adminEmail || !adminPassword}
                  >
                    <Star className="w-5 h-5 mr-2" />
                    Access Admin Dashboard
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="text-center">
                    <Link href="/admin/forgot-password" className="text-sm text-accent hover:underline font-medium">
                      Forgot admin password?
                    </Link>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-accent/10 to-chart-1/10 rounded-2xl border border-accent/20">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-accent text-sm mb-2">Admin Features</h4>
                      <ul className="text-xs text-muted-foreground space-y-1 leading-relaxed">
                        <li>• View anonymous student wellness analytics</li>
                        <li>• Manage counselor assignments</li>
                        <li>• Configure institutional settings</li>
                        <li>• Generate wellness reports</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Psychiatrist Login */}
              <TabsContent value="psychiatrist" className="space-y-6">
                <div className="text-center mb-6">
                  <Badge
                    variant="secondary"
                    className="bg-chart-3/10 text-chart-3 border-chart-3/20 px-4 py-2 rounded-full"
                  >
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Professional Dashboard
                  </Badge>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="psychiatrist-email" className="text-sm font-semibold">
                      Professional Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="psychiatrist-email"
                        type="email"
                        placeholder="doctor@clinic.com"
                        value={psychiatristEmail}
                        onChange={(e) => setPsychiatristEmail(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-2 border-border/50 hover:border-chart-3/50 focus:border-chart-3 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="psychiatrist-password" className="text-sm font-semibold">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="psychiatrist-password"
                        type="password"
                        placeholder="Enter professional password"
                        value={psychiatristPassword}
                        onChange={(e) => setPsychiatristPassword(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-2 border-border/50 hover:border-chart-3/50 focus:border-chart-3 transition-colors"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handlePsychiatristLogin}
                    className="w-full bg-gradient-to-r from-chart-3 to-chart-5 hover:from-chart-3/90 hover:to-chart-5/90 text-white h-12 text-lg rounded-xl shadow-lg"
                    disabled={!psychiatristEmail || !psychiatristPassword}
                  >
                    <Stethoscope className="w-5 h-5 mr-2" />
                    Access Professional Dashboard
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="text-center">
                    <Link
                      href="/psychiatrist/forgot-password"
                      className="text-sm text-chart-3 hover:underline font-medium"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-chart-3/10 to-chart-5/10 rounded-2xl border border-chart-3/20">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-chart-3/20 rounded-full flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-chart-3" />
                    </div>
                    <div>
                      <h4 className="font-bold text-chart-3 text-sm mb-2">Professional Features</h4>
                      <ul className="text-xs text-muted-foreground space-y-1 leading-relaxed">
                        <li>• Connect with students anonymously</li>
                        <li>• View patient wellness reports</li>
                        <li>• Manage therapy sessions</li>
                        <li>• Crisis intervention tools</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Signup Link */}
            <div className="mt-8 pt-6 border-t border-border/50 text-center">
              <p className="text-xs text-muted-foreground">
                New institution?
                <Link href="/signup" className="text-primary hover:underline ml-1 font-medium">
                  Get Hiewa for your college
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
