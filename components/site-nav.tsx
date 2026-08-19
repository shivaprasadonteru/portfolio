'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const LINKS = [
  { label: 'Work Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#stack' },
  { label: 'Achievements & Awards', href: '#recognition' },
  { label: 'Contact', href: '#contact' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border/70 bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="relative mx-auto flex h-16 w-full max-w-6xl items-center px-6">
       <a
  href="#top"
  className="absolute left-[14.7%] -translate-x-1/2 whitespace-nowrap text-center font-mono text-sm font-medium tracking-tight"
>
  <span>Shiva Prasad Onteru</span>
</a>

        <div className="ml-auto hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="ml-8 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
        >
          Let&apos;s talk
        </a>
      </nav>
    </header>
  )
}
