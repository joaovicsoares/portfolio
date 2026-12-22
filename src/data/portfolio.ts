export const CONTACT_LINKS = {
  whatsapp:
    'https://wa.me/5547984826040?text=Ol%C3%A1%20Jo%C3%A3o%20Victor%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.',
  whatsappDisplay: '+55 (47) 98482-6040',
  github: 'https://github.com/joaovicsoares',
  githubHandle: 'github.com/joaovicsoares',
} as const

export interface NavItem {
  label: string
  href: string
  id: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Sobre', href: '#sobre', id: 'nav-sobre' },
  { label: 'Stack', href: '#stack', id: 'nav-stack' },
  { label: 'Projetos', href: '#projetos', id: 'nav-projetos' },
  { label: 'Como trabalho', href: '#como-trabalho', id: 'nav-como-trabalho' },
  { label: 'Contato', href: '#contato', id: 'nav-contato' },
]

export type StackIconKey =
  | 'dotnet'
  | 'react-ts'
  | 'node'
  | 'python'
  | 'sql'
  | 'docker'
  | 'rest'
  | 'automation'

export interface StackItem {
  id: string
  name: string
  category: string
  description: string
  icon: StackIconKey
  isComplement?: boolean
}

export const STACK_ITEMS: StackItem[] = [
  {
    id: 'dotnet',
    name: 'C# / .NET',
    category: 'Backend & Arquitetura',
    description: 'APIs robustas, Clean Architecture, EF Core, autenticação JWT e regras de negócio.',
    icon: 'dotnet',
  },
  {
    id: 'react-ts',
    name: 'React / TypeScript',
    category: 'Frontend Web',
    description: 'Interfaces tipadas, rápidas e responsivas com componentização limpa e foco em usabilidade.',
    icon: 'react-ts',
  },
  {
    id: 'node',
    name: 'Node.js',
    category: 'Backend & Serviços',
    description: 'Serviços web, BFFs e integrações assíncronas em ecossistema TypeScript de ponta a ponta.',
    icon: 'node',
  },
  {
    id: 'sql',
    name: 'SQL Server / PostgreSQL',
    category: 'Banco de Dados',
    description: 'Modelagem relacional, integridade transacional, migrations versionadas e consultas otimizadas.',
    icon: 'sql',
  },
  {
    id: 'rest',
    name: 'APIs REST',
    category: 'Contratos & Integração',
    description: 'Padronização de contratos HTTP, controle de acesso, validação, versionamento e documentação.',
    icon: 'rest',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Infra & Deploy',
    description: 'Padronização de ambientes de desenvolvimento, testes e produção com containers reproduzíveis.',
    icon: 'docker',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Scripts & Back-end',
    description: 'Processamento de dados, rotinas auxiliares de backend, CLIs e integrações técnicas.',
    icon: 'python',
  },
  {
    id: 'n8n-ia',
    name: 'n8n / IA',
    category: 'Complemento Operacional',
    description: 'Fluxos automatizados e integrações com LLMs usados como complemento ao sistema principal.',
    icon: 'automation',
    isComplement: true,
  },
]

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  highlight: string
  description: string
  stack: string[]
  repoUrl: string
  liveUrl?: string
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'sso-dotnet',
    title: 'SSO .NET',
    subtitle: 'Autenticação Centralizada & Identidade',
    highlight: '113 commits · Clean Architecture',
    description:
      'Serviço de Single Sign-On em .NET estruturado em Clean Architecture (Api, Application, Domain e Infrastructure). Implementa emissão e validação de tokens JWT, controle de usuários e permissões, ambientes isolados via Docker e suíte de testes automatizados.',
    stack: ['C# / .NET', 'Clean Architecture', 'JWT', 'EF Core', 'Docker', 'Testes'],
    repoUrl: 'https://github.com/joaovicsoares/SSO',
  },
  {
    id: 'app-financas',
    title: 'App-Financas',
    subtitle: 'Gestão Financeira Pessoal · Backend + Mobile',
    highlight: 'TypeScript · API + App Mobile',
    description:
      'Sistema completo para controle financeiro pessoal integrando backend e aplicativo mobile com TypeScript. Conta com fluxo de autenticação com refresh token, lançamentos por categoria, carteiras compartilhadas e visão consolidada no celular.',
    stack: ['TypeScript', 'Backend API', 'React Native', 'Expo', 'Refresh Token'],
    repoUrl: 'https://github.com/joaovicsoares/App-Financas',
  },
  {
    id: 'template-despachante',
    title: 'templateDespachante',
    subtitle: 'Landing Page Comercial com SEO Local',
    highlight: 'React + Vite · SEO Local',
    description:
      'Aplicação web de página única desenvolvida em React e Vite para conversão local via WhatsApp. Inclui dados estruturados JSON-LD (LocalBusiness), configuração centralizada de negócio, acessibilidade e carregamento rápido.',
    stack: ['React', 'Vite', 'SEO Local', 'JSON-LD', 'Performance'],
    repoUrl: 'https://github.com/joaovicsoares/templateDespachante',
    liveUrl: 'https://template-despachante.vercel.app',
  },
]

export interface ProcessStep {
  step: string
  title: string
  summary: string
  deliverable: string
}

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Escopo por escrito',
    summary:
      'Antes de escrever código, alinhamos objetivos, funcionalidades, regras de negócio e limites técnicos em um documento direto. Você sabe exatamente o que será construído e entregue.',
    deliverable: 'Documento de requisitos e critérios de aceite claros',
  },
  {
    step: '02',
    title: 'Entrega por etapas',
    summary:
      'O desenvolvimento é dividido em marcos curtos e funcionais. A cada etapa você acompanha o sistema rodando, valida fluxos reais e prioriza ajustes sem esperar meses pelo resultado.',
    deliverable: 'Versões incrementais homologáveis até a produção',
  },
  {
    step: '03',
    title: 'Comunicação assíncrona',
    summary:
      'Atualizações objetivas por escrito com o que foi concluído, decisões técnicas tomadas e próximos passos. Menos reuniões improdutivas e histórico sempre registrado.',
    deliverable: 'Checkpoints frequentes via WhatsApp e repositório',
  },
]

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Atuação',
    value: 'Full Stack desde 2025',
    detail: 'Foco contínuo em aplicações web completas, do banco de dados à interface.',
  },
  {
    label: 'Engenharia',
    value: 'Sistemas em produção',
    detail: 'Código organizado para manutenção real, autenticação segura e deploy confiável.',
  },
  {
    label: 'Arquitetura',
    value: 'APIs & Banco de Dados',
    detail: 'Contratos REST bem definidos e modelagem relacional consistente em SQL Server e PostgreSQL.',
  },
  {
    label: 'Execução',
    value: 'Entrega por etapas',
    detail: 'Evolução incremental com escopo documentado e visibilidade técnica do início ao fim.',
  },
] as const
