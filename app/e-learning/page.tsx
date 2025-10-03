"use client"

import type React from "react"

import Navigation from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  GraduationCap,
  BookOpen,
  Video,
  FileText,
  Download,
  Upload,
  Play,
  Clock,
  User,
  Filter,
  Plus,
} from "lucide-react"
import { useState, useMemo } from "react"

interface StudyMaterial {
  id: number
  title: string
  type: "video" | "pdf" | "notes"
  branch: string
  year: string
  subject: string
  uploadedBy: string
  uploadDate: string
  duration?: string
  size?: string
  description: string
}

const studyMaterials: StudyMaterial[] = [
  {
    id: 1,
    title: "Introduction to HTML & CSS",
    type: "video",
    branch: "Computer Engineering",
    year: "2nd Year",
    subject: "Full Stack Java",
    uploadedBy: "Mrs. Kauser Maner",
    uploadDate: "2025-09-15",
    duration: "45 min",
    description: "Comprehensive introduction to basic HTML & CSS.",
  },
  {
    id: 2,
    title: "Analysis of Algorithm Notes",
    type: "pdf",
    branch: "Computer Engieering",
    year: "2nd Year",
    subject: "Analysis of Algorithm",
    uploadedBy: "Mr. Waseem Shaikh",
    uploadDate: "2025-08-11",
    size: "2.5 MB",
    description: "Detailed notes on algorithm complexity analysis and Big O notation.",
  },
  {
    id: 3,
    title: "Thermodynamics Lecture Series",
    type: "video",
    branch: "Mechanical Engineering",
    year: "3rd Year",
    subject: "Thermodynamics",
    uploadedBy: "Prof. Michael Chen",
    uploadDate: "2024-01-20",
    duration: "60 min",
    description: "Complete lecture series covering the laws of thermodynamics and their applications.",
  },
  {
    id: 4,
    title: "Circuit Analysis Handbook",
    type: "pdf",
    branch: "Electrical Engineering",
    year: "2nd Year",
    subject: "Circuit Analysis",
    uploadedBy: "Dr. Emily Rodriguez",
    uploadDate: "2024-01-12",
    size: "4.2 MB",
    description: "Comprehensive handbook for circuit analysis techniques and problem-solving methods.",
  },
  {
    id: 5,
    title: "Database Design Principles",
    type: "video",
    branch: "Computer Science",
    year: "3rd Year",
    subject: "Database Systems",
    uploadedBy: "Prof. David Kim",
    uploadDate: "2024-01-18",
    duration: "55 min",
    description: "Learn the fundamental principles of database design and normalization.",
  },
  {
    id: 6,
    title: "Calculus Problem Sets",
    type: "notes",
    branch: "Mathematics",
    year: "1st Year",
    subject: "Calculus",
    uploadedBy: "Dr. Lisa Thompson",
    uploadDate: "2024-01-08",
    description: "Practice problems and solutions for differential and integral calculus.",
  },
]

export default function ELearningPage() {
  const [selectedBranch, setSelectedBranch] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [uploadForm, setUploadForm] = useState({
    title: "",
    type: "pdf",
    branch: "",
    year: "",
    subject: "",
    description: "",
  })

  const branches = [...new Set(studyMaterials.map((material) => material.branch))].sort()
  const years = [...new Set(studyMaterials.map((material) => material.year))].sort()

  const availableSubjects = useMemo(() => {
    let filtered = studyMaterials
    if (selectedBranch !== "all") {
      filtered = filtered.filter((material) => material.branch === selectedBranch)
    }
    if (selectedYear !== "all") {
      filtered = filtered.filter((material) => material.year === selectedYear)
    }
    return [...new Set(filtered.map((material) => material.subject))].sort()
  }, [selectedBranch, selectedYear])

  const filteredMaterials = useMemo(() => {
    return studyMaterials.filter((material) => {
      const matchesBranch = selectedBranch === "all" || material.branch === selectedBranch
      const matchesYear = selectedYear === "all" || material.year === selectedYear
      const matchesSubject = selectedSubject === "all" || material.subject === selectedSubject
      return matchesBranch && matchesYear && matchesSubject
    })
  }, [selectedBranch, selectedYear, selectedSubject])

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Upload form:", uploadForm)
    // Handle file upload logic here
    setUploadForm({
      title: "",
      type: "pdf",
      branch: "",
      year: "",
      subject: "",
      description: "",
    })
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-5 h-5" />
      case "pdf":
        return <FileText className="w-5 h-5" />
      case "notes":
        return <BookOpen className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "video":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
      case "pdf":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "notes":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              E-Learning <span className="text-primary">Platform</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Access comprehensive study materials, video lectures, and resources organized by subject and year.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Tabs defaultValue="browse" className="space-y-8">
              <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
                <TabsTrigger value="browse">Browse Materials</TabsTrigger>
                <TabsTrigger value="upload">Faculty Upload</TabsTrigger>
              </TabsList>

              <TabsContent value="browse" className="space-y-8">
                {/* Filters */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Filter className="w-5 h-5 text-primary" />
                      <span>Filter Materials</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Branch</Label>
                        <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select branch" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Branches</SelectItem>
                            {branches.map((branch) => (
                              <SelectItem key={branch} value={branch}>
                                {branch}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Year</Label>
                        <Select value={selectedYear} onValueChange={setSelectedYear}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Years</SelectItem>
                            {years.map((year) => (
                              <SelectItem key={year} value={year}>
                                {year}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Subject</Label>
                        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Subjects</SelectItem>
                            {availableSubjects.map((subject) => (
                              <SelectItem key={subject} value={subject}>
                                {subject}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        Showing {filteredMaterials.length} of {studyMaterials.length} materials
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedBranch("all")
                          setSelectedYear("all")
                          setSelectedSubject("all")
                        }}
                      >
                        Clear Filters
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Study Materials */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredMaterials.map((material) => (
                    <Card key={material.id} className="border-border/50 hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="text-primary">{getTypeIcon(material.type)}</div>
                            <Badge className={getTypeBadgeColor(material.type)} variant="secondary">
                              {material.type.toUpperCase()}
                            </Badge>
                          </div>
                          {material.duration && (
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{material.duration}</span>
                            </div>
                          )}
                          {material.size && <div className="text-xs text-muted-foreground">{material.size}</div>}
                        </div>
                        <CardTitle className="text-lg">{material.title}</CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">{material.description}</p>

                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-sm">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <span className="text-foreground">{material.subject}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <span>
                              {material.branch} • {material.year}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <User className="w-4 h-4" />
                            <span>{material.uploadedBy}</span>
                          </div>
                        </div>

                        <div className="flex space-x-2 pt-2">
                          {material.type === "video" ? (
                            <Button className="flex-1">
                              <Play className="w-4 h-4 mr-2" />
                              Watch
                            </Button>
                          ) : (
                            <Button className="flex-1">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                          )}
                          <Button variant="outline" size="icon">
                            <BookOpen className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredMaterials.length === 0 && (
                  <Card className="border-border/50">
                    <CardContent className="p-12 text-center">
                      <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">No materials found</h3>
                      <p className="text-muted-foreground">Try adjusting your filters to find study materials.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="upload" className="space-y-8">
                <Card className="border-border/50 max-w-2xl mx-auto">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Upload className="w-5 h-5 text-primary" />
                      <span>Upload Study Material</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleUpload} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="title">Material Title *</Label>
                        <Input
                          id="title"
                          value={uploadForm.title}
                          onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                          placeholder="Enter material title"
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Material Type *</Label>
                          <Select
                            value={uploadForm.type}
                            onValueChange={(value) => setUploadForm({ ...uploadForm, type: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pdf">PDF Document</SelectItem>
                              <SelectItem value="video">Video Lecture</SelectItem>
                              <SelectItem value="notes">Study Notes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Branch *</Label>
                          <Select
                            value={uploadForm.branch}
                            onValueChange={(value) => setUploadForm({ ...uploadForm, branch: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select branch" />
                            </SelectTrigger>
                            <SelectContent>
                              {branches.map((branch) => (
                                <SelectItem key={branch} value={branch}>
                                  {branch}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Year *</Label>
                          <Select
                            value={uploadForm.year}
                            onValueChange={(value) => setUploadForm({ ...uploadForm, year: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select year" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1st Year">1st Year</SelectItem>
                              <SelectItem value="2nd Year">2nd Year</SelectItem>
                              <SelectItem value="3rd Year">3rd Year</SelectItem>
                              <SelectItem value="4th Year">4th Year</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Subject *</Label>
                          <Input
                            value={uploadForm.subject}
                            onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
                            placeholder="Enter subject name"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={uploadForm.description}
                          onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                          placeholder="Brief description of the material..."
                          rows={3}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Upload File *</Label>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground mb-2">Drag and drop your file here, or click to browse</p>
                          <Button type="button" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>

                      <Button type="submit" className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Upload Material
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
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
