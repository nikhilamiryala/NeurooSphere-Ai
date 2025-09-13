"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { FileText, Camera, ArrowLeft, Upload } from "lucide-react"

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 text-gray-900">
      {/* Header */}
      <header className="backdrop-blur-xl bg-white/95 border-b border-gray-200/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="h-12 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Smart Document Processing</h1>
              <p className="text-sm text-gray-600">AI-powered PDF & text analysis</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Card className="bg-white/90 backdrop-blur-xl border border-indigo-200 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
              <FileText className="h-7 w-7 text-indigo-500" />
              Document Processing Hub
              <Badge className="bg-indigo-100 text-indigo-700 border border-indigo-200 ml-auto">AI-POWERED</Badge>
            </CardTitle>
            <p className="text-gray-600">
              Upload PDFs, documents, or paste text for instant AI analysis and learning material generation
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Upload Zone */}
              <div className="lg:col-span-2">
                <div className="border-2 border-dashed border-indigo-300 rounded-xl p-8 text-center bg-indigo-50/50 hover:bg-indigo-50 transition-colors cursor-pointer">
                  <div className="h-16 w-16 mx-auto mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Drop files here or click to upload</h3>
                  <p className="text-gray-600 mb-4">Supports PDF, DOCX, TXT, and more</p>
                  <div className="flex justify-center gap-3">
                    <Button className="bg-indigo-500 hover:bg-indigo-600 text-white border-0 rounded-xl">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Files
                    </Button>
                    <Button
                      variant="outline"
                      className="border-indigo-300 text-indigo-600 hover:bg-indigo-50 rounded-xl bg-transparent"
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Scan Document
                    </Button>
                  </div>
                </div>

                {/* Recent Uploads */}
                <div className="mt-6 space-y-3">
                  <h4 className="font-semibold text-gray-900">Recently Processed</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="h-10 w-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-gray-900 font-medium">Quantum_Physics_Textbook.pdf</div>
                        <div className="text-gray-600 text-sm">247 pages • Processed 2 min ago</div>
                      </div>
                      <Badge className="bg-green-100 text-green-700 border border-green-200">READY</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-gray-900 font-medium">Machine_Learning_Research.pdf</div>
                        <div className="text-gray-600 text-sm">89 pages • Processing...</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-blue-600 text-sm">78%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Processing Stats */}
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl text-white">
                  <h4 className="font-bold mb-3">AI Processing Power</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Text Extraction</span>
                      <span className="font-bold">99.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Content Analysis</span>
                      <span className="font-bold">97.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Key Concepts</span>
                      <span className="font-bold">156 Found</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-3">Generated Content</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Study Notes</span>
                      <span className="text-green-600 font-medium">47 pages</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Flashcards</span>
                      <span className="text-blue-600 font-medium">234 cards</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Practice Questions</span>
                      <span className="text-purple-600 font-medium">89 questions</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mind Maps</span>
                      <span className="text-orange-600 font-medium">12 maps</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
