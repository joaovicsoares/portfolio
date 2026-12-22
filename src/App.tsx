import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProcessSection } from './components/ProcessSection'
import { ProjectsSection } from './components/ProjectsSection'
import { StackSection } from './components/StackSection'

export function App() {
  return (
    <div className="relative min-h-screen text-[var(--color-ink-primary)]">
      <div aria-hidden="true" className="noise-overlay" />
      <Navbar />
      <main id="conteudo-principal">
        <HeroSection />
        <AboutSection />
        <StackSection />
        <ProjectsSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
