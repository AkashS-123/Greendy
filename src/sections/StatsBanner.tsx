import { TrendingUp } from 'lucide-react'
import { stats } from '@/lib/data'

export default function StatsBanner() {
  return (
    <section className="px-5 sm:px-8 lg:px-10">
      <div className="container-page">
        <div className="rounded-xl2 bg-ink-900 px-6 py-12 sm:px-12 sm:py-16 dark:bg-white/5 dark:ring-1 dark:ring-white/10">
          <p className="text-center text-lg font-semibold text-white sm:text-xl">
            The proof is in the numbers
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                  <TrendingUp size={18} className="text-brand-400" />
                </div>
                <p className="mt-2 text-xs text-white/50 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
