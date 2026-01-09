"use client"

import type React from "react"

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  BarChart,
  Bar,
} from "recharts"
import type { VitalSign, HealthMetrics } from "@/lib/mock-data"
import { format } from "date-fns"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface ChartCardProps {
  title: string
  children: React.ReactNode
  className?: string
  timeRange?: string
  onTimeRangeChange?: (range: string) => void
}

function ChartCard({ title, children, className, timeRange, onTimeRangeChange }: ChartCardProps) {
  const ranges = ["24h", "7d", "30d"]

  return (
    <div className={cn("nasa-card rounded-lg p-5", className)}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <div className="flex items-center gap-2">
          {onTimeRangeChange && (
            <div className="flex items-center gap-0.5 p-1 rounded bg-secondary">
              {ranges.map((range) => (
                <button
                  key={range}
                  onClick={() => onTimeRangeChange(range)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium rounded transition-colors",
                    timeRange === range
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-white",
                  )}
                >
                  {range}
                </button>
              ))}
            </div>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary">
            <Download className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>
      </div>
      {children}
    </div>
  )
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null

  return (
    <div className="nasa-card rounded-lg p-3 shadow-lg">
      <p className="text-xs text-muted-foreground mb-2 font-medium">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-sm text-foreground">
              {entry.name}: <span className="font-bold tabular-nums">{entry.value.toFixed(1)}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

interface HeartRateChartProps {
  data: VitalSign[]
}

export function HeartRateChart({ data }: HeartRateChartProps) {
  const [timeRange, setTimeRange] = useState("24h")

  const chartData = data.map((d) => ({
    time: format(d.timestamp, "HH:mm"),
    heartRate: d.heartRate,
  }))

  return (
    <ChartCard title="Heart Rate" timeRange={timeRange} onTimeRangeChange={setTimeRange}>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="heartRateGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b3d91" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#0b3d91" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#d6d7d9" vertical={false} />
          <XAxis
            dataKey="time"
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
            domain={[50, 110]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="heartRate"
            stroke="#0b3d91"
            strokeWidth={2}
            fill="url(#heartRateGradient)"
            name="BPM"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface StressChartProps {
  data: VitalSign[]
}

export function StressChart({ data }: StressChartProps) {
  const [timeRange, setTimeRange] = useState("24h")

  const chartData = data.map((d) => ({
    time: format(d.timestamp, "HH:mm"),
    stress: d.stressLevel,
    sleep: d.sleepQuality,
  }))

  return (
    <ChartCard title="Stress & Sleep Quality" timeRange={timeRange} onTimeRangeChange={setTimeRange}>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d6d7d9" vertical={false} />
          <XAxis
            dataKey="time"
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
            domain={[0, 10]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} iconType="circle" />
          <Line
            type="monotone"
            dataKey="stress"
            stroke="#ff9d1e"
            strokeWidth={2}
            dot={false}
            name="Stress"
            strokeLinecap="round"
          />
          <Line
            type="monotone"
            dataKey="sleep"
            stroke="#2e8540"
            strokeWidth={2}
            dot={false}
            name="Sleep"
            strokeLinecap="round"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface BloodPressureChartProps {
  data: VitalSign[]
}

export function BloodPressureChart({ data }: BloodPressureChartProps) {
  const [timeRange, setTimeRange] = useState("24h")

  const chartData = data.map((d) => ({
    time: format(d.timestamp, "HH:mm"),
    systolic: d.systolicBP,
    diastolic: d.diastolicBP,
  }))

  return (
    <ChartCard title="Blood Pressure" timeRange={timeRange} onTimeRangeChange={setTimeRange}>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="systolicGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#105bd8" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#105bd8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="diastolicGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#02bfe7" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#02bfe7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#d6d7d9" vertical={false} />
          <XAxis
            dataKey="time"
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
            domain={[60, 150]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} iconType="circle" />
          <Area
            type="monotone"
            dataKey="systolic"
            stroke="#105bd8"
            strokeWidth={2}
            fill="url(#systolicGradient)"
            name="Systolic"
          />
          <Area
            type="monotone"
            dataKey="diastolic"
            stroke="#02bfe7"
            strokeWidth={2}
            fill="url(#diastolicGradient)"
            name="Diastolic"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface HealthRadarChartProps {
  data: HealthMetrics
}

export function HealthRadarChart({ data }: HealthRadarChartProps) {
  const chartData = [
    { subject: "Physical", value: data.physical, fullMark: 100 },
    { subject: "Mental", value: data.mental, fullMark: 100 },
    { subject: "Sleep", value: data.sleep, fullMark: 100 },
    { subject: "Oxygen", value: data.oxygen, fullMark: 100 },
    { subject: "Performance", value: data.performance, fullMark: 100 },
  ]

  return (
    <ChartCard title="Overall Health Assessment">
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={chartData}>
          <PolarGrid stroke="#d6d7d9" />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#5b616b", fontWeight: 500 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: "#5b616b" }} />
          <Radar name="Health" dataKey="value" stroke="#0b3d91" fill="#0b3d91" fillOpacity={0.2} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface PerformanceMetric {
  name: string
  value: number
  color: string
}

interface PerformanceBarChartProps {
  metrics: PerformanceMetric[]
}

export function PerformanceBarChart({ metrics }: PerformanceBarChartProps) {
  return (
    <ChartCard title="Mission Performance Metrics">
      <div className="space-y-5">
        {metrics.map((metric) => (
          <div key={metric.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">{metric.name}</span>
              <span className="text-sm font-bold text-foreground tabular-nums">{metric.value}%</span>
            </div>
            <div className="relative h-2.5 bg-secondary rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${metric.value}%`,
                  backgroundColor: metric.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  )
}

interface DailyComparisonChartProps {
  data: Array<{ day: string; current: number; average: number }>
}

export function DailyComparisonChart({ data }: DailyComparisonChartProps) {
  return (
    <ChartCard title="7-Day Heart Rate Comparison">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d6d7d9" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="#5b616b"
            tick={{ fontSize: 10, fill: "#5b616b" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis stroke="#5b616b" tick={{ fontSize: 10, fill: "#5b616b" }} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} iconType="circle" />
          <Bar dataKey="current" name="Your HR" fill="#0b3d91" radius={[4, 4, 0, 0]} />
          <Bar dataKey="average" name="Optimal" fill="#aeb0b5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
