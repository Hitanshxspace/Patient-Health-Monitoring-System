"use client"

import { BarChart3, CheckCircle2, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const comparisonData = [
  { vital: "Body Temperature", commercial: "98.6°F", device: "98.4°F", variance: "-0.2°F" },
  { vital: "SpO2", commercial: "98%", device: "97%", variance: "-1%" },
  { vital: "Heart Rate", commercial: "72 bpm", device: "73 bpm", variance: "+1 bpm" },
]

const achievements = [
  {
    metric: "96%",
    label: "Measurement Accuracy",
    description: "Compared to commercial medical devices",
  },
  {
    metric: "100%",
    label: "Data Transmission Success",
    description: "Over 100 test measurements",
  },
  {
    metric: "60s",
    label: "Measurement Time",
    description: "All vitals measured simultaneously",
  },
  {
    metric: "<₹4999",
    label: "Total Component Cost",
    description: "Compared to $300+ commercial devices",
  },
]

export function ResultsSection() {
  return (
    <section id="results" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <BarChart3 className="w-4 h-4" />
            <span>Performance Data</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Results & Achievements
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            The Patient Health Monitoring Booth successfully achieved all primary objectives
            with exceptional accuracy and reliability in testing.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement) => (
            <Card key={achievement.label} className="text-center group hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <div className="text-4xl md:text-5xl font-bold text-primary group-hover:scale-105 transition-transform">
                  {achievement.metric}
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold text-foreground mb-1">{achievement.label}</h3>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Performance Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Vital Sign</TableHead>
                      <TableHead className="font-semibold">Commercial Device</TableHead>
                      <TableHead className="font-semibold">Our Device</TableHead>
                      <TableHead className="font-semibold">Variance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparisonData.map((row) => (
                      <TableRow key={row.vital}>
                        <TableCell className="font-medium">{row.vital}</TableCell>
                        <TableCell>{row.commercial}</TableCell>
                        <TableCell>{row.device}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-1 text-accent font-medium">
                            <CheckCircle2 className="w-4 h-4" />
                            {row.variance}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                The system achieved 100% successful transmission to both the local web server
                and Google Sheets during testing, with no data corruption or loss observed.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
