"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Thermometer, Droplets, Wind, Volume2, Radiation, Gauge } from "lucide-react"
import { generateEnvironmentalData, type EnvironmentalData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface EnvMetricProps {
  icon: React.ElementType
  label: string
  value: string
  unit: string
  status: "nominal" | "warning" | "critical"
  range?: string
}

function EnvMetric({ icon: Icon, label, value, unit, status, range }: EnvMetricProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
      <div
        className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center",
          status === "nominal" && "bg-success/10 text-success",
          status === "warning" && "bg-warning/10 text-warning",
          status === "critical" && "bg-destructive/10 text-destructive",
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground truncate">{label}</p>
        <p className="text-sm font-semibold text-foreground">
          {value}
          <span className="text-muted-foreground font-normal ml-1">{unit}</span>
        </p>
        {range && <p className="text-[10px] text-muted-foreground">{range}</p>}
      </div>
      <div
        className={cn(
          "w-2 h-2 rounded-full",
          status === "nominal" && "bg-success",
          status === "warning" && "bg-warning",
          status === "critical" && "bg-destructive",
        )}
      />
    </div>
  )
}

export function EnvironmentalMonitor() {
  const [data, setData] = useState<EnvironmentalData>(generateEnvironmentalData())

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateEnvironmentalData())
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const getStatus = (
    value: number,
    type: "pressure" | "temp" | "humidity" | "co2" | "o2" | "radiation" | "noise",
  ): "nominal" | "warning" | "critical" => {
    switch (type) {
      case "pressure":
        return value >= 99 && value <= 103 ? "nominal" : value >= 97 && value <= 105 ? "warning" : "critical"
      case "temp":
        return value >= 20 && value <= 24 ? "nominal" : value >= 18 && value <= 26 ? "warning" : "critical"
      case "humidity":
        return value >= 35 && value <= 55 ? "nominal" : value >= 25 && value <= 65 ? "warning" : "critical"
      case "co2":
        return value <= 4000 ? "nominal" : value <= 5000 ? "warning" : "critical"
      case "o2":
        return value >= 20 && value <= 22 ? "nominal" : value >= 19 && value <= 23 ? "warning" : "critical"
      case "radiation":
        return value <= 0.6 ? "nominal" : value <= 0.8 ? "warning" : "critical"
      case "noise":
        return value <= 65 ? "nominal" : value <= 72 ? "warning" : "critical"
      default:
        return "nominal"
    }
  }

  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Cabin Environment</h3>
        </div>
        <span className="text-xs text-muted-foreground">ISS Module: Harmony</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <EnvMetric
          icon={Gauge}
          label="Cabin Pressure"
          value={data.cabinPressure.toFixed(1)}
          unit="kPa"
          status={getStatus(data.cabinPressure, "pressure")}
          range="Normal: 99-103 kPa"
        />
        <EnvMetric
          icon={Thermometer}
          label="Temperature"
          value={data.cabinTemp.toFixed(1)}
          unit="°C"
          status={getStatus(data.cabinTemp, "temp")}
          range="Normal: 20-24°C"
        />
        <EnvMetric
          icon={Droplets}
          label="Humidity"
          value={data.humidity.toFixed(0)}
          unit="%"
          status={getStatus(data.humidity, "humidity")}
          range="Normal: 35-55%"
        />
        <EnvMetric
          icon={Wind}
          label="CO₂ Level"
          value={data.co2Level.toFixed(0)}
          unit="ppm"
          status={getStatus(data.co2Level, "co2")}
          range="Normal: <4000 ppm"
        />
        <EnvMetric
          icon={Wind}
          label="O₂ Level"
          value={data.o2Level.toFixed(1)}
          unit="%"
          status={getStatus(data.o2Level, "o2")}
          range="Normal: 20-22%"
        />
        <EnvMetric
          icon={Radiation}
          label="Radiation"
          value={data.radiationLevel.toFixed(2)}
          unit="mSv/day"
          status={getStatus(data.radiationLevel, "radiation")}
          range="Normal: <0.6 mSv/day"
        />
      </div>

      {/* Noise Level Bar */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Ambient Noise</span>
          </div>
          <span className="text-xs font-medium text-foreground">{data.noiseLevel.toFixed(0)} dB</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-500",
              getStatus(data.noiseLevel, "noise") === "nominal" && "bg-success",
              getStatus(data.noiseLevel, "noise") === "warning" && "bg-warning",
              getStatus(data.noiseLevel, "noise") === "critical" && "bg-destructive",
            )}
            style={{ width: `${Math.min(100, (data.noiseLevel / 80) * 100)}%` }}
          />
        </div>
        <p className="text-[10px] text-muted-foreground mt-1">Prolonged exposure above 70dB may affect concentration</p>
      </div>
    </div>
  )
}
