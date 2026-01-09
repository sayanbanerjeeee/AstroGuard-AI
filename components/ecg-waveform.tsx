"use client"

import { useEffect, useRef, useState } from "react"
import { Activity, Pause, Play, ZoomIn, ZoomOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ECGWaveformProps {
  heartRate: number
  className?: string
}

export function ECGWaveform({ heartRate, className }: ECGWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [zoom, setZoom] = useState(1)
  const dataRef = useRef<number[]>([])
  const animationRef = useRef<number | null>(null)
  const offsetRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Generate ECG-like waveform data
    const generateECGPoint = (phase: number): number => {
      const normalizedPhase = phase % 1

      // P wave (0.0 - 0.15)
      if (normalizedPhase < 0.15) {
        const t = normalizedPhase / 0.15
        return Math.sin(t * Math.PI) * 0.15
      }
      // PR segment (0.15 - 0.20)
      if (normalizedPhase < 0.2) {
        return 0
      }
      // Q wave (0.20 - 0.22)
      if (normalizedPhase < 0.22) {
        const t = (normalizedPhase - 0.2) / 0.02
        return -0.1 * Math.sin(t * Math.PI)
      }
      // R wave (0.22 - 0.28)
      if (normalizedPhase < 0.28) {
        const t = (normalizedPhase - 0.22) / 0.06
        return Math.sin(t * Math.PI) * 1.0
      }
      // S wave (0.28 - 0.32)
      if (normalizedPhase < 0.32) {
        const t = (normalizedPhase - 0.28) / 0.04
        return -0.25 * Math.sin(t * Math.PI)
      }
      // ST segment (0.32 - 0.45)
      if (normalizedPhase < 0.45) {
        return 0.02
      }
      // T wave (0.45 - 0.65)
      if (normalizedPhase < 0.65) {
        const t = (normalizedPhase - 0.45) / 0.2
        return Math.sin(t * Math.PI) * 0.3
      }
      // Baseline (0.65 - 1.0)
      return 0
    }

    const draw = () => {
      if (isPaused) {
        animationRef.current = requestAnimationFrame(draw)
        return
      }

      const width = canvas.width
      const height = canvas.height
      const centerY = height / 2

      // Clear canvas
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(0, 0, width, height)

      // Draw grid
      ctx.strokeStyle = "#e5e7eb"
      ctx.lineWidth = 0.5

      // Vertical grid lines
      for (let x = 0; x < width; x += 20 * zoom) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      // Horizontal grid lines
      for (let y = 0; y < height; y += 20) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // Generate new data point
      const bpm = heartRate || 72
      const samplesPerBeat = 100
      const phase = (offsetRef.current / samplesPerBeat) % 1
      const newPoint = generateECGPoint(phase)
      dataRef.current.push(newPoint)

      // Keep only visible data
      const maxPoints = Math.floor(width / (2 * zoom))
      if (dataRef.current.length > maxPoints) {
        dataRef.current = dataRef.current.slice(-maxPoints)
      }

      // Draw ECG line
      ctx.strokeStyle = "#dd361c"
      ctx.lineWidth = 2
      ctx.beginPath()

      dataRef.current.forEach((point, index) => {
        const x = index * 2 * zoom
        const y = centerY - point * (height * 0.35)

        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })

      ctx.stroke()

      // Update offset based on heart rate
      offsetRef.current += (bpm / 72) * 1.5

      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [heartRate, isPaused, zoom])

  return (
    <div className={cn("nasa-card rounded-lg p-4", className)}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-destructive" />
          <h3 className="text-sm font-semibold text-foreground">ECG Waveform</h3>
          <span className="text-xs text-muted-foreground ml-2">Lead II</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 rounded bg-destructive/10">
            <span className="w-2 h-2 bg-destructive rounded-full pulse-live" />
            <span className="text-xs font-semibold text-destructive">{heartRate} BPM</span>
          </div>
        </div>
      </div>

      <canvas ref={canvasRef} width={600} height={150} className="w-full h-36 rounded-lg border border-border" />

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-transparent"
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-transparent"
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
            disabled={zoom <= 0.5}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-transparent"
            onClick={() => setZoom((z) => Math.min(2, z + 0.25))}
            disabled={zoom >= 2}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
        <span className="text-xs text-muted-foreground">25mm/s • 10mm/mV</span>
      </div>
    </div>
  )
}
