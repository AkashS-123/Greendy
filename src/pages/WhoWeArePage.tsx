import { Link } from 'react-router-dom'
import PageHero from '@/components/PageHero'
import StatsBanner from '@/sections/StatsBanner'
import WhyChooseUs from '@/sections/WhyChooseUs'

export default function WhoWeArePage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="A team obsessed with your growth"
        description="We're a small group of strategists, designers and analysts who believe marketing works best when it's honest about what it can measure."
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
            alt="Team collaborating around a laptop"
            className="h-[360px] w-full rounded-xl2 object-cover sm:h-[420px]"
          />
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Top #1 marketing agency in the world
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-900/60 dark:text-white/60">
              Founded by ecommerce operators, Greendy grew out of frustration
              with agencies that optimized for vanity metrics. Every
              engagement starts with your unit economics, not a media plan.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-900/60 dark:text-white/60">
              Today we work with startups and established retailers across
              three continents, running design, paid media and organic
              growth as one connected system.
            </p>
            <Link to="/contact" className="btn-secondary mt-8 w-fit">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <StatsBanner />
      <WhyChooseUs />
    </>
  )
}
