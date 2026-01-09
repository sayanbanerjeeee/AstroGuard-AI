"use client"

import { useEffect, useState } from "react"
import { Brain, Clock, Shield, Zap, Droplets, Moon, Sun } from "lucide-react"
import { generatePredictiveAlerts, type PredictiveAlert, type VitalSign } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface PredictiveAIProps {
  vitals: VitalSign
}

const alertConfig = {
  fatigue: { icon: Moon, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-200" },
  dehydration: { icon: Droplets, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" },
  stress: { icon: Zap, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" },
  circadian: { icon: Sun, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
}

export function PredictiveAI({ vitals }: PredictiveAIProps) {
  const [alerts, setAlerts] = useState<PredictiveAlert[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    setIsAnalyzing(true)
    const timeout = setTimeout(() => {
      setAlerts(generatePredictiveAlerts(vitals))
      setIsAnalyzing(false)
    }, 1500)
    return () => clearTimeout(timeout)
  }, [vitals])

  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Brain className="w-5 h-5 text-primary" />
            {isAnalyzing && <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-ping" />}
          </div>
          <h3 className="text-sm font-semibold text-foreground">Predictive Health AI</h3>
        </div>
        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">ML-Powered</span>
      </div>

      {isAnalyzing ? (
        <div className="py-8 text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          <p className="text-sm text-muted-foreground">Analyzing health patterns...</p>
          <p className="text-xs text-muted-foreground mt-1">Running predictive models</p>
        </div>
      ) : alerts.length === 0 ? (
        <div className="py-8 text-center">
          <Shield className="w-12 h-12 mx-auto mb-3 text-success" />
          <p className="text-sm font-medium text-foreground">All Clear</p>
          <p className="text-xs text-muted-foreground mt-1">No health risks predicted in the next 24 hours</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => {
            const config = alertConfig[alert.type]
            const Icon = config.icon

            return (
              <div key={alert.id} className={cn("rounded-lg p-3 border", config.bg, config.border)}>
                <div className="flex items-start gap-3">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-white", config.color)}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground capitalize">{alert.type} Risk</h4>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>~{alert.timeToEvent.toFixed(0)}h</span>
                      </div>
                    </div>
                    {/* Probability bar */}
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            alert.probability >= 70
                              ? "bg-destructive"
                              : alert.probability >= 50
                                ? "bg-warning"
                                : "bg-success",
                          )}
                          style={{ width: `${alert.probability}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-foreground">{alert.probability.toFixed(0)}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{alert.recommendation}</p>
                    {alert.preventable && (
                      <Button size="sm" variant="outline" className="mt-2 h-7 text-xs bg-transparent">
                        Take Preventive Action
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Model: AstroHealth v2.4</span>
          <span>Accuracy: 94.2%</span>
        </div>
      </div>
    </div>
  )
}
