import React from 'react'
import { motion } from 'framer-motion'

const ProjectCard = ({
  title,
  description,
  tech,
  image,
  github,
  live,
}) => {
  return (

    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-cyan-400 duration-300"
    >

      {/* Image */}
      <div className="overflow-hidden">

        <img
          className="w-full h-56 object-cover hover:scale-110 duration-500"
          src={image}
          alt={title}
        />

      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-2xl font-bold mb-4">
          {title}
        </h3>

        <p className="text-zinc-400 leading-7">
          {description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-3 mt-6">

          {
            tech.map((item, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-zinc-800 rounded-lg text-sm"
              >
                {item}
              </span>
            ))
          }

        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <a
            href={live}
            target="_blank"
            className="bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold hover:scale-105 duration-300"
          >
            Live Demo
          </a>

          <a
            href={github}
            target="_blank"
            className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-lg hover:bg-cyan-400 hover:text-black duration-300"
          >
            GitHub
          </a>

        </div>

      </div>

    </motion.div>

  )
}

export default ProjectCard