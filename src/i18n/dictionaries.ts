// src/i18n/dictionaries.ts

import { OPEN_DATA_TAXONOMY_EN_BY_PT } from "@/lib/openData/openDataTaxonomyEn";

export type Locale = "pt" | "en";

export type Dict = {
  common: {
    language: string;
    pt: string;
    en: string;

    home: string;
    blog: string;
    aboutUs: string;
    api: string;

    menuTitle: string;
    openMenu: string;
    closeMenu: string;

    settings: string;
    textSize: string;
    textSoon: string;

    signIn: string;
    signUp: string;
    adminPanel: string;

    email: string;
    password: string;
    submit: string;
    createAccount: string;

    themeToLight: string;
    themeToDark: string;
  };

  footer: {
    brand: string;
    tagline: string;
    quickLinks: string;
    contact: string;
    social: string;
    email: string;
    links: {
      home: string;
      blog: string;
      aboutUs: string;
      openData: string;
      commodities: string;
      reports: string;
      api: string;
    };
    socialLinks: {
      instagram: string;
      linkedin: string;
    };
  };

  marketing: {
    hero: {
      title: string;
      subtitle: string;
      ctaPrimary: string;

      // Mantido por compatibilidade.
      cards: Array<{ title: string; desc: string }>;

      // Novo (consolidado com a page.tsx).
      primaryCards: Array<{ href: string; title: string; desc: string }>;
    };

    sections: {
      mission: {
        id: string;
        title: string;
        subtitle: string;
        bullets: string[];
        cta: string;
      };
      programs: {
        id: string;
        title: string;
        subtitle: string;
        cards: string[];
        cardDesc: string;
        cta: string;
      };
      contents: {
        id: string;
        title: string;
        subtitle: string;
        tags: string[];
        cta: string;
      };
      community: {
        id: string;
        title: string;
        subtitle: string;
        ctaPrimary: string;
        ctaSecondary: string;
      };
    };

    aboutInstitute: {
      id: string;
      title: string;
      subtitle: string;
      cards: {
        purpose: { title: string; paragraphs: string[]; tgsLinkText: string };
        delivery: { title: string; bullets: string[] };
        commitments: { title: string; bullets: string[]; openSourceLinkText: string };
        outcomes: { title: string; paragraphs: string[] };
      };
    };

    dedication: {
      id: string;
      title: string;
      subtitle: string;
      people: Array<{ name: string; paragraphs: string[] }>;
      note: { title: string; body: string };
    };

    creator: {
      id: string;
      title: string;
      subtitle: string;
      authorCard: { title: string; body: string };
      contactCard: {
        title: string;
        withUrl: string;
        withoutUrl: string;
        button: string;
      };
    };
  };

  explore: {
    title: string;
    body: string;
    backHome: string;
    join: string;
  };

  join: {
    title: string;
    body: string;
    continue: string;
    backHome: string;
  };

  /** Listagem /blog e navegação do artigo */
  blogsPage: {
    eyebrow: string;
    title: string;
    intro: string;
    backToBlog: string;
    categoryLabel: string;
    tocLabel: string;
  };

  openData: {
    meta: {
      catalogTitle: string;
      catalogDescription: string;
      datasetTitleSuffix: string;
    };
    catalog: {
      pageTitle: string;
      intro: string;
      searchPlaceholder: string;
      clearSearch: string;
      clearSearchAria: string;
      searchAria: string;
    };
    catalogTree: {
      updatedOn: string;
      viewDownloads: string;
      noDatasetsInCategory: string;
      noDatasetsFound: string;
      /** Use `{count}` placeholder */
      datasetCount: string;
      displayGeneral: string;
      displaySourceFallback: string;
      /**PT taxonomy strings from API -> EN labels; empty for pt locale */
      taxonomyEnByPt: Record<string, string>;
    };
    suggest: {
      titleDefault: string;
      titleEmpty: string;
      body: string;
      currentQuery: string;
      thanks: string;
      nameOptional: string;
      emailOptional: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      submit: string;
      submitting: string;
      errorDescribeDataset: string;
      errorRateLimited: string;
      errorGeneric: string;
      errorNetwork: string;
    };
    downloadAll: {
      idle: string;
      loading: string;
    };
    dataset: {
      backToCatalog: string;
      scanLabel: string;
      /** Use `{source}` placeholder */
      officialSourceWithName: string;
      dataDictionary: string;
      lastRelease: string;
      colPeriod: string;
      colFile: string;
      colSize: string;
      manifestUnavailable: string;
      detail: {
        open: string;
        hide: string;
        loading: string;
        unavailable: string;
        generationFailed: string;
        noFiles: string;
        fileType: string;
        shapeTable: string;
        shapeArchive: string;
        shapeWorkbook: string;
        shapeGeospatial: string;
        shapeDocument: string;
        shapeOther: string;
        rows: string;
        columns: string;
        members: string;
        sheets: string;
        columnName: string;
        columnType: string;
        columnMeaning: string;
        meaningOfficial: string;
        meaningInferred: string;
        meaningUnknown: string;
        noMeaning: string;
        undownloadable: string;
      };
    };
  };

  docs: {
    header: {
      eyebrow: string;
      title: string;
    };
    copyMarkdown: string;
    copied: string;
    feedback: {
      title: string;
      subtitle: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      thanks: string;
      errorTooShort: string;
      errorRateLimited: string;
      errorGeneric: string;
      errorNetwork: string;
    };
  };

  reports: {
    index: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
    };
    detail: {
      back: string;
    };
    meta: {
      updated: string;
      coverage: string;
      year: string;
    };
  };
};

export const dictionaries: Record<Locale, Dict> = {
  pt: {
    common: {
      language: "Idioma",
      pt: "Português",
      en: "Inglês",

      home: "Home",
      blog: "Blog",
      aboutUs: "Quem somos",
      api: "API",

      menuTitle: "Menu",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",

      settings: "Configurações",
      textSize: "Tamanho do texto",
      textSoon: "Em breve",

      signIn: "Entrar",
      signUp: "Criar conta",
      adminPanel: "Painel admin",

      email: "Email",
      password: "Senha",
      submit: "Entrar",
      createAccount: "Criar conta",

      themeToLight: "Trocar para light",
      themeToDark: "Trocar para dark",
    },

    footer: {
      brand: "Instituto Forest",
      tagline: "Dados abertos por meio de código aberto.",
      quickLinks: "Links rápidos",
      contact: "Contato",
      social: "Redes sociais",
      email: "contato@institutoforest.org",
      links: {
        home: "Home",
        blog: "Blog",
        aboutUs: "Quem somos",
        openData: "Dados abertos",
        commodities: "Commodities",
        reports: "Reports",
        api: "API",
      },
      socialLinks: {
        instagram: "Instagram",
        linkedin: "LinkedIn",
      },
    },

    marketing: {
      hero: {
        title: "Dados abertos para análises climáticas, financeiras, econômicas e sociais no mundo real.",
        subtitle:
          "Somos uma organização sem fins lucrativos que centraliza dados públicos, publica o esquema completo para reproduzir localmente e automatiza a extração de múltiplas fontes com pipelines abertos. Aqui você encontra dados abertos de órgãos públicos voltados a monitoramento climático, mercados financeiros, mercados de commodities e investimentos bancários.",
        ctaPrimary: "",

        // Mantido por compatibilidade (title/desc apenas).
        cards: [
          {
            title: "Dados abertos",
            desc: "Clima, queimadas e decisão no mundo real.",
          },
          {
            title: "Relatórios",
            desc: "Relatórios automatizados, customizáveis e reproduzíveis localmente.",
          },
          {
            title: "Educação",
            desc: "Espaço aberto que visa o aprendizado e a colaboração.",
          },
          {
            title: "Sobre o Instituto",
            desc: "Missão pública, princípios e compromisso open source.",
          },
        ],

        primaryCards: [],
      },

      // Mantive as rotas/ids atuais.
      sections: {
        mission: {
          id: "open-data",
          title: "Dados abertos",
          subtitle:
            "Catálogo público de séries históricas e variáveis críticas para decisões técnicas, com transparência metodológica e reprodutibilidade.",
          bullets: [
            "Consolidação de fontes públicas em formatos consistentes e prontos para análise.",
            "Documentação clara de variáveis, periodicidade, limites e suposições do dado.",
          ],
          cta: "Abrir página de dados abertos",
        },
        programs: {
          id: "commodities",
          title: "Mercados de commodities",
          subtitle:
            "Variáveis climáticas e de mercado para apoiar produtores, analistas e decisões sob risco.",
          cards: ["Clima e produção", "Indicadores de mercado", "Risco e proteção"],
          cardDesc:
            "Dados e contexto para acompanhar plantio, colheita, oferta, demanda e volatilidade.",
          cta: "Abrir página de commodities",
        },
        contents: {
          id: "reports",
          title: "Relatórios",
          subtitle:
            "Relatórios recorrentes baseados nos dados e pipelines do Instituto, com foco em rastreabilidade e método público.",
          tags: ["Relatório", "Automação", "Reprodutível", "Clima", "Queimadas", "Open source"],
          cta: "Abrir página de relatórios",
        },
        community: {
          id: "education",
          title: "Educação",
          subtitle:
            "Trilhas abertas, com prática guiada, exercícios e ferramentas de estudo para colaboração e capacitação.",
          ctaPrimary: "Abrir educação",
          ctaSecondary: "Ver trilhas",
        },
      },

      aboutInstitute: {
        id: "sobre-o-instituto",
        title: "Instituto Forest",
        subtitle: "Propósito público e compromissos claros para dados abertos úteis no mundo real.",
        cards: {
          purpose: {
            title: "Propósito institucional",
            tgsLinkText: "Teoria Geral dos Sistemas",
            paragraphs: [
              "Nossa atuação parte do entendimento contemporâneo da ciência sobre sistemas: dados públicos de diferentes domínios só geram valor quando tratados como partes interdependentes de uma mesma realidade operacional.",
              "A Teoria Geral dos Sistemas, proposta por Ludwig von Bertalanffy entre as décadas de 1940 e 1960, orienta esta abordagem ao permitir transformar dados em bulk em insights interdisciplinares aplicáveis a decisões concretas.",
              "Por isso, organizamos dados abertos estruturados e auditáveis com transparência metodológica completa, do processo de coleta e validação até a transformação final.",
            ],
          },
          delivery: {
            title: "Entrega e método",
            bullets: [
              "Catálogo de dados abertos e séries históricas padronizadas.",
              "Códigos completos de scraping, processamento e geração de relatórios, disponibilizados gratuitamente.",
              "Reprodutibilidade por versionamento, documentação e trilhas de auditoria.",
              "Contribuição comunitária por práticas open source.",
            ],
          },
          commitments: {
            title: "Compromissos",
            openSourceLinkText: "comunidade open source",
            bullets: [
              "Ser uma instituição sem fins lucrativos que contribui de forma contínua à comunidade open source, com código em github.com/julianopadua/forest-portal e github.com/julianopadua/forest-open-data-pipelines.",
              "Dados abertos de órgãos públicos nacionais: INPE, INMET, CVM, Ibama, IBGE, Conab, ANP e outras fontes relevantes.",
              "Dados de sensoriamento remoto e imagens de satélite.",
              "Dados de investimentos de organizações supranacionais como BID e Banco Mundial.",
              "Análise e reportagem transparentes sobre os dados, séries e relatórios que nós mesmos disponibilizamos, com método reprodutível - sem competir com estudos académicos de sistemas acoplados fora do nosso escopo.",
              "Escalabilidade por automação, modularidade e padrões de dados abertos.",
            ],
          },
          outcomes: {
            title: "Resultados esperados",
            paragraphs: [
              "Reduzir assimetrias de informação e custo de acesso a dados, fortalecendo decisões técnicas em políticas públicas, cadeias produtivas, logística e proteção socioambiental.",
            ],
          },
        },
      },

      dedication: {
        id: "dedicatoria",
        title: "Dedicatória",
        subtitle:
          "Este projeto reconhece um legado de serviço público, conservação e responsabilidade intergeracional.",
        people: [
          {
            name: "Mariceia Barbosa Silva Pádua",
            paragraphs: [
              "Engenheira florestal formada pela Universidade Federal de Lavras, com atuação técnica no serviço público ambiental. Seu trabalho se associa à gestão e proteção de unidades de conservação, com ênfase em manejo, monitoramento e respostas operacionais a riscos ambientais.",
              "Ao assumir responsabilidades de gestão em unidade de conservação estadual, sua trajetória materializa o componente menos visível e mais essencial da conservação: execução contínua, presença em campo e disciplina institucional.",
              "Esta dedicatória registra a dimensão pública desse compromisso e o exemplo de rigor técnico aplicado a um bem coletivo.",
            ],
          },
          {
            name: "Maria Tereza Jorge Pádua",
            paragraphs: [
              "Engenheira agrônoma, ambientalista e conservacionista reconhecida pela contribuição decisiva na criação e consolidação de áreas protegidas no Brasil, com atuação institucional e técnica em políticas de conservação.",
              "Sua trajetória se relaciona à estruturação de instrumentos e redes de conservação, articulando ciência, gestão pública e proteção territorial.",
              "Esta dedicatória sustenta que acesso aberto ao conhecimento, à evidência e ao método é parte do mesmo projeto público que sustenta a conservação: ampliar capacidades e proteger a vida em escala.",
            ],
          },
        ],
        note: {
          title: "Nota de reconhecimento",
          body:
            "O Instituto Forest opera sob uma premissa simples e exigente: confiança pública depende de método público. A abertura do processo é parte do produto.",
        },
      },

      creator: {
        id: "criador",
        title: "Quem eu sou",
        subtitle: "Autoria, responsabilidade e canal de contato.",
        authorCard: {
          title: "Juliano Pádua",
          body:
            "Criador do Instituto Forest. Esta seção será refinada a partir do currículo, com foco em trajetória técnica, pesquisa aplicada, engenharia de dados e compromisso com transparência reprodutível.",
        },
        contactCard: {
          title: "Contato e portfólio",
          withUrl: "Canal de contato e referências profissionais via portfólio.",
          withoutUrl: "Defina NEXT_PUBLIC_PORTFOLIO_URL para habilitar o redirecionamento ao portfólio.",
          button: "Abrir portfólio",
        },
      },
    },

    explore: {
      title: "Explorar como visitante",
      body:
        "Aqui você pode navegar por conteúdos públicos do Instituto Forest sem criar uma conta. Algumas funcionalidades ficam restritas para membros.",
      backHome: "Voltar para a home",
      join: "Fazer parte do Instituto",
    },

    join: {
      title: "Fazer parte do Instituto",
      body:
        "Criar uma conta permite salvar progresso, participar da comunidade e acessar conteúdos e ferramentas exclusivas. Nesta versão inicial, o fluxo de cadastro ainda será conectado.",
      continue: "Continuar para cadastro",
      backHome: "Voltar para a home",
    },

    blogsPage: {
      eyebrow: "Publicações / Blog",
      title: "Notas do fundador",
      intro:
        "Textos sobre dados abertos, automação, meio ambiente e o modo como o Forest Portal organiza informação pública.",
      backToBlog: "Voltar para o blog",
      categoryLabel: "Blog",
      tocLabel: "Sumário",
    },

    openData: {
      meta: {
        catalogTitle: "Dados abertos | Instituto Forest",
        catalogDescription:
          "Catálogo público de arquivos em storage e links às fontes oficiais, organizados por conjunto de dados e período.",
        datasetTitleSuffix: " | Dados abertos | Instituto Forest",
      },
      catalog: {
        pageTitle: "Dados abertos",
        intro:
          "Arquivos no Storage público e links diretos às fontes oficiais, organizados por dataset e período.",
        searchPlaceholder: "Buscar datasets…",
        clearSearch: "Limpar",
        clearSearchAria: "Limpar busca",
        searchAria: "Buscar datasets",
      },
      catalogTree: {
        updatedOn: "Atualizado em:",
        viewDownloads: "Ver downloads",
        noDatasetsInCategory: "Nenhum dataset nesta categoria ainda.",
        noDatasetsFound: "Nenhum dataset encontrado.",
        datasetCount: "{count} datasets",
        displayGeneral: "Geral",
        displaySourceFallback: "Fonte",
        taxonomyEnByPt: {},
      },
      suggest: {
        titleDefault: "Não encontrou o que procurava?",
        titleEmpty: "Não encontramos o que você procurava",
        body:
          "Descreva o dataset que você gostaria de ver aqui e nós avaliaremos para implementar.",
        currentQuery: "Sua busca atual:",
        thanks: "Obrigado! Recebemos sua sugestão e vamos avaliar.",
        nameOptional: "Nome (opcional)",
        emailOptional: "E-mail para retorno (opcional)",
        descriptionLabel: "Descrição do dataset",
        descriptionPlaceholder:
          "Ex.: Dados mensais de produção de petróleo da ANP por estado, desde 2010.",
        submit: "Enviar sugestão",
        submitting: "Enviando…",
        errorDescribeDataset: "Por favor, descreva o dataset que você procura.",
        errorRateLimited: "Aguarde um instante antes de enviar novamente.",
        errorGeneric: "Não foi possível enviar agora. Tente novamente em alguns minutos.",
        errorNetwork: "Falha de rede. Verifique sua conexão e tente novamente.",
      },
      downloadAll: {
        idle: "Copiar URLs da coleção",
        loading: "Copiando…",
      },
      dataset: {
        backToCatalog: "Voltar para o catálogo",
        scanLabel: "Varredura:",
        officialSourceWithName: "Fonte oficial ({source})",
        dataDictionary: "Dicionário de dados",
        lastRelease: "Último release:",
        colPeriod: "Referência",
        colFile: "Arquivo",
        colSize: "Tamanho",
        manifestUnavailable:
          "A lista de arquivos deste dataset ainda não está publicada. Use a fonte oficial enquanto o manifesto não estiver disponível.",
        detail: {
          open: "Informações detalhadas",
          hide: "Ocultar informações detalhadas",
          loading: "Carregando informações detalhadas…",
          unavailable: "Informações detalhadas indisponíveis para este dataset.",
          generationFailed: "Não foi possível gerar o detalhamento deste dataset.",
          noFiles: "Nenhum arquivo detalhado foi publicado.",
          fileType: "Tipo",
          shapeTable: "Tabela",
          shapeArchive: "Arquivo compactado",
          shapeWorkbook: "Planilha",
          shapeGeospatial: "Geoespacial",
          shapeDocument: "Documento",
          shapeOther: "Outro",
          rows: "linhas",
          columns: "colunas",
          members: "itens",
          sheets: "abas",
          columnName: "Coluna",
          columnType: "Tipo",
          columnMeaning: "Significado",
          meaningOfficial: "Dicionário oficial",
          meaningInferred: "Inferido",
          meaningUnknown: "Desconhecido",
          noMeaning: "Sem descrição publicada.",
          undownloadable: "Arquivos não obtidos",
        },
      },
    },

    docs: {
      header: {
        eyebrow: "Referência da API",
        title: "API de Dados Abertos Forest",
      },
      copyMarkdown: "Copiar Markdown",
      copied: "Copiado",
      feedback: {
        title: "Encontrou algum erro?",
        subtitle:
          "Se algo nesta página estiver incorreto, desatualizado ou faltando, escreva abaixo:",
        emailLabel: "Email (opcional)",
        emailPlaceholder: "você@exemplo.com",
        messageLabel: "O que está errado ou faltando?",
        messagePlaceholder: "Descreva o problema ou a sugestão.",
        submit: "Enviar",
        sending: "Enviando...",
        thanks: "Obrigado. Sua mensagem foi enviada.",
        errorTooShort: "Por favor, descreva o problema com pelo menos algumas palavras.",
        errorRateLimited: "Muitas solicitações. Aguarde alguns instantes e tente novamente.",
        errorGeneric: "Não foi possível enviar agora. Tente novamente em instantes.",
        errorNetwork: "Falha de rede ao enviar a mensagem.",
      },
    },

    reports: {
      index: {
        eyebrow: "Publicações / Relatórios",
        title: "Relatórios analíticos",
        paragraphs: [
          "Esta seção reúne relatórios analíticos elaborados a partir de bases públicas e atualizados por pipelines reprodutíveis, integralmente auditáveis no catálogo de dados abertos. O conteúdo combina indicadores quantitativos com leitura contextual redigida com apoio de inteligência artificial.",
          "Cada relatório indica referências externas, como notícias e estudos correlatos, destinadas a ampliar a análise. Essas referências não substituem a consulta às fontes primárias.",
        ],
      },
      detail: {
        back: "Voltar para relatórios",
      },
      meta: {
        updated: "Atualizado",
        coverage: "Cobertura",
        year: "Ano",
      },
    },
  },

  en: {
    common: {
      language: "Language",
      pt: "Portuguese",
      en: "English",

      home: "Home",
      blog: "Blog",
      aboutUs: "About us",
      api: "API",

      menuTitle: "Menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",

      settings: "Settings",
      textSize: "Text size",
      textSoon: "Soon",

      signIn: "Sign in",
      signUp: "Create account",
      adminPanel: "Admin panel",

      email: "Email",
      password: "Password",
      submit: "Sign in",
      createAccount: "Create account",

      themeToLight: "Switch to light",
      themeToDark: "Switch to dark",
    },

    footer: {
      brand: "Instituto Forest",
      tagline: "Open data through open source.",
      quickLinks: "Quick links",
      contact: "Contact",
      social: "Social",
      email: "contato@institutoforest.org",
      links: {
        home: "Home",
        blog: "Blog",
        aboutUs: "About us",
        openData: "Open data",
        commodities: "Commodities",
        reports: "Reports",
        api: "API",
      },
      socialLinks: {
        instagram: "Instagram",
        linkedin: "LinkedIn",
      },
    },

    marketing: {
      hero: {
        title: "Open data for wildfires, climate, and real-world decisions.",
        subtitle:
          "We are a nonprofit organization that centralizes public data, publishes the full local replication scheme, and automates extraction from multiple sources with open pipelines. Here you can access open data from public agencies focused on climate monitoring, financial markets, commodities markets, and banking investments.",
        ctaPrimary: "",

        // Kept for compatibility (title/desc only).
        cards: [
          {
            title: "Open data",
            desc: "Climate, fires, and decision-making in the real world.",
          },
          {
            title: "Reports",
            desc: "Automated, customizable reports that can be reproduced locally.",
          },
          {
            title: "Education",
            desc: "An open space focused on learning and collaboration.",
          },
          {
            title: "About the Institute",
            desc: "Public mission, principles, and an open source commitment.",
          },
        ],

        // New (aligned with page.tsx): includes href.
        primaryCards: [],
      },

      sections: {
        mission: {
          id: "open-data",
          title: "Open data",
          subtitle:
            "A public catalog of time series and critical variables for technical decisions, with methodological transparency and reproducibility.",
          bullets: [
            "Unified public sources in consistent formats ready for analysis.",
            "Clear documentation of variables, cadence, constraints, and assumptions.",
          ],
          cta: "Open the open data page",
        },
        programs: {
          id: "commodities",
          title: "Commodities markets",
          subtitle:
            "Climate and market variables to support producers, analysts, and risk-aware decisions.",
          cards: ["Climate and production", "Market indicators", "Risk and hedging"],
          cardDesc:
            "Data and context to track planting, harvest, supply, demand, and volatility.",
          cta: "Open the commodities page",
        },
        contents: {
          id: "reports",
          title: "Reports",
          subtitle:
            "Recurring reports based on the Institute data and pipelines, focused on traceability and public method.",
          tags: ["Reports", "Automation", "Reproducible", "Climate", "Fires", "Open source"],
          cta: "Open the reports page",
        },
        community: {
          id: "education",
          title: "Education",
          subtitle:
            "Open learning tracks with guided practice, exercises, and study tools for collaboration and capacity building.",
          ctaPrimary: "Open education",
          ctaSecondary: "View tracks",
        },
      },

      aboutInstitute: {
        id: "sobre-o-instituto",
        title: "Instituto Forest",
        subtitle: "Public purpose and clear commitments for useful open data in the real world.",
        cards: {
          purpose: {
            title: "Institutional purpose",
            tgsLinkText: "General Systems Theory",
            paragraphs: [
              "Our work is grounded in contemporary systems science: public data from different domains only creates value when treated as interdependent parts of the same operational reality.",
              "General Systems Theory, proposed by Ludwig von Bertalanffy from the 1940s to the 1960s, informs this approach by enabling bulk data to be transformed into interdisciplinary insights for real decisions.",
              "For this reason, we organize open, structured, auditable data with full methodological transparency, from collection and validation to final transformation.",
            ],
          },
          delivery: {
            title: "Delivery and method",
            bullets: [
              "Open data catalog and standardized historical series.",
              "Full scraping, processing, and report-generation code, published for free.",
              "Reproducibility through versioning, documentation, and audit trails.",
              "Community contribution through open source practices.",
            ],
          },
          commitments: {
            title: "Commitments",
            openSourceLinkText: "open source community",
            bullets: [
              "Operating as a nonprofit institution that contributes continuously to the open source community, with code at github.com/julianopadua/forest-portal and github.com/julianopadua/forest-open-data-pipelines.",
              "Open data from national public agencies: INPE, INMET, CVM, Ibama, IBGE, Conab, ANP, and other relevant sources.",
              "Remote sensing and satellite imagery data.",
              "Investment data from supranational organizations such as the IDB and World Bank.",
              "Transparent analysis and reporting on the data, series, and reports we ourselves publish, with a reproducible method - without claiming coupled-systems studies outside our scope.",
              "Scalability through automation, modularity, and open data standards.",
            ],
          },
          outcomes: {
            title: "Expected outcomes",
            paragraphs: [
              "Reduce information asymmetries and the cost of accessing data, strengthening technical decisions in public policy, supply chains, logistics, and socio-environmental protection.",
            ],
          },
        },
      },

      dedication: {
        id: "dedicatoria",
        title: "Dedication",
        subtitle:
          "This project acknowledges a legacy of public service, conservation, and intergenerational responsibility.",
        people: [
          {
            name: "Mariceia Barbosa Silva Pádua",
            paragraphs: [
              "A forest engineer trained at the Federal University of Lavras, with technical work in public environmental service. Her work relates to the management and protection of conservation units, with emphasis on stewardship, monitoring, and operational responses to environmental risks.",
              "By taking on management responsibilities in a state conservation unit, her trajectory reflects the less visible and most essential side of conservation: continuous execution, field presence, and institutional discipline.",
              "This dedication records the public dimension of that commitment and the example of technical rigor applied to a collective good.",
            ],
          },
          {
            name: "Maria Tereza Jorge Pádua",
            paragraphs: [
              "An agronomist, environmentalist, and conservationist recognized for a decisive contribution to the creation and consolidation of protected areas in Brazil, with institutional and technical work in conservation policy.",
              "Her trajectory relates to building conservation instruments and networks, bridging science, public management, and territorial protection.",
              "This dedication argues that open access to knowledge, evidence, and method is part of the same public project that sustains conservation: expanding capabilities and protecting life at scale.",
            ],
          },
        ],
        note: {
          title: "Recognition note",
          body:
            "Instituto Forest operates under a simple and demanding premise: public trust depends on public method. Opening the process is part of the product.",
        },
      },

      creator: {
        id: "criador",
        title: "Who I am",
        subtitle: "Authorship, accountability, and a contact channel.",
        authorCard: {
          title: "Juliano Pádua",
          body:
            "Creator of Instituto Forest. This section will be refined from the CV, focusing on technical trajectory, applied research, data engineering, and a commitment to reproducible transparency.",
        },
        contactCard: {
          title: "Contact and portfolio",
          withUrl: "Contact channel and professional references via portfolio.",
          withoutUrl: "Set NEXT_PUBLIC_PORTFOLIO_URL to enable portfolio redirect.",
          button: "Open portfolio",
        },
      },
    },
    explore: {
      title: "Explore as a visitor",
      body:
        "Here you can browse Instituto Forest public content without creating an account. Some features are restricted to members.",
      backHome: "Back to home",
      join: "Join the Institute",
    },

    join: {
      title: "Join the Institute",
      body:
        "Creating an account lets you save progress, join the community, and access exclusive content and tools. In this early version, the signup flow will be connected later.",
      continue: "Continue to signup",
      backHome: "Back to home",
    },

    blogsPage: {
      eyebrow: "Publications / Blog",
      title: "Founder's notes",
      intro:
        "Notes on open data, automation, the environment, and how the Forest Portal structures public information.",
      backToBlog: "Back to blog",
      categoryLabel: "Blog",
      tocLabel: "On this page",
    },

    openData: {
      meta: {
        catalogTitle: "Open data | Instituto Forest",
        catalogDescription:
          "Public catalog of files in shared storage and links to official sources, organized by dataset and period.",
        datasetTitleSuffix: " | Open data | Instituto Forest",
      },
      catalog: {
        pageTitle: "Open data",
        intro:
          "Files in public storage and direct links to official sources, organized by dataset and period.",
        searchPlaceholder: "Search datasets…",
        clearSearch: "Clear",
        clearSearchAria: "Clear search",
        searchAria: "Search datasets",
      },
      catalogTree: {
        updatedOn: "Updated:",
        viewDownloads: "View downloads",
        noDatasetsInCategory: "No datasets in this category yet.",
        noDatasetsFound: "No datasets found.",
        datasetCount: "{count} datasets",
        displayGeneral: "General",
        displaySourceFallback: "Source",
        taxonomyEnByPt: OPEN_DATA_TAXONOMY_EN_BY_PT,
      },
      suggest: {
        titleDefault: "Did not find what you need?",
        titleEmpty: "We could not find what you searched for",
        body:
          "Describe the dataset you would like to see here and we will review it for a future release.",
        currentQuery: "Your current search:",
        thanks: "Thank you. We received your suggestion and will review it.",
        nameOptional: "Name (optional)",
        emailOptional: "Reply email (optional)",
        descriptionLabel: "Dataset description",
        descriptionPlaceholder:
          "Example: Monthly ANP oil production by state since 2010.",
        submit: "Send suggestion",
        submitting: "Sending…",
        errorDescribeDataset: "Please describe the dataset you are looking for.",
        errorRateLimited: "Please wait a moment before sending again.",
        errorGeneric: "We could not send right now. Try again in a few minutes.",
        errorNetwork: "Network error. Check your connection and try again.",
      },
      downloadAll: {
        idle: "Copy collection URLs",
        loading: "Copying…",
      },
      dataset: {
        backToCatalog: "Back to catalog",
        scanLabel: "Catalog refresh:",
        officialSourceWithName: "Official source ({source})",
        dataDictionary: "Data dictionary",
        lastRelease: "Last release:",
        colPeriod: "Period",
        colFile: "File",
        colSize: "Size",
        manifestUnavailable:
          "The file list for this dataset is not published yet. Use the official source until the manifest is available.",
        detail: {
          open: "Detailed information",
          hide: "Hide detailed information",
          loading: "Loading detailed information…",
          unavailable: "Detailed information is unavailable for this dataset.",
          generationFailed: "Detail metadata could not be generated for this dataset.",
          noFiles: "No detailed files were published.",
          fileType: "Type",
          shapeTable: "Table",
          shapeArchive: "Archive",
          shapeWorkbook: "Workbook",
          shapeGeospatial: "Geospatial",
          shapeDocument: "Document",
          shapeOther: "Other",
          rows: "rows",
          columns: "columns",
          members: "members",
          sheets: "sheets",
          columnName: "Column",
          columnType: "Type",
          columnMeaning: "Meaning",
          meaningOfficial: "Official dictionary",
          meaningInferred: "Inferred",
          meaningUnknown: "Unknown",
          noMeaning: "No published description.",
          undownloadable: "Files not retrieved",
        },
      },
    },

    docs: {
      header: {
        eyebrow: "API Reference",
        title: "Forest Open Data API",
      },
      copyMarkdown: "Copy Markdown",
      copied: "Copied",
      feedback: {
        title: "Found an error?",
        subtitle:
          "If anything on this page is wrong, outdated, or missing, write below and it lands in our inbox.",
        emailLabel: "Email (optional)",
        emailPlaceholder: "you@example.com",
        messageLabel: "What is wrong or missing?",
        messagePlaceholder: "Describe the issue or the suggestion.",
        submit: "Send",
        sending: "Sending...",
        thanks: "Thanks. Your message has been sent.",
        errorTooShort: "Please describe the problem in at least a few words.",
        errorRateLimited: "Too many requests. Please wait a moment and try again.",
        errorGeneric: "We could not send right now. Please try again shortly.",
        errorNetwork: "Network failure while sending the message.",
      },
    },

    reports: {
      index: {
        eyebrow: "Publications / Reports",
        title: "Analytical reports",
        paragraphs: [
          "This section gathers analytical reports built from public datasets and refreshed by reproducible pipelines, fully auditable in the open data catalog. The content combines quantitative indicators with contextual analysis drafted with the support of artificial intelligence.",
          "Each report links to external references, such as news items and related studies, intended to extend the analysis. These references do not replace consultation of the primary sources.",
        ],
      },
      detail: {
        back: "Back to reports",
      },
      meta: {
        updated: "Updated",
        coverage: "Coverage",
        year: "Year",
      },
    },
  },
};
