"use client"

import { Calendar, Download, Mail, FileText, TrendingUp, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { cn } from "@/lib/utils"

type ReportPeriod = "daily" | "weekly" | "monthly"

interface ReportSummary {
  period: string
  overallScore: number
  highlights: string[]
  improvements: string[]
}

const mockReports: Record<ReportPeriod, ReportSummary> = {
  daily: {
    period: "January 10, 2026",
    overallScore: 87,
    highlights: [
      "Heart rate remained stable throughout the day",
      "Completed all scheduled exercises",
      "Sleep quality improved by 8% from yesterday",
    ],
    improvements: ["Afternoon stress levels were elevated", "Hydration could be improved"],
  },
  weekly: {
    period: "January 4-10, 2026",
    overallScore: 84,
    highlights: [
      "Average sleep quality: 7.8/10",
      "5 out of 7 days with optimal heart rate",
      "Stress management improved by 12%",
    ],
    improvements: ["Two days with elevated stress levels", "Weekend sleep schedule inconsistency"],
  },
  monthly: {
    period: "December 2025",
    overallScore: 82,
    highlights: [
      "Overall health score improved 5% from November",
      "Zero critical health alerts",
      "Consistent exercise routine maintained",
    ],
    improvements: ["Sleep quality fluctuated mid-month", "Stress levels higher during EVA preparations"],
  },
}

export function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState<ReportPeriod>("weekly")
  const report = mockReports[selectedPeriod]

  return (
    <div className="space-y-6">
      {/* Report Period Selection */}
      <div className="nasa-card rounded-lg p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Health Reports</h3>
            <p className="text-xs text-muted-foreground mt-1">Generate and download comprehensive health summaries</p>
          </div>
          <div className="flex items-center gap-2">
            {(["daily", "weekly", "monthly"] as ReportPeriod[]).map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPeriod(period)}
                className={cn(
                  selectedPeriod === period
                    ? "bg-primary text-white"
                    : "border-border text-muted-foreground hover:bg-secondary",
                )}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Report Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Report Card */}
        <div className="lg:col-span-2 nasa-card rounded-lg p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">{report.period}</span>
              </div>
              <h2 className="text-xl font-bold text-foreground">
                {selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)} Health Report
              </h2>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">{report.overallScore}</div>
              <div className="text-xs text-muted-foreground">Overall Score</div>
            </div>
          </div>

          {/* Highlights */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-success" />
              Highlights
            </h4>
            <ul className="space-y-2">
              {report.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-success mt-2 shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Areas for Improvement */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-warning" />
              Areas for Improvement
            </h4>
            <ul className="space-y-2">
              {report.improvements.map((improvement, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning mt-2 shrink-0" />
                  {improvement}
                </li>
              ))}
            </ul>
          </div>

          {/* Export Actions */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline" className="border-border hover:bg-secondary bg-transparent">
              <FileText className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" className="border-border hover:bg-secondary bg-transparent">
              <Mail className="w-4 h-4 mr-2" />
              Email Report
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="nasa-card rounded-lg p-4">
            <h4 className="text-sm font-semibold text-foreground mb-3">Quick Stats</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Avg Heart Rate</span>
                <span className="text-sm font-semibold text-foreground">72 BPM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Avg Sleep Score</span>
                <span className="text-sm font-semibold text-foreground">7.8/10</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Avg Stress</span>
                <span className="text-sm font-semibold text-foreground">3.2/10</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Avg SpO2</span>
                <span className="text-sm font-semibold text-foreground">98.2%</span>
              </div>
            </div>
          </div>

          <div className="nasa-card rounded-lg p-4">
            <h4 className="text-sm font-semibold text-foreground mb-3">Report History</h4>
            <div className="space-y-2">
              {["Jan 3", "Dec 27", "Dec 20", "Dec 13"].map((date) => (
                <button
                  key={date}
                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-secondary transition-colors text-left"
                >
                  <span className="text-xs text-muted-foreground">{date}, 2025</span>
                  <Download className="w-3 h-3 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
