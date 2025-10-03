import Navigation from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Target, Users, Lightbulb, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              About <span className="text-primary">Smart Campus</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Revolutionizing campus life through innovative digital solutions that connect, simplify, and enhance the
              educational experience for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-6 text-pretty">
                  Smart Campus is a centralized digital platform designed to transform the way educational institutions
                  operate. We believe in simplifying complex campus processes while amplifying the learning experience
                  for students, faculty, and alumni.
                </p>
                <p className="text-lg text-muted-foreground mb-8 text-pretty">
                  Our mission is to digitize campus life, making it more accessible, efficient, and connected. From
                  digital ID systems to comprehensive e-learning platforms, we're building the future of education
                  technology.
                </p>
                <Button asChild>
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative">
                <Card className="border-border/50">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Target className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Streamlined Operations</h3>
                          <p className="text-muted-foreground">
                            Eliminate paperwork and manual processes with digital solutions
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Connected Community</h3>
                          <p className="text-muted-foreground">
                            Foster meaningful connections between students, faculty, and alumni
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Lightbulb className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Enhanced Learning</h3>
                          <p className="text-muted-foreground">
                            Provide accessible, organized, and comprehensive educational resources
                          </p>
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

      {/* Platform Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">A Complete Digital Ecosystem</h2>
            <p className="text-lg text-muted-foreground">
              Smart Campus integrates all essential campus services into one unified platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Digital Identity Management</h3>
                <p className="text-muted-foreground">
                  Secure, QR-code enabled student ID cards that work across all campus services
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Alumni Networking</h3>
                <p className="text-muted-foreground">
                  Comprehensive directory connecting current students with successful graduates
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Learning Resources</h3>
                <p className="text-muted-foreground">
                  Organized access to video lectures, study materials, and course content
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Faculty Tools</h3>
                <p className="text-muted-foreground">Easy content upload and management system for educators</p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Mobile Responsive</h3>
                <p className="text-muted-foreground">
                  Access all features seamlessly across desktop and mobile devices
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Secure & Reliable</h3>
                <p className="text-muted-foreground">
                  Enterprise-grade security protecting sensitive student and institutional data
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Transform Your Campus?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of students and faculty already using Smart Campus to enhance their educational experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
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
