"use client"

import Navigation from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GraduationCap, Search, Mail, Linkedin, MapPin, Building, Calendar } from "lucide-react"
import { useState, useMemo } from "react"

interface AlumniMember {
  id: number
  name: string
  company: string
  designation: string
  passingYear: number
  branch: string
  email: string
  phone: string
  location: string
  linkedin?: string
  profileImage?: string
}

const alumniData: AlumniMember[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "Google",
    designation: "Senior Software Engineer",
    passingYear: 2019,
    branch: "Computer Science",
    email: "sarah.johnson@gmail.com",
    phone: "+1 (555) 123-4567",
    location: "Mountain View, CA",
    linkedin: "linkedin.com/in/sarahjohnson",
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "Microsoft",
    designation: "Product Manager",
    passingYear: 2018,
    branch: "Computer Science",
    email: "michael.chen@outlook.com",
    phone: "+1 (555) 234-5678",
    location: "Seattle, WA",
    linkedin: "linkedin.com/in/michaelchen",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "Tesla",
    designation: "Mechanical Engineer",
    passingYear: 2020,
    branch: "Mechanical Engineering",
    email: "emily.rodriguez@tesla.com",
    phone: "+1 (555) 345-6789",
    location: "Austin, TX",
    linkedin: "linkedin.com/in/emilyrodriguez",
  },
  {
    id: 4,
    name: "David Kim",
    company: "Apple",
    designation: "iOS Developer",
    passingYear: 2017,
    branch: "Computer Science",
    email: "david.kim@apple.com",
    phone: "+1 (555) 456-7890",
    location: "Cupertino, CA",
    linkedin: "linkedin.com/in/davidkim",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    company: "Amazon",
    designation: "Data Scientist",
    passingYear: 2021,
    branch: "Computer Science",
    email: "lisa.thompson@amazon.com",
    phone: "+1 (555) 567-8901",
    location: "Seattle, WA",
    linkedin: "linkedin.com/in/lisathompson",
  },
  {
    id: 6,
    name: "James Wilson",
    company: "SpaceX",
    designation: "Aerospace Engineer",
    passingYear: 2019,
    branch: "Aerospace Engineering",
    email: "james.wilson@spacex.com",
    phone: "+1 (555) 678-9012",
    location: "Hawthorne, CA",
    linkedin: "linkedin.com/in/jameswilson",
  },
  {
    id: 7,
    name: "Anna Patel",
    company: "Meta",
    designation: "UX Designer",
    passingYear: 2020,
    branch: "Design",
    email: "anna.patel@meta.com",
    phone: "+1 (555) 789-0123",
    location: "Menlo Park, CA",
    linkedin: "linkedin.com/in/annapatel",
  },
  {
    id: 8,
    name: "Robert Brown",
    company: "Netflix",
    designation: "Backend Engineer",
    passingYear: 2018,
    branch: "Computer Science",
    email: "robert.brown@netflix.com",
    phone: "+1 (555) 890-1234",
    location: "Los Gatos, CA",
    linkedin: "linkedin.com/in/robertbrown",
  },
]

export default function AlumniPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCompany, setFilterCompany] = useState("all")
  const [filterYear, setFilterYear] = useState("all")
  const [filterBranch, setFilterBranch] = useState("all")

  const filteredAlumni = useMemo(() => {
    return alumniData.filter((alumni) => {
      const matchesSearch =
        alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumni.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumni.designation.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCompany =
        filterCompany === "all" || alumni.company.toLowerCase().includes(filterCompany.toLowerCase())
      const matchesYear = filterYear === "all" || alumni.passingYear.toString() === filterYear
      const matchesBranch = filterBranch === "all" || alumni.branch.toLowerCase().includes(filterBranch.toLowerCase())

      return matchesSearch && matchesCompany && matchesYear && matchesBranch
    })
  }, [searchTerm, filterCompany, filterYear, filterBranch])

  const uniqueCompanies = [...new Set(alumniData.map((alumni) => alumni.company))].sort()
  const uniqueYears = [...new Set(alumniData.map((alumni) => alumni.passingYear))].sort((a, b) => b - a)
  const uniqueBranches = [...new Set(alumniData.map((alumni) => alumni.branch))].sort()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Alumni <span className="text-primary">Network</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Connect with our accomplished graduates and explore career opportunities across industries.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="w-5 h-5 text-primary" />
                  <span>Find Alumni</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Name, company, or role..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Company</label>
                    <Select value={filterCompany} onValueChange={setFilterCompany}>
                      <SelectTrigger>
                        <SelectValue placeholder="All companies" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All companies</SelectItem>
                        {uniqueCompanies.map((company) => (
                          <SelectItem key={company} value={company}>
                            {company}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Passing Year</label>
                    <Select value={filterYear} onValueChange={setFilterYear}>
                      <SelectTrigger>
                        <SelectValue placeholder="All years" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All years</SelectItem>
                        {uniqueYears.map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Branch</label>
                    <Select value={filterBranch} onValueChange={setFilterBranch}>
                      <SelectTrigger>
                        <SelectValue placeholder="All branches" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All branches</SelectItem>
                        {uniqueBranches.map((branch) => (
                          <SelectItem key={branch} value={branch}>
                            {branch}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredAlumni.length} of {alumniData.length} alumni
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchTerm("")
                      setFilterCompany("all")
                      setFilterYear("all")
                      setFilterBranch("all")
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Alumni Directory */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {filteredAlumni.length === 0 ? (
              <Card className="border-border/50">
                <CardContent className="p-12 text-center">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No alumni found</h3>
                  <p className="text-muted-foreground">Try adjusting your search criteria or filters.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAlumni.map((alumni) => (
                  <Card key={alumni.id} className="border-border/50 hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-foreground truncate">{alumni.name}</h3>
                          <p className="text-primary font-medium">{alumni.designation}</p>
                          <p className="text-muted-foreground text-sm">{alumni.company}</p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="text-xs">
                          <Calendar className="w-3 h-3 mr-1" />
                          Class of {alumni.passingYear}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {alumni.branch}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Building className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate">{alumni.company}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate">{alumni.location}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <Mail className="w-4 h-4 mr-1" />
                          Email
                        </Button>
                        {alumni.linkedin && (
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Linkedin className="w-4 h-4 mr-1" />
                            LinkedIn
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Alumni Network Stats</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center border-border/50">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{alumniData.length}+</div>
                  <p className="text-muted-foreground">Alumni Members</p>
                </CardContent>
              </Card>
              <Card className="text-center border-border/50">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{uniqueCompanies.length}+</div>
                  <p className="text-muted-foreground">Companies</p>
                </CardContent>
              </Card>
              <Card className="text-center border-border/50">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{uniqueBranches.length}+</div>
                  <p className="text-muted-foreground">Disciplines</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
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
