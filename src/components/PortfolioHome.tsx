import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ConnectSection } from '../../components/index/connect-section'
import { HeroSection } from '../../components/index/hero-section'
import { ProjectsSection } from '../../components/index/projects-section'
import { WorkExperienceSection } from '../../components/index/work-experience-section'
import { StartBlogSection } from './StartBlogSection'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

export function PortfolioHome() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <motion.main
      className="space-y-24"
      variants={VARIANTS_CONTAINER}
      initial={false}
      animate={mounted ? 'visible' : 'hidden'}
    >
      <HeroSection />
      <ProjectsSection />
      <WorkExperienceSection />
      <StartBlogSection />
      <ConnectSection />
    </motion.main>
  )
}
