import { Star } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { testimonials } from '@/lib/data'

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What our clients say"
        description="Real feedback from the founders and marketing leads we work with every week."
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...testimonials, ...testimonials.slice(0, 3)].map((item, index) => (
            <article key={index} className="card-surface p-6">
              <div className="flex gap-1 text-brand-500 dark:text-brand-400">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-900/70 dark:text-white/70">
                {item.quote}
              </p>
              <p className="mt-5 text-sm font-semibold">{item.name}</p>
              <p className="text-xs text-ink-900/50 dark:text-white/50">{item.role}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
