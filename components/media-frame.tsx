import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type MediaFrameProps = {
  /** Local path to the user's uploaded image. When omitted, a labeled placeholder is shown. */
  src?: string
  alt: string
  /** Short label describing what image belongs here (shown only in placeholder state). */
  label?: string
  /** Aspect ratio utility class, e.g. 'aspect-video'. */
  aspect?: string
  className?: string
  rounded?: string
  priority?: boolean
  fit?: 'cover' | 'contain'
}

/**
 * Renders the user's real uploaded image when `src` is provided.
 * Until then it shows an elegant, clearly-labeled placeholder so the layout
 * is complete and the correct image can be dropped in later.
 * It never fabricates a photo of a person or a fake screenshot.
 */
export function MediaFrame({
  src,
  alt,
  label = 'Upload image',
  aspect = 'aspect-video',
  className,
  rounded = 'rounded-2xl',
  priority = false,
  fit = 'cover',
}: MediaFrameProps) {
  if (src) {
    return (
      <div
        className={cn(
          'relative overflow-hidden border border-border bg-secondary shadow-[0_24px_60px_-24px_rgba(20,40,120,0.35)]',
          aspect,
          rounded,
          className,
        )}
      >
        <Image
          src={src || '/placeholder.svg'}
          alt={alt}
          fill
          priority={priority}
          className={fit === 'contain' ? 'object-contain' : 'object-cover'}
          sizes="(max-width: 768px) 100vw, 70vw"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group relative flex flex-col items-center justify-center overflow-hidden border border-dashed border-primary/25 bg-brand-soft',
        aspect,
        rounded,
        className,
      )}
      role="img"
      aria-label={`${alt} (image to be uploaded)`}
    >
      {/* subtle technical grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, color-mix(in oklch, var(--primary) 12%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--primary) 12%, transparent) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ImageIcon className="h-5 w-5" aria-hidden />
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary/80">
          {label}
        </span>
        <span className="max-w-[22ch] text-sm text-muted-foreground text-pretty">
          {alt}
        </span>
      </div>
    </div>
  )
}
