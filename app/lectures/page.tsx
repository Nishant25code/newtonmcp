"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlayCircle, XCircle, AlertCircle, Video, BookOpen, Clock, CheckCircle, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

const missedLectures = [
    { id: 1, title: "JavaScript Promises, Creating Promises", subject: "WAP-D", instructor: "Preeti Singh", date: "Feb 16", hasRecording: true },
    { id: 2, title: "JavaScript Promises (continued)", subject: "WAP-D", instructor: "Preeti Singh", date: "Feb 11", hasRecording: false },
    { id: 3, title: "JavaScript Async Programming, async/await", subject: "WAP-D", instructor: "Preeti Singh", date: "Feb 23", hasRecording: true },
    { id: 4, title: "ES6 Modules", subject: "WAP-D", instructor: "Preeti Singh", date: "Mar 16", hasRecording: true },
    { id: 5, title: "Project & JS Core", subject: "WAP-D", instructor: "Preeti Singh", date: "Feb 20", hasRecording: false },
    { id: 6, title: "Object Methods, Object.keys(), Object.values()", subject: "WAP-D", instructor: "Preeti Singh", date: "Jan 28", hasRecording: true },
]

const wapCurriculum = [
    { topic: "JS Conditions", status: "attended" },
    { topic: "JS Functions", status: "attended" },
    { topic: "JS Arrays", status: "attended" },
    { topic: "JS Objects", status: "attended" },
    { topic: "Object Methods", status: "missed" },
    { topic: "Promises", status: "missed" },
    { topic: "async/await", status: "missed" },
    { topic: "fetch()/API", status: "attended" },
    { topic: "NPM", status: "attended" },
    { topic: "ES6 Modules", status: "missed" },
    { topic: "React & DOM", status: "attended" },
    { topic: "JSX", status: "attended" },
]

export default function Lectures() {
    const [filter, setFilter] = useState("All")
    const [timelineFilter, setTimelineFilter] = useState("Theory")

    return (
        <div className="space-y-8 animate-in fade-in duration-700">

            {/* Header & Effort Estimate */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-syne font-bold mb-2">Missed Lectures</h1>
                    <p className="text-muted-500">Catch up on what you missed to maintain your edge.</p>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-amber-500 animate-pulse-slow" />
                    </div>
                    <div>
                        <div className="text-sm font-medium text-amber-500 mb-1">Catch-Up Required</div>
                        <div className="text-xs text-muted-500">~4.5 hours of recordings available to watch</div>
                    </div>
                </div>
            </div>

            {/* Curriculum Timeline */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-syne font-semibold flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-info-500" />
                        WAP Curriculum Timeline
                    </h2>
                    <div className="flex bg-surface rounded-lg p-1 border border-white/5">
                        <button
                            onClick={() => setTimelineFilter("Theory")}
                            className={cn("px-4 py-1 text-sm rounded-md transition-all", timelineFilter === "Theory" ? "bg-white/10 text-white" : "text-muted-500")}
                        >
                            Theory
                        </button>
                        <button
                            onClick={() => setTimelineFilter("Lab")}
                            className={cn("px-4 py-1 text-sm rounded-md transition-all", timelineFilter === "Lab" ? "bg-white/10 text-white" : "text-muted-500")}
                        >
                            Lab
                        </button>
                    </div>
                </div>

                <div className="bg-surface border border-white/5 rounded-2xl p-6 overflow-x-auto hide-scrollbar">
                    <div className="flex items-center gap-2 min-w-max pb-2">
                        {wapCurriculum.map((item, i) => (
                            <div key={i} className="flex items-center">
                                <div className="flex flex-col items-center gap-3">
                                    <div className={cn(
                                        "h-10 w-10 rounded-full flex items-center justify-center border-2 z-10",
                                        item.status === 'attended' ? "bg-success-500/20 border-success-500/50 text-success-500" : "bg-danger-500/20 border-danger-500/50 text-danger-500 shadow-[0_0_10px_rgba(255,77,77,0.3)] animate-pulse"
                                    )}>
                                        {item.status === 'attended' ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                                    </div>
                                    <span className="text-xs text-muted-500 w-24 text-center font-mono leading-tight bg-white/5 px-2 py-1 rounded-md">{item.topic}</span>
                                </div>
                                {i !== wapCurriculum.length - 1 && (
                                    <div className={cn(
                                        "h-1 w-12 -mt-10",
                                        item.status === 'attended' && wapCurriculum[i + 1].status === 'attended' ? "bg-success-500/50" : "bg-white/10"
                                    )} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-2">
                {["All", "WAP-D", "DSA-D", "Maths II", "DSA Lab", "WAP Lab"].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                            "px-5 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap border",
                            filter === f
                                ? "bg-white/10 text-white border-white/20"
                                : "bg-surface text-muted-500 border-white/5 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Lectures Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {missedLectures.filter(l => filter === "All" || l.subject === filter).map((lecture) => (
                    <Card key={lecture.id} hoverable className="group border-t-0 border-x-0 border-b-4 border-b-danger-500">
                        <CardContent className="p-0 flex flex-col h-full">

                            <div className="p-6 flex-1 flex flex-col space-y-4 relative overflow-hidden">
                                <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-danger-500/10 rounded-full blur-2xl group-hover:bg-danger-500/20 transition-all" />

                                <div className="flex justify-between items-start relative z-10">
                                    <Badge variant={lecture.hasRecording ? "success" : "outline"} className={cn(
                                        lecture.hasRecording ? "" : "border-danger-500/30 text-danger-500 bg-danger-500/10"
                                    )}>
                                        {lecture.hasRecording ? "▶ RECORDING AVAILABLE" : "✕ NO RECORDING"}
                                    </Badge>
                                    <div className="text-xs text-muted-500 flex items-center gap-1 font-mono">
                                        <Calendar className="h-3 w-3" /> {lecture.date}
                                    </div>
                                </div>

                                <div className="space-y-2 relative z-10">
                                    <h3 className="font-semibold text-lg leading-tight line-clamp-2 text-white group-hover:text-amber-400 transition-colors">
                                        {lecture.title}
                                    </h3>
                                    <p className="text-sm text-muted-500 flex items-center gap-2">
                                        <span className="font-mono bg-white/5 px-2 py-0.5 rounded text-xs border border-white/10">{lecture.subject}</span>
                                        <span>• {lecture.instructor}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="p-4 border-t border-white/5 bg-white/5 rounded-b-xl flex items-center justify-between z-10">
                                {lecture.hasRecording ? (
                                    <Button variant="outline" className="w-full text-success-500 border-success-500/30 hover:bg-success-500/10 flex items-center justify-center gap-2">
                                        <PlayCircle className="h-4 w-4" /> Watch Recording
                                    </Button>
                                ) : (
                                    <div className="text-sm text-danger-500/70 flex items-center gap-2 italic justify-center w-full">
                                        <AlertCircle className="h-4 w-4" /> Reach out to peers for notes
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

        </div>
    )
}
