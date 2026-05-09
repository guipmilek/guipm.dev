import { stackCategories } from '@/data'
import { css, cx } from '@/styled-system/css'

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

const categoriesGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '14px',

  lg: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
})

const categoryStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  minHeight: '220px',
  padding: { base: '14px', md: '18px' },
  background: 'rgba(0,0,0,0.32)',
  border: '2px solid rgba(244,246,239,0.45)',
  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.9)',
})

const categoryTitleStyle = css({
  color: 'var(--crt-green)',
  fontSize: { base: '1.35rem', md: '1.6rem' },
  lineHeight: 0.95,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  paddingBottom: '10px',
  borderBottom: '1px solid rgba(244,246,239,0.28)',
})

const skillsListStyle = css({
  display: 'grid',
  gap: '12px',
})

const skillItemStyle = css({
  display: 'grid',
  gap: '5px',
})

const skillHeaderStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'center',
  gap: '12px',
})

const skillNameStyle = css({
  color: 'rgba(244,246,239,0.86)',
  fontSize: { base: '1.15rem', md: '1.3rem' },
})

const skillLevelStyle = css({
  display: 'flex',
  gap: '4px',
})

const levelBarStyle = css({
  width: { base: '16px', md: '20px' },
  height: '14px',
  border: '1px solid rgba(244,246,239,0.45)',
  background: 'rgba(244,246,239,0.06)',
})

const levelBarFilledStyle = css({
  background: 'var(--crt-white)',
  borderColor: 'var(--crt-white)',
})

const levelBarWarningStyle = css({
  background: 'var(--crt-green-dim)',
  borderColor: 'var(--crt-green)',
})

const skillDescStyle = css({
  color: 'rgba(244,246,239,0.52)',
  fontSize: { base: '0.98rem', md: '1.08rem' },
  lineHeight: 1.2,
})

const legendStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px 16px',
  color: 'rgba(244,246,239,0.48)',
  fontSize: '1rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

const getLevelBars = (level: string) => {
  const levels = { expert: 4, advanced: 3, intermediate: 2, learning: 1 }
  return levels[level as keyof typeof levels] || 1
}

export function StackSection() {
  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <span className={eyebrowStyle}>SYSTEM CAPABILITIES / MODULE MAP</span>
        <h1 className={titleStyle}>{'>'}TECH_STACK</h1>
      </header>

      <div className={legendStyle}>
        <span>White bars: primary strength</span>
        <span>Green bars: active operational knowledge</span>
      </div>

      <div className={categoriesGridStyle}>
        {stackCategories.map((category) => (
          <article key={category.name} className={categoryStyle}>
            <h2 className={categoryTitleStyle}>{'>'}{category.name}</h2>
            <div className={skillsListStyle}>
              {category.items.map((skill) => (
                <div key={skill.name} className={skillItemStyle}>
                  <div className={skillHeaderStyle}>
                    <span className={skillNameStyle}>{skill.name}</span>
                    <div className={skillLevelStyle} aria-label={`${skill.name} level ${skill.level}`}>
                      {[1, 2, 3, 4].map((i) => (
                        <span
                          key={i}
                          className={cx(
                            levelBarStyle,
                            i <= getLevelBars(skill.level) && (
                              skill.level === 'expert' ? levelBarFilledStyle : levelBarWarningStyle
                            ),
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  {skill.description && (
                    <p className={skillDescStyle}>{'>'}{skill.description}</p>
                  )}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
