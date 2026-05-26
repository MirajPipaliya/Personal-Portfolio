import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

import profile from '../assets/profile.jpeg'

import {
  FaGithub,
  FaLinkedin,
  FaInstagram
} from 'react-icons/fa'

const roles = ['Frontend Developer', 'B.sc (AI & DS) Student', 'React Developer', 'Creative Coder']

const Hero = () => {
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(150)

  useEffect(() => {
    const handleType = () => {
      const fullText = roles[currentRoleIdx]
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1))
        setTypingSpeed(100)
        if (currentText === fullText) {
          setTypingSpeed(2000) // pause at full word
          setIsDeleting(true)
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1))
        setTypingSpeed(50)
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentRoleIdx((prev) => (prev + 1) % roles.length)
          setTypingSpeed(500) // pause before next word
        }
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentRoleIdx, typingSpeed])

  const handleScrollToProjects = (e) => {
    e.preventDefault()
    const element = document.getElementById('projects')
    if (element) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (

    <section id="home" className="min-h-0 lg:min-h-[90vh] py-12 lg:py-20 flex items-center">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center lg:text-left order-2 lg:order-1"
        >

          <p className="text-cyan-400 text-lg mb-4">
            Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Miraj Pipaliya
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-zinc-400 mt-4 h-[36px] sm:h-[40px] md:h-[48px] flex items-center justify-center lg:justify-start">
            <span className="text-cyan-400 font-semibold border-r-2 border-cyan-400 pr-1 animate-pulse min-h-[1.2em] inline-block">
              {currentText}
            </span>
          </h2>

          <p className="text-zinc-400 mt-6 text-base sm:text-lg leading-8 max-w-2xl mx-auto lg:mx-0">

            I build responsive and modern web applications
            using React, Tailwind CSS, and JavaScript.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="bg-cyan-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 duration-300"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black duration-300"
            >
              Download CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-6 mt-10 text-3xl text-zinc-400">

            <a
              href="https://github.com/MirajPipaliya"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/miraj-pipaliya-3a2ba334a"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/miraj_775?igsh=a2F6dHlxM2M1eWc2"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaInstagram />
            </a>

          </div>

        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center order-1 lg:order-2"
        >

          <div className="w-[160px] h-[160px] sm:w-[220px] sm:h-[220px] md:w-[280px] md:h-[280px] lg:w-[350px] lg:h-[350px] xl:w-[400px] xl:h-[400px] rounded-full overflow-hidden border-4 border-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.3)]">

            <img
              src={profile}
              alt="profile"
              className="w-full h-full object-cover"
            />

          </div>

        </motion.div>

      </div>

    </section>

  )
}

export default Hero