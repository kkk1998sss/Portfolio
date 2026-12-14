import React from 'react'
import { motion } from 'framer-motion'
import './services.css'
import {BsCheckAll} from 'react-icons/bs'

const Services = () => {
  const handlePointerMove = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    card.style.setProperty('--pointer-x', `${x * 100}%`)
    card.style.setProperty('--pointer-y', `${y * 100}%`)
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`)
  }

  const resetPointer = (event) => {
    const card = event.currentTarget
    card.style.setProperty('--pointer-x', '50%')
    card.style.setProperty('--pointer-y', '50%')
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section id='services'>
      <h5>What I offer</h5>
      <h2>Services</h2>

      <div className="container services__container">
        <motion.article
          className="service"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          initial={{ opacity: 0, y: 34, rotateX: 7 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="service__head">
            <h3>Frontend Development</h3>
          </div>
          <ul className='service__list'>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Modern UI/UX with React.js and Next.js for scalable applications</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Responsive layouts using Tailwind CSS and styled-components</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>State management with Redux Toolkit and React Context API</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Performance optimization and code splitting techniques</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Integration of REST APIs and GraphQL endpoints</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Automated testing with Jest and React Testing Library</p>
            </li>
          </ul>
        </motion.article>

        <motion.article
          className="service"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          initial={{ opacity: 0, y: 34, rotateX: 7 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="service__head">
            <h3>Backend &amp; Agentic AI</h3>
          </div>
          <ul className='service__list'>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>AWS Lambda functions for serverless architecture</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>S3 bucket management for static and media file storage</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>API Gateway integration with Lambda functions</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>DynamoDB and RDS database implementation</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>CloudWatch monitoring and logging solutions</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>IAM roles and security best practices</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Agentic AI workflows with LangGraph and typed Python services</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>RAG systems with Pydantic, Postgres, psycopg, and pgvector</p>
            </li>
            <li>
              <BsCheckAll className='service_list-icon'/>
              <p>Streaming APIs with step and token events for live agent feedback</p>
            </li>
          </ul>
        </motion.article>
      </div>
    </section>
  )
}

export default Services