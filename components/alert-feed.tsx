"use client"

import { cn } from "@/lib/utils"
import type { Alert } from "@/lib/mock-data"
import { AlertCircle, AlertTriangle, Info, X, Clock, CheckCircle, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatDistanceToNow } from "date-fns"
import { useState, useEffect } from "react"

interface AlertFeedProps {
  alerts: Alert[]
  onDismiss: (id: string) => void
  onAcknowledge: (id: string) => void
}

export function AlertFeed({ alerts, onDismiss, onAcknowledge }: AlertFeedProps) {
  const [visibleAlerts, setVisibleAlerts] = useState<Alert[]>([])

  useEffect(() => {
    setVisibleAlerts(alerts.slice(0, 5))
  }, [alerts])

  const getAlertIcon = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return AlertCircle
      case "warning":
        return AlertTriangle
      default:
        return Info
    }
  }

  const getAlertStyles = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return {
          container: "status-critical",
          iconBg: "bg-critical/10",
          iconColor: "text-critical",
        }
      case "warning":
        return {
          container: "status-warning",
          iconBg: "bg-warning/10",
          iconColor: "text-warning",
        }
      default:
        return {
          container: "status-info",
          iconBg: "bg-info/10",
          iconColor: "text-info",
        }
    }
  }

  if (visibleAlerts.length === 0) {
    return (
      <div className="nasa-card rounded-lg p-8 text-center border-l-4 border-l-success">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-success" />
        </div>
        <p className="text-foreground font-medium">All Clear</p>
        <p className="text-xs text-muted-foreground mt-1">No active alerts - systems nominal</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-warning pulse-live" />
          Active Alerts
        </h3>
        <span className="text-xs text-muted-foreground px-2 py-1 rounded bg-secondary">
          {visibleAlerts.length} alerts
        </span>
      </div>

      <div className="space-y-3">
        {visibleAlerts.map((alert, index) => {
          const Icon = getAlertIcon(alert.type)
          const styles = getAlertStyles(alert.type)

          return (
            <div
              key={alert.id}
              className={cn(
                "nasa-card rounded-lg p-4 animate-in slide-in-from-right-5 duration-300",
                styles.container,
                alert.acknowledged && "opacity-60",
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", styles.iconBg)}>
                  <Icon className={cn("w-5 h-5", styles.iconColor)} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-foreground">{alert.title}</h4>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0 hover:bg-muted -mt-1 -mr-1"
                      onClick={() => onDismiss(alert.id)}
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{alert.message}</p>

                  <div className="mt-3 p-3 rounded bg-secondary/50 border border-border">
                    <p className="text-xs text-foreground">
                      <span className="font-semibold text-primary">Recommendation:</span> {alert.recommendation}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
                    </div>

                    {!alert.acknowledged && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-primary hover:text-primary hover:bg-primary/10 px-3"
                        onClick={() => onAcknowledge(alert.id)}
                      >
                        <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                        Acknowledge
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
