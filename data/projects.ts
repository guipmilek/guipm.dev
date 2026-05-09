import type { Project } from '@/interfaces.ts'

export const projects: Project[] = [
  {
    id: '1',
    title: 'gui.pm',
    slug: 'gui-pm',
    shortDescription: 'Site pessoal/portfolio com design elegante e animacoes fluidas.',
    description: [
      'Portfolio pessoal desenvolvido com Next.js 16 e Panda CSS.',
      'Design focado em experiencia do usuario com animacoes suaves e efeitos visuais modernos.',
      'Arquitetura modular com componentes reutilizaveis e dados estruturados.',
    ],
    imagePath: '/images/guipm-dev.jpeg',
    link: 'https://gui.pm',
    additionalLinks: [
      { type: 'github', title: 'Repositorio', url: 'https://github.com/guipmdev/guipm-dev' },
      { type: 'figma', title: 'Figma', url: 'https://www.figma.com/file/HjCbKGCHj9xffchp1dNpy0/Personal-website-V1' },
    ],
    tags: ['Next.js', 'Panda CSS', 'TypeScript', 'React'],
    techStack: [
      { name: 'Next.js 16', category: 'frontend' },
      { name: 'React 19', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Panda CSS', category: 'frontend' },
      { name: 'Radix UI Colors', category: 'frontend' },
      { name: 'Vercel', category: 'devops' },
    ],
    architecture: [
      'App Router com rotas organizadas por funcionalidade',
      'Styled System gerado pelo Panda CSS para tokens e variaveis',
      'Componentes atomicos com separacao de estilos',
      'Dados estaticos centralizados em /data',
    ],
    challenges: [
      {
        problem: 'Criar animacoes de reveal suaves sem impactar performance',
        solution: 'Implementacao de Intersection Observer com CSS transitions otimizadas',
      },
      {
        problem: 'Manter consistencia visual em diferentes tamanhos de tela',
        solution: 'Design system com tokens semanticos e breakpoints bem definidos',
      },
    ],
    features: [
      'Cursor customizado interativo',
      'Efeito de vidro liquido (LiquidGlass)',
      'Animacoes de scroll reveal',
      'Tema dark com cores Radix',
    ],
  },
  {
    id: '2',
    title: 'BoraRachar',
    slug: 'borarachar',
    shortDescription: 'Aplicacao para divisao de despesas em grupo.',
    description: [
      'Aplicacao construida em equipe no modulo de React da Kenzie Academy Brasil.',
      'Sistema completo de divisao de contas com autenticacao e grupos.',
      'Backend Node.js customizado desenvolvido antes mesmo de estudar o conteudo oficialmente.',
    ],
    imagePath: '/images/borarachar.jpeg',
    link: 'https://www.borarachar.com.br',
    additionalLinks: [
      { type: 'github', title: 'Repositorio', url: 'https://github.com/guipmdev/capstone-m3-borarachar' },
      { type: 'figma', title: 'Figma', url: 'https://www.figma.com/file/7dStA4hOO7fW3WMn9BjVEp/Capstone-M3' },
    ],
    tags: ['React.js', 'Node.js', 'Styled-components'],
    techStack: [
      { name: 'React.js', category: 'frontend' },
      { name: 'Styled-components', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'Express', category: 'backend' },
      { name: 'JSON Server', category: 'database' },
    ],
    architecture: [
      'SPA React com Context API para gerenciamento de estado',
      'API RESTful em Node.js/Express',
      'Autenticacao JWT',
      'Deploy separado de frontend e backend',
    ],
    challenges: [
      {
        problem: 'Dividir despesas de forma justa com diferentes participantes',
        solution: 'Algoritmo de calculo proporcional com suporte a valores diferentes por pessoa',
      },
      {
        problem: 'Sincronizar estado entre multiplos usuarios',
        solution: 'Sistema de refresh e notificacoes em tempo real',
      },
    ],
    features: [
      'Criacao de grupos de despesas',
      'Calculo automatico de divisao',
      'Historico de transacoes',
      'Autenticacao de usuarios',
    ],
  },
  {
    id: '3',
    title: 'Atrol UI Enhancements',
    slug: 'atrol-ui',
    shortDescription: 'Camada de melhorias sobre sistema legado.',
    description: [
      'Desenvolvimento de uma camada de melhorias sobre o sistema legado Atrol/LSWS.',
      'Padronizacao de interfaces, tabelas, acoes e componentes.',
      'Reducao de duplicacao e base mais sustentavel para evolucoes futuras.',
    ],
    imagePath: null,
    link: null,
    additionalLinks: null,
    tags: ['JavaScript', 'CSS', 'JSON', 'SQL', 'UX/UI'],
    techStack: [
      { name: 'JavaScript', category: 'frontend' },
      { name: 'CSS3', category: 'frontend' },
      { name: 'JSON Declarativo', category: 'tools' },
      { name: 'SQL/PostgreSQL', category: 'database' },
    ],
    architecture: [
      'Override layer sobre sistema legado',
      'Configuracoes declarativas em JSON',
      'Componentes CSS modulares',
      'Scripts SQL de suporte',
    ],
    challenges: [
      {
        problem: 'Melhorar UX sem modificar codigo fonte do sistema legado',
        solution: 'Camada de override com CSS e JS injetados, respeitando estrutura existente',
      },
      {
        problem: 'Padronizar interfaces inconsistentes',
        solution: 'Design system leve com variaveis CSS e componentes reutilizaveis',
      },
    ],
    features: [
      'Tabelas responsivas padronizadas',
      'Acoes contextuais melhoradas',
      'Formularios com validacao visual',
      'Temas customizaveis',
    ],
  },
  {
    id: '4',
    title: 'Automacao de Cadastro',
    slug: 'automacao-cadastro',
    shortDescription: 'Reducao de tempo de cadastro de 15-20 min para 2-3 min.',
    description: [
      'Centralizacao do fluxo de cadastro de usuarios com validacoes preventivas.',
      'Geracao automatica de padroes e scripts de apoio.',
      'Reducao drastica do tempo de cadastro de aproximadamente 15-20 minutos para 2-3 minutos.',
    ],
    imagePath: null,
    link: null,
    additionalLinks: null,
    tags: ['JavaScript', 'SQL', 'Automacao'],
    techStack: [
      { name: 'JavaScript', category: 'frontend' },
      { name: 'SQL', category: 'database' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'Bash Scripts', category: 'tools' },
    ],
    architecture: [
      'Scripts de validacao pre-cadastro',
      'Templates automatizados',
      'Integracao com multiplos sistemas',
    ],
    challenges: [
      {
        problem: 'Processo manual propenso a erros e demorado',
        solution: 'Automacao com validacoes em cascata e feedback imediato',
      },
    ],
    features: [
      'Validacao preventiva de dados',
      'Geracao automatica de credenciais',
      'Log de operacoes',
      'Rollback em caso de erro',
    ],
  },
  {
    id: '5',
    title: 'Servidor de Etiquetas',
    slug: 'servidor-etiquetas',
    shortDescription: 'Intermediario para impressao RAW em etiquetadoras termicas.',
    description: [
      'Aplicacao Windows desenvolvida em AutoIt para intermediar impressao RAW via TCP local.',
      'Compatibilidade com diferentes versoes do Windows em ambientes heterogeneos.',
      'Apoio a instalacao, diagnostico de spooler e resolucao de problemas.',
    ],
    imagePath: null,
    link: null,
    additionalLinks: null,
    tags: ['AutoIt', 'Windows', 'TCP/IP', 'Impressao'],
    techStack: [
      { name: 'AutoIt', category: 'tools' },
      { name: 'TCP/IP Sockets', category: 'backend' },
      { name: 'Inno Setup', category: 'tools' },
      { name: 'Windows API', category: 'other' },
    ],
    architecture: [
      'Servidor TCP local listening',
      'Parser de comandos de impressao',
      'Interface com Windows Spooler',
      'Instalador automatizado',
    ],
    challenges: [
      {
        problem: 'Impressoras termicas nao compatíveis com drivers padrao',
        solution: 'Envio RAW direto via socket TCP bypassando spooler quando necessario',
      },
      {
        problem: 'Ambientes Windows heterogeneos',
        solution: 'Deteccao automatica de versao e ajustes de compatibilidade',
      },
    ],
    features: [
      'Impressao RAW via TCP',
      'Diagnostico de spooler',
      'Auto-instalacao',
      'Logs de debug',
    ],
  },
]
