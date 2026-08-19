import { Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const LINKS = [
  {
    label: 'Email',
    value: 'shivaprasadonteru@gmail.com',
    href: 'mailto:shivaprasadonteru@gmail.com',
    icon: 'lucide' as const,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/shivaprasadonteru',
    href: 'https://www.linkedin.com/in/shivaprasadonteru/',
    icon: '/brand/linkedin.svg',
  },
  {
    label: 'GitHub',
    value: 'github.com/shivaprasadonteru',
    href: 'https://github.com/shivaprasadonteru',
    icon: '/brand/github.svg',
  },
]

export function Contact() {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-brand-deep py-24 text-brand-deep-foreground md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/40 to-transparent"
      />
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-brand-deep-foreground/70">
            Contact
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Let&apos;s build something worth shipping.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {LINKS.map((link, i) => {
            return (
              <Reveal key={link.label} delay={i * 100}>
                <a
                  href={link.href}
                  aria-label={`Open ${link.label}`}
                  className="group flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-white/15 bg-white/4 p-8 text-center transition-colors hover:border-white/40 hover:bg-white/8"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-brand-deep transition-transform group-hover:scale-105">
                    {link.icon === 'lucide' ? (
                      <Mail className="h-6 w-6" aria-hidden />
                    ) : (
                      <img
                        src={link.icon || '/placeholder.svg'}
                        alt=""
                        aria-hidden
                        className="h-6 w-6"
                      />
                    )}
                  </span>
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-[0.2em] text-brand-deep-foreground/60">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-sm font-medium">{link.value}</span>
                  </span>
                </a>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <span className="text-sm text-brand-deep-foreground/70">
            Shiva Prasad Onteru — Software &amp; AI Developer
          </span>
          <span className="font-mono text-xs text-brand-deep-foreground/50">
            © {new Date().getFullYear()} · Built with intent
          </span>
        </div>
      </div>
    </footer>
  )
}
