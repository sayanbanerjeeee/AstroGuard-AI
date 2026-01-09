// Generate realistic astronaut health data

export interface VitalSign {
  timestamp: Date
  heartRate: number
  oxygenSaturation: number
  stressLevel: number
  sleepQuality: number
  systolicBP: number
  diastolicBP: number
}

export interface Alert {
  id: string
  type: "info" | "warning" | "critical"
  title: string
  message: string
  timestamp: Date
  recommendation: string
  acknowledged: boolean
}

export interface HealthMetrics {
  physical: number
  mental: number
  sleep: number
  oxygen: number
  performance: number
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  healthContext?: string
}

// Generate random value with natural variation
function generateValue(base: number, variance: number, min: number, max: number): number {
  const value = base + (Math.random() - 0.5) * variance
  return Math.max(min, Math.min(max, Math.round(value * 10) / 10))
}

// Generate 24 hours of historical data
export function generateHistoricalData(hours = 24): VitalSign[] {
  const data: VitalSign[] = []
  const now = new Date()

  let heartRate = 72
  let stressLevel = 3
  let sleepQuality = 7

  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000)
    const hour = timestamp.getHours()

    // Simulate natural circadian rhythm
    const isSleepTime = hour >= 22 || hour <= 6
    const isActiveTime = hour >= 9 && hour <= 18

    if (isSleepTime) {
      heartRate = generateValue(58, 8, 50, 70)
      stressLevel = generateValue(2, 2, 1, 4)
      sleepQuality = generateValue(8, 2, 6, 10)
    } else if (isActiveTime) {
      heartRate = generateValue(78, 15, 60, 100)
      stressLevel = generateValue(4, 3, 1, 8)
      sleepQuality = generateValue(6, 2, 4, 8)
    } else {
      heartRate = generateValue(68, 10, 55, 85)
      stressLevel = generateValue(3, 2, 1, 6)
      sleepQuality = generateValue(7, 2, 5, 9)
    }

    data.push({
      timestamp,
      heartRate,
      oxygenSaturation: generateValue(98, 3, 95, 100),
      stressLevel,
      sleepQuality,
      systolicBP: generateValue(118, 15, 100, 140),
      diastolicBP: generateValue(76, 10, 65, 90),
    })
  }

  return data
}

// Generate current vitals with slight variation from last value
export function generateCurrentVitals(lastVitals?: VitalSign): VitalSign {
  const base = lastVitals || {
    heartRate: 72,
    oxygenSaturation: 98,
    stressLevel: 3,
    sleepQuality: 7,
    systolicBP: 118,
    diastolicBP: 76,
  }

  return {
    timestamp: new Date(),
    heartRate: generateValue(base.heartRate, 5, 55, 110),
    oxygenSaturation: generateValue(base.oxygenSaturation, 2, 94, 100),
    stressLevel: generateValue(base.stressLevel, 1, 1, 10),
    sleepQuality: generateValue(base.sleepQuality, 0.5, 1, 10),
    systolicBP: generateValue(base.systolicBP, 5, 100, 145),
    diastolicBP: generateValue(base.diastolicBP, 3, 60, 95),
  }
}

// Generate random alerts
const alertTemplates = {
  info: [
    {
      title: "Hydration Reminder",
      message: "Time for your scheduled water intake",
      recommendation: "Drink 250ml of water to maintain optimal hydration levels.",
    },
    {
      title: "Exercise Complete",
      message: "Morning workout session completed successfully",
      recommendation: "Great job! Rest for 15 minutes before resuming tasks.",
    },
    {
      title: "Sleep Cycle Update",
      message: "Sleep patterns are within normal range",
      recommendation: "Continue current sleep schedule for optimal performance.",
    },
  ],
  warning: [
    {
      title: "Elevated Heart Rate",
      message: "Heart rate above normal resting range",
      recommendation: "Consider taking a 5-minute break with deep breathing exercises.",
    },
    {
      title: "Stress Level Rising",
      message: "Stress indicators showing upward trend",
      recommendation: "Try the guided meditation in the AI Assistant for stress relief.",
    },
    {
      title: "Sleep Quality Decline",
      message: "Sleep efficiency dropped below 80%",
      recommendation: "Review sleep hygiene practices and consider earlier bedtime.",
    },
  ],
  critical: [
    {
      title: "Oxygen Level Alert",
      message: "SpO2 dropped below 95% threshold",
      recommendation: "Check breathing, verify suit integrity, contact Mission Control if persists.",
    },
    {
      title: "Critical Stress Level",
      message: "Stress indicators at concerning levels",
      recommendation: "Stop current activity immediately. Begin emergency calm protocol.",
    },
    {
      title: "Heart Rate Anomaly",
      message: "Irregular heart rate pattern detected",
      recommendation: "Lie down, remain calm, and wait for medical assessment.",
    },
  ],
}

export function generateAlert(): Alert | null {
  // 5% chance of generating an alert
  if (Math.random() > 0.05) return null

  const types: ("info" | "warning" | "critical")[] = ["info", "warning", "critical"]
  const weights = [0.6, 0.3, 0.1] // 60% info, 30% warning, 10% critical

  let random = Math.random()
  let type: "info" | "warning" | "critical" = "info"

  for (let i = 0; i < types.length; i++) {
    if (random < weights[i]) {
      type = types[i]
      break
    }
    random -= weights[i]
  }

  const templates = alertTemplates[type]
  const template = templates[Math.floor(Math.random() * templates.length)]

  return {
    id: Math.random().toString(36).substr(2, 9),
    type,
    title: template.title,
    message: template.message,
    timestamp: new Date(),
    recommendation: template.recommendation,
    acknowledged: false,
  }
}

// Generate health metrics for radar chart
export function generateHealthMetrics(): HealthMetrics {
  return {
    physical: generateValue(82, 15, 60, 100),
    mental: generateValue(78, 18, 55, 100),
    sleep: generateValue(75, 20, 50, 100),
    oxygen: generateValue(95, 5, 85, 100),
    performance: generateValue(80, 15, 60, 100),
  }
}

// Get status color based on value and type
export function getStatusColor(
  value: number,
  type: "heartRate" | "oxygen" | "stress" | "sleep" | "bp",
): "success" | "warning" | "critical" {
  switch (type) {
    case "heartRate":
      if (value >= 60 && value <= 85) return "success"
      if (value >= 50 && value <= 100) return "warning"
      return "critical"
    case "oxygen":
      if (value >= 97) return "success"
      if (value >= 95) return "warning"
      return "critical"
    case "stress":
      if (value <= 4) return "success"
      if (value <= 7) return "warning"
      return "critical"
    case "sleep":
      if (value >= 7) return "success"
      if (value >= 5) return "warning"
      return "critical"
    case "bp":
      if (value >= 90 && value <= 130) return "success"
      if (value >= 85 && value <= 140) return "warning"
      return "critical"
    default:
      return "success"
  }
}

// AI chat responses based on context
export function generateAIResponse(message: string, vitals: VitalSign): string {
  const lowerMessage = message.toLowerCase()

  const responses: Record<string, string[]> = {
    stress: [
      `Based on your current stress level of ${vitals.stressLevel.toFixed(1)}/10, I recommend a brief mindfulness exercise. Try the 4-7-8 breathing technique: inhale for 4 seconds, hold for 7, exhale for 8. This activates your parasympathetic nervous system.`,
      `I notice your stress indicators are at ${vitals.stressLevel.toFixed(1)}/10. Consider taking a short break. Looking at Earth through the observation window has been shown to reduce cortisol levels in astronauts.`,
    ],
    sleep: [
      `Your sleep quality score is currently ${vitals.sleepQuality.toFixed(1)}/10. For optimal recovery, I recommend maintaining a consistent sleep schedule aligned with your circadian lighting protocol.`,
      `With a sleep quality of ${vitals.sleepQuality.toFixed(1)}/10, I suggest reducing screen exposure 2 hours before rest period and using the amber light mode on your devices.`,
    ],
    heart: [
      `Your heart rate is ${vitals.heartRate.toFixed(0)} BPM, which is ${vitals.heartRate < 80 ? "within optimal range" : "slightly elevated"}. ${vitals.heartRate >= 80 ? "Consider some light stretching to help regulate your cardiovascular system." : "Great job maintaining cardiovascular health!"}`,
    ],
    oxygen: [
      `Your oxygen saturation is at ${vitals.oxygenSaturation.toFixed(1)}%, which is ${vitals.oxygenSaturation >= 97 ? "excellent" : "within acceptable range"}. Continue monitoring and maintain proper breathing patterns during EVA preparations.`,
    ],
    exercise: [
      `Based on your current vitals (HR: ${vitals.heartRate.toFixed(0)} BPM, Stress: ${vitals.stressLevel.toFixed(1)}/10), I recommend a moderate-intensity workout. The ARED resistance training followed by 30 minutes of cycling would be optimal for bone density maintenance.`,
    ],
    meditation: [
      `I'd be happy to guide you through a meditation. Find a comfortable position and close your eyes. Focus on the rhythm of your breathing. Your current heart rate of ${vitals.heartRate.toFixed(0)} BPM will serve as our baseline. Let's begin with 5 slow, deep breaths...`,
    ],
    default: [
      `I'm here to support your well-being throughout the mission. Your current vitals show: Heart Rate ${vitals.heartRate.toFixed(0)} BPM, SpO2 ${vitals.oxygenSaturation.toFixed(1)}%, Stress ${vitals.stressLevel.toFixed(1)}/10. How can I help you optimize your health today?`,
      `As your AI health companion, I can help with stress management, sleep optimization, exercise routines, and nutrition guidance. What would you like to focus on?`,
    ],
  }

  // Find matching category
  for (const [key, values] of Object.entries(responses)) {
    if (key !== "default" && lowerMessage.includes(key)) {
      return values[Math.floor(Math.random() * values.length)]
    }
  }

  return responses.default[Math.floor(Math.random() * responses.default.length)]
}

// Generate achievement badges
export type BadgeLevel = "bronze" | "silver" | "gold" | "platinum"

export interface Achievement {
  id: string
  title: string
  description: string
  level: BadgeLevel
  progress: number
  maxProgress: number
  unlocked: boolean
}

export interface ISSPosition {
  latitude: number
  longitude: number
  altitude: number
  velocity: number
  visibility: "daylight" | "eclipse"
  nextSunrise: Date
  orbitNumber: number
}

export interface EnvironmentalData {
  cabinPressure: number // kPa
  cabinTemp: number // Celsius
  humidity: number // %
  co2Level: number // ppm
  o2Level: number // %
  radiationLevel: number // mSv/day
  noiseLevel: number // dB
}

export interface PredictiveAlert {
  id: string
  type: "fatigue" | "dehydration" | "stress" | "circadian"
  probability: number
  timeToEvent: number // hours
  recommendation: string
  preventable: boolean
}

export interface MissionEvent {
  id: string
  type: "eva" | "exercise" | "meal" | "sleep" | "research" | "comm"
  title: string
  startTime: Date
  duration: number // minutes
  status: "upcoming" | "in-progress" | "completed"
}

export interface CrewMember {
  id: string
  name: string
  role: string
  avatar: string
  status: "nominal" | "attention" | "alert"
  vitals: {
    heartRate: number
    oxygen: number
    stress: number
  }
}

// Generate ISS position data (simulated orbital mechanics)
export function generateISSPosition(): ISSPosition {
  const now = new Date()
  const orbitalPeriod = 92.65 // minutes
  const minutesSinceEpoch = now.getTime() / 60000
  const orbitsCompleted = minutesSinceEpoch / orbitalPeriod
  const orbitFraction = orbitsCompleted % 1

  // ISS orbital inclination is 51.6 degrees
  const inclination = 51.6
  const latitude = inclination * Math.sin(orbitFraction * 2 * Math.PI)
  const longitude = ((orbitFraction * 360 - 180 + minutesSinceEpoch / 4) % 360) - 180

  return {
    latitude: Math.round(latitude * 100) / 100,
    longitude: Math.round(longitude * 100) / 100,
    altitude: generateValue(408, 5, 400, 420),
    velocity: generateValue(27600, 50, 27500, 27700),
    visibility: Math.sin(orbitFraction * 2 * Math.PI) > 0 ? "daylight" : "eclipse",
    nextSunrise: new Date(now.getTime() + (0.5 - (orbitFraction % 0.5)) * orbitalPeriod * 60000),
    orbitNumber: Math.floor(orbitsCompleted) + 1,
  }
}

// Generate environmental data
export function generateEnvironmentalData(): EnvironmentalData {
  return {
    cabinPressure: generateValue(101.3, 2, 99, 103),
    cabinTemp: generateValue(22, 2, 20, 24),
    humidity: generateValue(45, 10, 35, 55),
    co2Level: generateValue(3500, 500, 2500, 5000),
    o2Level: generateValue(21, 1, 19.5, 22),
    radiationLevel: generateValue(0.5, 0.2, 0.3, 1.0),
    noiseLevel: generateValue(62, 8, 55, 72),
  }
}

// Generate predictive health alerts using "AI"
export function generatePredictiveAlerts(vitals: VitalSign): PredictiveAlert[] {
  const alerts: PredictiveAlert[] = []

  // Fatigue prediction based on sleep quality and stress
  if (vitals.sleepQuality < 6 || vitals.stressLevel > 6) {
    alerts.push({
      id: "pred-fatigue",
      type: "fatigue",
      probability: Math.min(95, 50 + (7 - vitals.sleepQuality) * 10 + vitals.stressLevel * 3),
      timeToEvent: Math.max(2, 8 - vitals.stressLevel),
      recommendation: "Schedule a 20-minute power nap during the next rest period",
      preventable: true,
    })
  }

  // Dehydration prediction (random simulation)
  if (Math.random() > 0.7) {
    alerts.push({
      id: "pred-dehydration",
      type: "dehydration",
      probability: generateValue(65, 20, 40, 85),
      timeToEvent: generateValue(4, 2, 2, 8),
      recommendation: "Increase water intake by 500ml over the next 2 hours",
      preventable: true,
    })
  }

  // Circadian disruption
  const hour = new Date().getHours()
  if (hour >= 22 || hour <= 4) {
    alerts.push({
      id: "pred-circadian",
      type: "circadian",
      probability: generateValue(45, 15, 30, 60),
      timeToEvent: generateValue(12, 4, 8, 24),
      recommendation: "Maintain blue light exposure during scheduled wake hours",
      preventable: true,
    })
  }

  return alerts
}

// Generate mission timeline
export function generateMissionTimeline(): MissionEvent[] {
  const now = new Date()
  const events: MissionEvent[] = []

  const eventTemplates = [
    { type: "exercise" as const, title: "ARED Resistance Training", duration: 90 },
    { type: "meal" as const, title: "Scheduled Meal Period", duration: 60 },
    { type: "research" as const, title: "Microgravity Experiment", duration: 120 },
    { type: "comm" as const, title: "Mission Control Conference", duration: 30 },
    { type: "sleep" as const, title: "Sleep Period", duration: 480 },
    { type: "eva" as const, title: "EVA Preparation", duration: 180 },
  ]

  for (let i = 0; i < 8; i++) {
    const template = eventTemplates[i % eventTemplates.length]
    const startTime = new Date(now.getTime() + (i - 2) * 3 * 60 * 60 * 1000)
    const endTime = new Date(startTime.getTime() + template.duration * 60 * 1000)

    let status: "upcoming" | "in-progress" | "completed" = "upcoming"
    if (endTime < now) status = "completed"
    else if (startTime <= now) status = "in-progress"

    events.push({
      id: `event-${i}`,
      ...template,
      startTime,
      status,
    })
  }

  return events
}

// Generate crew data
export function generateCrewData(): CrewMember[] {
  return [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      role: "Mission Specialist",
      avatar: "SC",
      status: "nominal",
      vitals: { heartRate: 72, oxygen: 98, stress: 3 },
    },
    {
      id: "2",
      name: "Cmdr. James Wilson",
      role: "Commander",
      avatar: "JW",
      status: "nominal",
      vitals: { heartRate: 68, oxygen: 99, stress: 2 },
    },
    {
      id: "3",
      name: "Dr. Elena Rodriguez",
      role: "Flight Engineer",
      avatar: "ER",
      status: "attention",
      vitals: { heartRate: 85, oxygen: 97, stress: 5 },
    },
    {
      id: "4",
      name: "Dr. Yuki Tanaka",
      role: "Science Officer",
      avatar: "YT",
      status: "nominal",
      vitals: { heartRate: 70, oxygen: 98, stress: 3 },
    },
  ]
}
