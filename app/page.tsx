"use client"

import { useState, useEffect, useCallback } from "react"
import { Header } from "@/components/header"
import { Navigation } from "@/components/navigation"
import { Dashboard } from "@/components/dashboard"
import { AIChat } from "@/components/ai-chat"
import { Analytics } from "@/components/analytics"
import { Reports } from "@/components/reports"
import { Settings } from "@/components/settings"
import { EmergencyProtocol } from "@/components/emergency-protocol"
import { Gamification } from "@/components/gamification"
import {
  generateHistoricalData,
  generateCurrentVitals,
  generateAlert,
  type VitalSign,
  type Alert,
} from "@/lib/mock-data"
import { Rocket } from "lucide-react"

export default function AstroGuardPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [historicalData, setHistoricalData] = useState<VitalSign[]>([])
  const [currentVitals, setCurrentVitals] = useState<VitalSign | null>(null)
  const [alerts, setAlerts] = useState<Alert[]>([])

  useEffect(() => {
    const data = generateHistoricalData(24)
    setHistoricalData(data)
    setCurrentVitals(data[data.length - 1])
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVitals((prev) => {
        const newVitals = generateCurrentVitals(prev || undefined)

        setHistoricalData((prevData) => {
          const updated = [...prevData, newVitals]
          return updated.slice(-25)
        })

        const newAlert = generateAlert()
        if (newAlert) {
          setAlerts((prev) => [newAlert, ...prev].slice(0, 10))
        }

        return newVitals
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const handleDismissAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const handleAcknowledgeAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
  }, [])

  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged)

  if (!currentVitals) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-secondary" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Rocket className="w-10 h-10 text-primary" />
              </div>
            </div>
          </div>
          <h2 className="text-lg font-bold text-foreground mb-2">Initializing AstroGuard AI</h2>
          <p className="text-sm text-muted-foreground">Connecting to health monitoring systems...</p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-background">
      <Header alertCount={unacknowledgedAlerts.length} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="container mx-auto px-4 py-6">
        {/* Emergency Protocol Button */}
        <div className="flex justify-end mb-4">
          <EmergencyProtocol vitals={currentVitals} />
        </div>

        {activeTab === "dashboard" && (
          <Dashboard
            vitals={currentVitals}
            historicalData={historicalData}
            alerts={alerts}
            onDismissAlert={handleDismissAlert}
            onAcknowledgeAlert={handleAcknowledgeAlert}
          />
        )}

        {activeTab === "assistant" && <AIChat vitals={currentVitals} />}

        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <div className="xl:col-span-3">
              <Analytics />
            </div>
            <div className="xl:col-span-1">
              <Gamification />
            </div>
          </div>
        )}

        {activeTab === "reports" && <Reports />}

        {activeTab === "settings" && <Settings />}
      </main>
    </div>
  )
}
