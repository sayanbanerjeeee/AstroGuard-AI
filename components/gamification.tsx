"use client"

import { Trophy, Flame, Star, Medal } from "lucide-react"
import { type Achievement, type BadgeLevel, generateAchievements } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

const badgeColors: Record<BadgeLevel, string> = {
  bronze: "text-amber-700 bg-amber-100 border-amber-300",
  silver: "text-slate-600 bg-slate-100 border-slate-300",
  gold: "text-yellow-700 bg-yellow-100 border-yellow-400",
  platinum: "text-primary bg-blue-50 border-primary/30",
}

const badgeIcons: Record<BadgeLevel, typeof Trophy> = {
  bronze: Medal,
  silver: Medal,
  gold: Trophy,
  platinum: Star,
}

export function Gamification() {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [streak, setStreak] = useState(12)

  useEffect(() => {
    setAchievements(generateAchievements())
  }, [])

  const dailyGoals = [
    { label: "Water Intake", progress: 75, target: "2L / 2.5L" },
    { label: "Exercise", progress: 100, target: "45 / 45 min" },
    { label: "Sleep", progress: 90, target: "7.2 / 8 hrs" },
    { label: "Meditation", progress: 50, target: "5 / 10 min" },
  ]

  return (
    <div className="space-y-6">
      {/* Health Score Badge - NASA card style */}
      <div className="nasa-card rounded-lg p-6 border-l-4 border-l-primary text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
          <Trophy className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Gold Tier</h3>
        <p className="text-sm text-muted-foreground mt-1">Health Champion</p>
        <div className="mt-4 flex items-center justify-center gap-2 text-warning">
          <Flame className="w-5 h-5" />
          <span className="text-lg font-bold">{streak} Day Streak</span>
        </div>
      </div>

      {/* Daily Goals - NASA card style */}
      <div className="nasa-card rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Daily Goals</h3>
        <div className="space-y-4">
          {dailyGoals.map((goal) => (
            <div key={goal.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">{goal.label}</span>
                <span className="text-xs text-foreground font-medium">{goal.target}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    goal.progress >= 100 ? "bg-success" : goal.progress >= 75 ? "bg-primary" : "bg-warning",
                  )}
                  style={{ width: `${Math.min(goal.progress, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements - NASA card style */}
      <div className="nasa-card rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const Icon = badgeIcons[achievement.level]
            return (
              <div
                key={achievement.id}
                className={cn(
                  "p-3 rounded-lg border transition-all",
                  achievement.unlocked ? badgeColors[achievement.level] : "bg-secondary/50 border-border opacity-60",
                )}
              >
                <div className="flex items-start gap-3">
                  <Icon className={cn("w-8 h-8 shrink-0", achievement.unlocked ? "" : "text-muted-foreground")} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-foreground truncate">{achievement.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{achievement.description}</p>
                    {!achievement.unlocked && (
                      <div className="mt-2">
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-muted-foreground/50 rounded-full"
                            style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">
                          {achievement.progress} / {achievement.maxProgress}
                        </p>
                      </div>
                    )}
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
