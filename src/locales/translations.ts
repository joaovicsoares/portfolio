export const translations = {
  pt: {
    meta: {
      title: "João Victor Soares | Desenvolvedor Full Stack (.NET, React, Node.js)",
      description:
        "Desenvolvedor Full Stack especializado em sistemas web sob medida e APIs escaláveis com C#/.NET, React, TypeScript, Node.js e bancos de dados relacionais.",
    },
    nav: {
      about: "Sobre",
      stack: "Stack",
      projects: "Projetos",
      process: "Como trabalho",
      contact: "Contato",
      whatsappCta: "WhatsApp",
      toggleMenu: "Abrir ou fechar menu",
    },
    hero: {
      roleBadge: "Desenvolvedor Full Stack · .NET, React & Node.js",
      name: "João Victor Soares",
      headlineStart: "Sistemas web e APIs sob medida,",
      headlineHighlight: "feitos para rodar em produção.",
      subtitle:
        "Desenvolvo aplicações web completas — da modelagem do banco de dados e APIs REST em C#/.NET e Node.js até interfaces rápidas em React e TypeScript. Automação e IA entram como complemento prático para ganhar eficiência.",
      whatsappBtn: "Conversar no WhatsApp",
      githubBtn: "github.com/joaovicsoares",
      quickPillars: [
        "Sistemas Web & APIs REST",
        "C# / .NET · React · Node.js",
        "SQL Server & PostgreSQL",
        "Docker & Entrega Contínua",
      ],
      blueprint: {
        headerTitle: "arquitetura-sistema.ts",
        status: "Produção",
        layers: [
          {
            tag: "Front-end",
            title: "React + TypeScript + Vite",
            detail: "Interfaces responsivas, rápidas e tipadas",
          },
          {
            tag: "Back-end & APIs",
            title: "C# / .NET & Node.js",
            detail: "Clean Architecture, regras de negócio, JWT",
          },
          {
            tag: "Dados & Infra",
            title: "SQL Server · PostgreSQL · Docker",
            detail: "Modelagem relacional, migrations e containers",
          },
          {
            tag: "Complemento",
            title: "n8n & Integrações com IA",
            detail: "Automação de fluxos conectada ao sistema",
            isComplement: true,
          },
        ],
      },
    },
    about: {
      sectionLabel: "Sobre mim",
      title: "Engenharia de software focada em",
      titleHighlight: "sistemas reais e entregas claras.",
      paragraphs: [
        "Atuo como desenvolvedor full stack desde 2025, construindo e evoluindo sistemas web em produção com foco em estabilidade, segurança e manutenção simples a longo prazo.",
        "Minha base principal está no desenvolvimento de APIs REST bem estruturadas, modelagem e consultas em bancos de dados relacionais (SQL Server e PostgreSQL) e interfaces modernas em React com TypeScript. Utilizo automação e IA de forma complementar para acelerar rotinas e integrações quando faz sentido para o negócio.",
      ],
      highlights: [
        {
          title: "Sistemas em produção",
          desc: "Experiência prática desde 2025 desenvolvendo aplicações com autenticação, controle de acesso, logs e deploy containerizado.",
        },
        {
          title: "APIs & Banco de Dados",
          desc: "Back-ends em .NET e Node.js com contratos REST limpos, integridade relacional e consultas pensadas para performance.",
        },
        {
          title: "Entrega por etapas",
          desc: "Projetos divididos em entregas funcionais para validar resultados cedo, manter previsibilidade e evitar retrabalho.",
        },
      ],
    },
    stack: {
      sectionLabel: "Tecnologias",
      title: "Stack",
      titleHighlight: "Principal",
      description:
        "Ferramentas que utilizo no dia a dia para projetar, construir e publicar sistemas web e APIs — com automação e IA atuando como apoio estratégico.",
      complementBadge: "Complemento",
      coreBadge: "Core",
      items: {
        dotnet: {
          name: "C# / .NET",
          category: "Back-end & Arquitetura",
          desc: "ASP.NET Core, Clean Architecture, Entity Framework Core, autenticação JWT e testes automatizados.",
          tags: ["ASP.NET Core", "EF Core", "Clean Arch"],
        },
        react: {
          name: "React / TypeScript",
          category: "Front-end Web",
          desc: "Interfaces responsivas, SPAs rápidas com Vite, componentização limpa e tipagem estática de ponta a ponta.",
          tags: ["React 18", "TypeScript", "Tailwind"],
        },
        node: {
          name: "Node.js",
          category: "Back-end & Serviços",
          desc: "APIs leves, webhooks, microsserviços e integrações assíncronas com serviços externos.",
          tags: ["Webhooks", "TypeScript", "Integrações"],
        },
        python: {
          name: "Python",
          category: "Scripts & Serviços",
          desc: "Automação técnica, processamento de dados, bots e serviços auxiliares de integração.",
          tags: ["Scripts", "Automação", "Dados"],
        },
        database: {
          name: "SQL Server / PostgreSQL",
          category: "Banco de Dados Relacional",
          desc: "Modelagem de dados, relacionamentos, índices, migrations versionadas e consultas SQL otimizadas.",
          tags: ["SQL Server", "PostgreSQL", "Migrations"],
        },
        docker: {
          name: "Docker",
          category: "Infra & Ambientes",
          desc: "Padronização de ambientes de desenvolvimento e produção com Dockerfiles enxutos e Docker Compose.",
          tags: ["Containers", "Docker Compose", "Deploy"],
        },
        rest: {
          name: "APIs REST",
          category: "Comunicação & Segurança",
          desc: "Design de endpoints padronizados, validação de entrada, JWT/Refresh Token e integração entre sistemas.",
          tags: ["REST", "JWT", "Contratos JSON"],
        },
        automation: {
          name: "n8n / IA",
          category: "Automação Complementar",
          desc: "Orquestração de fluxos no n8n e integração com modelos de IA para automatizar tarefas dentro de sistemas existentes.",
          tags: ["n8n", "LLMs", "Webhooks"],
        },
      },
    },
    projects: {
      sectionLabel: "Portfólio",
      title: "Projetos em",
      titleHighlight: "Destaque",
      description:
        "Projetos reais de código aberto no meu GitHub demonstrando arquitetura back-end, aplicações multiplataforma e front-end orientado a performance.",
      viewRepo: "Repositório",
      viewLive: "Ver online",
      viewAllGithub: "Ver todos os repositórios no GitHub",
      items: {
        sso: {
          title: "SSO .NET",
          badge: "113 commits · Clean Architecture",
          description:
            "Sistema centralizado de Single Sign-On em .NET para autenticação e gestão de identidade entre múltiplas aplicações. Estruturado em 4 camadas (API, Application, Domain e Infrastructure), com emissão e validação de JWT, controle de roles/permissões, Docker e suíte de testes.",
          tags: ["C#", ".NET", "Clean Architecture", "JWT", "Docker", "Testes"],
          github: "https://github.com/joaovicsoares/SSO",
        },
        financas: {
          title: "App-Financas",
          badge: "Backend + Mobile",
          description:
            "Aplicação completa de controle financeiro pessoal combinando back-end estruturado (autenticação com refresh token, transações, categorias, carteiras compartilhadas e investimentos) e aplicativo mobile multiplataforma desenvolvido em TypeScript.",
          tags: ["TypeScript", "Backend + Mobile", "React Native", "REST API", "JWT", "Docker"],
          github: "https://github.com/joaovicsoares/App-Financas",
        },
        despachante: {
          title: "templateDespachante",
          badge: "SEO Local · Alta Performance",
          description:
            "Landing page comercial em React e Vite voltada a despachantes veiculares, projetada para carregamento rápido, responsividade mobile, acessibilidade, dados estruturados JSON-LD de SEO local e conversão direta via WhatsApp.",
          tags: ["React", "Vite", "Tailwind CSS", "SEO Local", "JSON-LD"],
          github: "https://github.com/joaovicsoares/templateDespachante",
          live: "https://template-despachante.vercel.app",
        },
      },
    },
    process: {
      sectionLabel: "Metodologia",
      title: "Como",
      titleHighlight: "Trabalho",
      description:
        "Um processo direto e previsível, pensado para manter clareza técnica e entregas constantes do início ao deploy.",
      steps: [
        {
          number: "01",
          title: "Escopo por escrito",
          description:
            "Antes de iniciar o código, alinhamos requisitos, regras de negócio, integrações e entregáveis em um documento objetivo — sem ambiguidade sobre o que será construído.",
        },
        {
          number: "02",
          title: "Entrega por etapas",
          description:
            "O desenvolvimento é dividido em marcos funcionais. Você acompanha a evolução real do sistema e valida cada parte antes de avançarmos para a próxima.",
        },
        {
          number: "03",
          title: "Comunicação assíncrona",
          description:
            "Atualizações frequentes e diretas sobre o andamento, decisões técnicas e próximos passos via WhatsApp e GitHub, respeitando seu tempo sem reuniões desnecessárias.",
        },
      ],
    },
    contact: {
      sectionLabel: "Contato",
      title: "Vamos conversar sobre o",
      titleHighlight: "seu próximo sistema?",
      description:
        "Precisa tirar um sistema web do papel, construir ou evoluir uma API em .NET/Node.js ou integrar processos do seu negócio? Me chame no WhatsApp para alinharmos sua necessidade.",
      whatsappBtn: "Chamar no WhatsApp",
      githubBtn: "Ver GitHub",
      copyEmail: "Copiar e-mail",
      emailCopied: "E-mail copiado!",
      directChannels: "Outros canais diretos",
    },
    footer: {
      role: "Desenvolvedor Full Stack (.NET, React, Node.js)",
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    meta: {
      title: "João Victor Soares | Full Stack Developer (.NET, React, Node.js)",
      description:
        "Full Stack Developer specializing in custom web systems and scalable REST APIs with C#/.NET, React, TypeScript, Node.js, and relational databases.",
    },
    nav: {
      about: "About",
      stack: "Stack",
      projects: "Projects",
      process: "How I Work",
      contact: "Contact",
      whatsappCta: "WhatsApp",
      toggleMenu: "Toggle navigation menu",
    },
    hero: {
      roleBadge: "Full Stack Developer · .NET, React & Node.js",
      name: "João Victor Soares",
      headlineStart: "Custom web systems and APIs,",
      headlineHighlight: "built for production.",
      subtitle:
        "I build end-to-end web applications — from relational database design and REST APIs in C#/.NET and Node.js to fast React and TypeScript interfaces. Automation and AI serve as practical complements to boost efficiency.",
      whatsappBtn: "Chat on WhatsApp",
      githubBtn: "github.com/joaovicsoares",
      quickPillars: [
        "Web Systems & REST APIs",
        "C# / .NET · React · Node.js",
        "SQL Server & PostgreSQL",
        "Docker & Incremental Delivery",
      ],
      blueprint: {
        headerTitle: "system-architecture.ts",
        status: "Production",
        layers: [
          {
            tag: "Front-end",
            title: "React + TypeScript + Vite",
            detail: "Responsive, fast, strongly-typed UIs",
          },
          {
            tag: "Back-end & APIs",
            title: "C# / .NET & Node.js",
            detail: "Clean Architecture, business rules, JWT",
          },
          {
            tag: "Data & Infra",
            title: "SQL Server · PostgreSQL · Docker",
            detail: "Relational modeling, migrations & containers",
          },
          {
            tag: "Complement",
            title: "n8n & AI Integrations",
            detail: "Workflow automation connected to core systems",
            isComplement: true,
          },
        ],
      },
    },
    about: {
      sectionLabel: "About Me",
      title: "Software engineering focused on",
      titleHighlight: "real systems and clear delivery.",
      paragraphs: [
        "Working as a full stack developer since 2025, building and maintaining production web systems with an emphasis on reliability, security, and long-term maintainability.",
        "My core work revolves around well-structured REST APIs, relational database modeling and querying (SQL Server and PostgreSQL), and modern React + TypeScript front-ends. I leverage automation and AI as complementary tools to streamline workflows and integrations where they add real value.",
      ],
      highlights: [
        {
          title: "Production systems",
          desc: "Hands-on experience since 2025 shipping applications with authentication, access control, logging, and containerized deployment.",
        },
        {
          title: "APIs & Databases",
          desc: ".NET and Node.js back-ends with clean REST contracts, relational integrity, and performance-minded queries.",
        },
        {
          title: "Step-by-step delivery",
          desc: "Work broken down into functional milestones to validate progress early, keep predictability, and avoid rework.",
        },
      ],
    },
    stack: {
      sectionLabel: "Technologies",
      title: "Core",
      titleHighlight: "Stack",
      description:
        "Technologies I rely on daily to architect, build, and ship web systems and APIs — with automation and AI acting as a strategic complement.",
      complementBadge: "Complement",
      coreBadge: "Core",
      items: {
        dotnet: {
          name: "C# / .NET",
          category: "Back-end & Architecture",
          desc: "ASP.NET Core, Clean Architecture, Entity Framework Core, JWT authentication, and automated testing.",
          tags: ["ASP.NET Core", "EF Core", "Clean Arch"],
        },
        react: {
          name: "React / TypeScript",
          category: "Web Front-end",
          desc: "Responsive interfaces, fast Vite SPAs, clean component architecture, and end-to-end static typing.",
          tags: ["React 18", "TypeScript", "Tailwind"],
        },
        node: {
          name: "Node.js",
          category: "Back-end & Services",
          desc: "Lightweight APIs, webhooks, microservices, and asynchronous third-party integrations.",
          tags: ["Webhooks", "TypeScript", "Integrations"],
        },
        python: {
          name: "Python",
          category: "Scripts & Tooling",
          desc: "Technical automation, data processing scripts, bots, and auxiliary integration services.",
          tags: ["Scripting", "Automation", "Data"],
        },
        database: {
          name: "SQL Server / PostgreSQL",
          category: "Relational Databases",
          desc: "Schema modeling, relational constraints, indexing, versioned migrations, and optimized SQL queries.",
          tags: ["SQL Server", "PostgreSQL", "Migrations"],
        },
        docker: {
          name: "Docker",
          category: "Infra & Environments",
          desc: "Consistent development and production environments using lean Dockerfiles and Docker Compose.",
          tags: ["Containers", "Docker Compose", "Deploy"],
        },
        rest: {
          name: "REST APIs",
          category: "Communication & Security",
          desc: "Standardized endpoint design, input validation, JWT/Refresh Token flows, and system integration.",
          tags: ["REST", "JWT", "JSON Contracts"],
        },
        automation: {
          name: "n8n / AI",
          category: "Complementary Automation",
          desc: "n8n workflow orchestration and LLM integrations to automate repetitive processes inside existing systems.",
          tags: ["n8n", "LLMs", "Webhooks"],
        },
      },
    },
    projects: {
      sectionLabel: "Portfolio",
      title: "Featured",
      titleHighlight: "Projects",
      description:
        "Open-source projects from my GitHub showcasing back-end architecture, cross-platform applications, and performance-focused front-end work.",
      viewRepo: "Repository",
      viewLive: "Live demo",
      viewAllGithub: "View all repositories on GitHub",
      items: {
        sso: {
          title: "SSO .NET",
          badge: "113 commits · Clean Architecture",
          description:
            "Centralized Single Sign-On system built in .NET for authentication and identity management across multiple client applications. Structured in 4 layers (API, Application, Domain, Infrastructure) with JWT issuance/validation, role permissions, Docker, and automated tests.",
          tags: ["C#", ".NET", "Clean Architecture", "JWT", "Docker", "Tests"],
          github: "https://github.com/joaovicsoares/SSO",
        },
        financas: {
          title: "App-Financas",
          badge: "Backend + Mobile",
          description:
            "Personal finance platform combining a layered back-end API (refresh-token authentication, transactions, categories, shared wallets, and investments) with a cross-platform TypeScript mobile app.",
          tags: ["TypeScript", "Backend + Mobile", "React Native", "REST API", "JWT", "Docker"],
          github: "https://github.com/joaovicsoares/App-Financas",
        },
        despachante: {
          title: "templateDespachante",
          badge: "Local SEO · High Performance",
          description:
            "Commercial React and Vite landing page tailored for vehicle registration agencies, engineered for fast load times, mobile responsiveness, accessibility, LocalBusiness JSON-LD SEO schema, and direct WhatsApp conversion.",
          tags: ["React", "Vite", "Tailwind CSS", "Local SEO", "JSON-LD"],
          github: "https://github.com/joaovicsoares/templateDespachante",
          live: "https://template-despachante.vercel.app",
        },
      },
    },
    process: {
      sectionLabel: "Methodology",
      title: "How I",
      titleHighlight: "Work",
      description:
        "A straightforward, predictable workflow designed to keep technical clarity and steady progress from kickoff to deployment.",
      steps: [
        {
          number: "01",
          title: "Written scope",
          description:
            "Before writing code, we align requirements, business rules, integrations, and deliverables in a clear written document — removing ambiguity around what will be built.",
        },
        {
          number: "02",
          title: "Step-by-step delivery",
          description:
            "Development is broken into functional milestones. You follow real working progress and validate each module early before moving to the next stage.",
        },
        {
          number: "03",
          title: "Async communication",
          description:
            "Clear, regular updates on progress, technical decisions, and next steps via WhatsApp and GitHub — respecting your schedule without unnecessary meetings.",
        },
      ],
    },
    contact: {
      sectionLabel: "Contact",
      title: "Let's talk about",
      titleHighlight: "your next system?",
      description:
        "Need to build a custom web application, evolve a .NET/Node.js API, or connect business workflows? Message me directly on WhatsApp to discuss your scope.",
      whatsappBtn: "Message on WhatsApp",
      githubBtn: "View GitHub",
      copyEmail: "Copy email",
      emailCopied: "Email copied!",
      directChannels: "Other direct channels",
    },
    footer: {
      role: "Full Stack Developer (.NET, React, Node.js)",
      rights: "All rights reserved.",
    },
  },
};
