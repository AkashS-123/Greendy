import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow: string
  title: string
  description?: ReactNode
}

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-ink-900/5 bg-brand-50/50 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
      <div className="container-page max-w-2xl text-center mx-auto">
        <p className="eyebrow justify-center">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-ink-900/60 dark:text-white/60">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
