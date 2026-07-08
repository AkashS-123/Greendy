import CheckItem from '@/components/CheckItem'
import SectionHeading from '@/components/SectionHeading'

export default function WhatWeDo() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          align="center"
          className="mx-auto"
          title="What We Do"
          description="We are flexible and cope with multiple tasks to make you a leader in the market."
        />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 overflow-hidden rounded-xl2">
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80"
                alt="Designer's desk with color swatches and sketches"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>
            <div className="card-surface p-4">
              <p className="text-xs text-ink-900/50 dark:text-white/50">Landing page</p>
              <div className="mt-3 h-16 rounded-lg bg-brand-100 dark:bg-brand-500/10" />
              <div className="mt-3 h-2 w-3/4 rounded-full bg-ink-900/10 dark:bg-white/15" />
            </div>
            <div className="card-surface p-4">
              <p className="text-xs text-ink-900/50 dark:text-white/50">Conversion rate</p>
              <p className="mt-2 text-xl font-bold text-brand-600 dark:text-brand-400">
                24.8%
              </p>
              <div className="mt-3 h-2 w-2/3 rounded-full bg-ink-900/10 dark:bg-white/15" />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Good Design Increases Sales
            </h3>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <CheckItem title="Strategy and Research">
                Based on deep researching we create the best strategy due to
                your needs.
              </CheckItem>
              <CheckItem title="Development">
                We create the best solution relying on own platform, the
                experience of our partners and modern tendency.
              </CheckItem>
              <CheckItem title="Strategy & visual design">
                It is possible to see the future result with the pragmatic
                ground plan.
              </CheckItem>
              <CheckItem title="Conversion optimization">
                We teach your call-center team how to talk efficiently to
                your clients.
              </CheckItem>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
