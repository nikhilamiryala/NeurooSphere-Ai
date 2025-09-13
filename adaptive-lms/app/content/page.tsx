"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Upload,
  FileText,
  Brain,
  BookOpen,
  Search,
  Filter,
  MoreVertical,
  Download,
  Eye,
  Trash2,
  Clock,
  CheckCircle,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ContentPage() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFiles = (files: FileList) => {
    setIsUploading(true)
    // Simulate upload progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      setUploadProgress(progress)
      if (progress >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          setIsUploading(false)
          setUploadProgress(0)
        }, 500)
      }
    }, 200)
  }

  const mockContent = [
    {
      id: 1,
      title: "Introduction to Machine Learning",
      type: "PDF",
      size: "2.4 MB",
      uploadDate: "2024-01-15",
      status: "processed",
      summary: "Comprehensive overview of ML fundamentals, algorithms, and applications.",
      concepts: ["Supervised Learning", "Neural Networks", "Feature Engineering"],
    },
    {
      id: 2,
      title: "React Advanced Patterns",
      type: "Document",
      size: "1.8 MB",
      uploadDate: "2024-01-12",
      status: "processing",
      summary: "Deep dive into advanced React patterns and best practices.",
      concepts: ["Higher-Order Components", "Render Props", "Custom Hooks"],
    },
    {
      id: 3,
      title: "Database Design Principles",
      type: "PDF",
      size: "3.2 MB",
      uploadDate: "2024-01-10",
      status: "processed",
      summary: "Essential principles for designing efficient and scalable databases.",
      concepts: ["Normalization", "Indexing", "Query Optimization"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Content Library</h1>
              <p className="text-muted-foreground">Upload and manage your learning materials</p>
            </div>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Upload Content
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Area */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-primary" />
                  Upload New Content
                </CardTitle>
                <CardDescription>Upload PDFs, documents, or text files for AI-powered processing</CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  {isUploading ? (
                    <div className="space-y-4">
                      <div className="animate-pulse">
                        <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium">Processing your content...</p>
                        <p className="text-sm text-muted-foreground">AI is analyzing and summarizing</p>
                      </div>
                      <Progress value={uploadProgress} className="max-w-xs mx-auto" />
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
                      <div>
                        <p className="text-foreground font-medium">Drop files here or click to browse</p>
                        <p className="text-sm text-muted-foreground">Supports PDF, DOC, DOCX, TXT files up to 10MB</p>
                      </div>
                      <Button variant="outline" className="bg-transparent">
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Files
                      </Button>
                    </div>
                  )}
                </div>

                {/* Manual Text Input */}
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-px bg-border flex-1" />
                    <span className="text-sm text-muted-foreground">Or paste text directly</span>
                    <div className="h-px bg-border flex-1" />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Content Title</Label>
                      <Input id="title" placeholder="Enter a title for your content" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="content">Content Text</Label>
                      <Textarea id="content" placeholder="Paste your text content here..." className="mt-1 min-h-32" />
                    </div>
                    <Button className="w-full">
                      <Brain className="h-4 w-4 mr-2" />
                      Process with AI
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Content Library */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Content Library</CardTitle>
                    <CardDescription>Manage your uploaded learning materials</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="Search content..." className="pl-9 w-64" />
                    </div>
                    <Button variant="outline" size="icon" className="bg-transparent">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockContent.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <h4 className="font-semibold text-foreground">{item.title}</h4>
                            <Badge variant={item.status === "processed" ? "default" : "secondary"}>
                              {item.status === "processed" ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : (
                                <Clock className="h-3 w-3 mr-1" />
                              )}
                              {item.status}
                            </Badge>
                          </div>

                          <p className="text-sm text-muted-foreground mb-3">{item.summary}</p>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                            <span>{item.type}</span>
                            <span>{item.size}</span>
                            <span>Uploaded {item.uploadDate}</span>
                          </div>

                          {item.status === "processed" && (
                            <div className="flex flex-wrap gap-1">
                              {item.concepts.map((concept, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {concept}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Processing Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  AI Processing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Processed</span>
                  <span className="font-semibold text-foreground">24 files</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Concepts Extracted</span>
                  <span className="font-semibold text-foreground">156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Summaries Generated</span>
                  <span className="font-semibold text-foreground">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Questions Created</span>
                  <span className="font-semibold text-foreground">312</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">ML Basics processed</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-secondary rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Quiz generated</p>
                    <p className="text-xs text-muted-foreground">4 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-muted-foreground rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">React guide uploaded</p>
                    <p className="text-xs text-muted-foreground">1 day ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Generate Study Guide
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Brain className="h-4 w-4 mr-2" />
                  Create Assessment
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="h-4 w-4 mr-2" />
                  Export Summary
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
