import { Link } from 'react-router-dom'
import { ShoppingBag, TrendingUp, Eye, Users } from 'lucide-react'

const features = [
  {
    icon: ShoppingBag,
    title: 'We are commerce first',
    description: 'We are improving businesses based on our vast experience.',
  },
  {
    icon: TrendingUp,
    title: 'Our focus is on growth',
    description: 'Our main goal is to make your online store better every day.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'You can follow all our steps due to strategy and be a part of changes.',
  },
  {
    icon: Users,
    title: "We're experts",
    description: 'The team of experts includes business owners and advisers.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-brand-50/50 py-20 dark:bg-white/[0.02] sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why top Ecommerce and startup companies choose us :
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <span className="check-pill">
                  <Icon size={16} />
                </span>
                <p className="mt-4 font-semibold">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60 dark:text-white/60">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <Link to="/contact" className="btn-primary mt-10">
            Let&apos;s Chat →
          </Link>
        </div>

        <div className="overflow-hidden rounded-xl2">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80"
            alt="Ecommerce founder packaging an order at a wooden desk"
            className="h-[420px] w-full object-cover sm:h-[520px]"
          />
        </div>
      </div>
    </section>
  )
}
