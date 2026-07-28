import { useState } from 'react'
import { useSmoothScroll } from './components/providers/SmoothScrollProvider'
import { Boot } from './components/sections/Boot'
import { Hero } from './components/sections/Hero'
import { Ticker } from './components/sections/Ticker'
import { Capabilities } from './components/sections/Capabilities'
import { ProjectRail } from './components/sections/ProjectRail'
import { Process } from './components/sections/Process'
import { Stack } from './components/sections/Stack'
import { Impact } from './components/sections/Impact'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/sections/Footer'
import { ProgressHairline } from './components/ui/ProgressHairline'
import { Navbar } from './components/ui/Navbar'

function App() {
  const [booted, setBooted] = useState(false)
  useSmoothScroll()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {!booted && <Boot onDone={() => setBooted(true)} />}

      <Navbar />
      <ProgressHairline />

      <main id="main">
        <Hero />
        <Ticker />
        <Capabilities />
        <ProjectRail />
        <Process />
        <Stack />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
