"use client"

import type React from "react"

import { Bell, Shield, Palette, Database, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"

interface SettingSection {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}

function SettingSection({ title, icon, children }: SettingSection) {
  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  )
}

export function Settings() {
  const [heartRateThreshold, setHeartRateThreshold] = useState([85])
  const [stressThreshold, setStressThreshold] = useState([7])
  const [oxygenThreshold, setOxygenThreshold] = useState([95])

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Profile Settings */}
      <SettingSection title="Profile" icon={<User className="w-4 h-4 text-primary" />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Dr. Sarah Chen</p>
              <p className="text-xs text-muted-foreground">Mission Specialist - Expedition 72</p>
            </div>
            <Button variant="outline" size="sm" className="border-border hover:bg-secondary bg-transparent">
              Edit Profile
            </Button>
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Mission Day: 142 of 365</p>
            <p className="text-xs text-muted-foreground">Station: ISS Module Harmony</p>
          </div>
        </div>
      </SettingSection>

      {/* Alert Thresholds */}
      <SettingSection title="Alert Thresholds" icon={<Bell className="w-4 h-4 text-primary" />}>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm text-foreground">Heart Rate Warning</Label>
              <span className="text-sm text-muted-foreground">{heartRateThreshold[0]} BPM</span>
            </div>
            <Slider
              value={heartRateThreshold}
              onValueChange={setHeartRateThreshold}
              min={70}
              max={120}
              step={5}
              className="w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm text-foreground">Stress Level Warning</Label>
              <span className="text-sm text-muted-foreground">{stressThreshold[0]}/10</span>
            </div>
            <Slider
              value={stressThreshold}
              onValueChange={setStressThreshold}
              min={4}
              max={10}
              step={1}
              className="w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm text-foreground">Oxygen Saturation Alert</Label>
              <span className="text-sm text-muted-foreground">{oxygenThreshold[0]}%</span>
            </div>
            <Slider
              value={oxygenThreshold}
              onValueChange={setOxygenThreshold}
              min={90}
              max={98}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </SettingSection>

      {/* Notification Preferences */}
      <SettingSection title="Notifications" icon={<Bell className="w-4 h-4 text-primary" />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Critical Alerts</Label>
              <p className="text-xs text-muted-foreground">Always receive critical health alerts</p>
            </div>
            <Switch defaultChecked disabled />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Warning Alerts</Label>
              <p className="text-xs text-muted-foreground">Receive warning level notifications</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Info Alerts</Label>
              <p className="text-xs text-muted-foreground">Receive informational updates</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Sound Notifications</Label>
              <p className="text-xs text-muted-foreground">Play sound for alerts</p>
            </div>
            <Switch />
          </div>
        </div>
      </SettingSection>

      {/* Privacy Settings */}
      <SettingSection title="Privacy & Data" icon={<Shield className="w-4 h-4 text-primary" />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Share with Mission Control</Label>
              <p className="text-xs text-muted-foreground">Allow real-time health data sharing</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Research Data Contribution</Label>
              <p className="text-xs text-muted-foreground">Contribute anonymized data for research</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Crew Health Sharing</Label>
              <p className="text-xs text-muted-foreground">Share health status with crew members</p>
            </div>
            <Switch />
          </div>
        </div>
      </SettingSection>

      {/* Data Sync */}
      <SettingSection title="Data Synchronization" icon={<Database className="w-4 h-4 text-primary" />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Last Sync</p>
              <p className="text-xs text-muted-foreground">2 minutes ago</p>
            </div>
            <Button variant="outline" size="sm" className="border-border hover:bg-secondary bg-transparent">
              Sync Now
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm text-foreground">Auto-sync</Label>
              <p className="text-xs text-muted-foreground">Automatically sync data every 5 minutes</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Storage used: 2.4 GB of 10 GB</p>
            <div className="h-2 bg-secondary rounded-full mt-2 overflow-hidden">
              <div className="h-full w-[24%] bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </SettingSection>

      {/* Theme */}
      <SettingSection title="Appearance" icon={<Palette className="w-4 h-4 text-primary" />}>
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm text-foreground">Light Mode</Label>
            <p className="text-xs text-muted-foreground">NASA standard interface theme</p>
          </div>
          <Switch defaultChecked disabled />
        </div>
      </SettingSection>
    </div>
  )
}
