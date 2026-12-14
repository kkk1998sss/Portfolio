import React from 'react'
import './experience.css'
import { motion } from 'framer-motion'
import {
  SiAngular,
  SiBootstrap,
  SiCss3,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { FaDatabase, FaProjectDiagram } from 'react-icons/fa'

const Experience = () => {
  const handlePointerMove = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    card.style.setProperty('--experience-x', `${x * 100}%`)
    card.style.setProperty('--experience-y', `${y * 100}%`)
    card.style.setProperty('--experience-tilt-x', `${(0.5 - y) * 7}deg`)
    card.style.setProperty('--experience-tilt-y', `${(x - 0.5) * 9}deg`)
  }

  const resetPointer = (event) => {
    const card = event.currentTarget
    card.style.setProperty('--experience-x', '50%')
    card.style.setProperty('--experience-y', '50%')
    card.style.setProperty('--experience-tilt-x', '0deg')
    card.style.setProperty('--experience-tilt-y', '0deg')
  }

  return (
    <section id='experience'>
      <h5>What Skills I Have</h5>
      <h2>
        My Experience
      </h2>
      <div className="container experience__container">
        <motion.div
          className="experience__frontend"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          initial={{ opacity: 0, y: 34, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>Frontend Development</h3>
          <div className="experience__content">
            <article className="experience__details">
            <SiJavascript className="experience__details-icon"/>
            <div>
            <h4>JavaScript</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
            <article className="experience__details">
            <SiTypescript className="experience__details-icon"/>
            <div>
            <h4>TypeScript</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
            <article className="experience__details">
            <SiHtml5 className="experience__details-icon"/>
            <div>
              <h4>HTML/CSS</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
          
            <article className="experience__details">
            <SiTailwindcss className="experience__details-icon"/>
            <div>
            <h4>Tailwind</h4>
            <small className='text-light'>Intermediate</small>
            </div>
            </article>
          
          
            <article className="experience__details">
            <SiBootstrap className="experience__details-icon"/>
            <div>
            <h4>BootStrap</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>


            <article className="experience__details">
            <SiReact className="experience__details-icon"/>
            <div>
            <h4>React</h4>
            <small className='text-light'>Intermediate</small>
            </div>
            </article>
            <article className="experience__details">
            <SiNextdotjs className="experience__details-icon"/>
            <div>
            <h4>NextJS</h4>
            <small className='text-light'>Intermediate</small>
            </div>
            </article>
            <article className="experience__details">
            <SiAngular className="experience__details-icon"/>
            <div>
            <h4>Angular</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>

            <article className="experience__details">
            <SiAngular className="experience__details-icon"/>
            <div>
            <h4>Angular Material</h4>
            <small className='text-light'>Intermediate</small>
            </div>
            </article>
          </div>
        </motion.div>
        <motion.div
          className="experience__backend"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          initial={{ opacity: 0, y: 34, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
        <h3>Backend Development</h3>
          <div className="experience__content">
            <article className="experience__details">
            <SiNodedotjs className="experience__details-icon"/>
            <div>
            <h4>Node JS</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
          
            <article className="experience__details">
            <FaDatabase className="experience__details-icon"/>
            <div>
            <h4>SQL</h4>
            <small className='text-light'>Intermediate</small>
            </div>
            </article>
          
            <article className="experience__details">
            <SiMysql className="experience__details-icon"/>
            <div>
            <h4>MySQL</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
          

            <article className="experience__details">
            <SiPython className="experience__details-icon"/>
            <div>
            <h4>Python</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>

            <article className="experience__details">
            <SiPostgresql className="experience__details-icon"/>
            <div>
            <h4>PostgreSQL</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
            <article className="experience__details">
            <SiMongodb className="experience__details-icon"/>
            <div>
            <h4>MongoDB</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>
            <article className="experience__details">
            <SiExpress className="experience__details-icon"/>
            <div>
            <h4>Express.JS</h4>
            <small className='text-light'>Experienced</small>
            </div>
            </article>

            <article className="experience__details">
            <SiFastapi className="experience__details-icon"/>
            <div>
            <h4>FastAPI</h4>
            <small className='text-light'>Agentic AI</small>
            </div>
            </article>

            <article className="experience__details">
            <FaProjectDiagram className="experience__details-icon"/>
            <div>
            <h4>LangGraph</h4>
            <small className='text-light'>Agentic AI</small>
            </div>
            </article>

            <article className="experience__details">
            <FaProjectDiagram className="experience__details-icon"/>
            <div>
            <h4>LLMs &amp; RAG</h4>
            <small className='text-light'>AI Workflows</small>
            </div>
            </article>

            <article className="experience__details">
            <SiPython className="experience__details-icon"/>
            <div>
            <h4>Pydantic v2</h4>
            <small className='text-light'>Typed I/O</small>
            </div>
            </article>

            <article className="experience__details">
            <SiPostgresql className="experience__details-icon"/>
            <div>
            <h4>pgvector</h4>
            <small className='text-light'>Vector Search</small>
            </div>
            </article>
            
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience