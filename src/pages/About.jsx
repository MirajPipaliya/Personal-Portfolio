import React from 'react'

import AboutSection from '../components/AboutSection'
import Skills from '../components/Skills'
import PageTransition from '../components/PageTransition'

const About = () => {
  return (
    <PageTransition>

      <AboutSection />
      <Skills />

    </PageTransition>
  )
}

export default About