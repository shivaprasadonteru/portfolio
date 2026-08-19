import { ArrowRight, ArrowUpRight, Trophy } from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'
import { MediaFrame } from '@/components/media-frame'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const TONE_STYLES: Record<Project['tone'], string> = {
  light: 'bg-background text-foreground',
  soft: 'bg-brand-soft text-foreground',
  deep: 'bg-brand-deep text-brand-deep-foreground',
}

export function ProjectChapter({
  project,
  isLast,
}: {
  project: Project
  isLast: boolean
}) {
  const isDeep = project.tone === 'deep'
  const imageLeft = project.layout === 'image-left'
  const fullWidth = project.layout === 'image-full'

  return (
    <article
      id={project.slug}
      className={cn('relative scroll-mt-16 py-12 md:py-20', TONE_STYLES[project.tone])}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Chapter header */}
        <Reveal className="max-w-2xl">
          <div className="flex items-baseline gap-4">
            <span
              className={cn(
                'font-mono text-sm tracking-[0.2em]',
                isDeep ? 'text-brand-deep-foreground/70' : 'text-primary',
              )}
            >
              {project.index} /
            </span>
            <h3 className="text-3xl font-semibold uppercase tracking-tight sm:text-4xl">
              {project.title}
            </h3>
          </div>
          <p
            className={cn(
              'mt-4 text-pretty text-xl font-medium sm:text-2xl',
              isDeep ? 'text-brand-deep-foreground/90' : 'text-foreground/90',
            )}
          >
            {project.tagline}
          </p>
        </Reveal>

        {/* Primary visual */}
        <Reveal variant="scale" delay={120} className="mt-12">
          <MediaFrame
            src={project.image}
            alt={project.imageLabel}
            label={`Project ${project.index}`}
            aspect={fullWidth ? 'aspect-[21/9]' : 'aspect-video'}
            fit={project.imageFit}
            className={cn('mx-auto w-full', fullWidth ? 'max-w-none' : 'max-w-4xl')}
          />
        </Reveal>

        {/* Story body */}
        <div
          className={cn(
            'mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2',
            imageLeft && 'md:[direction:rtl] md:*:[direction:ltr]',
          )}
        >
          <div className="flex flex-col gap-8">
            {project.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 90}>
                <h4
                  className={cn(
                    'font-mono text-xs uppercase tracking-[0.22em]',
                    isDeep ? 'text-brand-deep-foreground/70' : 'text-primary',
                  )}
                >
                  {section.heading}
                </h4>
                <p
                  className={cn(
                    'mt-2 text-pretty leading-relaxed',
                    isDeep ? 'text-brand-deep-foreground/85' : 'text-muted-foreground',
                  )}
                >
                  {section.body}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col gap-8">
            {/* Technology */}
            <Reveal delay={120}>
              <h4
                className={cn(
                  'font-mono text-xs uppercase tracking-[0.22em]',
                  isDeep ? 'text-brand-deep-foreground/70' : 'text-primary',
                )}
              >
                The technology
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className={cn(
                      'rounded-full border px-3 py-1 text-sm',
                      isDeep
                        ? 'border-white/20 bg-white/5 text-brand-deep-foreground/90'
                        : 'border-border bg-secondary/60 text-foreground/80',
                    )}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Recognition */}
            {project.recognition && (
              <Reveal delay={200}>
                <div
                  className={cn(
                    'flex items-start gap-3 rounded-2xl border p-4',
                    isDeep
                      ? 'border-white/20 bg-white/5'
                      : 'border-primary/20 bg-brand-soft',
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                      isDeep ? 'bg-white/10 text-brand-deep-foreground' : 'bg-primary/10 text-primary',
                    )}
                  >
                    <Trophy className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p
                      className={cn(
                        'font-mono text-xs uppercase tracking-[0.2em]',
                        isDeep ? 'text-brand-deep-foreground/70' : 'text-primary',
                      )}
                    >
                      The recognition
                    </p>
                    <p className="mt-1 text-sm font-medium">{project.recognition}</p>
                  </div>
                </div>
              </Reveal>
            )}

            {/* CTA */}
            <Reveal delay={260} className="flex flex-wrap items-center gap-3">
              <a
                href={`#${project.slug}`}
                className={cn(
                  'group inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-base font-semibold transition-transform hover:scale-[1.03]',
                  isDeep
                    ? 'border-white/35 bg-white/10 text-brand-deep-foreground hover:bg-white/15'
                    : 'border-primary/35 bg-primary/10 text-primary hover:bg-primary/15',
                )}
              >
                Explore project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <a
                href="https://github.com/shivaprasadonteru"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-base font-semibold transition-colors',
                  isDeep
                    ? 'border-white/20 text-brand-deep-foreground/90 hover:bg-white/10'
                    : 'border-border text-foreground hover:bg-secondary',
                )}
              >
                GitHub Repo
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </Reveal>
          </div>
        </div>

        {/* Transition to next chapter */}
        {!isLast && (
          <Reveal className="mt-20 flex flex-col items-center gap-3">
            <span
              className={cn(
                'h-16 w-px bg-linear-to-b',
                isDeep ? 'from-white/40 to-transparent' : 'from-primary/50 to-transparent',
              )}
            />
            <span
              className={cn(
                'font-mono text-[10px] uppercase tracking-[0.3em]',
                isDeep ? 'text-brand-deep-foreground/60' : 'text-muted-foreground',
              )}
            >
              Next
            </span>
          </Reveal>
        )}
      </div>
    </article>
  )
}
