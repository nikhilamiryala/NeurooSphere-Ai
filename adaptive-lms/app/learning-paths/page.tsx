"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Brain,
  Target,
  Clock,
  CheckCircle,
  Play,
  Lock,
  Star,
  TrendingUp,
  BookOpen,
  Plus,
  Search,
  Filter,
} from "lucide-react"

export default function LearningPathsPage() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null)

  const learningPaths = [
    {
      id: "fullstack-web",
      title: "Full-Stack Web Development",
      description: "Master modern web development from frontend to backend",
      difficulty: "Intermediate",
      duration: "12 weeks",
      progress: 45,
      modules: 8,
      completedModules: 3,
      skills: ["React", "Node.js", "Database Design", "API Development"],
      status: "in-progress",
      estimatedTime: "120 hours",
      rating: 4.8,
      students: 1234,
    },
    {
      id: "ml-fundamentals",
      title: "Machine Learning Fundamentals",
      description: "Learn the core concepts and algorithms of machine learning",
      difficulty: "Beginner",
      duration: "8 weeks",
      progress: 20,
      modules: 6,
      completedModules: 1,
      skills: ["Python", "Statistics", "Supervised Learning", "Data Analysis"],
      status: "in-progress",
      estimatedTime: "80 hours",
      rating: 4.9,
      students: 892,
    },
    {
      id: "react-advanced",
      title: "Advanced React Patterns",
      description: "Deep dive into advanced React concepts and patterns",
      difficulty: "Advanced",
      duration: "6 weeks",
      progress: 0,
      modules: 5,
      completedModules: 0,
      skills: ["React", "TypeScript", "Performance", "Architecture"],
      status: "available",
      estimatedTime: "60 hours",
      rating: 4.7,
      students: 567,
    },
  ]

  const pathModules = [
    {
      id: 1,
      title: "HTML & CSS Fundamentals",
      description: "Learn the building blocks of web development",
      status: "completed",
      duration: "2 weeks",
      lessons: 12,
      completedLessons: 12,
      score: 92,
    },
    {
      id: 2,
      title: "JavaScript Essentials",
      description: "Master JavaScript programming concepts",
      status: "completed",
      duration: "3 weeks",
      lessons: 18,
      completedLessons: 18,
      score: 87,
    },
    {
      id: 3,
      title: "React Fundamentals",
      description: "Build interactive user interfaces with React",
      status: "in-progress",
      duration: "2 weeks",
      lessons: 15,
      completedLessons: 8,
      score: null,
    },
    {
      id: 4,
      title: "State Management",
      description: "Learn Redux and Context API for state management",
      status: "locked",
      duration: "2 weeks",
      lessons: 10,
      completedLessons: 0,
      score: null,
    },
    {
      id: 5,
      title: "Backend with Node.js",
      description: "Build server-side applications with Node.js",
      status: "locked",
      duration: "3 weeks",
      lessons: 20,
      completedLessons: 0,
      score: null,
    },
  ]

  const recommendedPaths = [
    {
      id: "data-science",
      title: "Data Science Bootcamp",
      description: "From data analysis to machine learning",
      difficulty: "Intermediate",
      duration: "16 weeks",
      rating: 4.9,
      match: 85,
    },
    {
      id: "mobile-dev",
      title: "Mobile App Development",
      description: "Build native and cross-platform mobile apps",
      difficulty: "Intermediate",
      duration: "10 weeks",
      rating: 4.6,
      match: 78,
    },
    {
      id: "devops",
      title: "DevOps Engineering",
      description: "Master deployment, monitoring, and infrastructure",
      difficulty: "Advanced",
      duration: "14 weeks",
      rating: 4.7,
      match: 72,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Learning Paths</h1>
              <p className="text-muted-foreground">Personalized roadmaps to achieve your learning goals</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Custom Path
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="my-paths" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="my-paths">My Paths</TabsTrigger>
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="create">Create Path</TabsTrigger>
          </TabsList>

          {/* My Paths Tab */}
          <TabsContent value="my-paths" className="space-y-6">
            {selectedPath ? (
              // Path Detail View
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Button variant="outline" onClick={() => setSelectedPath(null)} className="bg-transparent">
                    ← Back to Paths
                  </Button>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Full-Stack Web Development</h2>
                    <p className="text-muted-foreground">Master modern web development from frontend to backend</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    {/* Progress Overview */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Your Progress</CardTitle>
                        <CardDescription>3 of 8 modules completed</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-foreground">Overall Progress</span>
                            <span className="text-sm text-muted-foreground">45%</span>
                          </div>
                          <Progress value={45} className="h-3" />
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold text-foreground">54h</div>
                              <p className="text-xs text-muted-foreground">Time Spent</p>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-foreground">89%</div>
                              <p className="text-xs text-muted-foreground">Avg Score</p>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-foreground">6</div>
                              <p className="text-xs text-muted-foreground">Weeks Left</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Modules */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Learning Modules</CardTitle>
                        <CardDescription>Follow the structured path to mastery</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {pathModules.map((module, index) => (
                            <div key={module.id} className="flex items-center gap-4 p-4 border rounded-lg">
                              <div className="flex-shrink-0">
                                {module.status === "completed" && (
                                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                    <CheckCircle className="h-5 w-5 text-white" />
                                  </div>
                                )}
                                {module.status === "in-progress" && (
                                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                    <Play className="h-5 w-5 text-primary-foreground" />
                                  </div>
                                )}
                                {module.status === "locked" && (
                                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                                    <Lock className="h-5 w-5 text-muted-foreground" />
                                  </div>
                                )}
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold text-foreground">{module.title}</h4>
                                  <Badge
                                    variant={
                                      module.status === "completed"
                                        ? "default"
                                        : module.status === "in-progress"
                                          ? "secondary"
                                          : "outline"
                                    }
                                  >
                                    {module.status}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{module.description}</p>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <span>{module.duration}</span>
                                  <span>
                                    {module.completedLessons}/{module.lessons} lessons
                                  </span>
                                  {module.score && <span>Score: {module.score}%</span>}
                                </div>
                                {module.status === "in-progress" && (
                                  <Progress
                                    value={(module.completedLessons / module.lessons) * 100}
                                    className="mt-2 h-1"
                                  />
                                )}
                              </div>

                              <div className="flex-shrink-0">
                                {module.status === "completed" && (
                                  <Button variant="outline" size="sm" className="bg-transparent">
                                    Review
                                  </Button>
                                )}
                                {module.status === "in-progress" && <Button size="sm">Continue</Button>}
                                {module.status === "locked" && (
                                  <Button variant="outline" size="sm" disabled className="bg-transparent">
                                    Locked
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Path Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Difficulty</span>
                          <Badge>Intermediate</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Duration</span>
                          <span className="text-sm font-medium text-foreground">12 weeks</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Total Time</span>
                          <span className="text-sm font-medium text-foreground">120 hours</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Rating</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium text-foreground">4.8</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Skills You'll Learn</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "React",
                            "Node.js",
                            "Database Design",
                            "API Development",
                            "Authentication",
                            "Deployment",
                          ].map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Next Milestone</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-foreground">Complete React Fundamentals</span>
                          </div>
                          <Progress value={53} className="h-2" />
                          <p className="text-xs text-muted-foreground">7 of 15 lessons completed</p>
                          <Button size="sm" className="w-full">
                            Continue Learning
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ) : (
              // Paths Overview
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {learningPaths.map((path) => (
                    <Card key={path.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg">{path.title}</CardTitle>
                            <CardDescription className="mt-1">{path.description}</CardDescription>
                          </div>
                          <Badge variant={path.status === "in-progress" ? "default" : "outline"}>
                            {path.status === "in-progress" ? "Active" : "Available"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {path.status === "in-progress" && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Progress</span>
                                <span className="text-sm font-medium text-foreground">{path.progress}%</span>
                              </div>
                              <Progress value={path.progress} />
                              <p className="text-xs text-muted-foreground">
                                {path.completedModules} of {path.modules} modules completed
                              </p>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{path.duration}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{path.difficulty}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{path.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{path.modules} modules</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {path.skills.slice(0, 3).map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {path.skills.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{path.skills.length - 3}
                              </Badge>
                            )}
                          </div>

                          <Button
                            className="w-full"
                            onClick={() => setSelectedPath(path.id)}
                            variant={path.status === "in-progress" ? "default" : "outline"}
                          >
                            {path.status === "in-progress" ? "Continue" : "Start Path"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search learning paths..." className="pl-9" />
              </div>
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" className="bg-transparent">
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    AI Recommendations
                  </CardTitle>
                  <CardDescription>Paths tailored to your learning profile and goals</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recommendedPaths.map((path) => (
                      <div key={path.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">{path.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{path.description}</p>
                          </div>
                          <Badge variant="secondary" className="ml-2">
                            {path.match}% match
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                          <span>{path.difficulty}</span>
                          <span>{path.duration}</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{path.rating}</span>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Enroll Now
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Paths</CardTitle>
                  <CardDescription>Most enrolled learning paths this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Python for Data Science",
                        students: 2341,
                        rating: 4.9,
                        difficulty: "Beginner",
                        trending: true,
                      },
                      {
                        title: "Cloud Architecture with AWS",
                        students: 1876,
                        rating: 4.7,
                        difficulty: "Advanced",
                        trending: false,
                      },
                      {
                        title: "UI/UX Design Fundamentals",
                        students: 1654,
                        rating: 4.8,
                        difficulty: "Beginner",
                        trending: true,
                      },
                    ].map((path, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-foreground">{path.title}</h4>
                              {path.trending && <TrendingUp className="h-3 w-3 text-green-500" />}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span>{path.students.toLocaleString()} students</span>
                              <span>{path.difficulty}</span>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span>{path.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Create Path Tab */}
          <TabsContent value="create" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Create Custom Learning Path</CardTitle>
                <CardDescription>Design a personalized learning journey tailored to your goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="path-title">Path Title</Label>
                      <Input id="path-title" placeholder="e.g., My Full-Stack Journey" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="path-description">Description</Label>
                      <Input
                        id="path-description"
                        placeholder="Brief description of your learning goals"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="target-duration">Target Duration</Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="4weeks">4 weeks</SelectItem>
                          <SelectItem value="8weeks">8 weeks</SelectItem>
                          <SelectItem value="12weeks">12 weeks</SelectItem>
                          <SelectItem value="16weeks">16 weeks</SelectItem>
                          <SelectItem value="custom">Custom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Learning Goals</Label>
                      <div className="mt-2 space-y-2">
                        {[
                          "Build a portfolio project",
                          "Get job-ready skills",
                          "Learn new technology",
                          "Improve existing skills",
                          "Prepare for certification",
                        ].map((goal) => (
                          <div key={goal} className="flex items-center space-x-2">
                            <Checkbox id={goal} />
                            <Label htmlFor={goal} className="text-sm">
                              {goal}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Select Topics to Include</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {[
                      "HTML/CSS",
                      "JavaScript",
                      "React",
                      "Node.js",
                      "Python",
                      "Machine Learning",
                      "Database Design",
                      "API Development",
                      "DevOps",
                      "Mobile Development",
                      "UI/UX Design",
                      "Data Science",
                    ].map((topic) => (
                      <div key={topic} className="flex items-center space-x-2">
                        <Checkbox id={topic} />
                        <Label htmlFor={topic} className="text-sm">
                          {topic}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <Button className="flex-1">
                    <Brain className="h-4 w-4 mr-2" />
                    Generate with AI
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Create Manually
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
