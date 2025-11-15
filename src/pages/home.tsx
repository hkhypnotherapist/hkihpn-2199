import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Award, Brain, Users, BookOpen, Clock, GraduationCap, CheckCircle, Star, Mail, Phone, MapPin } from "lucide-react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/hkih-logo-hyLpf.png" alt="HKIH Logo" className="h-12" />
            <div className="hidden md:block">
              <h1 className="text-lg font-semibold text-foreground">Hong Kong Institute of Hypnotherapy</h1>
              <p className="text-xs text-muted-foreground">Professional Certification & Training</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm text-foreground/80 hover:text-foreground transition-colors">About</a>
            <a href="#courses" className="text-sm text-foreground/80 hover:text-foreground transition-colors">Courses</a>
            <a href="#instructors" className="text-sm text-foreground/80 hover:text-foreground transition-colors">Instructors</a>
            <a href="#testimonials" className="text-sm text-foreground/80 hover:text-foreground transition-colors">Testimonials</a>
            <a href="#contact" className="text-sm text-foreground/80 hover:text-foreground transition-colors">Contact</a>
          </nav>
          <Button size="sm" className="bg-[#1e40af] hover:bg-[#1e3a8a] text-white">
            Enroll Now
          </Button>
        </div>
      </header>

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-background-BkE9g.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
              <span className="text-[#1e40af] text-sm font-medium">Professional Hypnotherapy Certification</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Transform Lives Through
              <span className="block text-[#1e40af] mt-2">Evidence-Based Hypnotherapy</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join Hong Kong's leading professional association of experienced hypnotherapists. 
              Gain internationally recognized certification and master the art of therapeutic hypnosis.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="bg-[#1e40af] hover:bg-[#1e3a8a] text-white px-8 py-6 text-lg">
                <GraduationCap className="mr-2 h-5 w-5" />
                Explore Courses
              </Button>
              <Button size="lg" variant="outline" className="border-[#1e40af] text-[#1e40af] hover:bg-[#1e40af]/10 px-8 py-6 text-lg">
                <Phone className="mr-2 h-5 w-5" />
                Schedule Consultation
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              {[
                { icon: Award, label: "Certified Programs", value: "International Recognition" },
                { icon: Users, label: "Expert Instructors", value: "20+ Years Experience" },
                { icon: Brain, label: "Success Rate", value: "95% Graduate Rate" },
              ].map((stat, index) => (
                <div key={index} className="bg-background/80 backdrop-blur-sm border border-border rounded-lg p-6">
                  <stat.icon className="h-8 w-8 text-[#1e40af] mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-semibold text-foreground mt-1">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
                <span className="text-[#1e40af] text-sm font-medium">About HKIH</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Leading Excellence in 
                <span className="block text-[#1e40af] mt-2">Hypnotherapy Education</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Hong Kong Institute of Hypnotherapy is a premier professional association dedicated to 
                advancing the field of clinical hypnotherapy through rigorous education, ethical practice, 
                and evidence-based methodologies.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded by leading practitioners with decades of combined experience, HKIH has established 
                itself as the gold standard for hypnotherapy certification in Hong Kong and throughout Asia.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  "International Accreditation",
                  "Evidence-Based Curriculum",
                  "Hands-On Training",
                  "Lifetime Support",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#1e40af] flex-shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="/hypnotherapy-session-yh30y.png" 
                alt="Hypnotherapy Session" 
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
              <span className="text-[#1e40af] text-sm font-medium">Our Programs</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Professional Certification Courses
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive training programs designed to equip you with the skills and knowledge 
              to practice hypnotherapy professionally and ethically.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Foundation Certificate",
                level: "Beginner Level",
                duration: "8 Weeks",
                hours: "120 Hours",
                price: "HK$ 28,000",
                image: "/training-classroom-ppITL.png",
                features: [
                  "Hypnosis fundamentals",
                  "Induction techniques",
                  "Ethics & safety",
                  "Practice sessions",
                  "Digital materials",
                ],
              },
              {
                title: "Advanced Practitioner",
                level: "Intermediate Level",
                duration: "12 Weeks",
                hours: "180 Hours",
                price: "HK$ 42,000",
                image: "/certification-preview-1iC2Z.png",
                features: [
                  "Clinical applications",
                  "Advanced techniques",
                  "Client management",
                  "Supervised practice",
                  "Professional certification",
                ],
                featured: true,
              },
              {
                title: "Master Hypnotherapist",
                level: "Expert Level",
                duration: "16 Weeks",
                hours: "240 Hours",
                price: "HK$ 58,000",
                image: "/instructor-portrait-jbP5R.png",
                features: [
                  "Specialized modalities",
                  "Business development",
                  "Research methods",
                  "Mentorship program",
                  "Lifetime membership",
                ],
              },
            ].map((course, index) => (
              <Card 
                key={index} 
                className={`relative overflow-hidden transition-all hover:shadow-xl ${
                  course.featured ? "border-[#1e40af] border-2 scale-105" : ""
                }`}
              >
                {course.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-[#d4af37] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}
                <div className="h-48 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="text-sm text-[#1e40af] font-medium mb-2">{course.level}</div>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {course.hours}
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-3xl font-bold text-foreground">
                    {course.price}
                  </div>
                  <ul className="space-y-2">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-[#1e40af] flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      course.featured 
                        ? "bg-[#1e40af] hover:bg-[#1e3a8a] text-white" 
                        : "bg-background hover:bg-muted text-foreground border border-border"
                    }`}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
              <span className="text-[#1e40af] text-sm font-medium">Why Choose HKIH</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Your Success is Our Mission
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Internationally Accredited",
                description: "Our certifications are recognized globally by leading hypnotherapy associations.",
              },
              {
                icon: Users,
                title: "Expert Faculty",
                description: "Learn from seasoned practitioners with decades of clinical experience.",
              },
              {
                icon: Brain,
                title: "Evidence-Based",
                description: "Curriculum grounded in the latest neuroscience and clinical research.",
              },
              {
                icon: GraduationCap,
                title: "Career Support",
                description: "Ongoing mentorship, business guidance, and professional development.",
              },
            ].map((benefit, index) => (
              <Card key={index} className="text-center border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-[#1e40af]/10 flex items-center justify-center">
                    <benefit.icon className="h-8 w-8 text-[#1e40af]" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
              <span className="text-[#1e40af] text-sm font-medium">Success Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              What Our Students Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Clinical Hypnotherapist",
                text: "The HKIH program transformed my understanding of therapeutic hypnosis. The hands-on training and expert mentorship gave me the confidence to start my own practice.",
                rating: 5,
              },
              {
                name: "David Wong",
                role: "Wellness Center Director",
                text: "Outstanding curriculum and world-class instructors. The certification has opened doors I never imagined and my clients have benefited tremendously.",
                rating: 5,
              },
              {
                name: "Emma Liu",
                role: "Psychotherapist",
                text: "HKIH's evidence-based approach perfectly complemented my psychology background. The integration of modern neuroscience with traditional techniques is brilliant.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[#d4af37] text-[#d4af37]" />
                    ))}
                  </div>
                  <CardTitle className="text-xl">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="instructors" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
              <span className="text-[#1e40af] text-sm font-medium">Our Team</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Learn from the Masters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our faculty comprises internationally recognized hypnotherapists with extensive clinical experience.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Michael Tam",
                title: "Clinical Director & Lead Instructor",
                credentials: "PhD, DCH, MNCH",
                image: "/instructor-portrait-jbP5R.png",
                bio: "25+ years of clinical practice specializing in trauma resolution and pain management.",
              },
              {
                name: "Dr. Patricia Lee",
                title: "Senior Instructor",
                credentials: "MD, DipHyp, FBSCH",
                image: "/instructor-portrait-jbP5R.png",
                bio: "Integrative medicine specialist with focus on stress-related disorders and psychosomatic conditions.",
              },
              {
                name: "James Huang",
                title: "Advanced Practitioner Instructor",
                credentials: "MA, CHt, IACT",
                image: "/instructor-portrait-jbP5R.png",
                bio: "Expert in sports performance hypnosis and cognitive behavioral hypnotherapy techniques.",
              },
            ].map((instructor, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-64 overflow-hidden bg-muted">
                  <img 
                    src={instructor.image} 
                    alt={instructor.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{instructor.name}</CardTitle>
                  <CardDescription className="text-[#1e40af] font-medium">
                    {instructor.title}
                  </CardDescription>
                  <p className="text-sm text-muted-foreground">{instructor.credentials}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{instructor.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-[#1e40af]/10 border border-[#1e40af]/20 rounded-full">
                  <span className="text-[#1e40af] text-sm font-medium">Get In Touch</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  Start Your Journey Today
                </h2>
                <p className="text-lg text-muted-foreground">
                  Ready to become a certified hypnotherapist? Contact us to learn more about our programs 
                  and how we can help you achieve your professional goals.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="h-6 w-6 text-[#1e40af] mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">info@hkih.org</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-6 w-6 text-[#1e40af] mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">+852 1234 5678</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-6 w-6 text-[#1e40af] mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-muted-foreground">Hong Kong</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                  <CardDescription>Fill out the form and we'll get back to you within 24 hours.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input 
                        placeholder="Your Name" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input 
                        type="email" 
                        placeholder="Your Email" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input 
                        type="tel" 
                        placeholder="Your Phone" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <Textarea 
                        placeholder="Your Message" 
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-[#1e40af] hover:bg-[#1e3a8a] text-white">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-muted/50 border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <img src="/hkih-logo-hyLpf.png" alt="HKIH Logo" className="h-12" />
              <p className="text-sm text-muted-foreground">
                Leading professional association of experienced hypnotherapists in Hong Kong.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#courses" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Courses</a></li>
                <li><a href="#instructors" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Instructors</a></li>
                <li><a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Course Catalog</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Student Portal</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">FAQs</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Accreditation</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Hong Kong Institute of Hypnotherapy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
