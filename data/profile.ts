import type { Profile, ContactInfo } from '@/interfaces.ts'

export const profile: Profile = {
  name: 'Guilherme Preveda Milek',
  headline: 'Full-stack Developer | React/Next.js | Node.js',
  bio: [
    'Desenvolvedor full-stack apaixonado por criar solucoes elegantes e performaticas.',
    'Experiencia solida em React, Next.js, Node.js e sistemas de suporte tecnico.',
    'Foco em codigo limpo, arquitetura escalavel e experiencia do usuario.',
    'Sempre explorando novas tecnologias e buscando desafios interessantes.',
  ],
  links: [
    { type: 'github', title: 'GitHub', url: 'https://github.com/guipmdev' },
    { type: 'linkedin', title: 'LinkedIn', url: 'https://www.linkedin.com/in/guilhermeprevedamilek' },
    { type: 'website', title: 'Website', url: 'https://gui.pm' },
    { type: 'email', title: 'E-mail', url: 'mailto:guilhermeprevedamilek@gmail.com' },
  ],
}

export const contactInfo: ContactInfo = {
  email: 'guilhermeprevedamilek@gmail.com',
  github: 'guipmdev',
  linkedin: 'guilhermeprevedamilek',
  location: 'Santa Catarina, Brasil',
}
