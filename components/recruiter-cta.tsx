import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function RecruiterCta() {
  return (
    <section className="relative scroll-mt-16 bg-brand-soft py-24 md:py-32">
      <div className="mx-auto w-full max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            For recruiters
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Looking for someone who builds?
          </h2>
        </Reveal>
        <Reveal delay={220}>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            I ship intelligent systems end-to-end — from the AI and backend to
            the interface and the hardware they run on. If that&apos;s the kind
            of engineer your team needs, let&apos;s talk.
          </p>
        </Reveal>
        <Reveal delay={320}>
          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
