"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar as CalendarIcon, Clock, PlusCircle, Video, AlertCircle, Trophy, TerminalSquare, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const scheduleData = [
    {
        id: 1, date: "Mar 25", day: "Today", isToday: true, events: [
            { id: 101, time: "10:30 AM", title: "DSA Lab 1-D", type: "lab", duration: "2h" },
            { id: 102, time: "1:00 PM", title: "Maths II-D", type: "lecture", duration: "1.5h" },
        ]
    },
    {
        id: 2, date: "Mar 26", day: "Thu", isToday: false, events: [
            { id: 103, time: "10:30 AM", title: "DSA-D", type: "lecture", duration: "1.5h" },
        ]
    },
    { id: 3, date: "Mar 27", day: "Fri", isToday: false, events: [] },
    {
        id: 4, date: "Mar 28", day: "Sat", isToday: false, events: [
            { id: 104, time: "11:59 PM", title: "React JSX Assignment", type: "deadline", duration: "Due" },
        ]
    },
    {
        id: 5, date: "Mar 29", day: "Sun", isToday: false, events: [
            { id: 105, time: "8:00 PM", title: "Weekly Contest #45", type: "contest", duration: "2h" },
        ]
    },
    {
        id: 6, date: "Mar 30", day: "Mon", isToday: false, events: [
            { id: 106, time: "9:00 AM", title: "WAP-D", type: "lecture", duration: "1.5h" },
            { id: 107, time: "10:30 AM", title: "DSA Lab 1-D", type: "lab", duration: "2h" },
            { id: 108, time: "1:00 PM", title: "Maths II-D", type: "lecture", duration: "1.5h" },
        ]
    },
    {
        id: 7, date: "Mar 31", day: "Tue", isToday: false, events: [
            { id: 109, time: "10:30 AM", title: "DSA-D", type: "lecture", duration: "1.5h" },
            { id: 110, time: "1:00 PM", title: "WAP Lab 1-D", type: "lab", duration: "2h" },
        ]
    },
]

const getEventColor = (type: string) => {
    switch (type) {
        case 'lecture': return "info"
        case 'deadline': return "danger"
        case 'contest': return "amber"
        case 'lab': return "success"
        default: return "default"
    }
}

const getEventIcon = (type: string) => {
    switch (type) {
        case 'lecture': return <Video className="h-4 w-4" />
        case 'deadline': return <AlertCircle className="h-4 w-4" />
        case 'contest': return <Trophy className="h-4 w-4" />
        case 'lab': return <TerminalSquare className="h-4 w-4" />
        default: return <Clock className="h-4 w-4" />
    }
}

export default function Schedule() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-syne font-bold mb-2 flex items-center gap-3">
                        <CalendarIcon className="h-8 w-8 text-amber-500" />
                        Schedule
                    </h1>
                    <p className="text-muted-500">Plan your week. Never miss a deadline.</p>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="hidden sm:flex">Today</Button>
                    <Button variant="outline" size="sm">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Mini Legend */}
            <div className="flex flex-wrap gap-4 text-xs font-medium bg-surface border border-white/5 rounded-xl p-3">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-info-500" /> Lecture</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-success-500" /> Lab Session</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-danger-500" /> Deadline</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500" /> Contest</div>
            </div>

            {/* Main Schedule List */}
            <div className="space-y-6">
                {scheduleData.map((day) => (
                    <div key={day.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 group">

                        {/* Date Column */}
                        <div className="col-span-1 md:col-span-2 flex md:justify-end pr-4">
                            <div className={cn(
                                "sticky top-24 pt-2 flex flex-row md:flex-col items-center gap-3 md:items-end w-full",
                                day.isToday ? "text-amber-500" : "text-muted-500"
                            )}>
                                <span className={cn(
                                    "text-sm font-semibold uppercase tracking-wider",
                                    day.isToday ? "bg-amber-500/10 text-amber-500 px-2 rounded-md" : ""
                                )}>{day.day}</span>
                                <span className="text-2xl font-light font-syne">{day.date.split(' ')[1]}</span>
                            </div>
                        </div>

                        {/* Events Column */}
                        <div className={cn(
                            "col-span-1 md:col-span-10 space-y-3 relative pl-4 md:pl-8 border-l",
                            day.isToday ? "border-amber-500/50" : "border-white/10"
                        )}>
                            {day.isToday && (
                                <div className="absolute top-4 left-[-5px] w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,1)] animate-pulse" />
                            )}

                            {day.events.length === 0 ? (
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 border-dashed text-muted-500 text-sm font-medium flex items-center justify-center h-20">
                                    No events scheduled for this day.
                                </div>
                            ) : (
                                day.events.map((event) => {
                                    const color = getEventColor(event.type)
                                    return (
                                        <Card key={event.id} hoverable className={cn(
                                            "bg-surface/50 border-l-4 group/card overflow-hidden transition-all",
                                            color === 'danger' ? "border-l-danger-500" :
                                                color === 'amber' ? "border-l-amber-500" :
                                                    color === 'success' ? "border-l-success-500" : "border-l-info-500"
                                        )}>
                                            <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                <div className="flex items-start gap-4">
                                                    <div className={cn(
                                                        "mt-1 p-2 rounded-lg flex items-center justify-center",
                                                        color === 'danger' ? "bg-danger-500/20 text-danger-500" :
                                                            color === 'amber' ? "bg-amber-500/20 text-amber-500" :
                                                                color === 'success' ? "bg-success-500/20 text-success-500" : "bg-info-500/20 text-info-500"
                                                    )}>
                                                        {getEventIcon(event.type)}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-semibold mb-1 text-white group-hover/card:text-amber-400 transition-colors">
                                                            {event.title}
                                                        </div>
                                                        <div className="flex items-center gap-3 text-xs text-muted-500 font-mono">
                                                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                                                            <span className="px-1.5 py-0.5 rounded bg-white/5">{event.duration}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <Button size="sm" variant="outline" className="opacity-100 sm:opacity-0 group-hover/card:opacity-100 transition-opacity w-full sm:w-auto shrink-0">
                                                    <PlusCircle className="mr-2 h-4 w-4" /> Add to Calendar
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    )
                                })
                            )}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
