"use client"

import { Heart, Activity, Brain, Moon } from "lucide-react"
import { VitalCard } from "./vital-card"
import { AlertFeed } from "./alert-feed"
import { HeartRateChart, StressChart } from "./charts"
import { ISSTracker } from "./iss-tracker"
import { EnvironmentalMonitor } from "./environmental-monitor"
import { PredictiveAI } from "./predictive-ai"
import { ECGWaveform } from "./ecg-waveform"
import { MissionTimeline } from "./mission-timeline"
import { CrewStatus } from "./crew-status"
import { VoiceCommand } from "./voice-command"
import { type VitalSign, type Alert, getStatusColor } from "@/lib/mock-data"

interface DashboardProps {
  vitals: VitalSign
  historicalData: VitalSign[]
  alerts: Alert[]
  onDismissAlert: (id: string) => void
  onAcknowledgeAlert: (id: string) => void
}

export function Dashboard({ vitals, historicalData, alerts, onDismissAlert, onAcknowledgeAlert }: DashboardProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ISSTracker />
        <ECGWaveform heartRate={vitals.heartRate} />
        <VoiceCommand />
      </div>

      {/* Vital Signs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <VitalCard
          title="Heart Rate"
          value={vitals.heartRate}
          unit="BPM"
          icon={Heart}
          status={getStatusColor(vitals.heartRate, "heartRate")}
          trend={vitals.heartRate > 80 ? "up" : vitals.heartRate < 65 ? "down" : "stable"}
          trendValue={vitals.heartRate > 80 ? "+5 from baseline" : "Normal range"}
          subtitle="Resting heart rate"
        />
        <VitalCard
          title="Oxygen Saturation"
          value={vitals.oxygenSaturation}
          unit="%"
          icon={Activity}
          status={getStatusColor(vitals.oxygenSaturation, "oxygen")}
          trend="stable"
          trendValue="Stable 24h"
          subtitle="Blood oxygen level"
        />
        <VitalCard
          title="Stress Level"
          value={vitals.stressLevel}
          unit="/ 10"
          icon={Brain}
          status={getStatusColor(vitals.stressLevel, "stress")}
          trend={vitals.stressLevel > 5 ? "up" : "stable"}
          trendValue={vitals.stressLevel > 5 ? "Elevated" : "Optimal range"}
          subtitle="Cortisol indicators"
        />
        <VitalCard
          title="Sleep Quality"
          value={vitals.sleepQuality}
          unit="/ 10"
          icon={Moon}
          status={getStatusColor(vitals.sleepQuality, "sleep")}
          trend={vitals.sleepQuality >= 7 ? "up" : "down"}
          trendValue={`${(vitals.sleepQuality * 0.8).toFixed(1)}h last night`}
          subtitle="Recovery score"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PredictiveAI vitals={vitals} />
        <EnvironmentalMonitor />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <HeartRateChart data={historicalData} />
        <StressChart data={historicalData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <MissionTimeline />
        <CrewStatus />
        <AlertFeed alerts={alerts} onDismiss={onDismissAlert} onAcknowledge={onAcknowledgeAlert} />
      </div>
    </div>
  )
}
