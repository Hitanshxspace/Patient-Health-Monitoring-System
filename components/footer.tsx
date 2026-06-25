import { Activity, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">Patient Health Monitoring Booth</span>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-md">
              An IoT-based solution for automated vital sign measurement and data logging,
              achieving 96% accuracy compared to commercial medical devices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#home" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Home
            </a>
            <a href="#objectives" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Objectives
            </a>
            <a href="#components" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Components
            </a>
            <a href="#results" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Results
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Hitansh Kumar Sharma. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> for healthcare innovation
          </p>
        </div>
      </div>
    </footer>
  )
}
