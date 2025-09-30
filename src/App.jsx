import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion';
import { Hero } from './sections/Hero'
import { Background } from './sections/Background'
import { Impact } from './sections/Impact'
import { Features } from './sections/Features'
import { Vision } from './sections/Vision'
import { Tradeoffs } from './sections/Tradeoffs'
import { Research } from './sections/Research'
import { Closing } from './sections/Closing'
import { Navbar } from './components/Navbar'
import { Divider } from './components/Divider'
import { CaseStudyProvider } from './context/CaseStudyContext'
import { caseStudy as edu } from './content/caseStudy.education'
import { caseStudy as pro } from './content/caseStudy.professional'

function PageContent() {
  return (
    <>
      <Navbar />
      <main>
        <div id="overview"><Hero /></div>
        <Divider />
        <div id="background"><Background /></div>
        <Divider />
        <div id="impact"><Impact /></div>
        <Divider />
        <div id="features"><Features /></div>
        <Divider />
        <div id="vision"><Vision /></div>
        <Divider />
        <div id="tradeoffs"><Tradeoffs /></div>
        <Divider />
        <div id="research"><Research /></div>
        <Divider />
        <div id="outcome"><Closing /></div>
      </main>
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash || '#/education'
    return hash.startsWith('#/') ? hash.slice(2) : 'education'
  })

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash || '#/education'
      setRoute(hash.startsWith('#/') ? hash.slice(2) : 'education')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const value = useMemo(() => (route === 'professional' ? pro : edu), [route])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-400/20 via-blue-500/15 to-purple-600/20 rounded-full blob"
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/15 via-pink-500/10 to-cyan-400/15 rounded-full blob"
          animate={{
            x: [0, -35, 0],
            y: [0, 25, 0],
            scale: [1, 0.9, 1],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
      </div>
      <CaseStudyProvider value={value}>
        <PageContent />
      </CaseStudyProvider>
    </div>
  )
}