"use client"

import { useEffect, useState } from "react"
import { Users, Heart, Droplets, Brain } from "lucide-react"
import { generateCrewData, type CrewMember } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function CrewStatus() {
  const [crew, setCrew] = useState<CrewMember[]>(generateCrewData())

  useEffect(() => {
    const interval = setInterval(() => {
      setCrew(generateCrewData())
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Crew Health Network</h3>
        </div>
        <span className="text-xs text-muted-foreground">{crew.length} Active</span>
      </div>

      <div className="space-y-3">
        {crew.map((member) => (
          <div
            key={member.id}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border transition-all",
              member.status === "nominal"
                ? "bg-white border-border hover:border-primary/30"
                : member.status === "attention"
                  ? "bg-warning/5 border-warning/30"
                  : "bg-destructive/5 border-destructive/30",
            )}
          >
            {/* Avatar */}
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm",
                member.status === "nominal"
                  ? "bg-primary text-white"
                  : member.status === "attention"
                    ? "bg-warning text-white"
                    : "bg-destructive text-white",
              )}
            >
              {member.avatar}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium text-foreground truncate">{member.name}</h4>
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    member.status === "nominal" && "bg-success",
                    member.status === "attention" && "bg-warning",
                    member.status === "alert" && "bg-destructive",
                  )}
                />
              </div>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </div>

            {/* Quick vitals */}
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1" title="Heart Rate">
                <Heart className="w-3 h-3 text-destructive" />
                <span className="font-mono">{member.vitals.heartRate}</span>
              </div>
              <div className="flex items-center gap-1" title="Oxygen">
                <Droplets className="w-3 h-3 text-info" />
                <span className="font-mono">{member.vitals.oxygen}%</span>
              </div>
              <div className="flex items-center gap-1" title="Stress">
                <Brain className="w-3 h-3 text-purple-600" />
                <span className="font-mono">{member.vitals.stress}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Team Health Index</span>
          <span className="font-semibold text-success">92%</span>
        </div>
      </div>
    </div>
  )
}
