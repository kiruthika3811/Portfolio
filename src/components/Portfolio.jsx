import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState, useEffect } from "react"
import {
  Github,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Download,
  Linkedin,
  Code2,
  Briefcase,
  GraduationCap,
  Star,
  ArrowRight,
  Calendar,
  Award,
  Users,
  Target,
  Sparkles,
  Zap,
  Globe,
  Brain,
  Calculator,
  GamepadIcon,
  Building,
  Bot,
  CheckCircle,
  TrendingUp,
  Rocket,
  Heart,
  Coffee,
  MousePointer,
  Instagram
} from "lucide-react"

const Portfolio = () => {
  useEffect(() => {
    // Component mounted
  }, [])

  const skills = {
    frontend: [
      { name: "React", level: 90, icon: "⚛️" },
      { name: "JavaScript", level: 85, icon: "🟨" },
      { name: "HTML5", level: 95, icon: "🧡" },
      { name: "CSS3", level: 90, icon: "🔵" },
      { name: "Bootstrap", level: 85, icon: "🟣" }
    ],
    programming: [
      { name: "C", level: 80, icon: "🔧" },
      { name: "C++", level: 75, icon: "⚙️" },
      { name: "Java", level: 70, icon: "☕" },
      { name: "JavaScript", level: 85, icon: "🟨" }
    ],
    concepts: [
      { name: "Data Structures", level: 80, icon: "📊" },
      { name: "Database", level: 75, icon: "🗄️" }
    ],
    tools: [
      "Git & GitHub", "VS Code", "Figma", "Vite", "npm/yarn", "Chrome DevTools", "Postman", "MySQL", "MongoDB"
    ]
  }

  const experience = [
    {
      title: "Web Developer",
      company: "Hope3 Foundation",
      period: "2024 - Present",
      description: "An incredible journey with Hope3 Foundation, working alongside visionary founders to create meaningful digital solutions that impact communities worldwide.",
      achievements: [
        "Building the official Hope3 Services website with modern technologies",
        "Collaborating with founders on innovative web development projects",
        "Contributing to open-source initiatives that benefit underserved communities",
        "Participating in foundation meetings and strategic planning sessions",
        "Traveling to various locations for project implementations and community outreach"
      ],
      current: true,
      details: {
        founders: [
          "Working closely with passionate founders who believe in technology for social good",
          "Learning from experienced leaders in the non-profit and tech sectors",
          "Participating in vision-setting sessions for future foundation projects"
        ],
        journey: [
          "Started as a volunteer contributor and grew into a core development team member",
          "Gained hands-on experience in full-stack development through real-world projects",
          "Developed skills in project management and cross-functional collaboration",
          "Built lasting relationships with team members and community partners"
        ],
        travel: [
          "Traveled to multiple project sites for on-ground implementation and testing",
          "Participated in community engagement sessions to understand user needs",
          "Attended foundation conferences and networking events across different cities",
          "Collaborated with remote teams and learned about diverse cultural perspectives",
          "Gained experience in presenting technical solutions to non-technical stakeholders"
        ],
        impact: [
          "Contributed to projects that directly benefit underserved communities",
          "Helped digitize processes that improve efficiency for foundation operations",
          "Developed solutions that scale to serve thousands of beneficiaries",
          "Created user-friendly interfaces that make technology accessible to all"
        ]
      }
    }
  ]

  const education = [
    {
      degree: "B.Sc. Computer Science",
      institution: "Nachiappa Swamigal Arts and Science College",
      period: "2022 - 2025",
      status: "Currently Pursuing",
      highlights: ["Relevant Coursework: Data Structures, Algorithms, Web Technologies", "Active in coding competitions and tech events"]
    }
  ]

  const projects = [
    {
      title: "Crew Call",
      description: "A comprehensive crew management and communication platform designed to streamline team coordination and project management workflows.",
      tech: ["React", "Node.js", "MongoDB", "Socket.io"],
      url: "#",
      github: "#",
      featured: true,
      category: "Professional",
      icon: <Users className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "Hope3 Services Website",
      description: "Official website for Hope3 Services, featuring modern design, service showcases, and client interaction capabilities. Currently under development.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Vite"],
      url: "#",
      github: "#",
      featured: true,
      category: "Professional",
      icon: <Globe className="w-6 h-6" />,
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "BrainLift",
      description: "An innovative platform designed to solve real-world cognitive challenges through interactive exercises and brain training modules.",
      tech: ["React", "JavaScript", "CSS3", "Chart.js"],
      url: "#",
      github: "#",
      featured: true,
      category: "Real-World Solutions",
      icon: <Brain className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "Advanced Calculator",
      description: "A sophisticated calculator application addressing complex mathematical computation needs with scientific functions and precision handling.",
      tech: ["JavaScript", "HTML5", "CSS3", "Math.js"],
      url: "#",
      github: "#",
      featured: false,
      category: "Real-World Solutions",
      icon: <Calculator className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "Interactive Quiz Platform",
      description: "Educational platform solving learning assessment challenges with multiple categories, real-time scoring, and progress analytics.",
      tech: ["React", "JavaScript", "Tailwind CSS", "Local Storage"],
      url: "#",
      github: "#",
      featured: false,
      category: "Real-World Solutions",
      icon: <Brain className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "Number Guessing Game",
      description: "Engaging game designed to improve logical thinking and problem-solving skills with multiple difficulty levels and hint systems.",
      tech: ["JavaScript", "HTML5", "CSS3", "Web APIs"],
      url: "#",
      github: "#",
      featured: false,
      category: "Real-World Solutions",
      icon: <GamepadIcon className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "FunctionSpot",
      description: "A comprehensive mahal (wedding hall) booking platform that simplifies venue reservation and event management processes.",
      tech: ["React", "Node.js", "MongoDB", "Stripe API"],
      url: "#",
      github: "#",
      featured: true,
      category: "Personal Projects",
      icon: <Building className="w-6 h-6" />,
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "Smart Attendance",
      description: "Intelligent attendance management system using modern web technologies to automate and streamline attendance tracking.",
      tech: ["React", "JavaScript", "Firebase", "Face Recognition API"],
      url: "#",
      github: "#",
      featured: false,
      category: "Personal Projects",
      icon: <CheckCircle className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&crop=center"
    },
    {
      title: "AI Study Assistant",
      description: "An AI-powered study companion that leverages artificial intelligence to provide personalized learning experiences and study guidance.",
      tech: ["React", "Python", "OpenAI API", "Flask"],
      url: "#",
      github: "#",
      featured: true,
      category: "AI Agent Work",
      icon: <Bot className="w-6 h-6" />,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center"
    }
  ]

  const achievements = [
    { title: "9+ Projects", description: "Successfully delivered multiple applications", icon: <Rocket className="w-8 h-8" /> },
    { title: "AI Integration", description: "Working with modern AI technologies", icon: <Bot className="w-8 h-8" /> },
    { title: "Real-World Impact", description: "Solving actual problems through code", icon: <Target className="w-8 h-8" /> },
    { title: "Full-Stack Skills", description: "Frontend to backend development", icon: <Code2 className="w-8 h-8" /> }
  ]

  const AnimatedCard = ({ children, className = "" }) => (
    <div className={className}>{children}</div>
  )

  const AnimatedElement = ({ children, className = "" }) => (
    <div className={className}>{children}</div>
  )

  const FloatingElement = ({ children, className = "" }) => (
    <div className={className}>{children}</div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 relative overflow-hidden">
      {/* Background (Static) */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
      </div>

      {/* Navigation (Static) */}
      <nav className="fixed top-0 z-40 w-full bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="font-bold text-xl text-white">
              <Sparkles className="w-6 h-6 inline mr-2 text-purple-400" />
              Kiruthika M.G
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-purple-400 transition-colors relative"
                >
                  {item}
                </a>
              ))}
            </div>
            <div>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <Rocket className="w-4 h-4 mr-2" />
                Projects
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-20 relative z-10">

        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden">
          {/* Static particles overlay */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-purple-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left side - Text content */}
            <div className="space-y-8">


              <div className="mb-8">
                <div className="text-7xl lg:text-8xl font-black text-white leading-none">
                  <div className="mb-2">Hi, I'm</div>
                  <div className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    Kiruthika
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-2xl text-gray-300">
                  <Code2 className="w-8 h-8 text-purple-400" />
                  <span>Full-Stack Developer</span>
                </div>
                <div className="flex items-center gap-3 text-2xl text-gray-300">
                  <Bot className="w-8 h-8 text-blue-400" />
                  <span>AI Enthusiast</span>
                </div>
                <div className="flex items-center gap-3 text-2xl text-gray-300">
                  <Rocket className="w-8 h-8 text-pink-400" />
                  <span>Problem Solver</span>
                </div>
              </div>

              <p className="text-xl text-gray-400 leading-relaxed max-w-lg mb-8">
                Crafting innovative digital solutions that bridge the gap between
                <span className="text-purple-400 font-semibold"> cutting-edge technology</span> and
                <span className="text-blue-400 font-semibold"> real-world impact</span>.
              </p>

              <div className="flex flex-wrap gap-4">
                <div>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-6 text-lg"
                  >
                    <Rocket className="w-5 h-5 mr-2" />
                    View My Work
                  </Button>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-6 pt-4">
                {[
                  {
                    icon: <Instagram className="w-6 h-6" />,
                    label: "Instagram",
                    color: "hover:text-pink-400",
                    url: "https://instagram.com/im._kirthi_"
                  },
                  {
                    icon: <Linkedin className="w-6 h-6" />,
                    label: "LinkedIn",
                    color: "hover:text-blue-400",
                    url: "https://www.linkedin.com/in/mg-kiruthika-b89034379/"
                  },
                  {
                    icon: <Mail className="w-6 h-6" />,
                    label: "Email",
                    color: "hover:text-purple-400",
                    url: "mailto:kiruthika33.work@gmail.com"
                  }
                ].map((social, index) => (
                  <div key={social.label} className="group">
                    <Button
                      variant="ghost"
                      size="lg"
                      className={`text-gray-400 ${social.color} transition-all duration-300 p-3`}
                      asChild
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        {social.icon}
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Profile image */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Static rings */}
              <div className="relative w-96 h-96 flex items-center justify-center">
                <div className="absolute w-80 h-80 border-2 border-purple-400/30 rounded-full" />
                <div className="absolute w-72 h-72 border-2 border-blue-400/20 rounded-full" />
                <div className="absolute w-64 h-64 border-2 border-pink-400/20 rounded-full" />

                {/* Floating elements (Static) */}
                <div className="absolute top-2 right-2 text-purple-400 bg-white/10 backdrop-blur-md rounded-full p-3">
                  <Code2 className="w-8 h-8" />
                </div>

                <div className="absolute bottom-2 left-2 text-blue-400 bg-white/10 backdrop-blur-md rounded-full p-3">
                  <Bot className="w-8 h-8" />
                </div>

                <div className="absolute top-2 left-2 text-pink-400 bg-white/10 backdrop-blur-md rounded-full p-3">
                  <Rocket className="w-8 h-8" />
                </div>

                <div className="absolute bottom-2 right-2 text-yellow-400 bg-white/10 backdrop-blur-md rounded-full p-3">
                  <Zap className="w-8 h-8" />
                </div>

                {/* Main profile image */}
                <div className="relative z-10">
                  <div className="relative">
                    <Avatar className="w-64 h-64 shadow-2xl">
                      <AvatarImage src="/kirthi.jpeg" alt="Kiruthika M.G" />
                      <AvatarFallback className="text-5xl bg-gradient-to-br from-purple-500 to-blue-600 text-white">
                        KMG
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                {/* Status indicator */}
                <div className="absolute -bottom-8 right-4 bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  Full-Stack Developer
                </div>
              </div>
            </div>
          </div>

          {/* Static Scroll indicator placeholder */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center gap-2 text-gray-400">
              <span className="text-sm">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-gray-400 rounded-full mt-2" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section (Non-Animated) */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <AnimatedCard key={index}>
              <div className="text-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 transition-all">
                <div className="text-purple-400 mb-4 flex justify-center">
                  {achievement.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-2">{achievement.title}</div>
                <p className="text-sm text-gray-300">{achievement.description}</p>
              </div>
            </AnimatedCard>
          ))}
        </section>

        {/* About Section */}
        <AnimatedCard>
          <section id="about" className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-6">
                <Sparkles className="w-8 h-8 inline mr-3 text-purple-400" />
                <div className="text-4xl font-bold text-white inline">About Me</div>
              </div>
              <div className="space-y-6">
                <p className="text-gray-300 leading-relaxed">
                  I'm a passionate Full-Stack Developer with expertise in creating innovative solutions that address real-world challenges. Currently pursuing B.Sc. Computer Science while actively working on professional projects and AI-powered applications.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  My journey spans from solving complex problems through code to integrating cutting-edge AI technologies. I believe in building applications that not only look great but also make a meaningful impact.
                </p>
              </div>
              <div className="flex gap-4">
                {[
                  { icon: <ArrowRight className="w-4 h-4 mr-2" />, text: "View Projects" }
                ].map((btn, index) => (
                  <div key={index}>
                    <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                      {btn.icon}
                      {btn.text}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Card className="p-8 bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-purple-400/30 backdrop-blur-md">
                <div className="space-y-6">
                  {[
                    { icon: <GraduationCap className="w-6 h-6 text-purple-400" />, title: "Education", desc: "B.Sc. Computer Science Student" },
                    { icon: <Briefcase className="w-6 h-6 text-blue-400" />, title: "Experience", desc: "Web Developer at Hope3 Foundation" },
                    { icon: <MapPin className="w-6 h-6 text-green-400" />, title: "Location", desc: "Tamil Nadu, India" },
                    { icon: <Target className="w-6 h-6 text-pink-400" />, title: "Focus", desc: "Full-Stack Development & AI Integration" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div>{item.icon}</div>
                      <div>
                        <h3 className="font-semibold text-white">{item.title}</h3>
                        <p className="text-gray-300">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </section>
        </AnimatedCard>

        {/* Experience & Education */}
        <AnimatedCard>
          <section id="experience" className="space-y-12">
            {/* Hope3 Foundation Journey */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl border border-white/20 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-8 h-8 text-purple-400" />
                <h2 className="text-3xl font-bold text-white">My Hope3 Foundation Journey</h2>
              </div>

              {experience.map((exp, index) => (
                <div key={index} className="space-y-8">
                  {/* Main Experience Info */}
                  <div className="border-l-4 border-purple-400 pl-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-400">{exp.period}</span>
                      {exp.current && (
                        <Badge className="bg-green-500 text-white">Current Position</Badge>
                      )}
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-2">{exp.title}</h3>
                    <p className="text-xl text-purple-400 font-medium mb-4">{exp.company}</p>
                    <p className="text-gray-300 leading-relaxed mb-6">{exp.description}</p>
                  </div>

                  {/* Detailed Journey Sections */}
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Founders & Leadership */}
                    {/* Founders & Leadership */}
                    <div className="bg-white/5 rounded-xl p-6 border border-purple-400/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Users className="w-6 h-6 text-blue-400" />
                        <h4 className="text-lg font-semibold text-white">Working with Founders</h4>
                      </div>
                      <div className="space-y-3">
                        {exp.details?.founders.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <Star className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                            <span className="text-sm text-gray-300">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Personal Journey */}
                    <div className="bg-white/5 rounded-xl p-6 border border-green-400/20">
                      <div className="flex items-center gap-3 mb-4">
                        <TrendingUp className="w-6 h-6 text-green-400" />
                        <h4 className="text-lg font-semibold text-white">Growth Journey</h4>
                      </div>
                      <div className="space-y-3">
                        {exp.details?.journey.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <ArrowRight className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                            <span className="text-sm text-gray-300">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Travel & Outreach */}
                    <div className="bg-white/5 rounded-xl p-6 border border-pink-400/20">
                      <div className="flex items-center gap-3 mb-4">
                        <MapPin className="w-6 h-6 text-pink-400" />
                        <h4 className="text-lg font-semibold text-white">Travel & Outreach</h4>
                      </div>
                      <div className="space-y-3">
                        {exp.details?.travel.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <Globe className="w-4 h-4 text-pink-400 mt-1 flex-shrink-0" />
                            <span className="text-sm text-gray-300">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Impact & Achievements */}
                    <div className="bg-white/5 rounded-xl p-6 border border-yellow-400/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Target className="w-6 h-6 text-yellow-400" />
                        <h4 className="text-lg font-semibold text-white">Impact & Contributions</h4>
                      </div>
                      <div className="space-y-3">
                        {exp.details?.impact.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <Heart className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" />
                            <span className="text-sm text-gray-300">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl p-6 border border-purple-400/30">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5 text-purple-400" />
                      Key Achievements & Contributions
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-300">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education Section */}
            <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">Education</h2>
              </div>
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-blue-400 pl-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{edu.period}</span>
                    <Badge variant="outline" className="text-xs border-blue-400 text-blue-400">{edu.status}</Badge>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1">{edu.degree}</h3>
                  <p className="text-blue-400 font-medium mb-3">{edu.institution}</p>
                  <div className="space-y-1">
                    {edu.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Award className="w-3 h-3 text-blue-400" />
                        <span className="text-sm text-gray-300">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Card>
          </section>
        </AnimatedCard>

        {/* Skills Section */}
        <AnimatedCard>
          <section id="skills">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-white mb-4">Technical Skills</h2>
              <Zap className="w-8 h-8 text-yellow-400 mx-auto" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <Code2 className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-semibold text-white">Frontend Development</h3>
                </div>
                <div className="space-y-4">
                  {skills.frontend.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                          <span>{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-sm text-purple-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <Code2 className="w-6 h-6 text-green-400" />
                  <h3 className="text-xl font-semibold text-white">Programming Languages</h3>
                </div>
                <div className="space-y-4">
                  {skills.programming.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                          <span>{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-sm text-green-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="w-6 h-6 text-blue-400" />
                  <h3 className="text-xl font-semibold text-white">Core Concepts</h3>
                </div>
                <div className="space-y-4">
                  {skills.concepts.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                          <span>{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-sm text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-pink-400" />
                  <h3 className="text-xl font-semibold text-white">Tools & Technologies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((tool, index) => (
                    <div key={tool}>
                      <Badge className="bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600">
                        {tool}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </AnimatedCard>

        {/* Fun Facts Section */}
        <AnimatedCard>
          <section id="fun-facts" className="py-16">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Fun Facts & Stats</h2>
              <p className="text-xl text-gray-400">Some interesting numbers about my journey</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "500+", label: "Hours of Coding", icon: <Code2 className="w-8 h-8" /> },
                { number: "15+", label: "Technologies Learned", icon: <Zap className="w-8 h-8" /> },
                { number: "9+", label: "Projects Completed", icon: <Rocket className="w-8 h-8" /> },
                { number: "100%", label: "Passion for Tech", icon: <Heart className="w-8 h-8" /> }
              ].map((stat, index) => (
                <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                  <div className="text-purple-400 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <p className="text-gray-300 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedCard>

        {/* Projects Section */}
        <AnimatedCard>
          <section id="projects">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <Rocket className="w-10 h-10 text-blue-400 mr-4" />
                <h2 className="text-5xl font-bold text-white text-center">My Projects</h2>
              </div>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                A collection of innovative solutions spanning professional work, real-world problem solving,
                and cutting-edge AI integration
              </p>
            </div>

            {/* Project Categories Filter */}
            <div className="flex justify-center mb-12">
              <div className="flex flex-wrap gap-3 bg-white/10 backdrop-blur-md rounded-full p-2">
                {["All", "Professional", "Real-World Solutions", "Personal Projects", "AI Agent Work"].map((category, index) => (
                  <button
                    key={category}
                    className="px-6 py-3 rounded-full text-sm font-medium transition-all bg-purple-600 text-white"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Projects Grid */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-white mb-8 text-center">✨ Featured Projects</h3>

              <div className="grid lg:grid-cols-2 gap-8">
                {projects.filter(p => p.featured).map((project, index) => (
                  <div key={project.title} className="group relative">
                    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden hover:border-purple-400/50 transition-all duration-500">
                      {/* Project Header */}
                      <div className="relative p-8 pb-6">
                        <div className="absolute top-4 right-4 flex gap-2">
                          <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                            Featured
                          </Badge>
                          <Badge
                            className={project.status === 'Completed'
                              ? "bg-green-500 text-white"
                              : project.status === 'In Progress'
                                ? "bg-blue-500 text-white"
                                : "bg-yellow-500 text-black"
                            }
                          >
                            {project.status}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                          <div className="p-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-400/30">
                            {project.icon}
                          </div>
                          <div>
                            <h4 className="text-2xl font-bold text-white mb-1">{project.title}</h4>
                            <Badge variant="outline" className="border-white/30 text-gray-300 text-xs">
                              {project.category}
                            </Badge>
                          </div>
                        </div>

                        <p className="text-gray-300 leading-relaxed mb-6">
                          {project.description}
                        </p>

                        {/* Project Image */}
                        <div className="relative mb-6 overflow-hidden rounded-xl">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tech.map((tech, techIndex) => (
                            <div key={tech}>
                              <Badge
                                variant="outline"
                                className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 transition-colors"
                              >
                                {tech}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Static Background overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Projects */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-8 text-center">🚀 More Projects</h3>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.filter(p => !p.featured).map((project, index) => (
                  <div key={project.title} className="group">
                    <div className="h-full bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:border-purple-400/50 transition-all duration-300 overflow-hidden">
                      {/* Project Icon & Status */}
                      <div className="p-6 pb-4">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg border border-purple-400/30">
                            {project.icon}
                          </div>
                          <div className="flex flex-col gap-1">
                            <Badge
                              variant="outline"
                              className="text-xs border-white/30 text-gray-300"
                            >
                              {project.category}
                            </Badge>
                            <Badge
                              className={project.status === 'Completed'
                                ? "bg-green-500 text-white text-xs"
                                : "bg-yellow-500 text-black text-xs"
                              }
                            >
                              {project.status}
                            </Badge>
                          </div>
                        </div>

                        {/* Project Image */}
                        <div className="relative mb-4 overflow-hidden rounded-lg">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-32 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>

                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {project.tech.slice(0, 3).map((tech, techIndex) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="text-xs bg-white/5 border-white/20 text-gray-400"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.tech.length > 3 && (
                            <Badge
                              variant="outline"
                              className="text-xs bg-white/5 border-white/20 text-gray-400"
                            >
                              +{project.tech.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedCard>

        {/* Contact Section */}
        <AnimatedCard>
          <section id="contact" className="text-center">
            <div className="p-12 bg-gradient-to-br from-purple-900/50 to-blue-900/50 backdrop-blur-md rounded-xl border border-purple-400/30">
              <h2 className="text-4xl font-bold text-white mb-4">
                <Heart className="w-8 h-8 inline mr-3 text-pink-400" />
                Let's Create Something Amazing
              </h2>
              <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Ready to bring your ideas to life? I'm always excited about new opportunities
                and innovative projects. Let's build the future together!
              </p>
              <div className="flex justify-center gap-4 flex-wrap mb-8">
                {[
                  { icon: <Mail className="w-5 h-5 mr-2" />, text: "Send Email", primary: true },
                  { icon: <Phone className="w-5 h-5 mr-2" />, text: "Schedule Call" }
                ].map((btn, index) => (
                  <div key={index}>
                    <Button
                      size="lg"
                      className={btn.primary
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        : "bg-white/10 hover:bg-white/20 text-white border-white/20"
                      }
                      variant={btn.primary ? "default" : "outline"}
                    >
                      {btn.icon}
                      {btn.text}
                    </Button>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-6">
                {[
                  {
                    icon: <Instagram className="w-6 h-6" />,
                    color: "hover:text-pink-400",
                    url: "https://instagram.com/im._kirthi_"
                  },
                  {
                    icon: <Linkedin className="w-6 h-6" />,
                    color: "hover:text-blue-400",
                    url: "https://www.linkedin.com/in/mg-kiruthika-b89034379/"
                  },
                  {
                    icon: <Mail className="w-6 h-6" />,
                    color: "hover:text-purple-400",
                    url: "mailto:kiruthika33.work@gmail.com"
                  }
                ].map((social, index) => (
                  <div key={index}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`text-gray-400 ${social.color} transition-colors`}
                      asChild
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        {social.icon}
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedCard>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-white/20">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            © 2024 Kiruthika M.G. • Made with
            <Heart className="w-4 h-4 text-red-400" />
            and
            <Coffee className="w-4 h-4 text-yellow-600" />
            • React & Tailwind CSS
          </p>
        </footer>

      </div>
    </div>
  )
}

export default Portfolio