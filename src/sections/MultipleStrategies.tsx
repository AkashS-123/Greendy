import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { strategyCards } from '@/lib/data'

export default function MultipleStrategies() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          align="center"
          className="mx-auto"
          title="Why you need multiple marketing strategies"
          description="Choose your best ecommerce store"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {strategyCards.map((card, index) => (
            <article key={index} className="card-surface overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                  {card.category}
                </p>
                <h4 className="mt-2 text-lg font-bold">{card.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-900/60 dark:text-white/60">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Adipiscing pellentesque ornare, viverr.
                </p>
                <Link
                  to="/blog"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400"
                >
                  Read More
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
