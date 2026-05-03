"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, Download, RefreshCw, ChevronDown, ChevronUp, CheckCircle, BrainCircuit, Target, Video, BookOpen, Code2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const initialPlan = [
    {
        day: "Day 1 (Today)",
        sessions: [
            { id: 1, type: "assignment", title: "Direct Recursion - Post Class", duration: "1.5 hours", time: "Morning", xp: 150, color: "danger" },
            { id: 2, type: "lecture", title: "Watch: JS Promises", duration: "1 hour", time: "Afternoon", xp: 50, color: "info" },
            { id: 3, type: "arena", title: "Arena: Easy Recursion Questions (x3)", duration: "1 hour", time: "Evening", xp: 100, color: "success" }
        ]
    },
    {
        day: "Day 2",
        sessions: [
            { id: 4, type: "assignment", title: "Recursion on 2D List - Lab", duration: "2 hours", time: "Morning", xp: 200, color: "danger" },
            { id: 5, type: "lecture", title: "Watch: JS Async/Await", duration: "1.5 hours", time: "Afternoon", xp: 80, color: "info" },
            { id: 6, type: "arena", title: "Arena: Medium Recursion (x2)", duration: "1 hour", time: "Evening", xp: 120, color: "success" }
        ]
    },
    {
        day: "Day 3",
        sessions: [
            { id: 7, type: "assignment", title: "React, JSX - Post Class", duration: "1 hour", time: "Morning", xp: 100, color: "amber" },
            { id: 8, type: "assignment", title: "React, JSX - In Class", duration: "1.5 hours", time: "Afternoon", xp: 150, color: "amber" },
            { id: 9, type: "arena", title: "Arena: Daily Challenge", duration: "45 mins", time: "Evening", xp: 50, color: "success" }
        ]
    }
]

export default function AIStudyPlan() {
    const [isGenerating, setIsGenerating] = useState(false)
    const [hasPlan, setHasPlan] = useState(false)
    const [contextOpen, setContextOpen] = useState(true)

    const handleGenerate = () => {
        setIsGenerating(true)
        setContextOpen(false)
        setTimeout(() => {
            setIsGenerating(false)
            setHasPlan(true)
        }, 2500)
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto">

            <div className="text-center space-y-4 py-8">
                <div className="inline-flex items-center justify-center p-3 bg-amber-500/10 rounded-full border border-amber-500/20 mb-2">
                    <BrainCircuit className="h-8 w-8 text-amber-500" />
                </div>
                <h1 className="text-4xl font-syne font-bold">NewtonPilot AI</h1>
                <p className="text-muted-500 text-lg max-w-xl mx-auto">
                    Your personalized pathway to Rank #1. We analyze your pending work, missed lectures, and XP gap to build an optimized 7-day sprint.
                </p>
            </div>

            <div className="flex flex-col items-center max-w-2xl mx-auto space-y-6">

                {/* Context Panel */}
                <Card className="w-full bg-white/5 border-white/10 backdrop-blur-md">
                    <button
                        className="w-full flex items-center justify-between p-4 focus:outline-none"
                        onClick={() => setContextOpen(!contextOpen)}
                    >
                        <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-info-500" />
                            <span className="font-medium text-white">Current Context (Sent to Claude AI)</span>
                        </div>
                        {contextOpen ? <ChevronUp className="h-5 w-5 text-muted-500" /> : <ChevronDown className="h-5 w-5 text-muted-500" />}
                    </button>

                    <AnimatePresence>
                        {contextOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <CardContent className="pt-0 border-t border-white/5 p-4 bg-black/20 text-sm grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-muted-500 block mb-1">XP Gap</span>
                                        <span className="text-danger-400 font-mono">11,933 to Rank #1</span>
                                    </div>
                                    <div>
                                        <span className="text-muted-500 block mb-1">Pending Assignments</span>
                                        <span className="text-amber-500 font-mono">3 Urgent, 4 High, 1 Med</span>
                                    </div>
                                    <div>
                                        <span className="text-muted-500 block mb-1">Missed Lectures</span>
                                        <span className="text-info-500 font-mono">2 WAP-D (Recordings avail.)</span>
                                    </div>
                                    <div>
                                        <span className="text-muted-500 block mb-1">Arena Stats</span>
                                        <span className="text-success-500 font-mono">2 / 535 Solved</span>
                                    </div>
                                </CardContent>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Card>

                {/* Generate Button Wrapper */}
                <div className="w-full py-4 flex justify-center">
                    <Button
                        variant="amber"
                        size="lg"
                        className="w-full sm:w-auto text-lg h-14 px-10 shadow-[0_0_30px_rgba(245,158,11,0.5)] rounded-full group overflow-hidden relative"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? (
                            <span className="flex items-center gap-2">
                                <RefreshCw className="h-5 w-5 animate-spin" />
                                Synthesizing Plan...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2 z-10 relative">
                                <Sparkles className="h-5 w-5 group-hover:animate-pulse" />
                                {hasPlan ? "Regenerate AI Plan" : "✨ Generate My 7-Day Study Plan"}
                            </span>
                        )}

                        {/* Shimmer effect */}
                        {!isGenerating && (
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite] skew-x-12" />
                        )}
                    </Button>
                </div>
            </div>

            {/* Output Area */}
            {hasPlan && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6 pt-8"
                >
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface p-4 rounded-xl border border-amber-500/20 shadow-[0_4px_20px_-10px_rgba(245,158,11,0.2)]">
                        <h2 className="text-xl font-syne font-bold text-amber-500 flex items-center gap-2">
                            <CheckCircle className="h-5 w-5" /> Your Battle Plan is Ready
                        </h2>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <Button variant="outline" size="sm" className="w-full sm:w-auto"><Download className="h-4 w-4 mr-2" /> Export PDF</Button>
                            <Button variant="outline" size="sm" className="w-full sm:w-auto"><RefreshCw className="h-4 w-4 mr-2" /> Tweak Plan</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {initialPlan.map((day, i) => (
                            <Card key={i} className="border-t-4 border-t-amber-500/70 bg-gradient-to-b from-amber-500/5 to-transparent h-full flex flex-col">
                                <CardHeader className="pb-4">
                                    <CardTitle className="text-lg font-syne">{day.day}</CardTitle>
                                    <p className="text-xs text-muted-500 mt-1">Total Impact: ~{day.sessions.reduce((a, b) => a + b.xp, 0)} XP</p>
                                </CardHeader>
                                <CardContent className="space-y-4 flex-1">
                                    {day.sessions.map((session) => (
                                        <div key={session.id} className="bg-black/30 p-3 rounded-lg border border-white/5 relative overflow-hidden group">
                                            <div className={cn(
                                                "absolute left-0 top-0 bottom-0 w-1",
                                                session.color === "danger" ? "bg-danger-500" :
                                                    session.color === "amber" ? "bg-amber-500" :
                                                        session.color === "success" ? "bg-success-500" : "bg-info-500"
                                            )} />
                                            <div className="pl-3">
                                                <div className="flex justify-between items-start mb-1">
                                                    <span className="text-xs font-semibold text-muted-500 uppercase tracking-wider">{session.time}</span>
                                                    <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded">+{session.xp} XP</span>
                                                </div>
                                                <h4 className="font-medium text-sm text-white mb-1 group-hover:text-amber-400 transition-colors">{session.title}</h4>
                                                <div className="flex items-center gap-2 text-xs text-muted-500">
                                                    <Clock className="h-3 w-3" /> {session.duration}
                                                    <span className="mx-1">•</span>
                                                    {session.type === 'assignment' ? <BookOpen className="h-3 w-3" /> : session.type === 'lecture' ? <Video className="h-3 w-3" /> : <Code2 className="h-3 w-3" />}
                                                    <span className="capitalize">{session.type}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center pt-8">
                        <span className="text-muted-500 text-sm">Showing 3 of 7 days. Scroll or click to see full week.</span>
                    </div>

                </motion.div>
            )}

        </div>
    )
}
