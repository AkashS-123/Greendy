import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { services } from '@/lib/data'

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Services built around one outcome: growth"
        description="Pick a single service or let us run the whole funnel — design, paid acquisition, SEO and social all report against the same dashboard."
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/what-we-do/${service.slug}`}
              className="card-surface group flex flex-col justify-between p-8"
            >
              <div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-900/60 dark:text-white/60">
                  {service.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-transform group-hover:translate-x-1 dark:text-brand-400">
                Learn more
                <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
