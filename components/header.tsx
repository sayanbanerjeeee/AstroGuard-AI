"use client"

import { Rocket, Wifi, User, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface HeaderProps {
  alertCount?: number
}

export function Header({ alertCount = 0 }: HeaderProps) {
  return (
    <header className="nasa-header sticky top-0 z-50">
      {/* NASA Red accent bar at top */}
      <div className="nasa-accent-bar" />

      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
            <Rocket className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">AstroGuard AI</h1>
            <p className="text-xs text-blue-200">Health Monitoring System</p>
          </div>
        </div>

        {/* Status and Actions */}
        <div className="flex items-center gap-3">
          {/* System Status */}
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded bg-white/10 border border-white/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            <span className="text-xs font-medium text-white">Systems Nominal</span>
          </div>

          {/* Mission Control Connection */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded bg-white/10">
            <Wifi className="w-4 h-4 text-info" />
            <span className="text-xs text-white/80">Connected</span>
          </div>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className={cn("relative hover:bg-white/10", alertCount > 0 && "hover:bg-destructive/20")}
          >
            <Bell className={cn("w-5 h-5 transition-colors", alertCount > 0 ? "text-warning" : "text-white/80")} />
            {alertCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center font-medium">
                {alertCount}
              </span>
            )}
          </Button>

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 hover:bg-white/10">
                <Avatar className="h-10 w-10 border-2 border-white/50">
                  <AvatarImage src="/astronaut-portrait.jpg" alt="Astronaut" />
                  <AvatarFallback className="bg-accent text-white">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="nasa-card w-56">
              <DropdownMenuItem className="cursor-pointer focus:bg-secondary">
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">Dr. Sarah Chen</span>
                  <span className="text-xs text-muted-foreground">Mission Specialist</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-muted-foreground focus:bg-secondary">
                <span className="text-xs">Day 142 of Mission</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
