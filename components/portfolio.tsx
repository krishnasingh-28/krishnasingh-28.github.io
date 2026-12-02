'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Loader } from '@/components/loader'
import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero/hero'
import { About } from '@/components/sections/about'
import { Experience } from '@/components/sections/experience'
import { Skills } from '@/components/sections/skills'
import { Projects } from '@/components/sections/projects'
import { Architecture } from '@/components/sections/architecture'
import { TechStack } from '@/components/sections/tech-stack'
import { Certifications } from '@/components/sections/certifications'
import { GithubDashboard } from '@/components/sections/github-dashboard'
import { Contact } from '@/components/sections/contact'

export function Portfolio() {
  const [loaderMounted, setLoaderMounted] = useState(true)
  const [revealed, setRevealed] = useState(false)

  // <html data-loading> (set in the static HTML) hides and pauses the page and
  // locks scrolling until the loader hands over; see globals.css.
  useEffect(() => {
    if (revealed) document.documentElement.removeAttribute('data-loading')
  }, [revealed])

  const reveal = useCallback(() => setRevealed(true), [])
  const unmountLoader = useCallback(() => setLoaderMounted(false), [])

  return (
    <>
      {loaderMounted && <Loader onReveal={reveal} onComplete={unmountLoader} />}

      <Nav />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <Hero ready={revealed} />

        {/* Divider glow between hero and content */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-transparent to-background" />
        </div>

        <About />
        <Experience />
        <Skills />
        <Projects />
        <Architecture />
        <TechStack />
        <Certifications />
        <GithubDashboard />
        <Contact />
      </motion.main>
    </>
  )
}
