export interface Project {
  id: string
  title: string
  logo: string
  tagline: string
  summary: string
  description: string
  tech: string[]
  features: string[]
  links: {
    demo: string
    github: string
  }
  status?: string
  category: string
  platforms: string
}

export interface Experience {
  year: string
  role: string
  company: string
  description: string
  highlights: string[]
}

type Locale = 'en' | 'pt'
type Localized<T> = Record<Locale, T>

export const CONTACT_EMAIL = 'contato@linaoliveira.dev'

const bios: Localized<{ name: string, title: string, philosophy: string }> = {
  en: {
    name: 'Carolina Ribeiro Oliveira',
    title: 'Software Engineer',
    philosophy: 'I build my own apps for everyday problems, from a Secret Santa that runs on WhatsApp to an AI trip planner. Software Engineer, frontend and AI.'
  },
  pt: {
    name: 'Carolina Ribeiro Oliveira',
    title: 'Engenheira de Software',
    philosophy: 'Crio meus próprios apps para problemas do dia a dia, de um amigo oculto que roda no WhatsApp a um planejador de viagens com IA. Engenheira de Software, frontend e IA.'
  }
}

// Shared, language-independent project data.
const projectBase = [
  {
    id: 'trem-que-sorteia',
    title: 'Trem que Sorteia',
    logo: '/assets/images/projects/trem-que-sorteia-logo.svg',
    tech: ['Cloudflare Workers', 'D1 (SQLite)', 'Vanilla JS', 'Playwright', 'axe', 'TWA'],
    links: { demo: 'https://tremquesorteia.com.br/?ref=portfolio', github: '#' },
    category: 'UtilitiesApplication',
    platforms: 'Web, Android'
  },
  {
    id: 'itinera',
    title: 'Itinera',
    logo: '/assets/images/projects/itinera-logo.svg',
    tech: ['Next.js 16', 'React 19', 'DynamoDB', 'Gemini', 'Google Maps', 'Playwright'],
    links: { demo: 'https://itinerahub.app/', github: '#' },
    category: 'TravelApplication',
    platforms: 'Web'
  },
  {
    id: 'kicume',
    title: 'Kicumê?',
    logo: '/assets/images/projects/kicume-logo.svg',
    tech: ['React Router 8', 'React 19', 'Cloudflare Workers', 'D1 (SQLite)', 'Tailwind', 'Vitest', 'TWA'],
    links: { demo: 'https://kicume.com/', github: '#' },
    category: 'LifestyleApplication',
    platforms: 'Web, Android'
  },
  {
    id: 'nudge',
    title: 'Nudge',
    logo: '/assets/images/projects/nudge-logo.png',
    tech: ['React 19', 'Vite', 'Zustand', 'Tailwind', 'PWA'],
    links: { demo: 'https://nudge.linaoliveira.dev/', github: '#' },
    category: 'LifestyleApplication',
    platforms: 'Web, Android'
  }
] as const

type ProjectText = Pick<Project, 'tagline' | 'summary' | 'description' | 'features' | 'status'>

const projectTexts: Localized<Record<string, ProjectText>> = {
  en: {
    'trem-que-sorteia': {
      tagline: 'Goes through everyone in a single loop.',
      summary: 'A free Secret Santa app, no sign-up: one gift circle with everyone, two-way restrictions and secret links sent over WhatsApp.',
      description: '"Trem" is how people in Minas Gerais say "thing", so the name means "the thing that draws". It organizes Secret Santa with no sign-up: the draw always forms one single circle with everyone, so there are no closed little groups; couples are kept apart with two-way restrictions; and each person gets a secret link on WhatsApp, so nobody has to be in the same room. It runs entirely on Cloudflare\'s free tier, in plain HTML, CSS and JS with no build step.',
      features: [
        'Single-Circle Draw with Two-Way Restrictions',
        'Secret Links via WhatsApp & "Who Has Opened" Tracker',
        'Shared Gift Wish List',
        'E2E on Chrome, Safari, Firefox, Android & iPhone, WCAG 2.2 AA'
      ],
      status: 'Interface in Portuguese · Android app coming soon to Play Store'
    },
    itinera: {
      tagline: 'Trips planned around real travel times.',
      summary: 'A collaborative trip planner that turns a list of places into an optimized day-by-day itinerary.',
      description: 'Born from a 14-day trip to New York that I planned entirely by hand: amazing, but impossible to repeat for every trip. Itinera does that work for me. It plans each day around hotels, opening hours and real travel times, combining geo-clustering, a route solver and Gemini to optimize the order, and lets travel companions plan together through shared trips and QR invites.',
      features: [
        'Hybrid Itinerary Optimizer (Clustering + TSP + AI)',
        'Real Travel Times & Opening Hours',
        'Collaborative Trips with Roles & QR Invites',
        'Reservations, Notes & Attachments'
      ],
      status: 'Interface in Portuguese'
    },
    kicume: {
      tagline: 'What to cook with what you already have.',
      summary: 'Tell it what\'s in your fridge and it finds a real recipe, sent in by people who cook. No sign-up.',
      description: 'The first version was a form that asked AI for recipes: nobody had tested them, and asking ChatGPT directly gave the same result. So I started over without AI. A single search box understands ingredients, dish type and time all mixed together ("chicken potato quick"), every recipe comes from someone who cooks and goes through moderation, ratings show what actually works, and a cook mode walks you through it step by step with the screen kept awake.',
      features: [
        'One Search for Ingredients, Dish Type & Time',
        '"Kicumê?" Button: a Good Recipe for Right Now',
        'Exact & Household Measures, Scalable Portions',
        'Step-by-Step Cook Mode with Wake Lock'
      ],
      status: 'Interface in Portuguese'
    },
    nudge: {
      tagline: 'Sustainable micro-habits.',
      summary: 'A mobile-first PWA designed to turn small recurring actions into sustainable habits.',
      description: 'My daily tool for turning small recurring actions into sustainable habits. Built with a mobile-first approach, it works completely offline as a PWA and is distributed as a native Android app via TWA.',
      features: [
        'Mobile-First Habit Tracking',
        'Trusted Web Activity (Android)',
        'Offline-First Support',
        'Internationalization (i18n)'
      ],
      status: 'Android app coming soon to Play Store'
    }
  },
  pt: {
    'trem-que-sorteia': {
      tagline: 'Passa por todo mundo numa volta só.',
      summary: 'Sorteio de amigo oculto grátis e sem cadastro: uma roda única com todos, restrições nos dois sentidos e links secretos pelo WhatsApp.',
      description: 'Em Minas, tudo é "trem", então o nome é literalmente "a coisa que sorteia". Ele organiza o amigo oculto sem cadastro: o sorteio sempre forma uma roda única com todo mundo, sem grupinhos fechados; casais não se tiram graças às restrições nos dois sentidos; e cada pessoa recebe o próprio link secreto pelo WhatsApp, sem precisar juntar ninguém. Roda inteiro no plano gratuito da Cloudflare, em HTML, CSS e JS puros, sem etapa de build.',
      features: [
        'Roda Única com Restrições nos Dois Sentidos',
        'Links Secretos pelo WhatsApp e Aviso de Quem Já Abriu',
        'Lista de Presentes Compartilhada',
        'E2E em Chrome, Safari, Firefox, Android e iPhone, WCAG 2.2 AA'
      ],
      status: 'App Android em breve na Play Store'
    },
    itinera: {
      tagline: 'Viagens planejadas com os tempos de deslocamento reais.',
      summary: 'Um planejador de viagens colaborativo que transforma uma lista de lugares em um roteiro otimizado, dia a dia.',
      description: 'Nasceu de uma viagem de 14 dias para Nova York que planejei inteira à mão: incrível, mas impossível de repetir a cada viagem. O Itinera faz esse trabalho por mim. Ele monta cada dia em torno do hotel, dos horários de funcionamento e dos tempos reais de deslocamento, combinando agrupamento geográfico, um solucionador de rotas e o Gemini para otimizar a ordem, e deixa quem viaja junto planejar em conjunto com viagens compartilhadas e convites por QR code.',
      features: [
        'Otimizador Híbrido de Roteiro (Clustering + TSP + IA)',
        'Tempos Reais de Deslocamento e Horários de Funcionamento',
        'Viagens Colaborativas com Papéis e Convites por QR Code',
        'Reservas, Anotações e Anexos'
      ]
    },
    kicume: {
      tagline: 'O que cozinhar com o que você tem em casa.',
      summary: 'Diz o que tem na geladeira e o app acha uma receita de verdade, enviada por quem cozinha. Sem cadastro.',
      description: 'A primeira versão era um formulário que pedia receitas para a IA: ninguém tinha testado aquelas receitas, e perguntar direto ao ChatGPT dava no mesmo. Então recomecei do zero, sem IA. Um campo de busca só entende ingredientes, tipo de prato e tempo misturados ("frango batata rápido"), toda receita vem de quem cozinha e passa por moderação, as notas mostram o que funciona de verdade e o modo cozinhar guia passo a passo, com a tela sempre acesa.',
      features: [
        'Uma Busca para Ingredientes, Tipo de Prato e Tempo',
        'Botão "Kicumê?": uma Receita Boa para Agora',
        'Medidas Exatas e Caseiras, Porções Ajustáveis',
        'Modo Cozinhar Passo a Passo com a Tela Acesa'
      ]
    },
    nudge: {
      tagline: 'Micro-hábitos sustentáveis.',
      summary: 'Um PWA mobile-first feito para transformar pequenas ações recorrentes em hábitos sustentáveis.',
      description: 'Minha ferramenta do dia a dia para transformar pequenas ações recorrentes em hábitos sustentáveis. Feito com abordagem mobile-first, funciona totalmente offline como PWA e é distribuído como app Android nativo via TWA.',
      features: [
        'Acompanhamento de Hábitos Mobile-First',
        'Trusted Web Activity (Android)',
        'Funciona Offline',
        'Internacionalização (i18n)'
      ],
      status: 'App Android em breve na Play Store'
    }
  }
}

const experiences: Localized<Experience[]> = {
  en: [
    {
      year: '2016 - 2022',
      role: 'The Click',
      company: 'University',
      description: 'I stumbled into software engineering. During college, I built a website for my then-boyfriend’s project. He got a 98, I got a career, and eventually, a breakup. Worth it. That weekend something clicked. I was a student who hadn\'t yet found her direction, and suddenly there it was. From that point on, I threw myself into everything: elective classes, extracurriculars, and event organization. I was figuring it out, but at least now I knew which direction to figure it out in.',
      highlights: []
    },
    {
      year: '2019',
      role: 'Frontend Intern',
      company: 'Smarti9',
      description: 'My first job was at Smarti9, and I was on my own almost from day one. The other front-end developer left right as I arrived: no handoff, no guidance. I had to teach myself everything on the job, and honestly, it set the tone for everything that came after.',
      highlights: []
    },
    {
      year: '2020',
      role: 'Contractor',
      company: 'JazzSolutions',
      description: 'From there, a freelance opportunity came up through JazzSolutions, building an MVP for a logistics company. I delivered it, but the client took too long to decide whether to move forward. By the time they did, I had already signed with someone else, BizCapital.',
      highlights: []
    },
    {
      year: '2020 - 2021',
      role: 'Software Engineer',
      company: 'BizCapital',
      description: 'At Biz, where my career really began, I became the engineer I am today, someone who does whatever needs doing: front-end, back-end, mobile, all of it. The highlight? I built BizCapital\'s Pix integration from scratch, right as Brazil\'s now-ubiquitous instant payment system was launching. I\'m incredibly proud of that.',
      highlights: []
    },
    {
      year: '2021 - 2024',
      role: 'Senior Frontend Engineer',
      company: 'Andela',
      description: 'Then Andela knocked on the door, and it felt like a dream: my first international opportunity. I was thriving and even got promoted, but when layoffs started creeping in, I let fear get the better of me and left. I\'ll admit I regret it, and it taught me to make decisions from clarity, not fear. Looking for a fresh start, I landed at LettrLabs.',
      highlights: []
    },
    {
      year: '2024',
      role: 'Frontend Lead',
      company: 'LettrLabs',
      description: 'The product was enchanting: handwritten letters at scale. I was the only front-end engineer, working directly with the co-founder to shape the entire experience. It was intense, a true startup pace, and it taught me a lot about ownership and working under pressure. I left with a clearer sense of what kind of environment brings out my best work.',
      highlights: []
    },
    {
      year: '2025 - Present',
      role: 'AI Software Engineer',
      company: 'iFood',
      description: 'Coming out of that, I wanted the opposite: a large, structured company and stability. So I joined iFood as a front-end engineer. Except the project I landed on had no front-end to build. I recognized an opportunity to reinvent myself and pivoted into AI engineering: multi-agent systems, LangChain, MCP servers, and memory management. A whole new world.',
      highlights: []
    }
  ],
  pt: [
    {
      year: '2016 - 2022',
      role: 'O Clique',
      company: 'Faculdade',
      description: 'Caí na engenharia de software meio por acaso. Na faculdade, fiz um site para o projeto do meu então namorado. Ele tirou 98, eu ganhei uma carreira e, mais tarde, um término. Valeu a pena. Naquele fim de semana algo fez clique. Eu era uma estudante que ainda não tinha encontrado o seu rumo e, de repente, ali estava ele. A partir daí, me joguei em tudo: optativas, atividades extracurriculares e organização de eventos. Eu ainda estava descobrindo o caminho, mas pelo menos já sabia em que direção procurar.',
      highlights: []
    },
    {
      year: '2019',
      role: 'Estagiária de Frontend',
      company: 'Smarti9',
      description: 'Meu primeiro emprego foi na Smarti9, e fiquei por conta própria quase desde o primeiro dia. O outro dev front-end saiu bem quando eu cheguei: sem passagem de bastão, sem orientação. Tive que aprender tudo na prática e, sinceramente, isso deu o tom de tudo o que veio depois.',
      highlights: []
    },
    {
      year: '2020',
      role: 'Freelancer',
      company: 'JazzSolutions',
      description: 'Depois surgiu um freela pela JazzSolutions, construindo o MVP de uma empresa de logística. Entreguei, mas o cliente demorou demais para decidir se seguiria em frente. Quando decidiu, eu já tinha assinado com outra empresa, a BizCapital.',
      highlights: []
    },
    {
      year: '2020 - 2021',
      role: 'Engenheira de Software',
      company: 'BizCapital',
      description: 'Na Biz, onde minha carreira começou de verdade, virei a engenheira que sou hoje, alguém que faz o que precisa ser feito: front-end, back-end, mobile, tudo. O destaque? Construí do zero a integração da BizCapital com o Pix, bem no lançamento do sistema de pagamentos instantâneos que hoje está em todo lugar no Brasil. Tenho muito orgulho disso.',
      highlights: []
    },
    {
      year: '2021 - 2024',
      role: 'Engenheira Frontend Sênior',
      company: 'Andela',
      description: 'Aí a Andela bateu à porta, e parecia um sonho: minha primeira oportunidade internacional. Eu estava indo muito bem e até fui promovida, mas quando as demissões começaram a rondar, deixei o medo falar mais alto e saí. Confesso que me arrependo, e aprendi a tomar decisões com clareza, não com medo. Em busca de um recomeço, fui parar na LettrLabs.',
      highlights: []
    },
    {
      year: '2024',
      role: 'Frontend Lead',
      company: 'LettrLabs',
      description: 'O produto era encantador: cartas escritas à mão em escala. Eu era a única engenheira front-end, trabalhando direto com o cofundador para desenhar toda a experiência. Foi intenso, ritmo de startup de verdade, e me ensinou muito sobre ownership e trabalhar sob pressão. Saí com uma noção mais clara de que tipo de ambiente tira o meu melhor.',
      highlights: []
    },
    {
      year: '2025 - Atual',
      role: 'Engenheira de Software de IA',
      company: 'iFood',
      description: 'Depois disso, eu queria o oposto: uma empresa grande, estruturada, e estabilidade. Então entrei no iFood como engenheira front-end. Só que o projeto em que caí não tinha front-end para construir. Vi ali a chance de me reinventar e migrei para engenharia de IA: sistemas multiagentes, LangChain, servidores MCP e gestão de memória. Um mundo totalmente novo.',
      highlights: []
    }
  ]
}

export const usePortfolio = () => {
  const { locale } = useI18n()
  const lang = computed<Locale>(() => (locale.value === 'pt' ? 'pt' : 'en'))

  const bio = computed(() => bios[lang.value])

  const projects = computed<Project[]>(() =>
    projectBase.map(p => ({
      ...p,
      tech: [...p.tech],
      links: { ...p.links },
      ...projectTexts[lang.value][p.id]
    }))
  )

  const experience = computed(() => experiences[lang.value])

  const { public: { siteUrl } } = useRuntimeConfig()
  const personId = `${siteUrl}/#person`

  const personSchema = computed(() => ({
    '@type': 'Person',
    '@id': personId,
    name: bio.value.name,
    alternateName: 'Lina Oliveira',
    jobTitle: bio.value.title,
    description: bio.value.philosophy,
    url: `${siteUrl}/`,
    image: `${siteUrl}/logo.png`,
    email: `mailto:${CONTACT_EMAIL}`,
    worksFor: { '@type': 'Organization', name: 'iFood' },
    sameAs: [
      'https://github.com/Caroliveira',
      'https://www.linkedin.com/in/carolina-ribeiro-oliveira'
    ],
    knowsAbout: [
      'Frontend Engineering',
      'AI Engineering',
      'React',
      'TypeScript',
      'Next.js',
      'Nuxt',
      'Python',
      'Kotlin',
      'Cloudflare Workers',
      'Progressive Web Apps',
      'Multi-agent systems',
      'LangChain',
      'Model Context Protocol (MCP)'
    ]
  }))

  return {
    bio,
    projects,
    experience,
    siteUrl,
    personId,
    personSchema
  }
}
