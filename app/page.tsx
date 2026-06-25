import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { ObjectivesSection } from "@/components/sections/objectives"
import { ComponentsSection } from "@/components/sections/components"
import { GallerySection } from "@/components/sections/gallery"
import { ResultsSection } from "@/components/sections/results"
import { DiscussionSection } from "@/components/sections/discussion"
import { ReferencesSection } from "@/components/sections/references"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import { OfflineIndicator } from "@/components/offline-indicator"
import { CursorFollower } from "@/components/cursor-follower"
import { FloatingParticles } from "@/components/floating-particles"

export default function HomePage() {
  return (
    <>
      <CursorFollower />
      <FloatingParticles />
      <Navigation />
      <main>
        <HeroSection />
        <ObjectivesSection />
        <ComponentsSection />
        <GallerySection />
        <ResultsSection />
        <DiscussionSection />
        <ReferencesSection />
        <ContactSection />
      </main>
      <Footer />
      <OfflineIndicator />
    </>
  )
}
