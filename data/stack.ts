import type { StackCategory } from '@/interfaces.ts'

export const stackCategories: StackCategory[] = [
  {
    name: 'Frontend',
    items: [
      { name: 'React', level: 'expert', description: 'Hooks, Context, Performance' },
      { name: 'Next.js', level: 'expert', description: 'App Router, SSR, ISR' },
      { name: 'TypeScript', level: 'advanced', description: 'Types, Generics, Utility Types' },
      { name: 'CSS/Tailwind', level: 'advanced', description: 'Responsive, Animations' },
      { name: 'Panda CSS', level: 'advanced', description: 'Styled System, Tokens' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'Node.js', level: 'advanced', description: 'Express, APIs RESTful' },
      { name: 'PostgreSQL', level: 'advanced', description: 'Queries, Otimizacao' },
      { name: 'SQL', level: 'expert', description: 'Queries complexas, Analise de dados' },
      { name: 'APIs REST', level: 'advanced', description: 'Design, Documentacao' },
    ],
  },
  {
    name: 'Tools & DevOps',
    items: [
      { name: 'Git', level: 'advanced', description: 'Branching, Merge, Rebase' },
      { name: 'Linux', level: 'intermediate', description: 'Shell, Scripts, Servers' },
      { name: 'Docker', level: 'intermediate', description: 'Containers, Compose' },
      { name: 'Vercel', level: 'advanced', description: 'Deploy, CI/CD' },
    ],
  },
  {
    name: 'Outros',
    items: [
      { name: 'AutoIt', level: 'advanced', description: 'Automacao Windows' },
      { name: 'Figma', level: 'intermediate', description: 'UI Design, Prototipos' },
      { name: 'EDI/Integracao', level: 'advanced', description: 'NOTFIS, CONEMB, APIs' },
    ],
  },
]
