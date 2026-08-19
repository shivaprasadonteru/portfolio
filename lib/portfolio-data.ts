export type ProjectSection = {
  heading: string
  body: string
}

export type Project = {
  index: string
  slug: string
  title: string
  tagline: string
  /** Local path to the primary uploaded screenshot. Placeholder shown until provided. */
  image?: string
  imageFit?: 'cover' | 'contain'
  imageLabel: string
  sections: ProjectSection[]
  tech: string[]
  recognition?: string
  /** 'text-right' places text on the right (image left); alternates the composition. */
  layout: 'image-right' | 'image-left' | 'image-full'
  tone: 'light' | 'soft' | 'deep'
}

export const PROJECTS: Project[] = [
  {
    index: '01',
    slug: 'exoplanets',
    title: 'Exoplanets',
    tagline: 'Interactive astronomy education powered by AI.',
    image: '/nasa-project.jpeg',
    imageFit: 'contain',
    imageLabel: 'Exoplanets platform screenshot',
    layout: 'image-right',
    tone: 'light',
    sections: [
      {
        heading: 'The idea',
        body: 'Astronomy is hard to make tangible in a classroom. Exoplanets is a full-stack educational platform that turns abstract space science into an interactive, AR-driven experience students can explore on their own.',
      },
      {
        heading: 'The system',
        body: 'A React front end drives AR visualisations, while a FastAPI backend orchestrates an NLP chatbot built on the OpenAI API and LangChain. MongoDB stores lessons, progress and conversational context so learning feels continuous.',
      },
      {
        heading: 'The impact',
        body: 'Reached 1,000+ students, giving them a guided, conversational way to understand planetary systems — with the AI tutor answering questions in natural language on demand.',
      },
    ],
    tech: ['Python', 'FastAPI', 'OpenAI API', 'LangChain', 'MongoDB', 'React.js', 'AR'],
    recognition: 'NASA Space Apps Challenge India 2024 — National Winner · People\u2019s Choice Award',
  },
  {
    index: '02',
    slug: 'skillora',
    title: 'Skillora',
    tagline: 'Personalized learning powered by intelligent recommendations.',
    image: '/skillora.png',
    imageFit: 'contain',
    imageLabel: 'Skillora / Aura interface screenshot',
    layout: 'image-left',
    tone: 'deep',
    sections: [
      {
        heading: 'The idea',
        body: 'Generic course catalogues ignore how each person actually learns. Skillora builds a personalized path for every learner and pairs it with Aura, an AI chatbot that guides them through it.',
      },
      {
        heading: 'The system',
        body: 'A FastAPI service powers the recommendation logic and the Aura assistant, with MongoDB storing learner profiles. Query handling was optimized to keep recommendations responsive as the user base grew.',
      },
      {
        heading: 'The impact',
        body: 'Grew to 500+ users, each receiving tailored content and on-demand help from Aura instead of a one-size-fits-all curriculum.',
      },
    ],
    tech: ['FastAPI', 'MongoDB', 'Aura AI Chatbot', 'Recommendation Engine'],
  },
]
