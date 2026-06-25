import { BookOpen, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const references = [
  {
    title: "ESP8266 Technical Reference Manual",
    source: "Espressif Systems",
    description: "Official documentation for the ESP8266 Wi-Fi microcontroller",
  },
  {
    title: "MAX30100 Pulse Oximeter and Heart-Rate Sensor Data Sheet",
    source: "Maxim Integrated",
    description: "Technical specifications for SpO2 and heart rate measurement",
  },
  {
    title: "DS18B20 Programmable Resolution 1-Wire Digital Thermometer Data Sheet",
    source: "Maxim Integrated",
    description: "Documentation for digital temperature sensing",
  },
  {
    title: "DHT11 Temperature and Humidity Sensor Documentation",
    source: "ASAIR",
    description: "Specifications for ambient environment monitoring",
  },
  {
    title: "Google Sheets API Documentation",
    source: "Google Developers",
    description: "API reference for cloud data logging integration",
  },
  {
    title: "Arduino and ESP8266 Programming Resources",
    source: "Arduino Community",
    description: "Community resources and programming guides",
  },
]

export function ReferencesSection() {
  return (
    <section id="references" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            <span>Documentation</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            References
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Key resources and documentation used during the development of this project.
          </p>
        </div>

        {/* References List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {references.map((reference, index) => (
            <Card key={reference.title} className="group hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 text-sm font-semibold text-muted-foreground">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                      {reference.title}
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-primary font-medium mt-1">{reference.source}</p>
                    <p className="text-sm text-muted-foreground mt-1">{reference.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
