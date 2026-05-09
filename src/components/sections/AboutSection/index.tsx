'use client'

import { FiExternalLink, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

import { profile, contactInfo } from '@/data'
import { css } from '@/styled-system/css'

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

const headerStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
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

const headlineStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  letterSpacing: '0.05em',
  color: 'textSecondary',
})

const bioContainerStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

const bioTextStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  lineHeight: '1.6',
  color: 'text',
  
  md: {
    fontSize: '1rem',
  },
})

const linksContainerStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
  paddingTop: '16px',
})

const linkStyle = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 16px',
  fontFamily: 'terminal',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'text',
  backgroundColor: 'transparent',
  border: '1px solid',
  borderColor: 'borderDefault',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
  textDecoration: 'none',
  
  _hover: {
    borderColor: 'primary',
    color: 'primary',
    boxShadow: '0 0 10px rgba(10, 254, 96, 0.3)',
  },
})

const infoGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '16px',
  padding: '16px',
  backgroundColor: 'backgroundSecondary',
  border: '1px solid',
  borderColor: 'borderSubtle',
  
  md: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
})

const infoItemStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

const infoLabelStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'textSecondary',
})

const infoValueStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  color: 'text',
})

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
  website: FiExternalLink,
  whatsapp: FiExternalLink,
  youtube: FiExternalLink,
  figma: FiExternalLink,
}

export function AboutSection() {
  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <h1 className={titleStyle}>{'>'}USER_PROFILE</h1>
        <p className={headlineStyle}>{profile.headline}</p>
      </header>

      <div className={bioContainerStyle}>
        <p className={bioTextStyle}>
          {'>'}Ola! Meu nome e <span style={{ color: '#0AFE60' }}>Guilherme Preveda Milek</span>.
        </p>
        {profile.bio.map((paragraph, index) => (
          <p key={index} className={bioTextStyle}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className={infoGridStyle}>
        <div className={infoItemStyle}>
          <span className={infoLabelStyle}>LOCALIZACAO</span>
          <span className={infoValueStyle}>{contactInfo.location}</span>
        </div>
        <div className={infoItemStyle}>
          <span className={infoLabelStyle}>EMAIL</span>
          <span className={infoValueStyle}>{contactInfo.email}</span>
        </div>
        <div className={infoItemStyle}>
          <span className={infoLabelStyle}>GITHUB</span>
          <span className={infoValueStyle}>@{contactInfo.github}</span>
        </div>
        <div className={infoItemStyle}>
          <span className={infoLabelStyle}>LINKEDIN</span>
          <span className={infoValueStyle}>/in/{contactInfo.linkedin}</span>
        </div>
      </div>

      <nav className={linksContainerStyle}>
        {profile.links.map((link) => {
          const Icon = iconMap[link.type] || FiExternalLink
          return (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              <Icon size={14} />
              {link.title}
            </a>
          )
        })}
      </nav>
    </section>
  )
}
