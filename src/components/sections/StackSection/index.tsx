'use client'

import { stackCategories } from '@/data'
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

const categoriesGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '20px',
  
  md: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
})

const categoryStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '16px',
  backgroundColor: 'backgroundSecondary',
  border: '1px solid',
  borderColor: 'borderSubtle',
})

const categoryTitleStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.75rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'primary',
  paddingBottom: '8px',
  borderBottom: '1px solid',
  borderColor: 'borderSubtle',
})

const skillsListStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

const skillItemStyle = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

const skillNameStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  color: 'text',
})

const skillLevelStyle = css({
  display: 'flex',
  gap: '4px',
})

const levelBarStyle = css({
  width: '8px',
  height: '12px',
  backgroundColor: 'backgroundPrimary',
  border: '1px solid',
  borderColor: 'borderSubtle',
})

const levelBarFilledStyle = css({
  backgroundColor: 'primary',
  borderColor: 'primary',
})

const levelBarWarningStyle = css({
  backgroundColor: 'warning',
  borderColor: 'warning',
})

const skillDescStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  color: 'textSecondary',
  marginTop: '2px',
})

const getLevelBars = (level: string) => {
  const levels = { expert: 4, advanced: 3, intermediate: 2, learning: 1 }
  return levels[level as keyof typeof levels] || 1
}

export function StackSection() {
  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <h1 className={titleStyle}>{'>'}TECH_STACK</h1>
      </header>

      <div className={categoriesGridStyle}>
        {stackCategories.map((category) => (
          <div key={category.name} className={categoryStyle}>
            <h2 className={categoryTitleStyle}>{'>'}{ category.name.toUpperCase()}</h2>
            <div className={skillsListStyle}>
              {category.items.map((skill) => (
                <div key={skill.name}>
                  <div className={skillItemStyle}>
                    <span className={skillNameStyle}>{skill.name}</span>
                    <div className={skillLevelStyle}>
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`${levelBarStyle} ${
                            i <= getLevelBars(skill.level)
                              ? skill.level === 'expert'
                                ? levelBarFilledStyle
                                : levelBarWarningStyle
                              : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  {skill.description && (
                    <p className={skillDescStyle}>{skill.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
