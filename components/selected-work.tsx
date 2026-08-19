import { Reveal } from '@/components/reveal'

export function SelectedWork() {
  return (
    <section
      id="work"
      className="relative scroll-mt-16 border-t border-border bg-background pt-24 pb-0 md:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            Projects
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Projects
          </h2>
        </Reveal>
        <div className="mt-8 h-px w-full bg-border" aria-hidden="true" />
      </div>
    </section>
  )
}
