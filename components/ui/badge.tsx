import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "urgent" | "high" | "medium" | "success" | "outline"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
    const variants = {
        default: "bg-[#ffffff08] text-foreground border-white/10",
        urgent: "bg-danger-500/20 text-danger-500 border-danger-500/30",
        high: "bg-amber-500/20 text-amber-500 border-amber-500/30",
        medium: "bg-info-500/20 text-info-500 border-info-500/30",
        success: "bg-success-500/20 text-success-500 border-success-500/30",
        outline: "text-foreground border-white/20"
    }

    return (
        <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors font-mono tracking-wider", variants[variant], className)} {...props} />
    )
}
