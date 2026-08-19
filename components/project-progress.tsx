'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/portfolio-data'

/**
 * Fixed vertical indicator that highlights the active project chapter
 * as the user scrolls through the work sequence.
 */
export function ProjectProgress({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const targets = projects
      .map((p) => document.getElementById(p.slug))
      .filter((el): el is HTMLElement => Boolean(el))

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.4, rootMargin: '-30% 0px -30% 0px' },
    )

    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [projects])

  if (!active) return null

  return (
    <div className="pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
      {projects.map((p) => {
        const isActive = p.slug === active
        return (
          <a
            key={p.slug}
            href={`#${p.slug}`}
            className="pointer-events-auto group flex flex-col items-center gap-1"
            aria-label={`Go to project ${p.index}: ${p.title}`}
          >
            <span
              className={cn(
                'font-mono text-[10px] tabular-nums transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground/50',
              )}
            >
              {p.index}
            </span>
            <span
              className={cn(
                'h-2 w-2 rounded-full transition-all duration-300',
                isActive
                  ? 'scale-125 bg-primary'
                  : 'bg-muted-foreground/30 group-hover:bg-muted-foreground/60',
              )}
            />
          </a>
        )
      })}
    </div>
  )
}
