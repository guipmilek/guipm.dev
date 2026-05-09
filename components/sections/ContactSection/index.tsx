import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'

import { contactInfo } from '@/data'
import { css } from '@/styled-system/css'

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '16px', md: '22px' },
})

const headerStyle = css({
  display: 'grid',
  gap: '4px',
  paddingBottom: '14px',
  borderBottom: '2px solid rgba(244,246,239,0.34)',
})

const eyebrowStyle = css({
  color: 'rgba(244,246,239,0.46)',
  fontSize: { base: '0.95rem', md: '1.1rem' },
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
})

const titleStyle = css({
  color: 'var(--crt-white)',
  fontSize: { base: '2rem', md: '3rem' },
  lineHeight: 0.9,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
})

const messageStyle = css({
  padding: { base: '14px', md: '18px' },
  color: 'rgba(244,246,239,0.76)',
  border: '2px solid rgba(244,246,239,0.42)',
  background: 'rgba(0,0,0,0.32)',
  fontSize: { base: '1.2rem', md: '1.38rem' },
  lineHeight: 1.35,
})

const contactGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '12px',

  md: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
})

const contactItemStyle = css({
  minHeight: '112px',
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  alignItems: 'start',
  gap: '12px',
  padding: '14px',
  color: 'rgba(244,246,239,0.84)',
  background: 'rgba(0,0,0,0.3)',
  border: '2px solid rgba(244,246,239,0.42)',
  transition: 'background 120ms steps(2, end), border-color 120ms steps(2, end)',

  _hover: {
    borderColor: 'var(--crt-white)',
    background: 'rgba(244,246,239,0.08)',
  },
})

const contactIconStyle = css({
  color: 'var(--crt-green)',
  marginTop: '3px',
})

const contactInfoStyle = css({
  display: 'grid',
  gap: '6px',
  minWidth: 0,
})

const contactLabelStyle = css({
  color: 'rgba(244,246,239,0.46)',
  fontSize: '0.98rem',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
})

const contactValueStyle = css({
  color: 'var(--crt-white)',
  fontSize: { base: '1.12rem', md: '1.28rem' },
  wordBreak: 'break-word',
})

const statusStyle = css({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  alignItems: 'center',
  gap: '12px',
  padding: '14px',
  border: '2px solid rgba(10,254,96,0.48)',
  background: 'rgba(4,125,68,0.14)',
})

const statusDotStyle = css({
  width: '14px',
  height: '14px',
  background: 'var(--crt-green)',
  boxShadow: '0 0 18px rgba(10,254,96,0.55)',
  animation: 'terminalPulse 1.4s steps(2, end) infinite',
})

const statusTextStyle = css({
  color: 'var(--crt-green)',
  fontSize: { base: '1.08rem', md: '1.25rem' },
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

const footerStyle = css({
  paddingTop: '12px',
  borderTop: '1px solid rgba(244,246,239,0.24)',
})

const footerTextStyle = css({
  color: 'rgba(244,246,239,0.42)',
  textAlign: 'center',
  fontSize: '1rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
})

export function ContactSection() {
  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <span className={eyebrowStyle}>COMMUNICATION UPLINK / OPEN CHANNELS</span>
        <h1 className={titleStyle}>{'>'}CONTACT_LINK</h1>
      </header>

      <p className={messageStyle}>
        {'>'}Available for technical conversations, project collaboration and engineering opportunities.
        <br />
        {'>'}Choose an uplink below and establish contact.
      </p>

      <div className={contactGridStyle}>
        <a href={`mailto:${contactInfo.email}`} className={contactItemStyle}>
          <FiMail size={22} className={contactIconStyle} />
          <div className={contactInfoStyle}>
            <span className={contactLabelStyle}>Email</span>
            <span className={contactValueStyle}>{contactInfo.email}</span>
          </div>
        </a>

        <a href={`https://github.com/${contactInfo.github}`} target="_blank" rel="noopener noreferrer" className={contactItemStyle}>
          <FiGithub size={22} className={contactIconStyle} />
          <div className={contactInfoStyle}>
            <span className={contactLabelStyle}>GitHub</span>
            <span className={contactValueStyle}>@{contactInfo.github}</span>
          </div>
        </a>

        <a href={`https://linkedin.com/in/${contactInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className={contactItemStyle}>
          <FiLinkedin size={22} className={contactIconStyle} />
          <div className={contactInfoStyle}>
            <span className={contactLabelStyle}>LinkedIn</span>
            <span className={contactValueStyle}>/in/{contactInfo.linkedin}</span>
          </div>
        </a>

        <div className={contactItemStyle}>
          <FiMapPin size={22} className={contactIconStyle} />
          <div className={contactInfoStyle}>
            <span className={contactLabelStyle}>Location</span>
            <span className={contactValueStyle}>{contactInfo.location}</span>
          </div>
        </div>
      </div>

      <div className={statusStyle}>
        <span className={statusDotStyle} />
        <span className={statusTextStyle}>Status: available for new project transmissions</span>
      </div>

      <footer className={footerStyle}>
        <p className={footerTextStyle}>
          GUIPM.DEV // PERSONAL TERMINAL // ALL SYSTEMS OPERATIONAL
        </p>
      </footer>
    </section>
  )
}
