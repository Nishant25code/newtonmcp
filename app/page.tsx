"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Trophy, BookOpen, Video, Code2, Sparkles, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">

      {/* XP Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500/20 via-[#080C14] to-info-500/10 border border-white/10 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-info-500/20 rounded-full blur-3xl mix-blend-screen pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-syne font-bold font-syne tracking-tight">
              Welcome back, <br />
              <span className="text-amber-500 text-glow">Nishant</span> 🚀
            </h1>
            <p className="text-muted-500 text-lg max-w-md">
              You're in the race. Close the gap! 🔥
            </p>
          </div>

          <div className="bg-surface border border-white/10 p-6 rounded-2xl backdrop-blur-xl w-full md:w-96 space-y-4 shadow-lg flex-shrink-0">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm text-muted-500 mb-1">Total XP Earned</p>
                <div className="text-4xl font-bold font-mono text-white text-glow">7,575</div>
              </div>
              <Trophy className="h-10 w-10 text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-mono">
                <span className="text-danger-400 font-semibold drop-shadow-[0_0_5px_rgba(255,77,77,0.5)]">Gap to #1: 11,933 XP</span>
                <span className="text-muted-500">19,508 XP (#1 Kalpna)</span>
              </div>
              <Progress value={38} className="h-3" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card hoverable className="group">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-muted-500">Assignments</CardTitle>
              <div className="h-8 w-8 rounded-lg outline outline-1 outline-white/10 bg-info-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="h-4 w-4 text-info-500" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono text-white mb-1">25%</div>
            <p className="text-xs text-muted-500 mb-3 font-mono">112 / 455 completed</p>
            <Progress value={25} indicatorClassName="bg-info-500 shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
          </CardContent>
        </Card>

        <Card hoverable className="group">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-muted-500">Assessments</CardTitle>
              <div className="h-8 w-8 rounded-lg outline outline-1 outline-white/10 bg-amber-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Trophy className="h-4 w-4 text-amber-500" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono text-white mb-1">65%</div>
            <p className="text-xs text-muted-500 mb-3 font-mono">17 / 26 completed</p>
            <Progress value={65} />
          </CardContent>
        </Card>

        <Card hoverable className="group">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-muted-500">Attendance</CardTitle>
              <div className="h-8 w-8 rounded-lg outline outline-1 outline-white/10 bg-success-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Video className="h-4 w-4 text-success-500" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono text-white mb-1">85%</div>
            <p className="text-xs text-muted-500 mb-3 font-mono">94 / 111 attended</p>
            <Progress value={85} indicatorClassName="bg-success-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          </CardContent>
        </Card>

        <Card hoverable className="group">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-muted-500">Arena</CardTitle>
              <div className="h-8 w-8 rounded-lg outline outline-1 outline-white/10 bg-danger-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Code2 className="h-4 w-4 text-danger-500" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono text-white mb-1">0.4%</div>
            <p className="text-xs text-muted-500 mb-3 font-mono">2 / 535 solved</p>
            <Progress value={0.4} indicatorClassName="bg-danger-500 shadow-[0_0_10px_rgba(255,77,77,0.5)]" />
          </CardContent>
        </Card>
      </section>

      {/* Main Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Urgent Tasks */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-syne font-semibold flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-danger-500 drop-shadow-[0_0_5px_rgba(255,77,77,1)] animate-pulse" />
              Today's Action Items
            </h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>

          <div className="space-y-3">
            <Card hoverable className="border-l-4 border-l-danger-500 group relative">
              <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 z-10">
                  <Badge variant="urgent" className="mb-1">DUE TODAY</Badge>
                  <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors">Direct Recursion - Post Class</h3>
                  <div className="flex items-center gap-3 text-xs text-muted-500">
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> DSA</span>
                    <span className="flex items-center gap-1"><Code2 className="h-3 w-3" /> 3 questions</span>
                  </div>
                </div>
                <Button size="sm" variant="default" className="w-full sm:w-auto z-10">Open</Button>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-danger-500/5 to-transparent z-0" />
              </CardContent>
            </Card>

            <Card hoverable className="border-l-4 border-l-danger-500 group relative">
              <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 z-10">
                  <Badge variant="urgent" className="mb-1">DUE TODAY</Badge>
                  <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors">Direct Recursion - In Class</h3>
                  <div className="flex items-center gap-3 text-xs text-muted-500">
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> DSA</span>
                    <span className="flex items-center gap-1"><Code2 className="h-3 w-3" /> 3 questions</span>
                  </div>
                </div>
                <Button size="sm" variant="default" className="w-full sm:w-auto z-10">Open</Button>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-danger-500/5 to-transparent z-0" />
              </CardContent>
            </Card>

            <Card hoverable className="border-l-4 border-l-info-500 group relative">
              <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 z-10">
                  <Badge variant="medium" className="mb-1">TODAY'S LECTURES</Badge>
                  <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors">10:30 AM - DSA Lab 1-D</h3>
                  <p className="text-xs text-muted-500">1:00 PM - Maths II-D</p>
                </div>
                <Button size="sm" variant="outline" className="w-full sm:w-auto z-10">View Schedule</Button>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-4 pt-2">
            <Button variant="amber" className="flex-1">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate AI Study Plan
            </Button>
            <Button variant="outline" className="flex-1 hidden sm:flex">
              <Code2 className="h-4 w-4 mr-2" />
              Practice Arena
            </Button>
          </div>
        </div>

        {/* Mini Leaderboard */}
        <div className="col-span-1 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-syne font-semibold">Top Ranked</h2>
            <Button variant="ghost" size="sm">Full Rankings</Button>
          </div>

          <Card className="overflow-hidden">
            <div className="flex flex-col">
              {[
                { rank: 1, name: "Kalpna Beniwal", xp: "19,508", isMe: false },
                { rank: 2, name: "Preet Kalra", xp: "19,471", isMe: false },
                { rank: 3, name: "Arjun Verma", xp: "18,121", isMe: false },
                { rank: 36, name: "Nishant Jain", xp: "7,575", isMe: true },
              ].map((student) => (
                <div key={student.rank} className={cn(
                  "flex items-center justify-between p-4 border-b border-white/5 last:border-0",
                  student.isMe ? "bg-amber-500/10 border-l-2 border-l-amber-500" : ""
                )}>
                  <div className="flex items-center gap-4">
                    <span className={cn(
                      "font-mono font-bold w-6",
                      student.rank === 1 ? "text-amber-500" :
                        student.rank === 2 ? "text-gray-300" :
                          student.rank === 3 ? "text-amber-700" : "text-muted-500"
                    )}>
                      #{student.rank}
                    </span>
                    <div className="flex flex-col">
                      <span className={cn("font-medium text-sm", student.isMe ? "text-amber-500 font-bold" : "text-white")}>
                        {student.name} {student.isMe && "(You)"}
                      </span>
                      {student.rank === 1 && <span className="text-[10px] text-amber-500/80">Leading by 37 XP</span>}
                    </div>
                  </div>
                  <span className="font-mono text-sm text-white">{student.xp}</span>
                </div>
              ))}
            </div>
            {/* Context line for current user */}
            <div className="bg-white/5 p-3 text-xs text-center text-muted-500 flex items-center justify-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              You are out of the Top 10. Time to grind!
            </div>
          </Card>
        </div>

      </div>
    </div>
  )
}
