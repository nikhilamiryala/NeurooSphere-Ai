"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Clock, Target, Brain, BookOpen, Award, Download } from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

export default function AnalyticsPage() {
  // Mock data for charts
  const progressData = [
    { month: "Jan", progress: 20, assessments: 5, studyTime: 15 },
    { month: "Feb", progress: 35, assessments: 8, studyTime: 22 },
    { month: "Mar", progress: 45, assessments: 12, studyTime: 28 },
    { month: "Apr", progress: 60, assessments: 15, studyTime: 35 },
    { month: "May", progress: 73, assessments: 18, studyTime: 42 },
  ]

  const performanceData = [
    { subject: "React", score: 87, improvement: 12 },
    { subject: "Machine Learning", score: 76, improvement: -3 },
    { subject: "Database Design", score: 92, improvement: 8 },
    { subject: "JavaScript", score: 89, improvement: 15 },
    { subject: "Python", score: 81, improvement: 5 },
  ]

  const studyTimeData = [
    { day: "Mon", hours: 2.5 },
    { day: "Tue", hours: 3.2 },
    { day: "Wed", hours: 1.8 },
    { day: "Thu", hours: 4.1 },
    { day: "Fri", hours: 2.9 },
    { day: "Sat", hours: 5.2 },
    { day: "Sun", hours: 3.7 },
  ]

  const difficultyDistribution = [
    { name: "Beginner", value: 35, color: "#22c55e" },
    { name: "Intermediate", value: 45, color: "#3b82f6" },
    { name: "Advanced", value: 20, color: "#f59e0b" },
  ]

  const strengthsWeaknesses = [
    { category: "Problem Solving", strength: 85, weakness: 15 },
    { category: "Conceptual Understanding", strength: 78, weakness: 22 },
    { category: "Application", strength: 92, weakness: 8 },
    { category: "Analysis", strength: 71, weakness: 29 },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Learning Analytics</h1>
              <p className="text-muted-foreground">Track your progress and identify areas for improvement</p>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue="30days">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 3 months</SelectItem>
                  <SelectItem value="1year">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" className="bg-transparent">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">73%</div>
              <Progress value={73} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">84%</div>
              <p className="text-xs text-muted-foreground">Across all assessments</p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                +5% improvement
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">42h</div>
              <p className="text-xs text-muted-foreground">This month</p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <TrendingDown className="h-3 w-3 text-red-500" />
                -2h from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Streak</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">12</div>
              <p className="text-xs text-muted-foreground">Days in a row</p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                Personal best!
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Progress Over Time */}
              <Card>
                <CardHeader>
                  <CardTitle>Learning Progress Over Time</CardTitle>
                  <CardDescription>Your overall progress and study metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={progressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="progress"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        name="Progress %"
                      />
                      <Line
                        type="monotone"
                        dataKey="studyTime"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        name="Study Hours"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Weekly Study Time */}
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Study Pattern</CardTitle>
                  <CardDescription>Your study time distribution this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={studyTimeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Subject Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Subject Performance</CardTitle>
                  <CardDescription>Your scores across different subjects</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceData.map((subject) => (
                      <div key={subject.subject} className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-foreground">{subject.subject}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-foreground">{subject.score}%</span>
                              <Badge variant={subject.improvement > 0 ? "default" : "secondary"} className="text-xs">
                                {subject.improvement > 0 ? "+" : ""}
                                {subject.improvement}%
                              </Badge>
                            </div>
                          </div>
                          <Progress value={subject.score} className="h-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Difficulty Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Question Difficulty Distribution</CardTitle>
                  <CardDescription>Breakdown of questions by difficulty level</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={difficultyDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {difficultyDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Strengths vs Weaknesses */}
              <Card>
                <CardHeader>
                  <CardTitle>Strengths vs Weaknesses</CardTitle>
                  <CardDescription>Areas where you excel and need improvement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {strengthsWeaknesses.map((item) => (
                      <div key={item.category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">{item.category}</span>
                          <span className="text-sm text-muted-foreground">{item.strength}% strong</span>
                        </div>
                        <div className="flex h-2 bg-muted rounded-full overflow-hidden">
                          <div className="bg-green-500 transition-all" style={{ width: `${item.strength}%` }} />
                          <div className="bg-red-500 transition-all" style={{ width: `${item.weakness}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Assessment Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Assessment Score Trends</CardTitle>
                  <CardDescription>Your performance over recent assessments</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={progressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="assessments"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Time Management */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Time Management Analysis</CardTitle>
                  <CardDescription>How efficiently you use your study time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground mb-2">3.2h</div>
                      <p className="text-sm text-muted-foreground">Average daily study time</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground mb-2">85%</div>
                      <p className="text-sm text-muted-foreground">Focus efficiency score</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground mb-2">22min</div>
                      <p className="text-sm text-muted-foreground">Average time per question</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    AI-Powered Insights
                  </CardTitle>
                  <CardDescription>Personalized recommendations based on your learning data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100">Strong Progress in React</h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                          You've shown consistent improvement in React concepts. Consider tackling advanced patterns
                          next.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-yellow-900 dark:text-yellow-100">
                          Focus on Machine Learning Fundamentals
                        </h4>
                        <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                          Your ML scores suggest reviewing supervised learning concepts would be beneficial.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-green-900 dark:text-green-100">
                          Optimal Study Time Detected
                        </h4>
                        <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                          You perform best during 2-4 PM. Consider scheduling challenging topics during this time.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recommended Actions</CardTitle>
                  <CardDescription>AI-suggested next steps for your learning journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-4 w-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Review JavaScript Closures</p>
                        <p className="text-xs text-muted-foreground">Based on recent quiz performance</p>
                      </div>
                    </div>
                    <Button size="sm">Start</Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Target className="h-4 w-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Practice Advanced SQL Queries</p>
                        <p className="text-xs text-muted-foreground">To strengthen database skills</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Later
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Brain className="h-4 w-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Take ML Fundamentals Quiz</p>
                        <p className="text-xs text-muted-foreground">Test your understanding</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Schedule
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Current Goals</CardTitle>
                  <CardDescription>Track your learning objectives and milestones</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">Complete React Course</span>
                      <Badge>73% Complete</Badge>
                    </div>
                    <Progress value={73} />
                    <p className="text-xs text-muted-foreground">Target: End of month</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">Achieve 90% Average Score</span>
                      <Badge variant="secondary">84% Current</Badge>
                    </div>
                    <Progress value={84} />
                    <p className="text-xs text-muted-foreground">6% to go</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">Study 50 Hours This Month</span>
                      <Badge>42h Done</Badge>
                    </div>
                    <Progress value={84} />
                    <p className="text-xs text-muted-foreground">8 hours remaining</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Achievements</CardTitle>
                  <CardDescription>Your learning milestones and badges</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">Quiz Master</p>
                      <p className="text-xs text-muted-foreground">10 perfect scores</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">Consistent Learner</p>
                      <p className="text-xs text-muted-foreground">12-day streak</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <BookOpen className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">Content Creator</p>
                      <p className="text-xs text-muted-foreground">20 uploads</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <Brain className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">AI Explorer</p>
                      <p className="text-xs text-muted-foreground">50 AI questions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
