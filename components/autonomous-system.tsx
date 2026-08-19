'use client'

import { useState } from 'react'
import { Cpu, Radar, Route, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const NODES = [
  {
    id: 'sense',
    label: 'Sense',
    icon: Radar,
    desc: 'Sensors and IoT telemetry stream continuous state — position, orientation and environment — into the pipeline.',
  },
  {
    id: 'think',
    label: 'Think',
    icon: Cpu,
    desc: 'Models and control logic fuse the incoming signals, estimate the true state and decide the next action in real time.',
  },
  {
    id: 'plan',
    label: 'Plan',
    icon: Route,
    desc: 'A trajectory is computed and continuously corrected against feedback, keeping the system stable under disturbance.',
  },
  {
    id: 'act',
    label: 'Act',
    icon: Send,
    desc: 'Commands are dispatched to actuators, and the loop closes — feeding results straight back into sensing.',
  },
] as const

export function AutonomousSystem() {
  const [active, setActive] = useState<string>('sense')
  const activeNode = NODES.find((n) => n.id === active) ?? NODES[0]

  return (
    <section className="relative overflow-hidden bg-brand-deep py-24 text-brand-deep-foreground md:py-32">
      {/* drifting technical grid */}
      <div
        aria-hidden
        className="grid-drift pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-brand-deep-foreground/70">
            Autonomous system
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
            A closed control loop, from signal to action.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Interactive loop */}
          <Reveal variant="scale">
            <ul className="grid grid-cols-2 gap-4">
              {NODES.map((node, i) => {
                const Icon = node.icon
                const isActive = node.id === active
                return (
                  <li key={node.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(node.id)}
                      onFocus={() => setActive(node.id)}
                      onClick={() => setActive(node.id)}
                      className={cn(
                        'flex w-full flex-col gap-3 rounded-2xl border p-5 text-left transition-all duration-300',
                        isActive
                          ? 'border-white/40 bg-white/10 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)]'
                          : 'border-white/10 bg-white/3 hover:border-white/25',
                      )}
                      aria-pressed={isActive}
                    >
                      <span className="flex items-center justify-between">
                        <span
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
                            isActive ? 'bg-white text-brand-deep' : 'bg-white/10 text-brand-deep-foreground',
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="font-mono text-xs text-brand-deep-foreground/60">
                          0{i + 1}
                        </span>
                      </span>
                      <span className="text-lg font-medium">{node.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          {/* Active node detail */}
          <Reveal delay={140}>
            <div className="rounded-3xl border border-white/15 bg-white/4 p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-deep">
                <activeNode.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-6 text-2xl font-semibold">{activeNode.label}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-brand-deep-foreground/80">
                {activeNode.desc}
              </p>
              <div className="mt-8 flex items-center gap-2">
                {NODES.map((n) => (
                  <span
                    key={n.id}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300',
                      n.id === active ? 'w-8 bg-white' : 'w-4 bg-white/25',
                    )}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
