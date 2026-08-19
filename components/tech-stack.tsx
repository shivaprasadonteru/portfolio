import { Reveal } from '@/components/reveal'

const GROUPS = [
  {
    title: 'Programming Languages',
    items: ['Python', 'C', 'Java', 'R', 'JavaScript'],
  },
  {
    title: 'AIML & Automation',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Scikit-Learn',
      'PyTorch',
      'TensorFlow',
      'Natural Language Processing (NLP)',
      'LLMs',
      'Agentic AI',
      'AI Agents',
      'RAG',
      'AI Automation',
    ],
  },
  {
    title: 'Web Development',
    items: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'JWT', 'OAuth', 'Authentication'],
  },
  {
    title: 'Frameworks & APIs',
    items: [
      'OpenAI API',
      'LangChain',
      'LangGraph',
      'Hugging Face Transformers',
      'FastAPI',
      'Flask',
      'Django',
    ],
  },
  {
    title: 'Database Management',
    items: ['MySQL', 'MongoDB', 'Vector Databases', 'Pinecone'],
  },
  {
    title: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'Clerk',
      'Jupyter Notebook',
      'Google Colab',
      'Docker',
      'Streamlit',
      'Linux',
    ],
  },
  {
    title: 'Coursework',
    items: ['DSA', 'OOPS', 'DBMS', 'OS', 'CN', 'Artificial Intelligence', 'Data Science', 'Software Engineering', 'SDLC'],
  },
]

export function TechStack() {
  return (
    <section id="stack" className="relative scroll-mt-16 bg-brand-soft py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            Skills
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
            Skills
          </h2>
        </Reveal>
        <div className="mt-8 h-px w-full bg-border" aria-hidden="true" />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {GROUPS.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 100}>
              <div className="h-full rounded-3xl border border-border bg-background p-7 transition-shadow duration-300 hover:shadow-[0_28px_60px_-32px_rgba(20,40,120,0.4)]">
                <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-secondary/50 px-3.5 py-1.5 text-sm text-foreground/85 transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
