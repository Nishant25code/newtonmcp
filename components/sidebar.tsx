"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, BookOpen, Video, Sparkles, Trophy, Code2, Calendar, User, Rocket } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/assignments", label: "Assignments", icon: BookOpen },
    { href: "/lectures", label: "Lectures", icon: Video },
    { href: "/plan", label: "AI Plan", icon: Sparkles },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/arena", label: "Arena", icon: Code2 },
    { href: "/schedule", label: "Schedule", icon: Calendar },
    { href: "/profile", label: "Profile", icon: User },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className="w-64 flex-col bg-background border-r border-white/5 hidden md:flex h-full fixed top-0 left-0 z-40">
            <div className="p-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/50">
                    <Rocket className="h-5 w-5 text-amber-500" />
                </div>
                <span className="text-xl font-bold font-syne">
                    Newton<span className="text-amber-500 text-glow">Pilot</span>
                </span>
            </div>

            <nav className="flex-1 px-4 space-y-2 overflow-y-auto mt-4">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                                isActive
                                    ? "bg-amber-500/10 text-amber-500 shadow-[inset_2px_0_0_0_#F59E0B]"
                                    : "text-muted-500 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <item.icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", isActive ? "text-amber-500" : "text-muted-500 group-hover:text-white")} />
                            {item.label}
                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_10px_#F59E0B]" />
                            )}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 mt-auto">
                <div className="glass-card p-4 rounded-xl flex items-center gap-3">
                    <img src="https://ui-avatars.com/api/?name=Nishant+Jain&background=0D8ABC&color=fff" alt="User" className="h-10 w-10 rounded-full border border-white/20" />
                    <div className="overflow-hidden">
                        <div className="text-sm font-semibold truncate text-white">Nishant Jain</div>
                        <div className="text-xs text-muted-500 truncate">S2'25 CS+AI RU</div>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export function MobileNav() {
    const pathname = usePathname()
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card rounded-none border-t border-white/10 px-6 py-3 flex justify-between items-center bg-[#080C14]/90">
            {navItems.slice(0, 5).map((item) => {
                const isActive = pathname === item.href
                return (
                    <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1">
                        <item.icon className={cn("h-5 w-5", isActive ? "text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" : "text-muted-500")} />
                        <span className={cn("text-[10px] font-medium", isActive ? "text-amber-500" : "text-muted-500")}>{item.label}</span>
                    </Link>
                )
            })}
        </div>
    )
}
