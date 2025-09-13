"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  Brain,
  MessageCircle,
  TrendingUp,
  Users,
  Search,
  Target,
  Mic,
  Camera,
  Cpu,
  Rocket,
  Eye,
  Gamepad2,
  Bot,
  Activity,
  CheckCircle,
  Volume2,
  FileText,
  Languages,
  Flame,
  Diamond,
  Crown,
  Trophy,
  Network,
  Dna,
  Satellite,
  X,
  Sparkles,
  ChevronRight,
  BarChart3,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 text-gray-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-cyan-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-green-200/30 to-teal-200/30 rounded-full blur-3xl animate-pulse delay-2000"></div>

        {/* Neural Network Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <circle cx="200" cy="200" r="3" fill="currentColor" className="animate-pulse" />
            <circle cx="400" cy="150" r="3" fill="currentColor" className="animate-pulse delay-500" />
            <circle cx="600" cy="300" r="3" fill="currentColor" className="animate-pulse delay-1000" />
            <circle cx="800" cy="250" r="3" fill="currentColor" className="animate-pulse delay-1500" />
            <line x1="200" y1="200" x2="400" y2="150" stroke="currentColor" strokeWidth="1" className="animate-pulse" />
            <line
              x1="400"
              y1="150"
              x2="600"
              y2="300"
              stroke="currentColor"
              strokeWidth="1"
              className="animate-pulse delay-500"
            />
            <line
              x1="600"
              y1="300"
              x2="800"
              y2="250"
              stroke="currentColor"
              strokeWidth="1"
              className="animate-pulse delay-1000"
            />
          </svg>
        </div>
      </div>

      {/* Header */}
      <header className="relative z-50 backdrop-blur-xl bg-white/95 border-b border-gray-200/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">NeuroSphere AI</h1>
                <p className="text-sm text-gray-600">Advanced Neural Learning Platform</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-700 hover:text-cyan-600 font-medium">
                Home
              </Link>
              <Link href="/analytics" className="text-gray-700 hover:text-cyan-600 font-medium">
                Analytics
              </Link>
              <Link href="/assessments" className="text-gray-700 hover:text-cyan-600 font-medium">
                Assessments
              </Link>
              <Link href="/documents" className="text-gray-700 hover:text-cyan-600 font-medium">
                Documents
              </Link>
              <Link href="/community" className="text-gray-700 hover:text-cyan-600 font-medium">
                Community
              </Link>
            </nav>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-700">AI Online</span>
              </div>
              <Badge className="bg-yellow-500 text-white border-0 px-4 py-2">
                <Crown className="h-4 w-4 mr-2" />
                Genius Level
              </Badge>
              <div className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-sm font-bold text-white">AI</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-100 to-blue-100 border border-cyan-300 px-6 py-3 rounded-full mb-8">
            <Sparkles className="h-5 w-5 text-cyan-600 animate-pulse" />
            <span className="text-gray-800 font-medium">Revolutionary Neural Learning Technology</span>
            <Rocket className="h-5 w-5 text-cyan-600 animate-bounce" />
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
            Master Everything
            <br />
            <span className="text-5xl md:text-6xl">With Neural AI</span>
          </h1>

          {/* Advanced Search with Voice & AI */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
              <Input
                placeholder="Ask anything... 'Explain quantum physics', 'Generate a Python quiz', 'Create study plan'"
                className="pl-16 pr-32 py-8 text-lg rounded-3xl border-2 border-gray-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/20 shadow-lg"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-2">
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl"
                >
                  <Mic className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white rounded-xl"
                >
                  <Camera className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl"
                >
                  <Brain className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Mic className="h-4 w-4" /> Voice Commands
              </span>
              <span className="flex items-center gap-1">
                <Camera className="h-4 w-4" /> Image Recognition
              </span>
              <span className="flex items-center gap-1">
                <Brain className="h-4 w-4" /> Neural Analysis
              </span>
            </div>
          </div>
        </div>

        {/* Real-time AI Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* AI Status Panel */}
          <Card className="lg:col-span-1 bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <Bot className="h-5 w-5 text-cyan-500" />
                Neural Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Neural Network</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-600 text-sm">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Learning Engine</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-blue-600 text-sm">Processing</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Knowledge Base</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-purple-500 rounded-full animate-pulse"></div>
                  <span className="text-purple-600 text-sm">Expanding</span>
                </div>
              </div>
              <div className="pt-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">AI Confidence</span>
                  <span className="text-cyan-600">97%</span>
                </div>
                <Progress value={97} className="h-2 bg-gray-200" />
              </div>
            </CardContent>
          </Card>

          {/* Advanced Features Grid */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-white/80 backdrop-blur-xl border border-blue-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Cpu className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Neural Processing</h3>
                <p className="text-xs text-gray-600">Real-time AI</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-purple-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Computer Vision</h3>
                <p className="text-xs text-gray-600">Image Analysis</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-green-200 hover:border-green-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Volume2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Speech AI</h3>
                <p className="text-xs text-gray-600">Voice Commands</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-orange-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Languages className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Multi-Language</h3>
                <p className="text-xs text-gray-600">150+ Languages</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-yellow-200 hover:border-yellow-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Gamepad2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">AR/VR Ready</h3>
                <p className="text-xs text-gray-600">Immersive Learning</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-indigo-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Network className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Blockchain Verified</h3>
                <p className="text-xs text-gray-600">Secure Credentials</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-pink-200 hover:border-pink-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Dna className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Adaptive Learning</h3>
                <p className="text-xs text-gray-600">Neural DNA</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-xl border border-teal-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-3 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Satellite className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Quantum Computing</h3>
                <p className="text-xs text-gray-600">Infinite Processing</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link href="/documents">
            <Card className="bg-white/80 backdrop-blur-xl border border-indigo-200 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 mx-auto mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Smart Documents</h3>
                <p className="text-gray-600 text-sm mb-4">AI-powered PDF processing & analysis</p>
                <div className="flex items-center justify-center text-indigo-600 text-sm font-medium">
                  Process Files <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/assessments">
            <Card className="bg-white/80 backdrop-blur-xl border border-purple-200 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Smart Assessments</h3>
                <p className="text-gray-600 text-sm mb-4">Adaptive quizzes & personalized tests</p>
                <div className="flex items-center justify-center text-purple-600 text-sm font-medium">
                  Create Quiz <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/analytics">
            <Card className="bg-white/80 backdrop-blur-xl border border-cyan-200 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Performance Analytics</h3>
                <p className="text-gray-600 text-sm mb-4">Real-time progress tracking & insights</p>
                <div className="flex items-center justify-center text-cyan-600 text-sm font-medium">
                  View Analytics <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/community">
            <Card className="bg-white/80 backdrop-blur-xl border border-green-200 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Global Network</h3>
                <p className="text-gray-600 text-sm mb-4">Connect with 10M+ learners worldwide</p>
                <div className="flex items-center justify-center text-green-600 text-sm font-medium">
                  Join Network <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Live Learning Dashboard - Condensed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Real-time Analytics Preview */}
          <Card className="bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                <Activity className="h-6 w-6 text-cyan-500" />
                Live Neural Activity
                <Badge className="bg-green-100 text-green-700 border border-green-200 ml-auto">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                  LIVE
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600 mb-1">47.2K</div>
                  <div className="text-sm text-gray-600">Neural Connections</div>
                  <div className="text-xs text-green-600 flex items-center justify-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3" />
                    +12.5%
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-1">98.7%</div>
                  <div className="text-sm text-gray-600">AI Accuracy</div>
                  <div className="text-xs text-green-600 flex items-center justify-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3" />
                    +0.3%
                  </div>
                </div>
              </div>

              <Link href="/analytics">
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0 rounded-xl">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Full Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* AI Companion */}
          <Card className="bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <Bot className="h-5 w-5 text-cyan-500" />
                ARIA - Neural Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="h-24 w-24 mx-auto mb-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/25 animate-pulse">
                  <Brain className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold mb-2">Advanced Reasoning & Intelligence Assistant</h3>
              </div>

              <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                <div className="text-cyan-700 text-sm font-medium mb-1">Current Focus</div>
                <div className="text-gray-900">Quantum Computing Fundamentals</div>
              </div>

              <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0 rounded-xl">
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat with ARIA
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Gamification & Progress - Condensed */}
        <Card className="bg-white/90 backdrop-blur-xl border border-yellow-300 shadow-lg mb-8">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Neural Empire</h2>
              <p className="text-gray-700">Dominate knowledge across all dimensions</p>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-white">∞</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Infinite XP</h3>
                <p className="text-gray-700 text-sm">Quantum Learning</p>
              </div>

              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <Crown className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Genius Tier</h3>
                <p className="text-gray-700 text-sm">Ultimate Level</p>
              </div>

              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                  <Flame className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">365 Day Streak</h3>
                <p className="text-gray-700 text-sm">Legendary Status</p>
              </div>

              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Trophy className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">500 Trophies</h3>
                <p className="text-gray-700 text-sm">Hall of Fame</p>
              </div>

              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <Diamond className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Diamond Rank</h3>
                <p className="text-gray-700 text-sm">Top 0.1%</p>
              </div>

              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-ping opacity-20"></div>
                  <span className="text-xl font-bold text-white relative z-10">∞%</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Mastery Level</h3>
                <p className="text-gray-700 text-sm">Beyond Limits</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Global Leaderboard Preview */}
        <Card className="bg-white/90 backdrop-blur-xl border border-gray-200 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-500" />
              Global Neural Leaderboard
              <Badge className="bg-yellow-500 text-white border-0 ml-auto">#1 WORLDWIDE</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg mb-4">
              <div className="h-12 w-12 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-white font-bold">You - Neural Master</div>
                <div className="text-white text-sm">∞ XP • Global Rank #1</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">👑</div>
              </div>
            </div>

            <Link href="/community">
              <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white border-0 rounded-xl">
                <Users className="h-4 w-4 mr-2" />
                View Full Leaderboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Floating AI Assistant */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="relative">
          <Button className="h-20 w-20 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-110 border-0 animate-pulse">
            <Brain className="h-10 w-10 text-white" />
          </Button>
          <div className="absolute -top-16 -left-32 bg-white/95 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-xl text-sm font-medium shadow-lg border border-gray-200">
            ARIA is ready to help! 🚀
            <div className="absolute bottom-0 left-8 transform translate-y-1/2 rotate-45 w-2 h-2 bg-white border-r border-b border-gray-200"></div>
          </div>

          {/* Floating action buttons */}
          <div className="absolute -top-24 right-0 space-y-2">
            <Button
              size="sm"
              className="h-12 w-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-lg"
            >
              <Mic className="h-5 w-5 text-white" />
            </Button>
            <Button
              size="sm"
              className="h-12 w-12 rounded-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 shadow-lg"
            >
              <Camera className="h-5 w-5 text-white" />
            </Button>
            <Button
              size="sm"
              className="h-12 w-12 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 shadow-lg"
            >
              <Gamepad2 className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      <div className="fixed top-8 right-8 z-50">
        <div className="bg-green-600 text-white px-6 py-4 rounded-xl shadow-xl border border-green-500 animate-slide-in-right">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-6 w-6 text-white" />
            <div>
              <div className="font-bold text-white">Achievement Unlocked!</div>
              <div className="text-sm text-white opacity-90">Neural Computing Master</div>
            </div>
            <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 ml-4">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
