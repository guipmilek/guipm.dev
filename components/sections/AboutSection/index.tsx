import { contactInfo, profile } from '@/data'
import { css } from '@/styled-system/css'

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '16px', md: '24px' },
})

const terminalHeadingStyle = css({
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

const introGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '16px',

  lg: {
    gridTemplateColumns: '1.4fr 0.8fr',
  },
})

const paneStyle = css({
  border: '2px solid rgba(244,246,239,0.46)',
  background: 'rgba(0,0,0,0.32)',
  padding: { base: '14px', md: '20px' },
  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.9)',
})

const paneTitleStyle = css({
  marginBottom: '12px',
  color: 'var(--crt-green)',
  fontSize: { base: '1.2rem', md: '1.5rem' },
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

const paragraphStyle = css({
  color: 'rgba(244,246,239,0.82)',
  fontSize: { base: '1.2rem', md: '1.35rem' },
  lineHeight: 1.35,

  '& + &': {
    marginTop: '12px',
  },
})

const mutedStyle = css({
  color: 'rgba(244,246,239,0.58)',
})

const identityListStyle = css({
  display: 'grid',
  gap: '12px',
})

const identityItemStyle = css({
  display: 'grid',
  gap: '3px',
})

const labelStyle = css({
  color: 'rgba(244,246,239,0.45)',
  fontSize: '0.95rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
})

const valueStyle = css({
  color: 'var(--crt-white)',
  fontSize: { base: '1.25rem', md: '1.45rem' },
  wordBreak: 'break-word',
})

const focusGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '12px',

  md: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },

  xl: {
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  },
})

const focusCardStyle = css({
  minHeight: '118px',
  padding: '14px',
  border: '2px solid rgba(4,125,68,0.8)',
  background: 'rgba(4,125,68,0.14)',
})

const focusTitleStyle = css({
  color: 'var(--crt-green)',
  fontSize: '1.15rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

const focusTextStyle = css({
  marginTop: '10px',
  color: 'rgba(244,246,239,0.7)',
  fontSize: '1.08rem',
  lineHeight: 1.25,
})

const focusItems = [
  ['Interfaces', 'Next.js, React, Panda CSS and precise interaction details.'],
  ['Systems', 'APIs, data flows, integrations and operational tooling.'],
  ['Legacy Layers', 'UI improvements over constrained or inherited systems.'],
  ['Automation', 'Scripts and workflows that remove repeated manual work.'],
]

export function AboutSection() {
  return (
    <section className={sectionStyle}>
      <header className={terminalHeadingStyle}>
        <span className={eyebrowStyle}>FILE 01 / PERSONAL DOSSIER</span>
        <h1 className={titleStyle}>{'>'}ABOUT_ME</h1>
      </header>

      <div className={introGridStyle}>
        <article className={paneStyle}>
          <h2 className={paneTitleStyle}>{'>'}TECHNICAL PROFILE</h2>
          <p className={paragraphStyle}>
            This terminal is not a resume. It is a technical portfolio focused on the systems,
            interfaces, automations and decisions behind my work.
          </p>
          {profile.bio.map((line) => (
            <p key={line} className={`${paragraphStyle} ${mutedStyle}`}>
              {'>'}{line}
            </p>
          ))}
        </article>

        <aside className={paneStyle}>
          <h2 className={paneTitleStyle}>{'>'}IDENTIFICATION</h2>
          <div className={identityListStyle}>
            <div className={identityItemStyle}>
              <span className={labelStyle}>Name</span>
              <span className={valueStyle}>{profile.name}</span>
            </div>
            <div className={identityItemStyle}>
              <span className={labelStyle}>Role</span>
              <span className={valueStyle}>{profile.headline}</span>
            </div>
            <div className={identityItemStyle}>
              <span className={labelStyle}>Location</span>
              <span className={valueStyle}>{contactInfo.location}</span>
            </div>
          </div>
        </aside>
      </div>

      <div className={focusGridStyle}>
        {focusItems.map(([title, text]) => (
          <article key={title} className={focusCardStyle}>
            <h3 className={focusTitleStyle}>{'>'}{title}</h3>
            <p className={focusTextStyle}>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
