"use client"

import { useEffect, useState } from "react"
import { Calendar, Clock, Dumbbell, Utensils, Moon, Radio, FlaskConical, HardHat } from "lucide-react"
import { generateMissionTimeline, type MissionEvent } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const eventConfig = {
  eva: { icon: HardHat, color: "text-destructive", bg: "bg-destructive/10" },
  exercise: { icon: Dumbbell, color: "text-success", bg: "bg-success/10" },
  meal: { icon: Utensils, color: "text-warning", bg: "bg-warning/10" },
  sleep: { icon: Moon, color: "text-purple-600", bg: "bg-purple-100" },
  research: { icon: FlaskConical, color: "text-info", bg: "bg-info/10" },
  comm: { icon: Radio, color: "text-primary", bg: "bg-primary/10" },
}

export function MissionTimeline() {
  const [events, setEvents] = useState<MissionEvent[]>(generateMissionTimeline())

  useEffect(() => {
    const interval = setInterval(() => {
      setEvents(generateMissionTimeline())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }

  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Mission Timeline</h3>
        </div>
        <span className="text-xs text-muted-foreground">UTC Time</span>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-3">
          {events.map((event, index) => {
            const config = eventConfig[event.type]
            const Icon = config.icon

            return (
              <div key={event.id} className="relative flex items-start gap-3">
                {/* Timeline dot */}
                <div
                  className={cn(
                    "relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all",
                    event.status === "in-progress"
                      ? "border-primary bg-primary text-white scale-110"
                      : event.status === "completed"
                        ? "border-border bg-secondary text-muted-foreground"
                        : "border-border bg-white",
                    event.status !== "in-progress" && config.color,
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {event.status === "in-progress" && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-white animate-pulse" />
                  )}
                </div>

                {/* Event content */}
                <div
                  className={cn(
                    "flex-1 min-w-0 p-3 rounded-lg transition-all",
                    event.status === "in-progress"
                      ? "bg-primary/5 border border-primary/20"
                      : event.status === "completed"
                        ? "bg-secondary/30"
                        : "bg-secondary/50",
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4
                      className={cn(
                        "text-sm font-medium truncate",
                        event.status === "completed" ? "text-muted-foreground" : "text-foreground",
                      )}
                    >
                      {event.title}
                    </h4>
                    {event.status === "in-progress" && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-success text-white font-medium">
                        In Progress
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatTime(event.startTime)}</span>
                    </div>
                    <span>•</span>
                    <span>{formatDuration(event.duration)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
