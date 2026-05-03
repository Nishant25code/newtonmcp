import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost" | "amber" | "danger" | "success"
    size?: "default" | "sm" | "lg" | "icon"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
        default: "bg-white/10 text-white hover:bg-white/20 border border-transparent shadow-sm",
        outline: "border border-white/20 bg-transparent hover:bg-white/5",
        ghost: "hover:bg-white/5 text-muted-500 hover:text-white",
        amber: "bg-amber-500 text-background hover:bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] font-bold",
        danger: "bg-danger-500 text-white hover:bg-danger-400 shadow-[0_0_15px_rgba(255,77,77,0.4)]",
        success: "bg-success-500 text-white hover:bg-success-400 shadow-[0_0_15px_rgba(34,197,94,0.4)]",
    }
    const sizes = {
        default: "h-10 px-4 py-2 text-sm",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-12 rounded-md px-8 text-base",
        icon: "h-10 w-10",
    }
    return (
        <button ref={ref} className={cn("inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className)} {...props} />
    )
})
Button.displayName = "Button"
