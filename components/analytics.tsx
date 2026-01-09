"use client"

import { HealthRadarChart, PerformanceBarChart, DailyComparisonChart } from "./charts"
import { type HealthMetrics, generateHealthMetrics } from "@/lib/mock-data"
import { TrendingUp, Eye, Lightbulb, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface InsightCardProps {
  type: "excellent" | "monitor" | "suggestion"
  title: string
  description: string
}

function InsightCard({ type, title, description }: InsightCardProps) {
  const styles = {
    excellent: {
      container: "status-success",
      icon: CheckCircle,
      iconColor: "text-success",
    },
    monitor: {
      container: "status-warning",
      icon: Eye,
      iconColor: "text-warning",
    },
    suggestion: {
      container: "status-info",
      icon: Lightbulb,
      iconColor: "text-info",
    },
  }

  const style = styles[type]
  const Icon = style.icon

  return (
    <div className={cn("nasa-card rounded-lg p-4", style.container)}>
      <div className="flex items-start gap-3">
        <div className={cn("mt-0.5", style.iconColor)}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </div>
  )
}

export function Analytics() {
  const [healthMetrics, setHealthMetrics] = useState<HealthMetrics>(generateHealthMetrics())

  useEffect(() => {
    const interval = setInterval(() => {
      setHealthMetrics(generateHealthMetrics())
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const performanceMetrics = [
    { name: "Physical Fitness", value: healthMetrics.physical, color: "#0b3d91" },
    { name: "Cognitive Function", value: healthMetrics.mental, color: "#105bd8" },
    {
      name: "Emotional Stability",
      value: Math.round((healthMetrics.mental + healthMetrics.sleep) / 2),
      color: "#2e8540",
    },
    { name: "Team Collaboration", value: 88, color: "#ff9d1e" },
  ]

  const weeklyData = [
    { day: "Mon", current: 72, average: 70 },
    { day: "Tue", current: 68, average: 70 },
    { day: "Wed", current: 75, average: 70 },
    { day: "Thu", current: 71, average: 70 },
    { day: "Fri", current: 69, average: 70 },
    { day: "Sat", current: 66, average: 70 },
    { day: "Sun", current: 70, average: 70 },
  ]

  return (
    <div className="space-y-6">
      {/* Top Row - Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <HealthRadarChart data={healthMetrics} />
        <PerformanceBarChart metrics={performanceMetrics} />
      </div>

      {/* Middle Row - Historical Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DailyComparisonChart data={weeklyData} />

        {/* Correlation Analysis */}
        <div className="nasa-card rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Correlation Analysis</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-sm text-foreground">Sleep vs Performance</span>
              </div>
              <span className="text-sm font-semibold text-success">+0.82</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-warning" />
                <span className="text-sm text-foreground">Stress vs Heart Rate</span>
              </div>
              <span className="text-sm font-semibold text-warning">+0.65</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-info" />
                <span className="text-sm text-foreground">Exercise vs Sleep</span>
              </div>
              <span className="text-sm font-semibold text-info">+0.71</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Strong positive correlation indicates that improving one metric will likely improve the other.
            </p>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4">AI Health Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InsightCard
            type="excellent"
            title="Cardiovascular Health"
            description="Your heart rate variability is excellent, indicating strong recovery and adaptability. Keep up your current exercise routine."
          />
          <InsightCard
            type="monitor"
            title="Sleep Pattern Shift"
            description="Your sleep onset has shifted 45 minutes later over the past week. Consider adjusting your pre-sleep routine."
          />
          <InsightCard
            type="suggestion"
            title="Stress Management"
            description="Adding a 10-minute meditation session after lunch could reduce your afternoon stress peaks by up to 25%."
          />
        </div>
      </div>
    </div>
  )
}
