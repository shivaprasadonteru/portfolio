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
            I&apos;m Shiva Prasad Onteru — a developer who is happiest at the
            point where software, AI and hardware meet.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            My work spans AI-powered education platforms used by thousands of
            students, personalized learning systems, and autonomous drone
            control. I care about building things that leave the demo stage —
            systems that stay stable, scale to real users, and earn recognition
            because they genuinely work.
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
