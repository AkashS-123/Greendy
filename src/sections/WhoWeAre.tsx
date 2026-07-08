import { Link } from 'react-router-dom'
import image from "./Group 100.png"

export default function WhoWeAre() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
          <div className="overflow-hidden rounded-xl2 bg-brand-100 dark:bg-brand-500/10">
            <img
              src={image}
              alt="Agency strategist reviewing performance dashboards"
              className="h-[380px] w-full object-cover object-top sm:h-[420px]"
            />
          </div>
          <div className="card-surface absolute -bottom-6 right-2 w-40 px-4 py-3 sm:right-6">
            <p className="text-xs text-ink-900/50 dark:text-white/50">Total Product</p>
            <p className="mt-1 text-lg font-bold">1,134</p>
            <p className="text-xs font-medium text-brand-600 dark:text-brand-400">
              +100% this week
            </p>
          </div>
        </div>

        <div className="lg:order-1">
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Top #1 marketing agency in the world
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-900/60 dark:text-white/60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
            imperdiet felis egestas augue. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit. Mauris imperdiet felis egestas augue.
          </p>
          <Link to="/who-we-are" className="btn-secondary mt-8">
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
