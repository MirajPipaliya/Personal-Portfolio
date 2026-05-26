import React from 'react'
import SectionTitle from './SectionTitle'
import FadeIn from './FadeIn'
import Container from './Container'
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaPython
} from 'react-icons/fa'
import {
  SiTailwindcss,
  SiFlask,
  SiMysql,
  SiJavascript
} from 'react-icons/si'

const techSkills = [
  { name: 'HTML5', Icon: FaHtml5, color: 'text-orange-500' },
  { name: 'CSS3', Icon: FaCss3Alt, color: 'text-blue-500' },
  { name: 'JavaScript', Icon: SiJavascript, color: 'text-yellow-400' },
  { name: 'React', Icon: FaReact, color: 'text-cyan-400' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: 'text-sky-400' },
  { name: 'Python', Icon: FaPython, color: 'text-yellow-500' },
  { name: 'Flask', Icon: SiFlask, color: 'text-white' },
  { name: 'MySQL', Icon: SiMysql, color: 'text-blue-400' },
  { name: 'Git', Icon: FaGitAlt, color: 'text-orange-600' },
  { name: 'GitHub', Icon: FaGithub, color: 'text-white' }
]

const AboutSection = () => {
  return (
   <FadeIn>

<section id="about" className="py-20">
    <Container>

      <SectionTitle
  title="About Me"
  subtitle="Frontend developer focused on building responsive and modern web applications with React and Tailwind CSS."
/>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

         <p className="text-zinc-400 leading-8 text-lg max-w-2xl">

            I am a frontend developer and B.sc(AI & DS) student
            passionate about building responsive and modern web
            applications using React and Tailwind CSS.

          </p>

          <p className="text-zinc-400 leading-8 text-lg max-w-2xl">

            Currently, I am improving my JavaScript, React,
            and frontend development skills by building projects
            and learning modern web technologies.

          </p>

        </div>

        {/* Right Side */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8">

          <div className="mb-6">
            <h3 className="text-cyan-400 text-lg mb-2 font-semibold">
              Education
            </h3>

            <p className="text-zinc-300">
              B.sc in AI & DS
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-cyan-400 text-lg mb-3 font-semibold">
              Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {techSkills.map((skill, index) => {
                const Icon = skill.Icon
                return (
                  <div
                    key={index}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-950/60 border border-zinc-800 rounded-full text-xs font-medium text-zinc-300 hover:border-cyan-400/50 hover:text-white duration-300 cursor-default"
                  >
                    <Icon className={`${skill.color} text-sm`} />
                    <span>{skill.name}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-cyan-400 text-lg mb-2 font-semibold">
              Goal
            </h3>

            <p className="text-zinc-300">
              Become a strong full stack web developer.
            </p>
          </div>

        </div>

      </div>
      </Container>

    </section>

</FadeIn>
  )
}

export default AboutSection