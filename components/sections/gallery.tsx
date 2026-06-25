"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"

const gallery = [
  {
    title: "Booth Prototype",
    description: "Complete IoT health monitoring booth setup with all sensors and display",
    image: "/booth-prototype.jpg",
    alt: "Patient Health Monitoring Booth Prototype"
  },
  {
    title: "Circuit Diagram",
    description: "Complete wiring schematic showing ESP8266, OLED display, and all sensor connections",
    image: "/circuit-diagram.png",
    alt: "IoT Health Monitoring Circuit Diagram"
  },
  {
    title: "Dashboard Interface",
    description: "Web-based interface showing booth status, current vitals tracker, and measurement history",
    image: "/dashboard-ui.png",
    alt: "Smart Health Monitoring Booth Dashboard Interface"
  },
]

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Project Gallery
          </h2>
          <p className="text-lg text-muted-foreground">
            Visual overview of the health monitoring booth, components, and real-time data system
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gallery.map((item) => (
            <Card key={item.title} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
              {/* Image Container */}
              <div className="relative h-64 md:h-72 overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Features Highlight */}
          <Card className="p-8 bg-card/50">
            <h3 className="text-xl font-semibold text-foreground mb-4">Hardware Integration</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>ESP8266 Microcontroller for IoT connectivity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>MAX30100 Pulse Oximeter for SpO2 & Heart Rate</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>DS18B20 Digital Temperature Sensor</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>DHT11 Humidity & Temperature Sensor</span>
              </li>
            </ul>
          </Card>

          {/* Performance Metrics */}
          <Card className="p-8 bg-card/50">
            <h3 className="text-xl font-semibold text-foreground mb-4">Performance Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Overall Accuracy</span>
                  <span className="text-lg font-bold text-primary">96%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{width: "96%"}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Data Success Rate</span>
                  <span className="text-lg font-bold text-accent">100%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full" style={{width: "100%"}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Measurement Speed</span>
                  <span className="text-lg font-bold text-chart-1">60 seconds</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
