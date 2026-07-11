import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Dashboard } from '@/components/dashboard'
import { Projects } from '@/components/projects'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Dashboard />
      <Projects />
      <Contact />
    </main>
  )
}
