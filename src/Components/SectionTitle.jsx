import React from 'react'

const SectionTitle = ({ title, subtitle }) => {
  return (

    <div className="mb-14">

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">

        {title}

      </h2>

      {
        subtitle && (

          <p className="text-zinc-400 text-lg mt-5 max-w-2xl leading-8">

            {subtitle}

          </p>

        )
      }

      <div className="w-24 h-1 bg-cyan-400 rounded-full mt-6"></div>

    </div>

  )
}

export default SectionTitle