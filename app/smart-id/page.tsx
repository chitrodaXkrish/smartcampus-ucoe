"use client"

import Navigation from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, QrCode, Scan, User, MapPin, Calendar, Hash, BookOpen } from "lucide-react"
import { useState } from "react"

export default function SmartIdPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<string | null>(null)

  const handleScanId = () => {
    setIsScanning(true)
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false)
      setScanResult("ID Verified: John Doe - Computer Science - Valid")
    }, 2000)
  }

  // Sample student data
  const studentData = {
    name: "Krish Chitroda",
    rollNo: "CS2021001",
    degree: "Bachelor of Engineering",
    branch: "Computer Engineering",
    class: "2nd Year",
    address: "JP North Garden City, Mira Road East",
    validUntil: "June 2026",
    studentId: "SE-CE-2026-0017",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Smart <span className="text-primary">ID System</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Your digital campus identity. Secure, convenient, and always accessible.
            </p>
          </div>
        </div>
      </section>

      {/* Digital ID Card & Scanner */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Digital ID Card */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center lg:text-left">Your Digital ID</h2>

                {/* ID Card */}
                <div className="relative max-w-md mx-auto lg:mx-0">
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
                          <h3 className="text-xl font-bold">{studentData.name}</h3>
                          <p className="text-primary-foreground/80">{studentData.branch}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-primary-foreground/60">Roll No.</p>
                          <p className="font-semibold">{studentData.rollNo}</p>
                        </div>
                        <div>
                          <p className="text-primary-foreground/60">Class</p>
                          <p className="font-semibold">{studentData.class}</p>
                        </div>
                        <div>
                          <p className="text-primary-foreground/60">Degree</p>
                          <p className="font-semibold">{studentData.degree}</p>
                        </div>
                        <div>
                          <p className="text-primary-foreground/60">Valid Until</p>
                          <p className="font-semibold">{studentData.validUntil}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/20">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-primary-foreground/60">Student ID</p>
                            <p className="font-mono text-sm">{studentData.studentId}</p>
                          </div>
                          <div className="w-16 h-16 bg-white/90 rounded-lg flex items-center justify-center">
                            <QrCode className="w-12 h-12 text-primary" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* ID Details */}
                <Card className="mt-6 border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Hash className="w-5 h-5 text-primary" />
                      <span>ID Details</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Full Name</p>
                        <p className="text-muted-foreground">{studentData.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <BookOpen className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Academic Details</p>
                        <p className="text-muted-foreground">{studentData.degree}</p>
                        <p className="text-muted-foreground">{studentData.branch}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Address</p>
                        <p className="text-muted-foreground">{studentData.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Validity</p>
                        <p className="text-muted-foreground">Valid until {studentData.validUntil}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* ID Scanner */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center lg:text-left">ID Scanner</h2>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Scan className="w-5 h-5 text-primary" />
                      <span>Scan Student ID</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-6 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted/30">
                        {isScanning ? (
                          <div className="animate-spin">
                            <Scan className="w-12 h-12 text-primary" />
                          </div>
                        ) : (
                          <QrCode className="w-12 h-12 text-muted-foreground" />
                        )}
                      </div>

                      <Button onClick={handleScanId} disabled={isScanning} className="w-full">
                        {isScanning ? "Scanning..." : "Scan ID"}
                      </Button>
                    </div>

                    {scanResult && (
                      <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <p className="text-green-700 dark:text-green-300 font-medium">Scan Result</p>
                          </div>
                          <p className="text-green-600 dark:text-green-400 mt-1">{scanResult}</p>
                        </CardContent>
                      </Card>
                    )}

                    <div className="space-y-4">
                      <h3 className="font-semibold text-foreground">Scanner Features</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span>Instant ID verification</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span>Access control integration</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span>Attendance tracking</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span>Library and facility access</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Usage Instructions */}
                <Card className="mt-6 border-border/50">
                  <CardHeader>
                    <CardTitle>How to Use Your Smart ID</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">1</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Campus Access</p>
                          <p className="text-muted-foreground text-sm">
                            Show your QR code at entry points for quick access
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">2</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Library Services</p>
                          <p className="text-muted-foreground text-sm">
                            Scan to borrow books and access digital resources
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">3</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Attendance</p>
                          <p className="text-muted-foreground text-sm">Automatic attendance marking in classrooms</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">4</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Cafeteria & Payments</p>
                          <p className="text-muted-foreground text-sm">Cashless payments across campus facilities</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">Smart Campus</span>
            </div>
            <p className="text-muted-foreground text-center md:text-right">
              © 2024 Smart Campus. Simplifying Campus, Amplifying Learning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
