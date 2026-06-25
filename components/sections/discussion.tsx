import { Lightbulb, CheckCircle2, AlertCircle, Rocket, Clock, Zap, DollarSign, FileText } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const advantages = [
  {
    icon: Clock,
    title: "Time Efficiency",
    description: "Measures all vitals simultaneously in about 60 seconds (vs. 3-5 minutes manually)",
  },
  {
    icon: Zap,
    title: "Consistency",
    description: "Eliminates variability introduced by different healthcare personnel",
  },
  {
    icon: FileText,
    title: "Data Integration",
    description: "Automated logging reduces paperwork and transcription errors",
  },
  {
    icon: DollarSign,
    title: "Cost Effective",
    description: "Total component cost under ₹4999 (compared to ₹19999+ for commercial devices)",
  },
]

const limitations = [
  "Requires stable Wi-Fi connection for full functionality",
  "Not suitable for critical care where medical-grade accuracy is required",
  "Initial calibration required for optimal performance with individual sensors",
]

const futureImprovements = [
  "Integration with electronic health record (EHR) systems",
  "Mobile app for remote monitoring",
  "Additional sensors (respiratory rate, ECG)",
  "Battery backup for power outage situations",
]

export function DiscussionSection() {
  return (
    <section id="discussion" className="py-20 md:py-32 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Lightbulb className="w-4 h-4" />
            <span>Analysis & Insights</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Discussion & Conclusion
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            The achieved 96% accuracy demonstrates that this IoT-based solution can be a viable
            alternative to conventional medical measurement devices for routine vital sign monitoring.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {advantages.map((advantage) => (
            <Card key={advantage.title} className="group hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <advantage.icon className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">{advantage.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{advantage.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Limitations & Future */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Limitations */}
          <Card className="border-destructive/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="w-5 h-5" />
                Current Limitations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {limitations.map((limitation) => (
                  <li key={limitation} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 shrink-0" />
                    <span className="text-muted-foreground">{limitation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Future Improvements */}
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Rocket className="w-5 h-5" />
                Future Improvements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {futureImprovements.map((improvement) => (
                  <li key={improvement} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{improvement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Conclusion */}
        <div className="max-w-3xl mx-auto mt-16">
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-0">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-foreground mb-4">Conclusion</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Patient Health Monitoring Booth project successfully demonstrates that an affordable
                IoT-based system can accurately measure and record multiple vital signs with minimal user intervention.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This solution has significant potential to improve efficiency in clinics, nursing homes,
                and other healthcare settings where frequent vital sign monitoring is required but resources
                are limited. With further development and clinical validation, this system could become a
                valuable tool in the growing field of telemedicine and remote patient monitoring.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
