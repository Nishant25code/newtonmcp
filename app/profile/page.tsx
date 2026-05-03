"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { User, Medal, Settings, Mail, BookOpen, ChevronRight, CheckCircle2, ShieldAlert, Award } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Profile() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto">

            {/* Profile Header */}
            <Card className="overflow-hidden bg-gradient-to-r from-background via-surface to-amber-500/5 relative border-white/5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">
                <div className="absolute right-0 top-0 -mr-20 -mt-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl mix-blend-screen pointer-events-none" />
                <CardContent className="p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8 relative z-10">
                    <div className="relative group cursor-pointer">
                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-info-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-500"></div>
                        <img src="https://ui-avatars.com/api/?name=Nishant+Jain&background=0D8ABC&color=fff&size=200" alt="Nishant Jain" className="relative w-32 h-32 rounded-full border-4 border-background object-cover shadow-2xl" />
                        <div className="absolute bottom-0 right-0 bg-amber-500 w-8 h-8 rounded-full border-2 border-background flex items-center justify-center shadow-[0_0_10px_rgba(245,158,11,0.5)]">
                            <Medal className="w-4 h-4 text-background" />
                        </div>
                    </div>

                    <div className="flex-1 text-center sm:text-left space-y-3">
                        <div>
                            <h1 className="text-3xl font-syne font-bold text-white mb-1">Nishant Jain</h1>
                            <p className="text-amber-500 font-mono text-sm">@nishantjain</p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-muted-500">
                            <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                                <Mail className="w-4 h-4" />
                                nishant.j25656@nst.rishihood.edu.in
                            </div>
                            <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                                <BookOpen className="w-4 h-4" />
                                S2'25 CS+AI RU
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center sm:items-end gap-3 flex-col shrink-0">
                        <div className="bg-surface border border-white/10 px-6 py-4 rounded-xl text-center shadow-lg">
                            <div className="text-sm text-muted-500 mb-1">Overall Health</div>
                            <div className="text-3xl font-bold font-mono text-success-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]">71<span className="text-lg text-muted-500">/100</span></div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full">Edit Profile</Button>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Report Card & Subjects */}
                <div className="lg:col-span-2 space-y-8">

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ShieldAlert className="w-5 h-5 text-amber-500" />
                                Semester Report Card
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-500">Assignments</span>
                                        <span className="text-white font-mono font-medium">25%</span>
                                    </div>
                                    <Progress value={25} indicatorClassName="bg-danger-500 shadow-[0_0_10px_rgba(255,77,77,0.5)]" />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-500">Assessments</span>
                                        <span className="text-white font-mono font-medium">65%</span>
                                    </div>
                                    <Progress value={65} indicatorClassName="bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-500">Attendance</span>
                                        <span className="text-white font-mono font-medium">85%</span>
                                    </div>
                                    <Progress value={85} indicatorClassName="bg-success-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-500">Contests</span>
                                        <span className="text-white font-mono font-medium">70%</span>
                                    </div>
                                    <Progress value={70} indicatorClassName="bg-info-500 shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                                </div>
                            </div>

                            <div className="space-y-2 border-t border-white/5 pt-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-500">Arena Practice (Warning: Needs attention)</span>
                                    <span className="text-danger-500 font-mono font-medium animate-pulse">0.4%</span>
                                </div>
                                <Progress value={0.4} className="h-4" indicatorClassName="bg-danger-500 shadow-[0_0_10px_rgba(255,77,77,0.8)]" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-info-500" />
                                Subject-wise Breakdown
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    { name: "WAP Theory", value: 62.5, type: "Attendance", color: "amber" },
                                    { name: "WAP Lab", value: 87.5, type: "Attendance", color: "success" },
                                    { name: "DSA Theory", value: 45, type: "Assignments", color: "danger" },
                                    { name: "DSA Lab", value: 75, type: "Assignments", color: "info" },
                                    { name: "Maths II", value: 92, type: "Overall", color: "success" },
                                ].map((subject) => (
                                    <div key={subject.name} className="flex items-center gap-4">
                                        <div className="w-24 sm:w-32 text-sm font-medium text-white truncate">{subject.name}</div>
                                        <div className="flex-1">
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-muted-500">{subject.type}</span>
                                                <span className="font-mono text-white">{subject.value}%</span>
                                            </div>
                                            <Progress
                                                value={subject.value}
                                                indicatorClassName={cn(
                                                    subject.color === "success" ? "bg-success-500" :
                                                        subject.color === "danger" ? "bg-danger-500" :
                                                            subject.color === "amber" ? "bg-amber-500" : "bg-info-500"
                                                )}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                </div>

                {/* Right Column: Badges & Settings */}
                <div className="space-y-8">

                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-amber-500" />
                                    Achievements
                                </div>
                                <Badge variant="outline" className="text-amber-500 border-amber-500/30">2 Earned</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">

                            <div className="flex items-start gap-3 p-3 bg-success-500/10 border border-success-500/20 rounded-xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                                <div className="h-10 w-10 flex items-center justify-center bg-success-500/20 rounded-full border border-success-500/30 shrink-0">
                                    <User className="w-5 h-5 text-success-500" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm text-white">85% Attendance</h4>
                                    <p className="text-xs text-muted-500">Showing up is half the battle won.</p>
                                </div>
                                <div className="absolute top-2 right-2 text-success-500"><CheckCircle2 className="w-4 h-4" /></div>
                            </div>

                            <div className="flex items-start gap-3 p-3 bg-info-500/10 border border-info-500/20 rounded-xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                                <div className="h-10 w-10 flex items-center justify-center bg-info-500/20 rounded-full border border-info-500/30 shrink-0">
                                    <ShieldAlert className="w-5 h-5 text-info-500" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm text-white">Contest Warrior</h4>
                                    <p className="text-xs text-muted-500">70% contests completed so far.</p>
                                </div>
                                <div className="absolute top-2 right-2 text-info-500"><CheckCircle2 className="w-4 h-4" /></div>
                            </div>

                            <div className="flex items-start gap-3 p-3 bg-white/5 border border-white/5 rounded-xl opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-not-allowed">
                                <div className="h-10 w-10 flex items-center justify-center bg-white/10 rounded-full border border-white/10 shrink-0">
                                    <Code2 className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm text-white">Arena Initiate</h4>
                                    <p className="text-xs text-muted-500">Solve 5 Arena questions.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 bg-white/5 border border-white/5 rounded-xl opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-not-allowed">
                                <div className="h-10 w-10 flex items-center justify-center bg-white/10 rounded-full border border-white/10 shrink-0">
                                    <BookOpen className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm text-white">Assignment Crusher</h4>
                                    <p className="text-xs text-muted-500">Complete 50% of assignments.</p>
                                </div>
                            </div>

                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-4 border-b border-white/5 mb-4">
                            <CardTitle className="flex items-center gap-2">
                                <Settings className="w-5 h-5 text-muted-500" />
                                Preferences
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-muted-500 uppercase tracking-wider">AI Plan Focus</label>
                                <select className="w-full bg-surface border border-white/10 rounded-md p-2 text-sm text-white focus:outline-none focus:border-amber-500/50 appearance-none">
                                    <option>Balanced Learning</option>
                                    <option>Prioritize XP Gain (Arena)</option>
                                    <option>Catch up on Assignments</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-muted-500 uppercase tracking-wider">Daily Goal</label>
                                <div className="flex items-center justify-between p-3 bg-surface border border-white/10 rounded-md">
                                    <span className="text-sm text-white">3 Arena Questions / day</span>
                                    <Button variant="ghost" size="sm" className="h-auto p-0 text-amber-500">Edit</Button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <label className="text-sm font-medium text-white">Push Notifications</label>
                                <div className="w-10 h-5 bg-amber-500 rounded-full flex items-center p-0.5 cursor-pointer shadow-[0_0_10px_rgba(245,158,11,0.3)]">
                                    <div className="w-4 h-4 bg-black rounded-full shadow-sm transform translate-x-5 transition-transform" />
                                </div>
                            </div>

                        </CardContent>
                    </Card>

                </div>

            </div>
        </div>
    )
}
