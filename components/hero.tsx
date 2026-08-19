import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Trophy, User } from 'lucide-react'

/**
 * Opening personal hero: PERSON → NAME → IDENTITY → WORK.
 * The circular portrait uses the user's own uploaded photo when `profileSrc`
 * is set. Otherwise a premium placeholder marks where the real photo belongs —
 * no fake or AI-generated person is ever shown.
 */
export function Hero({ profileSrc }: { profileSrc?: string }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-background pt-20 pb-20 md:pt-28 md:pb-28"
    >
      {/* soft technical backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(60% 55% at 78% 18%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
        {/* LEFT — circular portrait */}
        <div className="flex justify-center md:-translate-y-8 md:justify-start">
          <div className="group relative">
            <svg
              viewBox="0 0 100 100"
              className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] -rotate-90"
              aria-hidden
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="0.8"
                strokeLinecap="round"
                className="animate-ring-draw opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              />
            </svg>

            <div className="reveal-scale" data-visible="true">
              <div className="relative h-56 w-56 overflow-hidden rounded-full border border-border bg-brand-soft shadow-[0_30px_80px_-30px_rgba(20,40,120,0.55)] transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:h-64 sm:w-64 md:h-72 md:w-72">
                {profileSrc ? (
                  <Image
                    src={profileSrc}
                    alt="Portrait of Shiva Prasad Onteru"
                    fill
                    priority
                    className="object-cover"
                    sizes="288px"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <User className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary/80">
                      Your photo
                    </span>
                    <span className="max-w-[16ch] px-4 text-xs text-muted-foreground">
                      Upload your portrait to place it here
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* subtle depth glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-primary/10 blur-2xl"
            />
          </div>
        </div>

        {/* RIGHT — identity block */}
        <div className="flex flex-col">
          <p
            className="reveal font-mono text-xs uppercase tracking-[0.28em] text-primary"
            data-visible="true"
            style={{ '--reveal-delay': '150ms' } as React.CSSProperties}
          >
            Portfolio · 2024
          </p>

          <h1
            className="reveal mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl"
            data-visible="true"
            style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
          >
            Shiva Prasad
            <br />
            Onteru
          </h1>

          <p
            className="reveal mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-foreground/90 sm:text-xl"
            data-visible="true"
            style={{ '--reveal-delay': '420ms' } as React.CSSProperties}
          >
            <span>Software Developer</span>
            <span className="text-primary">·</span>
            <span>AI Developer</span>
          </p>

          <p
            className="reveal mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            data-visible="true"
            style={{ '--reveal-delay': '560ms' } as React.CSSProperties}
          >
           I’m Shiva Prasad, a Software Developer and B.Tech CSE (Data Science) student at Vaagdevi Engineering College, with a CGPA of 8.5. I work across AI, full-stack development, and automation, building practical and scalable technology solutions.

          </p>

          {/* Key achievement */}
          <div
            className="reveal mt-8 flex items-start gap-3 rounded-2xl border border-border bg-secondary/60 p-4"
            data-visible="true"
            style={{ '--reveal-delay': '700ms' } as React.CSSProperties}
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Trophy className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold">
                NASA Space Apps Challenge India 2024
              </p>
              <p className="text-sm text-muted-foreground">
                National Winner · People&apos;s Choice Award
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div
            className="reveal mt-9 flex flex-wrap items-center gap-4"
            data-visible="true"
            style={{ '--reveal-delay': '840ms' } as React.CSSProperties}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Explore my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href="/resume.pdf"
              download="Shiva-Prasad-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
            >
              View Resume
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
