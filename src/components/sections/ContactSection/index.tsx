'use client'

import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'

import { contactInfo, profile } from '@/data'
import { css } from '@/styled-system/css'

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

const headerStyle = css({
  paddingBottom: '16px',
  borderBottom: '1px solid',
  borderColor: 'borderSubtle',
})

const titleStyle = css({
  fontFamily: 'terminal',
  fontSize: '1.5rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'primary',
  textShadow: '0 0 8px rgba(10, 254, 96, 0.5)',
  
  md: {
    fontSize: '2rem',
  },
})

const contentStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

const messageStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  lineHeight: '1.6',
  color: 'text',
  
  md: {
    fontSize: '1rem',
  },
})

const contactGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '16px',
  
  md: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
})

const contactItemStyle = css({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  padding: '16px',
  backgroundColor: 'backgroundSecondary',
  border: '1px solid',
  borderColor: 'borderSubtle',
  transition: 'all 0.15s ease',
  textDecoration: 'none',
  
  _hover: {
    borderColor: 'primary',
  },
})

const contactIconStyle = css({
  color: 'primary',
  flexShrink: 0,
  marginTop: '2px',
})

const contactInfoStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

const contactLabelStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'textSecondary',
})

const contactValueStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  color: 'text',
})

const statusStyle = css({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '16px',
  backgroundColor: 'backgroundSecondary',
  border: '1px solid',
  borderColor: 'primary',
  marginTop: '8px',
})

const statusDotStyle = css({
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  backgroundColor: 'primary',
  animation: 'glowPulse 2s ease-in-out infinite',
})

const statusTextStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  letterSpacing: '0.05em',
  color: 'primary',
})

const footerStyle = css({
  marginTop: '24px',
  paddingTop: '16px',
  borderTop: '1px solid',
  borderColor: 'borderSubtle',
})

const footerTextStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textSecondary',
  textAlign: 'center',
})

export function ContactSection() {
  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <h1 className={titleStyle}>{'>'}COMMUNICATIONS</h1>
      </header>

      <div className={contentStyle}>
        <p className={messageStyle}>
          {'>'}Estou disponivel para novos projetos, colaboracoes e oportunidades.
          <br />
          {'>'}Sinta-se a vontade para entrar em contato atraves dos canais abaixo.
        </p>

        <div className={contactGridStyle}>
          <a 
            href={`mailto:${contactInfo.email}`}
            className={contactItemStyle}
          >
            <FiMail size={18} className={contactIconStyle} />
            <div className={contactInfoStyle}>
              <span className={contactLabelStyle}>EMAIL</span>
              <span className={contactValueStyle}>{contactInfo.email}</span>
            </div>
          </a>

          <a 
            href={`https://github.com/${contactInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className={contactItemStyle}
          >
            <FiGithub size={18} className={contactIconStyle} />
            <div className={contactInfoStyle}>
              <span className={contactLabelStyle}>GITHUB</span>
              <span className={contactValueStyle}>@{contactInfo.github}</span>
            </div>
          </a>

          <a 
            href={`https://linkedin.com/in/${contactInfo.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className={contactItemStyle}
          >
            <FiLinkedin size={18} className={contactIconStyle} />
            <div className={contactInfoStyle}>
              <span className={contactLabelStyle}>LINKEDIN</span>
              <span className={contactValueStyle}>/in/{contactInfo.linkedin}</span>
            </div>
          </a>

          <div className={contactItemStyle}>
            <FiMapPin size={18} className={contactIconStyle} />
            <div className={contactInfoStyle}>
              <span className={contactLabelStyle}>LOCALIZACAO</span>
              <span className={contactValueStyle}>{contactInfo.location}</span>
            </div>
          </div>
        </div>

        <div className={statusStyle}>
          <div className={statusDotStyle} />
          <span className={statusTextStyle}>STATUS: DISPONIVEL PARA NOVOS PROJETOS</span>
        </div>
      </div>

      <footer className={footerStyle}>
        <p className={footerTextStyle}>
          (C) 2024 GUIPM.DEV // PERSONAL TERMINAL // ALL SYSTEMS OPERATIONAL
        </p>
      </footer>
    </section>
  )
}
