import React from 'react'
import SectionTitle from './SectionTitle'
import FadeIn from './FadeIn'
import Container from './Container'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

const ContactSection = () => {
  return (
    <FadeIn>
      <section
        id="contact"
        
  className="py-20"
>
       <Container>

      <SectionTitle title="Contact Me" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Left Side */}
        <div>

          <h3 className="text-3xl font-bold mb-6">
            Let's Work Together
          </h3>

          <p className="text-zinc-400 leading-8 text-lg max-w-2xl">
            I am currently learning frontend development and
            building projects using React and Tailwind CSS.
            Feel free to contact me for collaboration or opportunities.
          </p>

          <div className="mt-8 space-y-5">

            <a
              href="mailto:mirajpipaliya88@gmail.com"
              className="flex items-center gap-3 text-zinc-300 hover:text-cyan-400 duration-300 w-fit group"
            >
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl group-hover:border-cyan-400 duration-300">
                <FaEnvelope className="text-cyan-400 text-lg" />
              </div>
              <span className="text-lg">mirajpipaliya88@gmail.com</span>
            </a>

            <a
              href="https://github.com/MirajPipaliya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-zinc-300 hover:text-cyan-400 duration-300 w-fit group"
            >
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl group-hover:border-cyan-400 duration-300">
                <FaGithub className="text-cyan-400 text-lg" />
              </div>
              <span className="text-lg">github.com/MirajPipaliya</span>
            </a>

            <a
              href="https://linkedin.com/in/miraj-pipaliya-3a2ba334a"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-zinc-300 hover:text-cyan-400 duration-300 w-fit group"
            >
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl group-hover:border-cyan-400 duration-300">
                <FaLinkedin className="text-cyan-400 text-lg" />
              </div>
              <span className="text-lg">linkedin.com/in/miraj-pipaliya-3a2ba334a</span>
            </a>

          </div>

        </div>

        {/* Right Side */}
        <form className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col gap-6">

          <input
            type="text"
            placeholder="Enter your name"
            className="bg-zinc-800 px-5 py-4 rounded-xl outline-none border border-transparent focus:border-cyan-400"
          />

          <input
            type="email"
            placeholder="Enter your email"
            className="bg-zinc-800 px-5 py-4 rounded-xl outline-none border border-transparent focus:border-cyan-400"
          />

          <textarea
            rows="5"
            placeholder="Enter your message"
            className="bg-zinc-800 px-5 py-4 rounded-xl outline-none border border-transparent focus:border-cyan-400 resize-none"
          ></textarea>

          <button
            className="bg-cyan-400 text-black py-4 rounded-xl font-semibold hover:scale-[1.02] duration-300"
          >
            Send Message
          </button>

        </form>

      </div>
      </Container>
    </section>
    </FadeIn>
  )
}

export default ContactSection