import { Target, Thermometer, Heart, Activity, Cloud, CheckCircle2, Wifi, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const objectives = [
  {
    icon: Thermometer,
    title: "Multi-Vital Measurement",
    description: "Body temperature, SpO2, heart rate, blood pressure, and room temperature",
  },
  {
    icon: Cloud,
    title: "Automated Cloud Logging",
    description: "Real-time data transmission to web server and Google Sheets",
  },
  {
    icon: Target,
    title: "Clinical-Grade Accuracy",
    description: "96% accuracy compared to commercial medical devices",
  },
  {
    icon: Users,
    title: "User-Friendly Interface",
    description: "Suitable for both medical professionals and patients",
  },
]

const advantages = [
  "Reduces workload for healthcare staff",
  "Minimizes measurement errors",
  "Provides digital records for tracking",
  "Enables remote monitoring capabilities",
]

export function ObjectivesSection() {
  return (
    <section id="objectives" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Target className="w-4 h-4" />
            <span>Project Goals</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Objectives & Introduction
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            In healthcare settings, frequent monitoring of patient vital signs is critical for 
            early detection of health deterioration. This project addresses these challenges 
            by developing an automated health monitoring booth.
          </p>
        </div>

        {/* Objectives Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {objectives.map((objective) => (
            <Card key={objective.title} className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <objective.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{objective.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{objective.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advantages */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Key Advantages
              </h3>
              <p className="text-muted-foreground mb-6">
                The booth provides several advantages over traditional manual measurement methods:
              </p>
              <ul className="space-y-4">
                {advantages.map((advantage) => (
                  <li key={advantage} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground">{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto bg-card rounded-2xl shadow-lg border border-border p-8 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Wifi className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">IoT Connected</h4>
                <p className="text-center text-muted-foreground text-sm">
                  Real-time data sync to cloud storage and web dashboard
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span>72 bpm</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Activity className="w-4 h-4 text-primary" />
                    <span>98%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
