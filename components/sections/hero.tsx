"use client"

import { Activity, Heart, Thermometer, Droplets, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "96%", label: "Accuracy Rate" },
  { value: "60s", label: "Measurement Time" },
  { value: "₹4999", label: "Component Cost" },
  { value: "100%", label: "Data Success Rate" },
]

const vitals = [
  { icon: Heart, label: "Heart Rate", color: "text-red-500" },
  { icon: Droplets, label: "SpO2 Level", color: "text-primary" },
  { icon: Thermometer, label: "Temperature", color: "text-accent" },
  { icon: Activity, label: "Blood Pressure", color: "text-chart-4" },
]

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float-medium" />
        <div className="absolute top-1/2 left-1/4 w-60 h-60 bg-primary/5 rounded-full blur-3xl animate-float-fast" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <Activity className="w-4 h-4" />
            <span>IoT Healthcare Innovation</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            Patient Health
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Monitoring Booth
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
            An IoT-based solution for automated vital sign measurement and data logging.
            Achieve clinical-grade accuracy with real-time cloud connectivity.
          </p>

          {/* Authors */}
          <p className="text-sm text-muted-foreground mb-8">
            Project by <span className="font-medium text-foreground">Hitansh Kumar Sharma</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="gap-2" asChild>
              <a href="#contact">
                Contact Us
              </a>
            </Button>
            <Button size="lg" className="gap-2" asChild>
              <a href="#objectives">
                Learn More
                <ChevronDown className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#results">View Results</a>
            </Button>
          </div>

          {/* Vital Signs Icons */}
          <div className="flex justify-center gap-6 mb-16">
            {vitals.map((vital) => (
              <div key={vital.label} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-xl bg-card shadow-md flex items-center justify-center border border-border">
                  <vital.icon className={`w-7 h-7 ${vital.color}`} />
                </div>
                <span className="text-xs text-muted-foreground">{vital.label}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-xl p-6 shadow-sm border border-border"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
