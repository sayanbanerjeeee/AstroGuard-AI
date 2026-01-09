"use client"

import { useState, useRef, useEffect } from "react"
import { Send, RefreshCw, Sparkles, Wind, Moon, Apple, Dumbbell, Brain, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { type ChatMessage, type VitalSign, generateAIResponse } from "@/lib/mock-data"
import { format } from "date-fns"

interface AIChatProps {
  vitals: VitalSign
}

const quickActions = [
  { label: "Start Breathing Exercise", icon: Wind },
  { label: "Meditation Guide", icon: Brain },
  { label: "Sleep Optimization Tips", icon: Moon },
  { label: "Nutrition Recommendations", icon: Apple },
  { label: "Exercise Routine", icon: Dumbbell },
]

const suggestedReplies = ["How's my heart rate?", "I'm feeling stressed", "Help me sleep better", "Suggest an exercise"]

export function AIChat({ vitals }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "assistant",
      content: `Good day, Dr. Chen! I'm your AI health companion for this mission. Your current vitals look ${vitals.stressLevel < 5 ? "excellent" : "within acceptable range"}. How can I assist you today?`,
      timestamp: new Date(),
      healthContext: `HR: ${vitals.heartRate.toFixed(0)} BPM | SpO2: ${vitals.oxygenSaturation.toFixed(1)}% | Stress: ${vitals.stressLevel.toFixed(1)}/10`,
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || input
    if (!messageText.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000))

    const aiResponse: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: generateAIResponse(messageText, vitals),
      timestamp: new Date(),
      healthContext: `HR: ${vitals.heartRate.toFixed(0)} BPM | SpO2: ${vitals.oxygenSaturation.toFixed(1)}% | Stress: ${vitals.stressLevel.toFixed(1)}/10`,
    }

    setIsTyping(false)
    setMessages((prev) => [...prev, aiResponse])
  }

  const handleRegenerate = () => {
    if (messages.length < 2) return
    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")
    if (lastUserMessage) {
      setMessages((prev) => prev.slice(0, -1))
      handleSend(lastUserMessage.content)
    }
  }

  const handleQuickAction = (action: string) => {
    handleSend(`Help me with: ${action}`)
  }

  return (
    <div className="flex flex-col lg:flex-row gap-5 h-[calc(100vh-220px)] lg:h-[600px]">
      {/* Chat Interface */}
      <div className="flex-1 lg:flex-[2] flex flex-col nasa-card rounded-lg overflow-hidden">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-5 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">AstroGuard AI</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-success pulse-live" />
                <p className="text-xs text-muted-foreground">Health Companion</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-success/10 border border-success/20">
              <Zap className="w-3 h-3 text-success" />
              <span className="text-xs font-medium text-success">95% Confidence</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn(
                "flex animate-in slide-in-from-bottom-2 duration-300",
                message.role === "user" ? "justify-end" : "justify-start",
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-lg px-5 py-4",
                  message.role === "user"
                    ? "bg-primary text-white rounded-br-sm"
                    : "bg-white border border-border rounded-bl-sm shadow-sm",
                )}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                {message.healthContext && message.role === "assistant" && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground font-mono bg-secondary/50 px-2 py-1 rounded inline-block">
                      {message.healthContext}
                    </p>
                  </div>
                )}
                <p
                  className={cn(
                    "text-[10px] mt-2 font-medium",
                    message.role === "user" ? "text-white/70" : "text-muted-foreground",
                  )}
                >
                  {format(message.timestamp, "HH:mm")}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start animate-in fade-in duration-300">
              <div className="bg-white border border-border rounded-lg rounded-bl-sm px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">AstroGuard is thinking</span>
                  <div className="flex gap-1.5">
                    <span className="typing-dot w-2 h-2 rounded-full bg-primary" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-primary" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-primary" />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Replies */}
        <div className="px-5 pb-3 pt-2 bg-white flex flex-wrap gap-2 border-t border-border">
          {suggestedReplies.map((reply) => (
            <button
              key={reply}
              onClick={() => handleSend(reply)}
              className="text-xs px-4 py-2 rounded-full bg-secondary text-muted-foreground hover:bg-primary hover:text-white transition-colors"
            >
              {reply}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-5 border-t border-border bg-white">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Ask about your health, get recommendations..."
                className="w-full bg-secondary/50 border-border focus:border-primary focus:ring-primary rounded-lg pl-4 pr-4 py-6"
              />
            </div>
            <Button
              onClick={() => handleRegenerate()}
              variant="ghost"
              size="icon"
              className="shrink-0 h-12 w-12 rounded-lg hover:bg-secondary"
              disabled={messages.length < 2}
            >
              <RefreshCw className="w-5 h-5 text-muted-foreground" />
            </Button>
            <Button
              onClick={() => handleSend()}
              size="icon"
              className="shrink-0 h-12 w-12 rounded-lg bg-primary hover:bg-primary/90"
              disabled={!input.trim()}
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="lg:flex-1 flex flex-col gap-5">
        {/* Current Health Snapshot */}
        <div className="nasa-card rounded-lg p-5">
          <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
            Live Health Snapshot
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Heart Rate", value: vitals.heartRate.toFixed(0), unit: "BPM", color: "text-primary" },
              { label: "SpO2", value: vitals.oxygenSaturation.toFixed(1), unit: "%", color: "text-success" },
              { label: "Stress", value: vitals.stressLevel.toFixed(1), unit: "/10", color: "text-warning" },
              { label: "Sleep Score", value: vitals.sleepQuality.toFixed(1), unit: "/10", color: "text-accent" },
            ].map((item) => (
              <div key={item.label} className="text-center p-3 rounded-lg bg-secondary/50 border border-border">
                <p className={cn("text-2xl font-bold tabular-nums", item.color)}>
                  {item.value}
                  <span className="text-xs text-muted-foreground ml-1">{item.unit}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="nasa-card rounded-lg p-5 flex-1">
          <h3 className="text-sm font-bold text-foreground mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.label)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-transparent hover:border-primary hover:bg-primary/5 text-muted-foreground hover:text-primary transition-colors text-left group"
                >
                  <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">{action.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
