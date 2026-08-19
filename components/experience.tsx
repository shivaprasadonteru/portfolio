import { Reveal } from '@/components/reveal'
import { MediaFrame } from '@/components/media-frame'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-16 bg-background py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <h2 className="text-5xl font-semibold tracking-tight text-foreground sm:text-7xl md:text-8xl">
            Experience
          </h2>
        </Reveal>
        <div className="mt-8 h-px w-full bg-border" aria-hidden="true" />
        <Reveal delay={120}>
          <h3 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl md:text-5xl">
            Built an autonomous drone for real-world applications.
          </h3>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-5 font-mono text-base font-medium uppercase tracking-[0.16em] text-primary sm:text-lg">
            Vaagdevi Incubation &amp; Business Accelerator
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <p className="inline-flex w-fit rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-mono text-sm uppercase tracking-[0.12em] text-primary sm:text-base">
                IoT Developer · Drone Systems
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="text-6xl font-semibold tracking-tight text-primary sm:text-7xl">
                  40%
                </span>
                <span className="text-lg font-medium text-foreground/90">
                  drone flight stability improvement
                </span>
              </div>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                Worked hands-on with drone hardware and IoT systems, tuning
                control and sensor logic to make flight measurably more stable.
                The result was a 40% improvement in flight stability — the kind
                of gain that only comes from iterating against real, physical
                feedback rather than a simulator.
              </p>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={160}>
            <div className="grid grid-cols-2 gap-4">
              <MediaFrame
                src="/drone.jpeg"
                alt="Autonomous drone prototype"
                label="Drone prototype"
                aspect="aspect-[4/5]"
                className="max-w-xs"
              />
              <MediaFrame
                src="/drone-experience.jpeg"
                alt="Drone systems demonstration"
                label="Drone demonstration"
                aspect="aspect-[4/5]"
                className="max-w-xs"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
