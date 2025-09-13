"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Play, Clock, Target, CheckCircle, AlertCircle, Shuffle, FileText, BarChart3 } from "lucide-react"

export default function AssessmentsPage() {
  const [selectedContent, setSelectedContent] = useState("")
  const [questionType, setQuestionType] = useState("mixed")
  const [difficulty, setDifficulty] = useState("medium")
  const [questionCount, setQuestionCount] = useState("10")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateQuiz = () => {
    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false)
    }, 3000)
  }

  const mockAssessments = [
    {
      id: 1,
      title: "React Fundamentals Quiz",
      type: "Multiple Choice",
      questions: 15,
      duration: "20 min",
      difficulty: "Beginner",
      status: "completed",
      score: 87,
      attempts: 2,
      lastAttempt: "2024-01-15",
    },
    {
      id: 2,
      title: "Machine Learning Concepts",
      type: "Mixed",
      questions: 25,
      duration: "35 min",
      difficulty: "Intermediate",
      status: "in-progress",
      score: null,
      attempts: 1,
      lastAttempt: "2024-01-14",
    },
    {
      id: 3,
      title: "Database Design Assessment",
      type: "Short Answer",
      questions: 10,
      duration: "30 min",
      difficulty: "Advanced",
      status: "available",
      score: null,
      attempts: 0,
      lastAttempt: null,
    },
  ]

  const sampleQuestions = [
    {
      id: 1,
      type: "multiple-choice",
      question: "What is the primary purpose of React hooks?",
      options: [
        "To replace class components entirely",
        "To manage state and side effects in functional components",
        "To improve performance of React applications",
        "To handle routing in React applications",
      ],
      correct: 1,
      explanation: "React hooks allow you to use state and other React features in functional components.",
    },
    {
      id: 2,
      type: "short-answer",
      question: "Explain the concept of closure in JavaScript and provide a simple example.",
      sampleAnswer:
        "A closure is a function that has access to variables in its outer scope even after the outer function has returned...",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">AI Assessments</h1>
              <p className="text-muted-foreground">Generate and take personalized quizzes and tests</p>
            </div>
            <Button onClick={handleGenerateQuiz}>
              <Brain className="h-4 w-4 mr-2" />
              Generate New Quiz
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="generate" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="generate">Generate Quiz</TabsTrigger>
            <TabsTrigger value="assessments">My Assessments</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          {/* Generate Quiz Tab */}
          <TabsContent value="generate" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      AI Quiz Generator
                    </CardTitle>
                    <CardDescription>Create personalized assessments from your content</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {isGenerating ? (
                      <div className="text-center py-12">
                        <div className="animate-pulse mb-4">
                          <Brain className="h-16 w-16 text-primary mx-auto" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">Generating Your Quiz...</h3>
                        <p className="text-muted-foreground">AI is analyzing your content and creating questions</p>
                        <div className="mt-6 max-w-xs mx-auto">
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "60%" }} />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Content Selection */}
                        <div className="space-y-2">
                          <Label>Select Content Source</Label>
                          <Select value={selectedContent} onValueChange={setSelectedContent}>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose content to generate quiz from" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ml-intro">Introduction to Machine Learning</SelectItem>
                              <SelectItem value="react-patterns">React Advanced Patterns</SelectItem>
                              <SelectItem value="db-design">Database Design Principles</SelectItem>
                              <SelectItem value="all-content">All My Content</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Quiz Configuration */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Question Type</Label>
                            <Select value={questionType} onValueChange={setQuestionType}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                                <SelectItem value="short-answer">Short Answer</SelectItem>
                                <SelectItem value="true-false">True/False</SelectItem>
                                <SelectItem value="mixed">Mixed Types</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Difficulty Level</Label>
                            <Select value={difficulty} onValueChange={setDifficulty}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="beginner">Beginner</SelectItem>
                                <SelectItem value="intermediate">Intermediate</SelectItem>
                                <SelectItem value="advanced">Advanced</SelectItem>
                                <SelectItem value="adaptive">Adaptive</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Number of Questions</Label>
                            <Select value={questionCount} onValueChange={setQuestionCount}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="5">5 Questions</SelectItem>
                                <SelectItem value="10">10 Questions</SelectItem>
                                <SelectItem value="15">15 Questions</SelectItem>
                                <SelectItem value="20">20 Questions</SelectItem>
                                <SelectItem value="25">25 Questions</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Time Limit</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select time limit" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="no-limit">No Time Limit</SelectItem>
                                <SelectItem value="15">15 minutes</SelectItem>
                                <SelectItem value="30">30 minutes</SelectItem>
                                <SelectItem value="45">45 minutes</SelectItem>
                                <SelectItem value="60">1 hour</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {/* Advanced Options */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-foreground">Advanced Options</h4>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <Checkbox id="shuffle" />
                              <Label htmlFor="shuffle" className="text-sm">
                                Shuffle questions and answers
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="explanations" defaultChecked />
                              <Label htmlFor="explanations" className="text-sm">
                                Include explanations for answers
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="immediate-feedback" />
                              <Label htmlFor="immediate-feedback" className="text-sm">
                                Show immediate feedback after each question
                              </Label>
                            </div>
                          </div>
                        </div>

                        <Button onClick={handleGenerateQuiz} className="w-full" size="lg">
                          <Brain className="h-4 w-4 mr-2" />
                          Generate Quiz with AI
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      AI Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Smart Question Generation</p>
                        <p className="text-xs text-muted-foreground">AI creates relevant questions from your content</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Adaptive Difficulty</p>
                        <p className="text-xs text-muted-foreground">Questions adjust based on your performance</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Detailed Explanations</p>
                        <p className="text-xs text-muted-foreground">Learn from AI-generated explanations</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Quizzes Generated</span>
                      <span className="font-semibold text-foreground">47</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Questions Created</span>
                      <span className="font-semibold text-foreground">1,234</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Average Score</span>
                      <span className="font-semibold text-foreground">84%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* My Assessments Tab */}
          <TabsContent value="assessments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Assessments</CardTitle>
                <CardDescription>Track your quiz history and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAssessments.map((assessment) => (
                    <div key={assessment.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold text-foreground">{assessment.title}</h4>
                            <Badge
                              variant={
                                assessment.status === "completed"
                                  ? "default"
                                  : assessment.status === "in-progress"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {assessment.status === "completed" && <CheckCircle className="h-3 w-3 mr-1" />}
                              {assessment.status === "in-progress" && <Clock className="h-3 w-3 mr-1" />}
                              {assessment.status === "available" && <Play className="h-3 w-3 mr-1" />}
                              {assessment.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {assessment.questions} questions
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {assessment.duration}
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              {assessment.difficulty}
                            </div>
                            <div className="flex items-center gap-1">
                              <BarChart3 className="h-3 w-3" />
                              {assessment.attempts} attempts
                            </div>
                          </div>

                          {assessment.score && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">Best Score:</span>
                              <Badge variant={assessment.score >= 80 ? "default" : "secondary"}>
                                {assessment.score}%
                              </Badge>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {assessment.status === "available" && (
                            <Button>
                              <Play className="h-4 w-4 mr-2" />
                              Start Quiz
                            </Button>
                          )}
                          {assessment.status === "in-progress" && (
                            <Button variant="outline" className="bg-transparent">
                              <Play className="h-4 w-4 mr-2" />
                              Continue
                            </Button>
                          )}
                          {assessment.status === "completed" && (
                            <Button variant="outline" className="bg-transparent">
                              <Shuffle className="h-4 w-4 mr-2" />
                              Retake
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preview Tab */}
          <TabsContent value="preview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quiz Preview</CardTitle>
                <CardDescription>Sample questions generated by AI</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {sampleQuestions.map((question, index) => (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground mb-3">{question.question}</h4>

                        {question.type === "multiple-choice" && (
                          <RadioGroup className="space-y-2">
                            {question.options?.map((option, optionIndex) => (
                              <div key={optionIndex} className="flex items-center space-x-2">
                                <RadioGroupItem value={optionIndex.toString()} id={`q${question.id}-${optionIndex}`} />
                                <Label htmlFor={`q${question.id}-${optionIndex}`} className="text-sm">
                                  {option}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        )}

                        {question.type === "short-answer" && (
                          <div className="space-y-2">
                            <Textarea placeholder="Type your answer here..." className="min-h-20" />
                            <div className="text-xs text-muted-foreground">
                              <strong>Sample Answer:</strong> {question.sampleAnswer}
                            </div>
                          </div>
                        )}

                        {question.explanation && (
                          <div className="mt-3 p-3 bg-muted rounded-lg">
                            <div className="flex items-start gap-2">
                              <AlertCircle className="h-4 w-4 text-primary mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-foreground">Explanation</p>
                                <p className="text-sm text-muted-foreground">{question.explanation}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
