"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Code2, Clock, Calendar, CheckCircle, Search, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

const assignments = [
    { id: 1, title: "Direct Recursion - Post Class", subject: "DSA", dueDate: "Mar 25", dueText: "DUE TODAY", questions: 3, priority: "URGENT", color: "danger" },
    { id: 2, title: "Direct Recursion - In Class", subject: "DSA", dueDate: "Mar 25", dueText: "DUE TODAY", questions: 3, priority: "URGENT", color: "danger" },
    { id: 3, title: "Recursion on 2D list - In Class", subject: "DSA Lab 1", dueDate: "Mar 26", dueText: "Due in 1 day", questions: 2, priority: "URGENT", color: "danger" },
    { id: 4, title: "React, JSX - Post Class", subject: "WAP", dueDate: "Mar 28", dueText: "Due in 3 days", questions: 1, priority: "HIGH", color: "amber" },
    { id: 5, title: "React, JSX - In Class", subject: "WAP", dueDate: "Mar 28", dueText: "Due in 3 days", questions: 2, priority: "HIGH", color: "amber" },
    { id: 6, title: "DSA Sec-D Lab Recursion-4", subject: "DSA Lab 1", dueDate: "Mar 30", dueText: "Due in 5 days", questions: 2, priority: "HIGH", color: "amber" },
    { id: 7, title: "DSA Debug Assignment 8 - Stack", subject: "DSA", dueDate: "Apr 1", dueText: "Due in 7 days", questions: 11, priority: "HIGH", color: "amber" },
    { id: 8, title: "React JSX, Component Practice", subject: "WAP Lab 1", dueDate: "Apr 2", dueText: "Due in 8 days", questions: 6, priority: "MEDIUM", color: "info" },
]

export default function Assignments() {
    const [filter, setFilter] = useState("All")

    const filteredAssignments = filter === "All"
        ? assignments
        : ["URGENT", "HIGH", "MEDIUM"].includes(filter)
            ? assignments.filter(a => a.priority === filter)
            : assignments.filter(a => a.subject.includes(filter))

    return (
        <div className="space-y-6 animate-in fade-in duration-700">

            {/* Header & Progress */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-syne font-bold mb-2">Assignments</h1>
                    <p className="text-muted-500">Stay on top of your work. Prioritize and execute.</p>
                </div>
                <div className="bg-success-500/10 border border-success-500/20 rounded-xl p-4 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-success-500/20 flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-success-500" />
                    </div>
                    <div>
                        <div className="text-sm font-medium text-white mb-1">Progress Summary</div>
                        <div className="text-xs text-muted-500">112 of 455 questions completed this semester (25%)</div>
                    </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-surface border border-white/5 p-2 rounded-xl">
                <div className="flex overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto hide-scrollbar gap-2 px-2">
                    {["All", "URGENT", "HIGH", "MEDIUM", "DSA", "WAP", "Lab"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                                filter === f
                                    ? f === "URGENT" ? "bg-danger-500 text-white shadow-[0_0_10px_rgba(255,77,77,0.5)]"
                                        : f === "HIGH" ? "bg-amber-500 text-white shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                                            : f === "MEDIUM" ? "bg-info-500 text-white shadow-[0_0_10px_rgba(96,165,250,0.5)]"
                                                : "bg-white text-black shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                                    : "bg-white/5 text-muted-500 hover:text-white hover:bg-white/10"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto px-2 pb-2 sm:pb-0">
                    <Button variant="outline" size="sm" className="w-full sm:w-auto"><Filter className="w-4 h-4 mr-2" /> Sort</Button>
                </div>
            </div>

            {/* Assignments List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredAssignments.map((assignment) => (
                    <Card key={assignment.id} hoverable className={cn(
                        "border-l-4 group flex flex-col justify-between",
                        assignment.color === "danger" ? "border-l-danger-500" :
                            assignment.color === "amber" ? "border-l-amber-500" : "border-l-info-500"
                    )}>
                        <CardContent className="p-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Badge variant={assignment.color as any}>{assignment.priority}</Badge>
                                        <span className="text-xs text-muted-500 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono">
                                            {assignment.subject}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-lg text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                                        {assignment.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-2 text-sm text-muted-500">
                                        <Calendar className="h-4 w-4" />
                                        <span>{assignment.dueDate}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-muted-500">
                                        <Code2 className="h-4 w-4" />
                                        <span>{assignment.questions} questions</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                    <div className={cn(
                                        "flex items-center gap-2 text-sm font-medium",
                                        assignment.color === "danger" ? "text-danger-500 animate-pulse" :
                                            assignment.color === "amber" ? "text-amber-500" : "text-info-500"
                                    )}>
                                        <Clock className="w-4 h-4" />
                                        {assignment.dueText}
                                    </div>
                                    <Button size="sm" variant={assignment.color === "danger" ? "danger" : assignment.color === "amber" ? "amber" : "default"}>
                                        Open Assignment &rarr;
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

        </div>
    )
}
