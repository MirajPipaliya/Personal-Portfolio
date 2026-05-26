import React, { useState } from 'react'
import SectionTitle from './SectionTitle'
import FadeIn from './FadeIn'
import Container from './Container'
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaCode,
  FaDatabase,
  FaTerminal
} from 'react-icons/fa'
import {
  SiTailwindcss,
  SiFlask,
  SiMysql,
  SiJavascript
} from 'react-icons/si'

const Skills = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: FaCode,
      skills: [
        { name: 'HTML5', Icon: FaHtml5, color: '#E34F26' },
        { name: 'CSS3', Icon: FaCss3Alt, color: '#1572B6' },
        { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
        { name: 'React', Icon: FaReact, color: '#61DAFB' },
        { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' }
      ]
    },
    {
      title: "Backend & Databases",
      icon: FaDatabase,
      skills: [
        { name: 'Python', Icon: FaPython, color: '#3776AB' },
        { name: 'Flask', Icon: SiFlask, color: '#FFFFFF' },
        { name: 'MySQL', Icon: SiMysql, color: '#4479A1' }
      ]
    },
    {
      title: "Tools & Systems",
      icon: FaTerminal,
      skills: [
        { name: 'Git', Icon: FaGitAlt, color: '#F05032' },
        { name: 'GitHub', Icon: FaGithub, color: '#FFFFFF' }
      ]
    }
  ]

  return (
    <FadeIn>
      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            title="Skills"
            subtitle="Technologies and tools I use to build modern frontend and full-stack applications."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            {skillCategories.map((category, catIdx) => {
              const CategoryIcon = category.icon
              return (
                <div
                  key={catIdx}
                  className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur-sm flex flex-col hover:border-zinc-700/60 transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-cyan-400 mb-6 border-b border-zinc-800 pb-3 flex items-center gap-3">
                    <CategoryIcon className="text-cyan-400/80" />
                    <span>{category.title}</span>
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 flex-grow">
                    {category.skills.map((skill, skillIdx) => {
                      const Icon = skill.Icon
                      const globalIdx = `${catIdx}-${skillIdx}`
                      const isHovered = hoveredIdx === globalIdx

                      return (
                        <div
                          key={skillIdx}
                          onMouseEnter={() => setHoveredIdx(globalIdx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className="flex flex-col items-center justify-center p-4 bg-zinc-950/40 border rounded-xl transition-all duration-300 cursor-pointer group"
                          style={{
                            borderColor: isHovered ? skill.color : 'rgba(39, 39, 42, 0.6)',
                            boxShadow: isHovered ? `0 0 20px ${skill.color}20` : 'none',
                          }}
                        >
                          <div
                            className="text-4xl mb-2 transition-transform duration-300 group-hover:scale-110"
                            style={{ color: skill.color }}
                          >
                            <Icon />
                          </div>
                          <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors duration-300">
                            {skill.name}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>
    </FadeIn>
  )
}

export default Skills