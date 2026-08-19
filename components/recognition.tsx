import { Reveal } from '@/components/reveal'
import { MediaFrame } from '@/components/media-frame'
import { cn } from '@/lib/utils'
import Image from 'next/image'

type Achievement = {
  index: string
  status: string
  title: string
  meta: string
  note?: string
  imageLabel: string
  image?: string
  images?: string[]
  logo?: string
  titleBreak?: string
  imageLeft: boolean
}

const ACHIEVEMENTS: Achievement[] = [
  {
    index: '01',
    status: 'National Winner',
    title: 'NASA Space Apps Challenge',
    meta: 'India · 2024',
    imageLabel: 'NASA Space Apps recognition photo',
    images: ['/nasa-space-apps.jpeg', '/nasa-medals.jpeg', '/nasa-medal.jpeg'],
    logo: '/nasa-space-apps-logo.png',
    imageLeft: false,
  },
  {
    index: '02',
    status: 'Finalist',
    title: 'TECH MAHINDRA',
    meta: '2025',
    imageLabel: 'AI Hack Days event photo',
    images: ['/tech-2-new.jpeg', '/ai-day.jpeg'],
    logo: '/tech-mahindra.png',
    titleBreak: 'AI HACK DAYS',
    imageLeft: true,
  },
  {
    index: '03',
    status: 'People\u2019s Choice Award',
    title: 'NASA Space Apps Challenge',
    meta: 'India · 2024',
    imageLabel: 'NASA People\u2019s Choice Award photo',
    logo: '/nasa-space-apps-logo.png',
    imageLeft: false,
  },
]

export function Recognition() {
  return (
    <section
      id="recognition"
      className="relative scroll-mt-16 bg-brand-deep py-24 text-brand-deep-foreground md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            Achievements &amp; Awards
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl md:text-7xl">
            Achievements &amp; Awards
          </h2>
        </Reveal>
        <div className="mt-8 h-px w-full bg-white/20" aria-hidden="true" />

        <div className="mt-12 flex flex-col gap-24 md:gap-28">
          {ACHIEVEMENTS.map((a) => (
            <div
              key={a.index}
              className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1.4fr_0.6fr]"
            >
              <Reveal className={cn(a.imageLeft && 'md:order-2')}>
                <span className="block font-mono text-sm tracking-[0.2em] text-brand-deep-foreground/60">
                  {a.index}
                </span>
                <p
                  className="mt-4 inline-flex w-fit rounded-full border border-amber-300/45 bg-amber-300/15 px-3.5 py-1.5 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-amber-200"
                >
                  {a.status}
                </p>
                <div className="mt-5 flex min-w-0 items-center gap-4">
                  {a.logo && (
                    <Image
                      src={a.logo}
                      alt={`${a.title} logo`}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-xl border border-white/15 bg-black/30 object-contain p-1.5"
                    />
                  )}
                  <h3
                    className={cn(
                      'min-w-0 flex-1 font-semibold leading-tight tracking-tight text-brand-deep-foreground/90',
                      a.titleBreak
                        ? 'font-sans text-xl font-medium sm:text-2xl md:text-3xl'
                        : 'text-2xl uppercase text-balance sm:text-3xl md:text-4xl',
                    )}
                  >
                    {a.titleBreak ? (
                      <>
                        <span className="block whitespace-nowrap">{a.title}</span>
                        <span className="ml-10 mt-1 block">{a.titleBreak}</span>
                      </>
                    ) : (
                      a.title
                    )}
                  </h3>
                </div>
                <p className="mt-5 text-lg text-brand-deep-foreground/80">{a.meta}</p>
                {a.note && (
                  <p className="mt-3 inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium">
                    {a.note}
                  </p>
                )}
                <span className="mt-6 block h-px w-24 bg-white/30" aria-hidden />
              </Reveal>

              <Reveal
                variant="scale"
                delay={160}
                className={cn(a.imageLeft && 'md:order-1')}
              >
                <div
                  className={cn(
                    'grid w-full grid-cols-2 gap-4',
                    a.index === '01' && 'md:translate-y-8',
                    a.index === '02' && 'md:max-w-md md:translate-y-12',
                  )}
                >
                  {(a.images ?? [a.image]).map((image, imageIndex) => (
                    image ? (
                      <a
                        key={`${a.index}-${image}`}
                        href={image}
                        target="_blank"
                        rel="noreferrer"
                        className="block cursor-zoom-in"
                        aria-label={`Open ${a.imageLabel} ${imageIndex + 1}`}
                      >
                        <MediaFrame
                          src={image}
                          alt={`${a.imageLabel} ${imageIndex + 1}`}
                          label="Evidence"
                          aspect="aspect-video"
                          rounded="rounded-xl"
                          fit="contain"
                          priority={a.index === '01'}
                          className="w-full max-w-none border-white/25 bg-white/5"
                        />
                      </a>
                    ) : (
                      <MediaFrame
                        key={`${a.index}-placeholder-${imageIndex}`}
                        src={image}
                        alt={`${a.imageLabel} ${imageIndex + 1}`}
                        label="Evidence"
                        aspect="aspect-video"
                        rounded="rounded-xl"
                        fit="contain"
                        className="w-full max-w-none border-white/25 bg-white/5"
                      />
                    )
                  ))}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
