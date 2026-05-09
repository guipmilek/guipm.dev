'use client'

import { useState } from 'react'
import { FiChevronRight, FiExternalLink, FiGithub } from 'react-icons/fi'

import { projects } from '@/data'
import type { Project } from '@/interfaces'
import { css, cx } from '@/styled-system/css'

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

const headerStyle = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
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

const countStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.75rem',
  color: 'textSecondary',
})

const projectListStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

const projectItemStyle = css({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px 16px',
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  color: 'text',
  backgroundColor: 'transparent',
  border: '1px solid',
  borderColor: 'borderSubtle',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
  textAlign: 'left',
  width: '100%',
  
  _hover: {
    borderColor: 'primary',
    backgroundColor: 'backgroundSecondary',
  },
})

const projectItemActiveStyle = css({
  borderColor: 'primary',
  backgroundColor: 'primary',
  color: 'background',
  
  _hover: {
    backgroundColor: 'primary',
    borderColor: 'primary',
  },
})

const projectTitleStyle = css({
  flex: 1,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
})

const projectDetailStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  padding: '20px',
  backgroundColor: 'backgroundSecondary',
  border: '1px solid',
  borderColor: 'borderSubtle',
})

const detailHeaderStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  paddingBottom: '16px',
  borderBottom: '1px solid',
  borderColor: 'borderSubtle',
})

const detailTitleStyle = css({
  fontFamily: 'terminal',
  fontSize: '1.25rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'primary',
})

const detailDescStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  lineHeight: '1.6',
  color: 'text',
})

const tagsContainerStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

const tagStyle = css({
  padding: '4px 10px',
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textSecondary',
  backgroundColor: 'backgroundPrimary',
  border: '1px solid',
  borderColor: 'borderSubtle',
})

const sectionTitleStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.75rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'primary',
  marginBottom: '12px',
})

const listStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  paddingLeft: '16px',
})

const listItemStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  lineHeight: '1.5',
  color: 'text',
  position: 'relative',
  
  _before: {
    content: '">"',
    position: 'absolute',
    left: '-16px',
    color: 'primary',
  },
})

const linksStyle = css({
  display: 'flex',
  gap: '12px',
  marginTop: '8px',
})

const linkButtonStyle = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 14px',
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
  },
})

const challengeStyle = css({
  padding: '12px',
  backgroundColor: 'backgroundPrimary',
  border: '1px solid',
  borderColor: 'borderSubtle',
  marginBottom: '8px',
})

const challengeLabelStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'warning',
  marginBottom: '4px',
})

const solutionLabelStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.625rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'primary',
  marginBottom: '4px',
  marginTop: '8px',
})

const challengeTextStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  lineHeight: '1.5',
  color: 'text',
})

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section className={sectionStyle}>
      <header className={headerStyle}>
        <h1 className={titleStyle}>{'>'}PROJECT_FILES</h1>
        <span className={countStyle}>{projects.length} ITEMS</span>
      </header>

      {!selectedProject ? (
        <div className={projectListStyle}>
          {projects.map((project) => (
            <button
              key={project.id}
              className={projectItemStyle}
              onClick={() => setSelectedProject(project)}
            >
              <FiChevronRight size={14} />
              <span className={projectTitleStyle}>{project.title}</span>
              {project.link && <FiExternalLink size={12} />}
            </button>
          ))}
        </div>
      ) : (
        <>
          <button
            className={projectItemStyle}
            onClick={() => setSelectedProject(null)}
          >
            {'<'} VOLTAR
          </button>
          
          <div className={projectDetailStyle}>
            <header className={detailHeaderStyle}>
              <h2 className={detailTitleStyle}>{selectedProject.title}</h2>
              <p className={detailDescStyle}>{selectedProject.shortDescription}</p>
              <div className={tagsContainerStyle}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className={tagStyle}>{tag}</span>
                ))}
              </div>
            </header>

            <div>
              <h3 className={sectionTitleStyle}>{'>'}DESCRICAO</h3>
              <div className={listStyle}>
                {selectedProject.description.map((desc, i) => (
                  <p key={i} className={listItemStyle}>{desc}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className={sectionTitleStyle}>{'>'}TECH_STACK</h3>
              <div className={tagsContainerStyle}>
                {selectedProject.techStack.map((tech) => (
                  <span key={tech.name} className={tagStyle}>
                    [{tech.category.toUpperCase()}] {tech.name}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.architecture && (
              <div>
                <h3 className={sectionTitleStyle}>{'>'}ARQUITETURA</h3>
                <div className={listStyle}>
                  {selectedProject.architecture.map((item, i) => (
                    <p key={i} className={listItemStyle}>{item}</p>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.challenges && selectedProject.challenges.length > 0 && (
              <div>
                <h3 className={sectionTitleStyle}>{'>'}DESAFIOS_E_SOLUCOES</h3>
                {selectedProject.challenges.map((challenge, i) => (
                  <div key={i} className={challengeStyle}>
                    <p className={challengeLabelStyle}>PROBLEMA:</p>
                    <p className={challengeTextStyle}>{challenge.problem}</p>
                    <p className={solutionLabelStyle}>SOLUCAO:</p>
                    <p className={challengeTextStyle}>{challenge.solution}</p>
                  </div>
                ))}
              </div>
            )}

            {selectedProject.features && (
              <div>
                <h3 className={sectionTitleStyle}>{'>'}FEATURES</h3>
                <div className={listStyle}>
                  {selectedProject.features.map((feature, i) => (
                    <p key={i} className={listItemStyle}>{feature}</p>
                  ))}
                </div>
              </div>
            )}

            <div className={linksStyle}>
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkButtonStyle}
                >
                  <FiExternalLink size={12} />
                  LIVE DEMO
                </a>
              )}
              {selectedProject.additionalLinks?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkButtonStyle}
                >
                  {link.type === 'github' ? <FiGithub size={12} /> : <FiExternalLink size={12} />}
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
