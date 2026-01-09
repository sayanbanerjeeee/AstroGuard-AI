"use client"

import { useState, useEffect } from "react"
import { Mic, MicOff, Volume2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface VoiceCommandProps {
  onCommand?: (command: string) => void
}

const sampleCommands = [
  "Show heart rate",
  "What's my stress level?",
  "Open AI assistant",
  "Show mission timeline",
  "Run health check",
]

export function VoiceCommand({ onCommand }: VoiceCommandProps) {
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [lastCommand, setLastCommand] = useState("")
  const [visualizerBars, setVisualizerBars] = useState<number[]>(new Array(12).fill(0.2))

  // Simulate voice input visualization
  useEffect(() => {
    if (!isListening) {
      setVisualizerBars(new Array(12).fill(0.2))
      return
    }

    const interval = setInterval(() => {
      setVisualizerBars(new Array(12).fill(0).map(() => 0.2 + Math.random() * 0.8))
    }, 100)

    return () => clearInterval(interval)
  }, [isListening])

  const handleToggleListen = () => {
    if (isListening) {
      setIsListening(false)
      // Simulate processing
      if (transcript) {
        setIsProcessing(true)
        setTimeout(() => {
          setLastCommand(transcript)
          onCommand?.(transcript)
          setIsProcessing(false)
          setTranscript("")
        }, 1000)
      }
    } else {
      setIsListening(true)
      // Simulate transcript appearing
      setTimeout(() => {
        const command = sampleCommands[Math.floor(Math.random() * sampleCommands.length)]
        setTranscript(command)
      }, 1500)
    }
  }

  return (
    <div className="nasa-card rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Voice Control</h3>
        </div>
        <span className="text-xs px-2 py-1 rounded-full bg-info/10 text-info font-medium">Hands-Free</span>
      </div>

      {/* Voice visualizer */}
      <div className="flex items-center justify-center gap-1 h-16 mb-4 bg-secondary/30 rounded-lg">
        {visualizerBars.map((height, index) => (
          <div
            key={index}
            className={cn("w-2 rounded-full transition-all duration-100", isListening ? "bg-primary" : "bg-muted")}
            style={{
              height: `${height * 100}%`,
              minHeight: "8px",
            }}
          />
        ))}
      </div>

      {/* Transcript */}
      <div className="min-h-[48px] p-3 bg-secondary/50 rounded-lg mb-4">
        {isProcessing ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Processing command...</span>
          </div>
        ) : transcript ? (
          <p className="text-sm text-foreground">{transcript}</p>
        ) : lastCommand ? (
          <p className="text-sm text-muted-foreground">Last: "{lastCommand}"</p>
        ) : (
          <p className="text-sm text-muted-foreground italic">Say "Hey AstroGuard" or tap the mic</p>
        )}
      </div>

      {/* Mic button */}
      <div className="flex items-center justify-center">
        <Button
          size="lg"
          className={cn(
            "rounded-full w-16 h-16 transition-all",
            isListening ? "bg-destructive hover:bg-destructive/90 scale-110" : "bg-primary hover:bg-primary/90",
          )}
          onClick={handleToggleListen}
          disabled={isProcessing}
        >
          {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </Button>
      </div>

      {/* Sample commands */}
      <div className="mt-4 pt-3 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Try saying:</p>
        <div className="flex flex-wrap gap-1">
          {["Status report", "Open chat", "Show vitals"].map((cmd) => (
            <span key={cmd} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
              "{cmd}"
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
