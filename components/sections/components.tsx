import { Cpu, Heart, Thermometer, Droplets, Radio, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const components = [
  {
    icon: Cpu,
    name: "ESP8266",
    description: "Wi-Fi enabled microcontroller for processing sensor data and enabling IoT connectivity",
    features: ["Built-in Wi-Fi", "Low Power", "Arduino Compatible"],
    color: "from-blue-500/20 to-blue-600/20",
    iconColor: "text-blue-500",
  },
  {
    icon: Heart,
    name: "MAX30100",
    description: "Integrated pulse oximetry and heart-rate sensor module for SpO2 and heart rate measurement",
    features: ["SpO2 Detection", "Heart Rate", "LED Drivers"],
    color: "from-red-500/20 to-red-600/20",
    iconColor: "text-red-500",
  },
  {
    icon: Thermometer,
    name: "DS18B20",
    description: "Digital temperature sensor for accurate body temperature measurement",
    features: ["±0.5°C Accuracy", "Waterproof Probe", "1-Wire Protocol"],
    color: "from-orange-500/20 to-orange-600/20",
    iconColor: "text-orange-500",
  },
  {
    icon: Droplets,
    name: "DHT11",
    description: "Basic temperature and humidity sensor for ambient environment monitoring",
    features: ["Temp & Humidity", "Low Cost", "Simple Interface"],
    color: "from-teal-500/20 to-teal-600/20",
    iconColor: "text-teal-500",
  },
  {
    icon: Radio,
    name: "IR Sensor",
    description: "Used for proximity detection and booth occupancy sensing",
    features: ["Non-Contact", "Fast Response", "Low Power"],
    color: "from-purple-500/20 to-purple-600/20",
    iconColor: "text-purple-500",
  },
]

const workflow = [
  {
    step: 1,
    title: "Patient Interaction",
    description: "User places finger on MAX30100 sensor and positions correctly",
  },
  {
    step: 2,
    title: "Data Collection",
    description: "All sensors gather measurements for 30-60 seconds",
  },
  {
    step: 3,
    title: "Data Processing",
    description: "ESP8266 processes raw data and applies calibration",
  },
  {
    step: 4,
    title: "Data Transmission",
    description: "Processed data sent to web server and Google Sheets",
  },
]

export function ComponentsSection() {
  return (
    <section id="components" className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Cpu className="w-4 h-4" />
            <span>Hardware & Design</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            System Components
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            The Patient Health Monitoring Booth utilizes carefully selected sensors and 
            microcontrollers to achieve reliable vital sign measurements.
          </p>
        </div>

        {/* Components Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {components.map((component) => (
            <Card key={component.name} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${component.color}`} />
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${component.color} flex items-center justify-center shrink-0`}>
                    <component.icon className={`w-6 h-6 ${component.iconColor}`} />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{component.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {component.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {component.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Workflow */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            System Workflow
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            {workflow.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="bg-card rounded-xl p-6 border border-border h-full">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
