import React from 'react'
import './header.css'
import CTA from './CTA'
import ME from '../../assets/avatarkunda.png'
import CV from '../../assets/Kundan_Resume_final.pdf'
import HeaderSocial from './HeaderSocial'

const Header = () => {
  return (
    <header>
      <div className="container header__container">
        <div className="header__copy">
          <h5>Hello I'm</h5>
          <h1 className="name-animation">Kundan Sharma</h1>
          <h5 className="text-light">Full Stack Developer</h5>
          <CTA />
          <HeaderSocial />
        </div>

        <div className="header__visual">
          <div className="me">
            <img src={ME} alt="Kundan Sharma" />
          </div>
          <a
            className="resume-card"
            href={CV}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Kundan Sharma resume PDF"
          >
            <span className="resume-card__label">Resume</span>
            <strong>PDF</strong>
            <span className="resume-card__action">Open</span>
          </a>
        </div>

        <a href="#contact" className='scroll__down'>Scroll Down</a>
      </div>
    </header>
  )
}

export default Header