import { Reveal } from '@/components/reveal'

export function About() {
  return (
    <section id="about" className="relative scroll-mt-16 bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-3xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            About
          </p>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 text-pretty text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            I&apos;m  Shiva Prasad Onteru — an engineer passionate about innovation, building intelligent and scalable systems across software, AI, and hardware to solve real-world problems and turn ambitious ideas into practical technology.

          </p>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
         I’m a Computer Science (Data Science) student and AI-focused developer who builds scalable, real-world software across AI, automation, and intelligent systems. My work includes AI-powered education platforms, personalized learning systems, and autonomous drone technology. I enjoy turning ideas into reliable, production-ready solutions that can serve real users, scale effectively, and create meaningful impact.

          </p>
        </Reveal>
        <Reveal delay={320}>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Whether it&apos;s an AI tutor, a recommendation engine or a flight
            controller, my goal is the same: turn a hard idea into a product
            people can actually use.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
