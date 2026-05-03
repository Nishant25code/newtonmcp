"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Code2, Target, CalendarDays, Flame, Search, Filter, Cpu, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const questions = [
    { id: 1, title: "Two Sum", difficulty: "Easy", topics: ["Arrays", "Hashing"], companies: ["Amazon", "BrowserStack"], xp: 100 },
    { id: 2, title: "Valid Parentheses", difficulty: "Easy", topics: ["Stack"], companies: ["Amazon", "Airtel"], xp: 100 },
    { id: 3, title: "Merge K Sorted Lists", difficulty: "Hard", topics: ["Linked List", "Heaps"], companies: ["Amazon", "Nutanix"], xp: 300 },
    { id: 4, title: "Longest Palindromic Substring", difficulty: "Medium", topics: ["String", "DP"], companies: ["Amazon", "Policy Bazaar"], xp: 200 },
    { id: 5, title: "Number of Islands", difficulty: "Medium", topics: ["Graph", "Graph Traversal"], companies: ["Genpact"], xp: 200 },
    { id: 6, title: "LFU Cache", difficulty: "Hard", topics: ["Linked List", "Hashing"], companies: ["Amazon"], xp: 300 },
]

export default function Arena() {
    const [diffFilter, setDiffFilter] = useState("All")

    return (
        <div className="space-y-6 animate-in fade-in duration-700 max-w-7xl mx-auto">

            {/* Header & Stats */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-syne font-bold mb-2 flex items-center gap-3">
                        <Code2 className="h-8 w-8 text-info-500 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                        Practice Arena
                    </h1>
                    <p className="text-muted-500">Master Data Structures, dominate interviews.</p>
                </div>

                <div className="flex flex-wrap gap-4">
                    <div className="bg-surface border border-white/5 rounded-xl p-3 flex items-center gap-3 w-32">
                        <Target className="h-5 w-5 text-info-500" />
                        <div>
                            <div className="text-xl font-bold font-mono text-white leading-none">2<span className="text-xs text-muted-500">/535</span></div>
                            <div className="text-[10px] text-muted-500 uppercase tracking-wider mt-1">Solved</div>
                        </div>
                    </div>
                    <div className="bg-surface border border-white/5 rounded-xl p-3 flex items-center gap-3 w-32">
                        <CalendarDays className="h-5 w-5 text-amber-500" />
                        <div>
                            <div className="text-xl font-bold font-mono text-white leading-none">0</div>
                            <div className="text-[10px] text-muted-500 uppercase tracking-wider mt-1">Today</div>
                        </div>
                    </div>
                    <div className="bg-surface border border-white/5 rounded-xl p-3 flex items-center gap-3 w-32">
                        <Flame className="h-5 w-5 text-danger-500" />
                        <div>
                            <div className="text-xl font-bold font-mono text-white leading-none">0</div>
                            <div className="text-[10px] text-muted-500 uppercase tracking-wider mt-1">Streak</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Recommendation Strip */}
            <div className="w-full bg-gradient-to-r from-amber-500/10 via-info-500/10 to-transparent border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-background flex justify-center items-center border border-white/10">
                        <Cpu className="h-5 w-5 text-amber-500 animate-pulse" />
                    </div>
                    <div>
                        <div className="text-sm font-semibold text-white flex items-center gap-2">NewtonPilot Inference</div>
                        <div className="text-xs text-muted-500">Based on your missed topics, we recommend: <span className="text-amber-500 font-mono">Recursion (DSA)</span>, <span className="text-amber-500 font-mono">Promises (WAP)</span></div>
                    </div>
                </div>
                <Button variant="amber" size="sm">Start Recommendation Series</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* Sidebar Filters */}
                <div className="col-span-1 space-y-6">
                    <Card className="bg-surface/50">
                        <CardHeader className="pb-3 border-b border-white/5">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Filter className="h-4 w-4" /> Filters
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6 pt-4">

                            <div className="space-y-3">
                                <label className="text-xs font-semibold text-muted-500 uppercase tracking-wider">Difficulty</label>
                                <div className="flex flex-col gap-2">
                                    {["All", "Easy", "Medium", "Hard"].map(d => (
                                        <button
                                            key={d}
                                            onClick={() => setDiffFilter(d)}
                                            className={cn(
                                                "text-left px-3 py-1.5 rounded-md text-sm transition-colors",
                                                diffFilter === d ? "bg-white/10 text-white" : "text-muted-500 hover:bg-white/5 hover:text-white"
                                            )}
                                        >
                                            {d}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-semibold text-muted-500 uppercase tracking-wider">Topics</label>
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-500" />
                                    <input type="text" placeholder="Search topics..." className="w-full bg-black/40 border border-white/10 rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-amber-500/50" />
                                </div>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {["Arrays", "Recursion", "Stack", "Binary Tree", "DP"].map(t => (
                                        <Badge key={t} variant="outline" className="cursor-pointer hover:bg-white/10">{t}</Badge>
                                    ))}
                                    <Badge variant="outline" className="cursor-pointer border-dashed border-white/30 text-muted-500">+15 more</Badge>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-semibold text-muted-500 uppercase tracking-wider">Companies</label>
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-500" />
                                    <input type="text" placeholder="Search companies..." className="w-full bg-black/40 border border-white/10 rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-amber-500/50" />
                                </div>
                            </div>

                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-danger-500/10 to-transparent border-danger-500/20">
                        <CardContent className="p-5 flex flex-col items-center text-center">
                            <div className="h-12 w-12 rounded-full bg-danger-500/20 flex items-center justify-center mb-3">
                                <Target className="h-6 w-6 text-danger-500" />
                            </div>
                            <h3 className="font-semibold text-white mb-1">Daily Challenge</h3>
                            <p className="text-xs text-muted-500 mb-4">Print all configurations of N-Queens</p>
                            <Button size="sm" variant="danger" className="w-full">Solve Now</Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Question Grid */}
                <div className="col-span-1 lg:col-span-3 space-y-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-500">Showing 535 questions</span>
                        <select className="bg-surface border border-white/10 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none">
                            <option>Most Popular</option>
                            <option>Recent</option>
                            <option>Difficulty: Asc</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {questions.filter(q => diffFilter === "All" || q.difficulty === diffFilter).map(q => (
                            <Card key={q.id} hoverable className="group">
                                <CardContent className="p-5 flex flex-col h-full bg-gradient-to-br from-transparent to-white/5">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors line-clamp-1">{q.title}</h3>
                                        <Badge className={cn(
                                            "shrink-0",
                                            q.difficulty === "Easy" ? "text-success-500 border-success-500/30 bg-success-500/10" :
                                                q.difficulty === "Medium" ? "text-amber-500 border-amber-500/30 bg-amber-500/10" : "text-danger-500 border-danger-500/30 bg-danger-500/10"
                                        )}>
                                            {q.difficulty}
                                        </Badge>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {q.topics.map(t => <span key={t} className="text-[10px] font-mono bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-muted-500">{t}</span>)}
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-mono text-amber-500">+{q.xp} XP</span>
                                            <span className="text-muted-500 text-xs truncate max-w-[100px] hidden sm:inline-block">
                                                — {q.companies[0]}
                                            </span>
                                        </div>
                                        <Button size="sm" variant="outline" className="h-8">Solve</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="flex justify-center pt-6">
                        <Button variant="ghost">Load More Questions</Button>
                    </div>
                </div>

            </div>
        </div>
    )
}
