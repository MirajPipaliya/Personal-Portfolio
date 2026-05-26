import React from 'react'

import {
  FaGithub,
  FaLinkedin,
  FaInstagram
} from 'react-icons/fa'

const Footer = () => {
  return (

    <footer className="border-t border-zinc-800 mt-20">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Left */}
          <div>

            <h2 className="text-2xl font-bold text-cyan-400">
              Batman
            </h2>

            <p className="text-zinc-500 mt-3 max-w-md leading-7">

              Frontend developer focused on building
              responsive and modern web experiences.

            </p>

          </div>

          {/* Right */}
          <div className="flex gap-6 text-2xl text-zinc-400">

            <a
              href="https://github.com/MirajPipaliya"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/miraj-pipaliya-3a2ba334a"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://instagram.com/miraj_775"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaInstagram />
            </a>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-800 mt-10 pt-6 text-center text-zinc-500 text-sm">

          © 2026 Batman. All rights reserved.

        </div>

      </div>

    </footer>

  )
}

export default Footer