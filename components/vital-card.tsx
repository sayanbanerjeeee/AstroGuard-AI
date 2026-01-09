"use client"

import { cn } from "@/lib/utils"
import { type LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { useEffect, useState } from "react"

interface VitalCardProps {
  title: string
  value: number
  unit: string
  icon: LucideIcon
  status: "success" | "warning" | "critical"
  trend?: "up" | "down" | "stable"
  trendValue?: string
  subtitle?: string
}

export function VitalCard({
  title,
  value,
  unit,
  icon: Icon,
  status,
  trend = "stable",
  trendValue,
  subtitle,
}: VitalCardProps) {
  const [displayValue, setDisplayValue] = useState(value)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    setIsAnimating(true)
    const timer = setTimeout(() => {
      setDisplayValue(value)
      setIsAnimating(false)
    }, 100)
    return () => clearTimeout(timer)
  }, [value])

  const statusStyles = {
    success: {
      border: "border-l-success",
      bg: "bg-[#e7f4e4]",
      text: "text-success",
      iconBg: "bg-success/10",
    },
    warning: {
      border: "border-l-warning",
      bg: "bg-[#ffebd1]",
      text: "text-warning",
      iconBg: "bg-warning/10",
    },
    critical: {
      border: "border-l-critical",
      bg: "bg-[#f9e0de]",
      text: "text-critical",
      iconBg: "bg-critical/10",
    },
  }

  const style = statusStyles[status]
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus

  return (
    <div className={cn("nasa-card rounded-lg p-5 border-l-4 transition-all duration-200", style.border)}>
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", style.iconBg)}>
          <Icon className={cn("w-6 h-6", style.text)} />
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "block w-2 h-2 rounded-full pulse-live",
              status === "success" ? "bg-success" : status === "warning" ? "bg-warning" : "bg-critical",
            )}
          />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{title}</p>
        <div className="flex items-baseline gap-1.5">
          <span
            className={cn(
              "text-4xl font-bold text-foreground tabular-nums transition-all duration-300",
              isAnimating && "scale-105",
            )}
          >
            {displayValue.toFixed(title === "Sleep Quality" || title === "Stress Level" ? 1 : 0)}
          </span>
          <span className="text-sm text-muted-foreground font-medium">{unit}</span>
        </div>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      {trendValue && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
          <div
            className={cn(
              "flex items-center justify-center w-6 h-6 rounded",
              trend === "up" ? "bg-success/10" : trend === "down" ? "bg-critical/10" : "bg-muted/30",
            )}
          >
            <TrendIcon
              className={cn(
                "w-3.5 h-3.5",
                trend === "up" ? "text-success" : trend === "down" ? "text-critical" : "text-muted-foreground",
              )}
            />
          </div>
          <span className="text-xs text-muted-foreground">{trendValue}</span>
        </div>
      )}
    </div>
  )
}
