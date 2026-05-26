import React from 'react'

import todoImage from "../assets/fatburn.png";
import weatherImage from "../assets/resumeanalysis.png";
import movieImage from "../assets/portfolio.png";

import ProjectCard from './ProjectCard'
import SectionTitle from './SectionTitle'
import FadeIn from './FadeIn'
import Container from './Container'

const projects = [
  {
    title: 'Fatburn App',

    description:
      'A modern fitness and fat burn focused landing page built with responsive UI and smooth user experience.',
    tech: ['React', 'Tailwind', 'JavaScript'],

    image: todoImage,

    github:'https://github.com/MirajPipaliya/fatburn',

    live: 'https://fatburn775.netlify.app/',
  },

  {
    title: 'HR Resume Analysis System',

    description:
      'Built an HR tool that automates resume parsing and candidate screening against job descriptions.',

    tech: ['Python', 'Flask', 'MySQL'],

    image: weatherImage,

    github: 'http://github.com/MirajPipaliya/hr-resume-system-intern',

    live: 'https://hr-resume-system-intern.onrender.com/',
  },

  {
    title: 'Portfolio Website',

    description:
      'A personal portfolio website built using React, Tailwind CSS, Framer Motion, and responsive modern UI design.',

    tech: ['React', 'Tailwind', 'Framer Motion'],

    image: movieImage,

    github: 'https://github.com/MirajPipaliya/fatburn',

    live: '#',
  },
]

const ProjectsSection = () => {
  return (

    <FadeIn>
      <section id="projects" className="py-20">
        <Container>
      <SectionTitle title="Projects" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {
          projects.map((project, index) => (

            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
              image={project.image}
              github={project.github}
              live={project.live}
            />

          ))
        }

      </div>
        </Container>
    </section>
    </FadeIn>

  )
}

export default ProjectsSection