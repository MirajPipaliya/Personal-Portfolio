import React from 'react'

import Hero from '../Components/Hero'
import AboutSection from '../Components/AboutSection'
import Skills from '../Components/Skills'
import ProjectsSection from '../Components/ProjectsSection'
import ContactSection from '../Components/ContactSection'

const Home = () => {
  return (
    <>
    
      <Hero />
      <AboutSection />
      <Skills/>
      <ProjectsSection />
      <ContactSection />
    </>
  )
}

export default Home