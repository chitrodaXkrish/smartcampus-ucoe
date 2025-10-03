"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Star, MapPin, Phone, ExternalLink, Users, TrendingUp } from "lucide-react"

// Sample business data run by college students
const businessesData = [
  {
    id: 1,
    name: "Artific Clothing Co.",
    owner: "Krish Chitroda",
    rollNo: "CS2021001",
    category: "Fashion",
    description: "Authentic streetwear clothing",
    rating: 4.8,
    reviews: 45,
    contact: "+91 73044 81839",
    email: "wearartific@gmail.com",
    location: "Mira Road East",
    established: "2023",
    employees: "3-5",
    tags: ["Clothing", "Fashion", "PAN India"],
  },
  {
    id: 2,
    name: "Priya's Homemade Delights",
    owner: "Priya Patel",
    rollNo: "EC2021002",
    category: "Food & Beverage",
    description: "Authentic Gujarati snacks and sweets delivered fresh daily",
    rating: 4.9,
    reviews: 78,
    contact: "+91 87654 32109",
    email: "priyasdelights@gmail.com",
    location: "Andheri",
    established: "2022",
    employees: "2-3",
    tags: ["Homemade", "Gujarati", "Fresh", "Daily Delivery"],
  },
  {
    id: 3,
    name: "StudyBuddy Tutoring",
    owner: "Ananya Reddy",
    rollNo: "CS2022004",
    category: "Education",
    description: "Personalized tutoring for programming and mathematics",
    rating: 4.7,
    reviews: 32,
    contact: "+91 65432 10987",
    email: "studybuddy.tutor@gmail.com",
    location: "Borivali",
    established: "2023",
    employees: "5-10",
    tags: ["Programming", "Mathematics", "One-on-One", "Group Classes"],
  },
  {
    id: 4,
    name: "Eternal Edits",
    owner: "Amar Singh Dhami",
    rollNo: "EE2021005",
    category: "Video Editing",
    description: "Video Editing services",
    rating: 4.6,
    reviews: 89,
    contact: "+91 99879 28475",
    email: "eternaledits@gmail.com",
    location: "Borivali",
    established: "2025",
    employees: "10-15",
    tags: ["Fast Delivery", "Editing", "Reliable", "24/7"],
  },
  {
    id: 5,
    name: "Creative Designs Studio",
    owner: "Kavya Nair",
    rollNo: "CE2022006",
    category: "Design & Creative",
    description: "Logo design, posters, and digital artwork for events and businesses",
    rating: 4.8,
    reviews: 56,
    contact: "+91 43210 98765",
    email: "creativedesigns.studio@gmail.com",
    location: "Dahisar East",
    established: "2023",
    employees: "2-3",
    tags: ["Logo Design", "Posters", "Digital Art", "Branding"],
  },
  {
    id: 6,
    name: "FitCampus Gym",
    owner: "Rohit Joshi",
    rollNo: "IT2021007",
    category: "Health & Fitness",
    description: "Student-friendly gym with personal training and nutrition guidance",
    rating: 4.5,
    reviews: 67,
    contact: "+91 32109 87654",
    email: "fitcampus.gym@gmail.com",
    location: "Virar",
    established: "2022",
    employees: "5-8",
    tags: ["Personal Training", "Nutrition", "Student Rates", "Modern Equipment"],
  },
  {
    id: 7,
    name: "BookSwap Exchange",
    owner: "Sneha Agarwal",
    rollNo: "BT2022008",
    category: "Education",
    description: "Buy, sell, and exchange textbooks and reference materials",
    rating: 4.4,
    reviews: 123,
    contact: "+91 21098 76543",
    email: "bookswap.exchange@gmail.com",
    location: "Bhiwandi",
    established: "2021",
    employees: "3-4",
    tags: ["Textbooks", "Reference Books", "Buy/Sell", "Exchange"],
  },
  {
    id: 8,
    name: "Campus Events Co.",
    owner: "Karthik Iyer",
    rollNo: "CS2023009",
    category: "Event Management",
    description: "Complete event planning and management for college functions",
    rating: 4.7,
    reviews: 41,
    contact: "+91 10987 65432",
    email: "campusevents.co@gmail.com",
    location: "Kandivali",
    established: "2023",
    employees: "8-12",
    tags: ["Event Planning", "College Functions", "Complete Management", "Professional"],
  },
]

const categories = [
  "All",
  "Technology",
  "Food & Beverage",
  "Education",
  "Logistics",
  "Design & Creative",
  "Health & Fitness",
  "Event Management",
]

export default function HubPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredBusinesses = businessesData.filter((business) => {
    const matchesSearch =
      business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "All" || business.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Student Business Hub</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover and support businesses run by your fellow students
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">{businessesData.length}</div>
              <div className="text-sm text-muted-foreground">Active Businesses</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">{categories.length - 1}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Student Entrepreneurs</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary">4.7</div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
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
                  placeholder="Search businesses, owners, or services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <Button variant="outline">Add Your Business</Button>
            </div>
          </CardContent>
        </Card>

        {/* Businesses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBusinesses.map((business) => (
            <Card key={business.id} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-1">{business.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">by {business.owner}</p>
                  </div>
                  <Badge variant="secondary">{business.category}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{business.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({business.reviews} reviews)</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{business.description}</p>

                <div className="flex flex-wrap gap-1">
                  {business.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{business.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{business.employees} employees</span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <TrendingUp className="h-4 w-4" />
                    <span>Est. {business.established}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-border/50">
                  <Button size="sm" className="flex-1">
                    <Phone className="h-4 w-4 mr-1" />
                    Contact
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Visit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBusinesses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No businesses found matching your search criteria.</p>
          </div>
        )}

        {/* Call to Action */}
        <Card className="mt-12 border-border/50 bg-primary/5">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Have a Business?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our student entrepreneur community and showcase your business to fellow students. Get discovered,
              build your network, and grow your venture.
            </p>
            <Button size="lg">List Your Business</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
