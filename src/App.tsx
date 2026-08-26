import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import ColorCustomizer from './components/ColorCustomizer'
import Hero from './components/Hero'
import PromoBanners from './components/PromoBanners'
import About from './components/About'
import Team from './components/Team'
import Gallery from './components/Gallery'
import GalleryExperience from './components/GalleryExperience'
import Services from './components/Services'
import BookingSection from './components/BookingSection'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useContent } from './context/ContentContext'

export type Mode = 'standard' | 'gallery'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<Mode>('standard')
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const { theme, setTheme } = useContent()

  return (
    <div className="grain min-h-screen bg-ink">
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      {!loading && (
        <>
          <Navbar mode={mode} setMode={setMode} onOpenCustomizer={() => setCustomizerOpen(true)} />
          <ColorCustomizer
            open={customizerOpen}
            onClose={() => setCustomizerOpen(false)}
            primary={theme.primary}
            secondary={theme.secondary}
            setPrimary={(primary) => setTheme({ ...theme, primary })}
            setSecondary={(secondary) => setTheme({ ...theme, secondary })}
            applyPreset={(p) => setTheme({ primary: p.primary, secondary: p.secondary })}
          />

          <Hero />

          <AnimatePresence mode="wait">
            {mode === 'standard' ? (
              <motion.main
                key="standard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <PromoBanners />
                <About />
                <Team />
                <Gallery />
                <Services />
                <BookingSection />
                <Pricing />
                <Testimonials />
                <Contact />
              </motion.main>
            ) : (
              <motion.main
                key="gallery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <GalleryExperience />
                <BookingSection />
                <Contact />
              </motion.main>
            )}
          </AnimatePresence>

          <Footer />
        </>
      )}
    </div>
  )
}
