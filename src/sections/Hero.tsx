import { Link } from 'react-router-dom'
import { ArrowUpRight, TrendingUp } from 'lucide-react'
import image from "../sections/Group 96.png"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-14 dark:bg-ink-900 sm:pt-20">
      <div className="container-page grid items-center gap-12 pb-16 lg:grid-cols-2 lg:pb-24">
        <div>
          <p className="eyebrow">Award winning company</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Digital marketing agency and design. We grow your business online
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-900/60 dark:text-white/60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
            imperdiet felis egestas aug
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="btn-primary">
              Start a project
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img src={image} alt="Hero" className="w-full h-auto object-cover" />
        </div>
      </div>
    </section>
  )
}
