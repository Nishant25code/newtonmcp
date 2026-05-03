"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    value: number
    indicatorClassName?: string
}

export function Progress({ className, value, indicatorClassName, ...props }: ProgressProps) {
    return (
        <div className={cn("relative h-2 w-full overflow-hidden rounded-full bg-white/10", className)} {...props}>
            <motion.div
                className={cn("h-full w-full flex-1 bg-amber-500 transition-all shadow-[0_0_10px_rgba(245,158,11,0.5)]", indicatorClassName)}
                initial={{ x: "-100%" }}
                animate={{ x: `-${100 - (value || 0)}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
            />
        </div>
    )
}
