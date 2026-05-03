"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, TrendingUp, Users, Target, ArrowUp, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const leaderboardData = [
    { rank: 1, name: "Kalpna Beniwal", xp: 19508, isMe: false, trend: "up" },
    { rank: 2, name: "Preet Kalra", xp: 19471, isMe: false, trend: "down" },
    { rank: 3, name: "Arjun Verma", xp: 18121, isMe: false, trend: "same" },
    { rank: 4, name: "Manjeet Lodha", xp: 17772, isMe: false, trend: "up" },
    { rank: 5, name: "Anay Maheshwari", xp: 17586, isMe: false, trend: "up" },
    { rank: 6, name: "Aryan Goyal", xp: 16455, isMe: false, trend: "down" },
    { rank: 7, name: "Harshal Grover", xp: 16449, isMe: false, trend: "same" },
    { rank: 8, name: "Arnav Gupta", xp: 16428, isMe: false, trend: "up" },
    { rank: 9, name: "Shaurya Pratap Singh", xp: 16200, isMe: false, trend: "down" },
    { rank: 10, name: "Saumya Verma", xp: 16182, isMe: false, trend: "same" },
    { rank: 36, name: "Nishant Jain", xp: 7575, isMe: true, trend: "up" },
]

export default function Leaderboard() {
    const [period, setPeriod] = useState("All Time")

    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto">

            {/* Header & Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-syne font-bold mb-2 flex items-center gap-3">
                        <Trophy className="h-8 w-8 text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                        Class Leaderboard
                    </h1>
                    <p className="text-muted-500">See where you stand. Outwork the competition.</p>
                </div>

                <div className="flex bg-surface p-1 rounded-xl border border-white/5">
                    {["This Week", "This Month", "All Time"].map((p) => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className={cn(
                                "px-4 py-2 text-sm font-medium rounded-lg transition-all",
                                period === p ? "bg-white/10 text-white shadow-sm" : "text-muted-500 hover:text-white"
                            )}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>

            {/* Top 3 Podium */}
            <div className="pt-12 pb-8 flex items-end justify-center gap-2 sm:gap-6 h-64">
                {/* Rank 2 */}
                <div className="w-24 sm:w-32 flex flex-col items-center group">
                    <div className="relative mb-4">
                        <img src={`https://ui-avatars.com/api/?name=Preet+Kalra&background=2A2A2A&color=fff`} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-gray-400 z-10 relative object-cover" alt="Rank 2" />
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gray-400 text-black text-xs font-bold px-2 py-0.5 rounded-full z-20">2ND</div>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-center truncate w-full text-white">{leaderboardData[1].name}</p>
                    <p className="text-xs text-muted-500 font-mono mb-2">{leaderboardData[1].xp.toLocaleString()}</p>
                    <div className="w-full h-24 bg-gradient-to-t from-gray-400/20 to-transparent border-t-2 border-gray-400/50 rounded-t-lg group-hover:from-gray-400/30 transition-all flex items-end justify-center pb-2">
                    </div>
                </div>

                {/* Rank 1 */}
                <div className="w-28 sm:w-36 flex flex-col items-center group relative z-10">
                    <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative mb-4">
                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-full blur opacity-70 animate-pulse"></div>
                        <img src={`https://ui-avatars.com/api/?name=Kalpna+Beniwal&background=F59E0B&color=fff`} className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-amber-500 z-10 relative object-cover" alt="Rank 1" />
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-bold px-2 py-0.5 rounded-full z-20 flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.5)]">
                            👑 1ST
                        </div>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-center truncate w-full text-amber-500 text-glow">{leaderboardData[0].name}</p>
                    <p className="text-xs text-amber-500/80 font-mono mb-2">{leaderboardData[0].xp.toLocaleString()} XP</p>
                    <div className="w-full h-32 bg-gradient-to-t from-amber-500/20 to-transparent border-t-2 border-amber-500/50 rounded-t-lg group-hover:from-amber-500/30 transition-all shadow-[0_-5px_15px_rgba(245,158,11,0.2)]"></div>
                </div>

                {/* Rank 3 */}
                <div className="w-24 sm:w-32 flex flex-col items-center group">
                    <div className="relative mb-4">
                        <img src={`https://ui-avatars.com/api/?name=Arjun+Verma&background=2A2A2A&color=fff`} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-[#CD7F32] z-10 relative object-cover" alt="Rank 3" />
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#CD7F32] text-black text-xs font-bold px-2 py-0.5 rounded-full z-20">3RD</div>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-center truncate w-full text-white">{leaderboardData[2].name}</p>
                    <p className="text-xs text-muted-500 font-mono mb-2">{leaderboardData[2].xp.toLocaleString()}</p>
                    <div className="w-full h-20 bg-gradient-to-t from-[#CD7F32]/20 to-transparent border-t-2 border-[#CD7F32]/50 rounded-t-lg group-hover:from-[#CD7F32]/30 transition-all flex items-end justify-center pb-2">
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Table */}
                <Card className="lg:col-span-2 overflow-hidden bg-surface border-white/5">
                    <div className="flex flex-col divide-y divide-white/5">
                        {leaderboardData.slice(3).map((student) => (
                            <div key={student.rank} className={cn(
                                "flex items-center justify-between p-4 hover:bg-white/5 transition-colors",
                                student.isMe ? "bg-amber-500/10 border-l-4 border-l-amber-500 relative overflow-hidden" : ""
                            )}>
                                {student.isMe && <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none" />}

                                <div className="flex items-center gap-4 relative z-10 w-full sm:w-auto">
                                    <div className="w-8 flex justify-center text-muted-500 font-mono font-semibold">
                                        #{student.rank}
                                    </div>
                                    <img src={`https://ui-avatars.com/api/?name=${student.name.replace(" ", "+")}&background=2A2A2A&color=fff`} className="w-8 h-8 rounded-full hidden sm:block" alt={student.name} />
                                    <div className="flex flex-col">
                                        <span className={cn(
                                            "font-medium text-sm sm:text-base",
                                            student.isMe ? "text-amber-500 font-bold" : "text-white"
                                        )}>
                                            {student.name}
                                        </span>
                                        {student.isMe && (
                                            <Badge variant="high" className="w-fit mt-1 h-4 text-[10px] px-1 py-0">THAT'S YOU</Badge>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 sm:gap-8 relative z-10 shrink-0">
                                    <div className="hidden sm:flex items-center w-32">
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className={cn("h-full rounded-full", student.isMe ? "bg-amber-500" : "bg-info-500/50")}
                                                style={{ width: `${(student.xp / 19508) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                    <span className={cn("font-mono font-medium", student.isMe ? "text-amber-500" : "text-white")}>
                                        {student.xp.toLocaleString()} <span className="text-xs text-muted-500">XP</span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Info Panels */}
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-info-500/10 to-transparent border-info-500/20">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Target className="h-5 w-5 text-info-500" />
                                <h3 className="font-syne font-semibold text-lg">How to Catch Up</h3>
                            </div>
                            <div className="space-y-4 text-sm text-muted-500">
                                <p>
                                    To reach #1, you need <strong className="text-white">11,933 XP</strong>.
                                </p>
                                <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span>At your current rate:</span>
                                        <span className="text-danger-400 font-mono">~9 weeks</span>
                                    </div>
                                    <div className="flex justify-between items-center text-white font-medium">
                                        <span>Solving 5 assignments/day:</span>
                                        <span className="text-success-500 font-mono">~3 weeks</span>
                                    </div>
                                </div>
                                <p className="text-xs italic">
                                    * Based on average XP gain for Arena questions (150 XP/ea) and Assignments (100-300 XP/ea).
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <h3 className="font-syne font-semibold text-lg mb-4 flex items-center gap-2">
                                <Users className="h-5 w-5 text-muted-500" />
                                Class Stats
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-surface rounded-lg border border-white/5">
                                    <div className="text-xl font-bold font-mono text-white mb-1">119</div>
                                    <div className="text-xs text-muted-500">Total Students</div>
                                </div>
                                <div className="p-3 bg-surface rounded-lg border border-white/5">
                                    <div className="text-xl font-bold font-mono text-white mb-1">~13k</div>
                                    <div className="text-xs text-muted-500">Average XP</div>
                                </div>
                                <div className="col-span-2 p-3 bg-surface rounded-lg border border-white/5 flex items-center justify-between">
                                    <div>
                                        <div className="text-sm font-medium text-white">Top Gainer</div>
                                        <div className="text-xs text-muted-500">This Week</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <img src="https://ui-avatars.com/api/?name=Shaurya+Pratap&background=2A2A2A&color=fff" className="h-6 w-6 rounded-full" />
                                        <span className="text-sm text-success-500 flex items-center font-mono">+1,240 <ArrowUp className="h-3 w-3" /></span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    )
}
