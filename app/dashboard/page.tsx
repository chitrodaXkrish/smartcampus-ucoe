"use client"

import Navigation from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  User,
  BookOpen,
  Users,
  CreditCard,
  Bell,
  Settings,
  TrendingUp,
  Clock,
  Award,
  QrCode,
  GraduationCap,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function DashboardPage() {
  const [userData, setUserData] = useState({
    name: "Loading...",
    studentId: "",
    rollNo: "",
    branch: "",
    year: "",
    degree: "",
    email: "",
    phone: "",
    address: "",
    validUntil: "",
  })

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      const user = JSON.parse(storedUser)
      setUserData({
        name: user.name || "Student",
        studentId: user.studentId || "N/A",
        rollNo: user.rollNo || user.studentId || "N/A",
        branch: user.branch || "N/A",
        year: user.year || "N/A",
        degree: user.degree || "N/A",
        email: user.email || "N/A",
        phone: user.phone || "N/A",
        address: user.address || "N/A",
        validUntil: user.validUntil || "N/A",
      })
    }
  }, [])

  const quickStats = [
    { label: "Courses Enrolled", value: "12", icon: BookOpen, color: "text-blue-600" },
    { label: "Assignments Due", value: "3", icon: Clock, color: "text-orange-600" },
    { label: "GPA", value: "6.9", icon: TrendingUp, color: "text-green-600" },
    { label: "Credits Earned", value: "38", icon: Award, color: "text-purple-600" },
  ]

  const recentActivities = [
    { title: "Assignment submitted: Data Structures", time: "2 hours ago", type: "success" },
    { title: "New announcement in Machine Learning", time: "5 hours ago", type: "info" },
    { title: "Upcoming exam: Database Systems", time: "1 day ago", type: "warning" },
    { title: "Grade posted: Web Development", time: "2 days ago", type: "success" },
  ]

  const upcomingEvents = [
    { title: "Full Stack Java Exam", date: "Dec 15, 2025", time: "10:00 AM" },
    { title: "Project Presentation", date: "Dec 18, 2025", time: "02:00 PM" },
    { title: "Alumni Networking Event", date: "Dec 20, 2025", time: "03:00 PM" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {userData.name}!</h1>
                <p className="text-muted-foreground">
                  {userData.studentId} • {userData.branch} • {userData.year}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm" className="border-border/60 hover:bg-muted/50 bg-transparent">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </Button>
                <Button variant="outline" size="sm" className="border-border/60 hover:bg-muted/50 bg-transparent">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <Card key={index} className="border-border/60 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-full bg-muted/80 flex items-center justify-center ${stat.color}`}
                    >
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <Card className="border-border/60 bg-card/50 backdrop-blur-sm mb-8">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link href="/smart-id">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center justify-center space-y-2 border-border/60 hover:bg-muted/50 bg-transparent"
                      >
                        <CreditCard className="w-6 h-6" />
                        <span className="text-sm">Smart ID</span>
                      </Button>
                    </Link>
                    <Link href="/e-learning">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center justify-center space-y-2 border-border/60 hover:bg-muted/50 bg-transparent"
                      >
                        <BookOpen className="w-6 h-6" />
                        <span className="text-sm">E-Learning</span>
                      </Button>
                    </Link>
                    <Link href="/alumni">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center justify-center space-y-2 border-border/60 hover:bg-muted/50 bg-transparent"
                      >
                        <Users className="w-6 h-6" />
                        <span className="text-sm">Alumni Network</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-card/50 backdrop-blur-sm mb-8">
                <CardHeader>
                  <CardTitle>Your Digital ID</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative max-w-md mx-auto">
                    <Card className="bg-gradient-to-br from-primary to-accent border-0 text-primary-foreground overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>

                      <CardHeader className="relative z-10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <GraduationCap className="h-8 w-8" />
                            <span className="text-lg font-bold">Smart Campus</span>
                          </div>
                          <Badge variant="secondary" className="bg-white/20 text-primary-foreground border-0">
                            Student ID
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent className="relative z-10 space-y-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                            <User className="w-8 h-8" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{userData.name}</h3>
                            <p className="text-primary-foreground/80">{userData.branch}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-primary-foreground/60">Roll No.</p>
                            <p className="font-semibold">{userData.rollNo}</p>
                          </div>
                          <div>
                            <p className="text-primary-foreground/60">Year</p>
                            <p className="font-semibold">{userData.year}</p>
                          </div>
                          <div>
                            <p className="text-primary-foreground/60">Degree</p>
                            <p className="font-semibold">{userData.degree}</p>
                          </div>
                          <div>
                            <p className="text-primary-foreground/60">Valid Until</p>
                            <p className="font-semibold">{userData.validUntil}</p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-white/20">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-primary-foreground/60">Student ID</p>
                              <p className="font-mono text-sm">{userData.studentId}</p>
                            </div>
                            <div className="w-16 h-16 bg-white/90 rounded-lg flex items-center justify-center">
                              <QrCode className="w-12 h-12 text-primary" />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="border-border/60 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-4 p-3 rounded-lg bg-muted/50 border border-border/30"
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            activity.type === "success"
                              ? "bg-green-500"
                              : activity.type === "warning"
                                ? "bg-orange-500"
                                : "bg-blue-500"
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{activity.title}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <Card className="border-border/60 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{userData.name}</h3>
                      <p className="text-sm text-muted-foreground">{userData.email}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Student ID:</span>
                      <span className="text-sm font-medium">{userData.studentId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Branch:</span>
                      <span className="text-sm font-medium">{userData.branch}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Year:</span>
                      <Badge variant="secondary" className="bg-muted/80 border border-border/30">
                        {userData.year}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card className="border-border/60 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Upcoming Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event, index) => (
                      <div key={index} className="p-3 rounded-lg bg-muted/50 border border-border/30">
                        <h4 className="text-sm font-medium text-foreground mb-1">{event.title}</h4>
                        <p className="text-xs text-muted-foreground">
                          {event.date} at {event.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
