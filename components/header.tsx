"use client"

import { Bell, Search } from "lucide-react"

export function Header() {
    return (
        <header className="h-20 flex flex-col justify-center px-8 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-xl z-30 ml-0 md:ml-64">
            <div className="flex items-center justify-between">
                <div className="md:hidden flex items-center gap-2">
                    <span className="text-xl font-bold font-syne">
                        Newton<span className="text-amber-500 text-glow">Pilot</span>
                    </span>
                </div>

                <div className="hidden md:flex items-center text-muted-500 text-sm">
                    <span>Wed, March 25, 2026</span>
                    <span className="mx-3 w-1 h-1 rounded-full bg-white/20"></span>
                    <span className="text-amber-400">S2'25 CS+AI RU</span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group hidden sm:block">
                        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-500 group-focus-within:text-amber-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search tasks, lectures..."
                            className="bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all w-64 placeholder:text-muted-500"
                        />
                    </div>

                    <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors group">
                        <Bell className="h-5 w-5 text-muted-500 group-hover:text-white transition-colors" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger-500 shadow-[0_0_8px_rgba(255,77,77,1)]"></span>
                    </button>
                </div>
            </div>
        </header>
    )
}
