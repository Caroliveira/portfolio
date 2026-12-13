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
  // 'product': a business others pay for; 'personal': an app born from Lina's own everyday problems.
  kind: 'product' | 'personal'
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
    philosophy: 'I build my own products and apps: Cãozada, for people who care for dogs as a business, and apps for everyday problems, from a Secret Santa that runs on WhatsApp to an AI trip planner. Software Engineer, frontend and AI.'
  },
  pt: {
    name: 'Carolina Ribeiro Oliveira',
    title: 'Engenheira de Software',
    philosophy: 'Crio meus próprios produtos e apps: o Cãozada, para quem cuida de cães como negócio, e apps para problemas do dia a dia, de um amigo oculto que roda no WhatsApp a um planejador de viagens com IA. Engenheira de Software, frontend e IA.'
  }
}

// Shared, language-independent project data.
const projectBase = [
  {
    id: 'caozada',
    title: 'Cãozada',
    logo: '/assets/images/projects/caozada-logo.png',
    tech: ['React 19', 'Vite', 'Hono', 'Cloudflare Workers', 'D1 (SQLite)', 'MCP', 'Playwright', 'axe', 'PWA'],
    links: { demo: 'https://caozada.com.br/?ref=portfolio', github: '#' },
    category: 'BusinessApplication',
    platforms: 'Web',
    kind: 'product'
  },
  {
    id: 'trem-que-sorteia',
    title: 'Trem que Sorteia',
    logo: '/assets/images/projects/trem-que-sorteia-logo.svg',
    tech: ['Cloudflare Workers', 'D1 (SQLite)', 'Vanilla JS', 'Playwright', 'axe', 'TWA'],
    links: { demo: 'https://tremquesorteia.com.br/?ref=portfolio', github: '#' },
    category: 'UtilitiesApplication',
    platforms: 'Web, Android',
    kind: 'personal'
  },
  {
    id: 'itinera',
    title: 'Itinera',
    logo: '/assets/images/projects/itinera-logo.svg',
    tech: ['Next.js 16', 'React 19', 'DynamoDB', 'Gemini', 'Google Maps', 'Playwright'],
    links: { demo: 'https://itinerahub.app/', github: '#' },
    category: 'TravelApplication',
    platforms: 'Web',
    kind: 'personal'
  },
  {
    id: 'kicume',
    title: 'Kicumê?',
    logo: '/assets/images/projects/kicume-logo.svg',
    tech: ['React Router 8', 'React 19', 'Cloudflare Workers', 'D1 (SQLite)', 'OpenAI', 'Tailwind', 'Vitest', 'Playwright', 'TWA'],
    links: { demo: 'https://kicume.com/?ref=portfolio', github: '#' },
    category: 'LifestyleApplication',
    platforms: 'Web, Android',
    kind: 'personal'
  },
  {
    id: 'nudge',
    title: 'Nudge',
    logo: '/assets/images/projects/nudge-logo.png',
    tech: ['React 19', 'Vite', 'Zustand', 'Tailwind', 'PWA'],
    links: { demo: 'https://nudge.linaoliveira.dev/', github: '#' },
    category: 'LifestyleApplication',
    platforms: 'Web, Android',
    kind: 'personal'
  }
] as const

type ProjectText = Pick<Project, 'tagline' | 'summary' | 'description' | 'features' | 'status'>

const projectTexts: Localized<Record<string, ProjectText>> = {
  en: {
    caozada: {
      tagline: 'No more loose spreadsheets: every dog in one tap.',
      summary: 'Roll call, daily sheet, boarding, training sessions and each owner\'s monthly bill, for people who care for dogs as a business.',
      description: 'My first product built for other people, not for me. It started at a dog daycare where the roll call lived on a printed sheet and attendance was counted by hand at the end of the month to bill the owners. The daily sheet still looks like the paper one, with taps instead of a highlighter; it works offline without losing a single tap; and each owner\'s bill comes out ready to send on WhatsApp. Businesses with many dogs send a photo of their notebook to the AI assistant they already use, and it signs everyone up for them.',
      features: [
        'Daily sheet that looks like paper, with taps instead of a highlighter',
        'Works offline without losing a tap',
        'Monthly bill per owner, ready to send on WhatsApp',
        'Import a notebook or spreadsheet through your AI assistant'
      ],
      status: 'Interface in Portuguese · for dog daycares, boarding and trainers'
    },
    'trem-que-sorteia': {
      tagline: 'Goes through everyone in a single loop.',
      summary: 'A free Secret Santa app, no sign-up: one gift circle with everyone, two-way restrictions and secret links sent over WhatsApp.',
      description: '"Trem" is how people in Minas Gerais say "thing", so the name means "the thing that draws". It organizes Secret Santa with no sign-up: the draw always forms one single circle with everyone, so there are no closed little groups; couples are kept apart with two-way restrictions; and each person gets a secret link on WhatsApp, so nobody has to be in the same room.',
      features: [
        'Single-circle draw with two-way restrictions',
        'Secret links via WhatsApp & "who has opened" tracker',
        'Shared gift wish list',
        'Tested on iPhone, Android & desktop, built for accessibility'
      ],
      status: 'Interface in Portuguese · Android app coming soon to Play Store'
    },
    itinera: {
      tagline: 'Trips planned around real travel times.',
      summary: 'A collaborative trip planner that turns a list of places into an optimized day-by-day itinerary.',
      description: 'Born from a 14-day trip to New York that I planned entirely by hand: amazing, but impossible to repeat for every trip. Itinera does that work for me. It plans each day around your hotel, opening hours and real travel times, with AI to find the best order, and lets travel companions plan together through shared trips and QR invites.',
      features: [
        'Itinerary built for you, in the best order',
        'Real travel times & opening hours',
        'Collaborative trips with roles & QR invites',
        'Reservations, notes & attachments'
      ],
      status: 'Interface in Portuguese'
    },
    kicume: {
      tagline: 'What your household eats today, with what\'s already at home.',
      summary: 'Snap the grocery receipt and the app fills in your pantry. Every day it suggests one dish you can make with what you have.',
      description: 'At 5 p.m. nobody wants a list of 40 recipes: they want one answer. So kicumê? became an app for the whole household. The pantry comes from a photo of the grocery receipt, so nobody types in what they bought, and anything you correct sticks for the next receipts. Each day it suggests one dish with what you have and what runs out first, the shopping list builds itself, and spending comes from the same receipts, no spreadsheet. Everyone at home sees the same pantry and list through an invite link.',
      features: [
        'Pantry from a photo of the grocery receipt',
        'One suggestion a day with what you have at home',
        'Shopping list that builds itself',
        'Monthly spending without a spreadsheet'
      ],
      status: 'Interface in Portuguese'
    },
    nudge: {
      tagline: 'Sustainable micro-habits.',
      summary: 'A phone app that turns small recurring actions into habits that last.',
      description: 'My daily tool for turning small recurring actions into habits that last. It was made for the phone first, works with no internet and runs straight from the browser, with an Android app on its way to the Play Store.',
      features: [
        'Made for your phone',
        'Works with no internet',
        'In English and Portuguese'
      ],
      status: 'Android app coming soon to Play Store'
    }
  },
  pt: {
    caozada: {
      tagline: 'Chega de planilha solta: cada cão num toque.',
      summary: 'A chamada, a folha do dia, as hospedagens, as aulas e a conta do mês de cada tutor, para quem cuida de cães como negócio.',
      description: 'Meu primeiro produto feito para outras pessoas, e não para mim. Começou numa creche de cães onde a chamada era uma folha impressa e a presença era contada à mão no fim do mês para cobrar os tutores. A folha do dia continua do jeito do papel, com toques no lugar do grifo; funciona sem internet sem perder nenhum toque; e a conta de cada tutor sai pronta para mandar pelo WhatsApp. Quem tem muitos cães manda a foto do caderno para o assistente de IA que já usa, e ele cadastra tudo sozinho.',
      features: [
        'Folha do dia do jeito do papel, com toques no lugar do grifo',
        'Funciona sem internet sem perder nenhum toque',
        'Conta do mês por tutor, pronta para o WhatsApp',
        'Importa o caderno ou a planilha pelo assistente de IA'
      ],
      status: 'Para creche, hotelzinho e adestrador'
    },
    'trem-que-sorteia': {
      tagline: 'Passa por todo mundo numa volta só.',
      summary: 'Sorteio de amigo oculto grátis e sem cadastro: uma roda única com todos, restrições nos dois sentidos e links secretos pelo WhatsApp.',
      description: 'Em Minas, tudo é "trem", então o nome é literalmente "a coisa que sorteia". Ele organiza o amigo oculto sem cadastro: o sorteio sempre forma uma roda única com todo mundo, sem grupinhos fechados; casais não se tiram graças às restrições nos dois sentidos; e cada pessoa recebe o próprio link secreto pelo WhatsApp, sem precisar juntar ninguém.',
      features: [
        'Roda única com restrições nos dois sentidos',
        'Links secretos pelo WhatsApp e aviso de quem já abriu',
        'Lista de presentes compartilhada',
        'Testado em iPhone, Android e computador, com acessibilidade'
      ],
      status: 'App Android em breve na Play Store'
    },
    itinera: {
      tagline: 'Viagens planejadas com os tempos de deslocamento reais.',
      summary: 'Um planejador de viagens colaborativo que transforma uma lista de lugares em um roteiro otimizado, dia a dia.',
      description: 'Nasceu de uma viagem de 14 dias para Nova York que planejei inteira à mão: incrível, mas impossível de repetir a cada viagem. O Itinera faz esse trabalho por mim. Ele monta cada dia em torno do hotel, dos horários de funcionamento e dos tempos reais de deslocamento, com a ajuda de IA para achar a melhor ordem, e deixa quem viaja junto planejar em conjunto com viagens compartilhadas e convites por QR code.',
      features: [
        'Roteiro montado sozinho, na melhor ordem',
        'Tempos reais de deslocamento e horários de funcionamento',
        'Viagens colaborativas com papéis e convites por QR code',
        'Reservas, anotações e anexos'
      ]
    },
    kicume: {
      tagline: 'O que a sua casa vai comer hoje, com o que já tem.',
      summary: 'Tira foto do cupom do mercado e o app monta a despensa da casa. Todo dia, ele sugere um prato que dá para fazer com o que vocês têm.',
      description: 'Às 17h ninguém quer uma lista de 40 receitas: quer uma resposta. Por isso o kicumê? virou o app da casa. A despensa vem da foto do cupom do mercado, sem ninguém digitar o que comprou, e o que você corrige vale para os próximos cupons. Todo dia ele sugere um prato com o que tem e com o que vai acabar primeiro, a lista de compras se monta sozinha e os gastos saem dos mesmos cupons, sem planilha. Quem mora junto vê a mesma despensa e a mesma lista, por um link de convite.',
      features: [
        'Despensa pela foto do cupom do mercado',
        'Uma sugestão por dia com o que tem em casa',
        'Lista de compras que se monta sozinha',
        'Gastos do mês sem planilha'
      ]
    },
    nudge: {
      tagline: 'Micro-hábitos sustentáveis.',
      summary: 'Um app de celular para transformar pequenas ações recorrentes em hábitos que duram.',
      description: 'Minha ferramenta do dia a dia para transformar pequenas ações recorrentes em hábitos que duram. Foi pensado primeiro para o celular, funciona sem internet e abre direto no navegador, com o app Android a caminho da Play Store.',
      features: [
        'Feito para o celular',
        'Funciona sem internet',
        'Em português e em inglês'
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
