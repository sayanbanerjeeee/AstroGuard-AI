"use client"

import { AlertOctagon, Phone, Camera, ClipboardList, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { VitalSign } from "@/lib/mock-data"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface EmergencyProtocolProps {
  vitals: VitalSign
}

export function EmergencyProtocol({ vitals }: EmergencyProtocolProps) {
  const emergencyChecklist = [
    "Secure your current position",
    "Check suit integrity and oxygen supply",
    "Activate emergency beacon",
    "Contact Mission Control on Channel 7",
    "Document current symptoms",
    "Await further instructions",
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" className="w-full sm:w-auto bg-destructive hover:bg-destructive/90 text-white">
          <AlertOctagon className="w-4 h-4 mr-2" />
          Emergency Protocol
        </Button>
      </DialogTrigger>
      <DialogContent className="nasa-card border-destructive/50 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-destructive flex items-center gap-2">
            <AlertOctagon className="w-5 h-5" />
            Emergency Protocol Activated
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Mission Control has been automatically notified. Please follow the checklist below.
          </DialogDescription>
        </DialogHeader>

        {/* Vital Signs Snapshot */}
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30">
          <p className="text-xs font-semibold text-destructive mb-2">Current Vital Signs Snapshot</p>
          <div className="grid grid-cols-2 gap-2 text-xs text-foreground">
            <div>HR: {vitals.heartRate.toFixed(0)} BPM</div>
            <div>SpO2: {vitals.oxygenSaturation.toFixed(1)}%</div>
            <div>
              BP: {vitals.systolicBP.toFixed(0)}/{vitals.diastolicBP.toFixed(0)}
            </div>
            <div>Stress: {vitals.stressLevel.toFixed(1)}/10</div>
          </div>
        </div>

        {/* Emergency Checklist */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Emergency Checklist</p>
          {emergencyChecklist.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-5 h-5 rounded-full border border-border flex items-center justify-center text-xs bg-secondary">
                {index + 1}
              </span>
              {item}
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Button variant="outline" className="border-border bg-transparent hover:bg-secondary">
            <Phone className="w-4 h-4 mr-2" />
            Call MC
          </Button>
          <Button variant="outline" className="border-border bg-transparent hover:bg-secondary">
            <Radio className="w-4 h-4 mr-2" />
            Crew Alert
          </Button>
          <Button variant="outline" className="border-border bg-transparent hover:bg-secondary">
            <Camera className="w-4 h-4 mr-2" />
            Capture
          </Button>
          <Button variant="outline" className="border-border bg-transparent hover:bg-secondary">
            <ClipboardList className="w-4 h-4 mr-2" />
            Log Event
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
