"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Phone, Mail, MapPin, GraduationCap } from "lucide-react"

// Sample student data with Indian names
const studentsData = [
  {
    id: 1,
    name: "Aarav Sharma",
    rollNo: "CS2021001",
    branch: "Computer Engineering",
    year: "4th Year",
    email: "aarav.sharma@smartcampus.edu",
    phone: "+91 98765 43210",
    address: "Mumbai, Maharashtra",
    cgpa: "8.7",
  },
  {
    id: 2,
    name: "Priya Patel",
    rollNo: "EC2021002",
    branch: "AIML",
    year: "4th Year",
    email: "priya.patel@smartcampus.edu",
    phone: "+91 87654 32109",
    address: "Ahmedabad, Gujarat",
    cgpa: "9.1",
  },
  {
    id: 3,
    name: "Arjun Singh",
    rollNo: "ME2021003",
    branch: "Data Engineering",
    year: "4th Year",
    email: "arjun.singh@smartcampus.edu",
    phone: "+91 76543 21098",
    address: "Delhi, Delhi",
    cgpa: "8.3",
  },
  {
    id: 4,
    name: "Ananya Reddy",
    rollNo: "CS2022004",
    branch: "Computer Engineering",
    year: "3rd Year",
    email: "ananya.reddy@smartcampus.edu",
    phone: "+91 65432 10987",
    address: "Hyderabad, Telangana",
    cgpa: "9.3",
  },
  {
    id: 5,
    name: "Vikram Gupta",
    rollNo: "EE2021005",
    branch: "Electrical",
    year: "4th Year",
    email: "vikram.gupta@smartcampus.edu",
    phone: "+91 54321 09876",
    address: "Pune, Maharashtra",
    cgpa: "8.9",
  },
  {
    id: 6,
    name: "Kavya Nair",
    rollNo: "CE2022006",
    branch: "Civil",
    year: "3rd Year",
    email: "kavya.nair@smartcampus.edu",
    phone: "+91 43210 98765",
    address: "Kochi, Kerala",
    cgpa: "8.6",
  },
  {
    id: 7,
    name: "Rohit Joshi",
    rollNo: "IT2021007",
    branch: "Information Technology",
    year: "4th Year",
    email: "rohit.joshi@smartcampus.edu",
    phone: "+91 32109 87654",
    address: "Bangalore, Karnataka",
    cgpa: "8.8",
  },
  {
    id: 8,
    name: "Sneha Agarwal",
    rollNo: "BT2022008",
    branch: "Biotechnology",
    year: "3rd Year",
    email: "sneha.agarwal@smartcampus.edu",
    phone: "+91 21098 76543",
    address: "Jaipur, Rajasthan",
    cgpa: "9.0",
  },
  {
    id: 9,
    name: "Karthik Iyer",
    rollNo: "CS2023009",
    branch: "Computer Engineering",
    year: "2nd Year",
    email: "karthik.iyer@smartcampus.edu",
    phone: "+91 10987 65432",
    address: "Chennai, Tamil Nadu",
    cgpa: "8.5",
  },
  {
    id: 10,
    name: "Ishita Bansal",
    rollNo: "EC2023010",
    branch: "AIML",
    year: "2nd Year",
    email: "ishita.bansal@smartcampus.edu",
    phone: "+91 09876 54321",
    address: "Chandigarh, Punjab",
    cgpa: "9.2",
  },
  {
    id: 11,
    name: "Aditya Mishra",
    rollNo: "ME2023011",
    branch: "Mechanical",
    year: "2nd Year",
    email: "aditya.mishra@smartcampus.edu",
    phone: "+91 98765 43211",
    address: "Lucknow, Uttar Pradesh",
    cgpa: "8.4",
  },
  {
    id: 12,
    name: "Riya Kapoor",
    rollNo: "EE2022012",
    branch: "Civil Engineering",
    year: "3rd Year",
    email: "riya.kapoor@smartcampus.edu",
    phone: "+91 87654 32110",
    address: "Indore, Madhya Pradesh",
    cgpa: "8.7",
  },
]

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBranch, setSelectedBranch] = useState("All")
  const [selectedYear, setSelectedYear] = useState("All")

  const branches = [
    "All",
    "Computer Engineering",
    "AIML",
    "Data Engineering",
    "Civil",
    "Information Technology"
  ]
  const years = ["All", "2nd Year", "3rd Year", "4th Year"]

  const filteredStudents = studentsData.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.branch.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBranch = selectedBranch === "All" || student.branch === selectedBranch
    const matchesYear = selectedYear === "All" || student.year === selectedYear

    return matchesSearch && matchesBranch && matchesYear
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Student Directory</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with your fellow students across all branches and years
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">{studentsData.length}</div>
              <div className="text-sm text-muted-foreground">Total Students</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">{branches.length - 1}</div>
              <div className="text-sm text-muted-foreground">Branches</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">{years.length - 1}</div>
              <div className="text-sm text-muted-foreground">Academic Years</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">8.7</div>
              <div className="text-sm text-muted-foreground">Avg CGPA</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8 border-border/50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, roll number, or branch..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
              >
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => (
            <Card key={student.id} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{student.name}</CardTitle>
                  <Badge variant="secondary">{student.year}</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4" />
                  {student.rollNo}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-medium">{student.branch}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{student.email}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{student.phone}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{student.address}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border/50">
                  <span className="text-sm font-medium">CGPA: {student.cgpa}</span>
                  <Button size="sm" variant="outline">
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No students found matching your search criteria.</p>
          </div>
        )}
      </main>
    </div>
  )
}
