'use client'

import { useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

import { projects } from '@/data'
import type { Project } from '@/interfaces'
import { css } from '@/styled-system/css'

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '16px', md: '22px' },
})

const headerStyle = css({
  display: 'flex',
  alignItems: 'end',
  justifyContent: 'space-between',
  gap: '16px',
  paddingBottom: '14px',
  borderBottom: '2px solid rgba(244,246,239,0.34)',
})

const titleStyle = css({
  color: 'var(--crt-white)',
  fontSize: { base: '2rem', md: '3rem' },
  lineHeight: 0.9,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
})

const countStyle = css({
  color: 'rgba(244,246,239,0.48)',
  fontSize: { base: '1rem', md: '1.25rem' },
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
})

const projectListStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '12px',

  lg: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
})

const projectItemStyle = css({
  minHeight: '150px',
  padding: { base: '14px', md: '18px' },
  display: 'grid',
  gap: '10px',
  color: 'rgba(244,246,239,0.78)',
  background: 'rgba(0,0,0,0.3)',
  border: '2px solid rgba(244,246,239,0.42)',
  textAlign: 'left',
  cursor: 'pointer',
  transition: 'background 120ms steps(2, end), border-color 120ms steps(2, end), color 120ms steps(2, end)',

  _hover: {
    color: 'var(--crt-white)',
    borderColor: 'var(--crt-white)',
    background: 'rgba(244,246,239,0.08)',
  },
})

const fileCodeStyle = css({
  color: 'var(--crt-green)',
  fontSize: '1rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
})

const projectTitleStyle = css({
  color: 'var(--crt-white)',
  fontSize: { base: '1.55rem', md: '1.9rem' },
  lineHeight: 0.95,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
})

const projectDescStyle = css({
  color: 'rgba(244,246,239,0.58)',
  fontSize: { base: '1.05rem', md: '1.2rem' },
  lineHeight: 1.25,
})

const projectTagsStyle = css({
  color: 'rgba(244,246,239,0.46)',
  fontSize: '0.95rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
})

const backButtonStyle = css({
  width: 'fit-content',
  color: '#050505',
  background: 'rgba(244,246,239,0.86)',
  border: '2px solid var(--crt-white)',
  padding: '8px 14px',
  cursor: 'pointer',
  fontSize: { base: '1.1rem', md: '1.25rem' },
  letterSpacing: '0.06em',
  textTransform: 'uppercase',

  _hover: {
    background: 'var(--crt-white)',
  },
})

const projectDetailStyle = css({
  display: 'grid',
  gap: '18px',
  padding: { base: '14px', md: '22px' },
  background: 'rgba(0,0,0,0.32)',
  border: '2px solid rgba(244,246,239,0.52)',
  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.9)',
})

const detailHeaderStyle = css({
  display: 'grid',
  gap: '10px',
  paddingBottom: '16px',
  borderBottom: '2px solid rgba(244,246,239,0.26)',
})

const detailTitleStyle = css({
  color: 'var(--crt-white)',
  fontSize: { base: '2rem', md: '3rem' },
  lineHeight: 0.9,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
})

const detailDescStyle = css({
  color: 'rgba(244,246,239,0.68)',
  fontSize: { base: '1.18rem', md: '1.35rem' },
  lineHeight: 1.35,
})

const tagsContainerStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

const tagStyle = css({
  padding: '5px 9px',
  color: 'var(--crt-green)',
  background: 'rgba(4,125,68,0.18)',
  border: '1px solid rgba(10,254,96,0.46)',
  fontSize: '0.95rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

const contentGridStyle = css({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '16px',

  xl: {
    gridTemplateColumns: '1fr 1fr',
  },
})

const terminalBlockStyle = css({
  padding: '14px',
  border: '1px solid rgba(244,246,239,0.28)',
  background: 'rgba(255,255,255,0.025)',
})

const sectionTitleStyle = css({
  color: 'var(--crt-green)',
  marginBottom: '10px',
  fontSize: '1.2rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
})

const listStyle = css({
  display: 'grid',
  gap: '8px',
})

const listItemStyle = css({
  position: 'relative',
  paddingLeft: '18px',
  color: 'rgba(244,246,239,0.76)',
  fontSize: { base: '1.08rem', md: '1.2rem' },
  lineHeight: 1.28,

  _before: {
    content: '">"',
    position: 'absolute',
    left: 0,
    color: 'var(--crt-green)',
  },
})

const challengeStyle = css({
  display: 'grid',
  gap: '6px',
  padding: '12px',
  border: '1px solid rgba(244,246,239,0.28)',
  background: 'rgba(0,0,0,0.34)',

  '& + &': {
    marginTop: '10px',
  },
})

const challengeLabelStyle = css({
  color: '#f07826',
  fontSize: '0.95rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
})

const solutionLabelStyle = css({
  color: 'var(--crt-green)',
  fontSize: '0.95rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
})

const challengeTextStyle = css({
  color: 'rgba(244,246,239,0.74)',
  fontSize: '1.08rem',
  lineHeight: 1.25,
})

const linksStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
})

const linkButtonStyle = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 12px',
  color: 'var(--crt-white)',
  background: 'rgba(0,0,0,0.28)',
  border: '2px solid rgba(244,246,239,0.45)',
  fontSize: '1rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',

  _hover: {
    color: '#050505',
    background: 'var(--crt-white)',
  },
})

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <h1 className={titleStyle}>{'>'}PROJECT_FILES</h1>
        <span className={countStyle}>{projects.length} records</span>
      </header>

      {!selectedProject ? (
        <div className={projectListStyle}>
          {projects.map((project, index) => (
            <button
              key={project.id}
              className={projectItemStyle}
              onClick={() => setSelectedProject(project)}
              type="button"
            >
              <span className={fileCodeStyle}>FILE {String(index + 1).padStart(2, '0')}</span>
              <span className={projectTitleStyle}>{project.title}</span>
              <span className={projectDescStyle}>{project.shortDescription}</span>
              <span className={projectTagsStyle}>{project.tags.slice(0, 4).join(' / ')}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <button className={backButtonStyle} onClick={() => setSelectedProject(null)} type="button">
            {'<'} Return to file list
          </button>

          <article className={projectDetailStyle}>
            <header className={detailHeaderStyle}>
              <span className={fileCodeStyle}>OPEN FILE / {selectedProject.slug}</span>
              <h2 className={detailTitleStyle}>{selectedProject.title}</h2>
              <p className={detailDescStyle}>{selectedProject.shortDescription}</p>
              <div className={tagsContainerStyle}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className={tagStyle}>{tag}</span>
                ))}
              </div>
            </header>

            <div className={contentGridStyle}>
              <div className={terminalBlockStyle}>
                <h3 className={sectionTitleStyle}>{'>'}Description</h3>
                <div className={listStyle}>
                  {selectedProject.description.map((desc) => (
                    <p key={desc} className={listItemStyle}>{desc}</p>
                  ))}
                </div>
              </div>

              <div className={terminalBlockStyle}>
                <h3 className={sectionTitleStyle}>{'>'}Tech Stack</h3>
                <div className={tagsContainerStyle}>
                  {selectedProject.techStack.map((tech) => (
                    <span key={`${tech.category}-${tech.name}`} className={tagStyle}>
                      [{tech.category.toUpperCase()}] {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {selectedProject.architecture && (
              <div className={terminalBlockStyle}>
                <h3 className={sectionTitleStyle}>{'>'}Architecture</h3>
                <div className={listStyle}>
                  {selectedProject.architecture.map((item) => (
                    <p key={item} className={listItemStyle}>{item}</p>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.challenges && selectedProject.challenges.length > 0 && (
              <div className={terminalBlockStyle}>
                <h3 className={sectionTitleStyle}>{'>'}Challenges and Solutions</h3>
                {selectedProject.challenges.map((challenge) => (
                  <div key={`${challenge.problem}-${challenge.solution}`} className={challengeStyle}>
                    <p className={challengeLabelStyle}>Problem</p>
                    <p className={challengeTextStyle}>{challenge.problem}</p>
                    <p className={solutionLabelStyle}>Solution</p>
                    <p className={challengeTextStyle}>{challenge.solution}</p>
                  </div>
                ))}
              </div>
            )}

            {selectedProject.features && (
              <div className={terminalBlockStyle}>
                <h3 className={sectionTitleStyle}>{'>'}Features</h3>
                <div className={listStyle}>
                  {selectedProject.features.map((feature) => (
                    <p key={feature} className={listItemStyle}>{feature}</p>
                  ))}
                </div>
              </div>
            )}

            <div className={linksStyle}>
              {selectedProject.link && (
                <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className={linkButtonStyle}>
                  <FiExternalLink size={14} />
                  Live demo
                </a>
              )}
              {selectedProject.additionalLinks?.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={linkButtonStyle}>
                  {link.type === 'github' ? <FiGithub size={14} /> : <FiExternalLink size={14} />}
                  {link.title}
                </a>
              ))}
            </div>
          </article>
        </>
      )}
    </section>
  )
}
