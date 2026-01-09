"use client"

import { useEffect, useState } from "react"
import { Globe, Sun, Moon, Gauge, Navigation } from "lucide-react"
import { generateISSPosition, type ISSPosition } from "@/lib/mock-data"

export function ISSTracker() {
  const [position, setPosition] = useState<ISSPosition>(generateISSPosition())

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(generateISSPosition())
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">ISS Position</h3>
        </div>
        <div className="flex items-center gap-2">
          {position.visibility === "daylight" ? (
            <Sun className="w-4 h-4 text-warning" />
          ) : (
            <Moon className="w-4 h-4 text-info" />
          )}
          <span className="text-xs text-muted-foreground capitalize">{position.visibility}</span>
        </div>
      </div>

      {/* World Map Visualization */}
      <div className="relative w-full h-32 bg-primary/10 rounded-lg mb-4 overflow-hidden">
        {/* Simple world map grid */}
        <svg className="absolute inset-0 w-full h-full" viewBox="-180 -90 360 180" preserveAspectRatio="none">
          {/* Grid lines */}
          {[-60, -30, 0, 30, 60].map((lat) => (
            <line
              key={`lat-${lat}`}
              x1="-180"
              y1={-lat}
              x2="180"
              y2={-lat}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-primary/20"
            />
          ))}
          {[-120, -60, 0, 60, 120].map((lng) => (
            <line
              key={`lng-${lng}`}
              x1={lng}
              y1="-90"
              x2={lng}
              y2="90"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-primary/20"
            />
          ))}
          {/* ISS position dot */}
          <circle cx={position.longitude} cy={-position.latitude} r="4" className="fill-destructive" />
          {/* ISS orbit path (approximate) */}
          <ellipse
            cx="0"
            cy="0"
            rx="170"
            ry="51.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 2"
            className="text-primary/30"
            transform="rotate(5)"
          />
        </svg>
        {/* ISS Icon overlay */}
        <div
          className="absolute w-6 h-6 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000"
          style={{
            left: `${((position.longitude + 180) / 360) * 100}%`,
            top: `${((90 - position.latitude) / 180) * 100}%`,
          }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-destructive/30 rounded-full animate-ping" />
            <div className="relative w-6 h-6 bg-white rounded-full border-2 border-destructive flex items-center justify-center">
              <Navigation className="w-3 h-3 text-destructive" />
            </div>
          </div>
        </div>
      </div>

      {/* Position Data */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-secondary/50 rounded-md p-2">
          <span className="text-xs text-muted-foreground">Latitude</span>
          <p className="font-mono font-semibold text-foreground">{position.latitude.toFixed(2)}°</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-2">
          <span className="text-xs text-muted-foreground">Longitude</span>
          <p className="font-mono font-semibold text-foreground">{position.longitude.toFixed(2)}°</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-2">
          <span className="text-xs text-muted-foreground">Altitude</span>
          <p className="font-mono font-semibold text-foreground">{position.altitude.toFixed(0)} km</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-2">
          <span className="text-xs text-muted-foreground">Velocity</span>
          <p className="font-mono font-semibold text-foreground">{position.velocity.toFixed(0)} km/h</p>
        </div>
      </div>

      {/* Orbit info */}
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Orbit #{position.orbitNumber.toLocaleString()}</span>
        </div>
        <span className="text-xs text-muted-foreground">Updates every 5s</span>
      </div>
    </div>
  )
}
