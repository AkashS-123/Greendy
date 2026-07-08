import CheckItem from '@/components/CheckItem'
import { Search } from 'lucide-react'

export default function SeoSection() {
  return (
    <section className="bg-brand-50/50 py-20 dark:bg-white/[0.02] sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-xl2 bg-ink-900">
            <img
              src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=900&q=80"
              alt="Laptop showing analytics dashboards on a desk"
              className="h-[340px] w-full object-cover opacity-90 sm:h-[400px]"
            />
          </div>
          <div className="card-surface absolute -bottom-8 left-4 w-52 p-4 sm:left-10">
            <div className="flex items-center gap-2 rounded-full border border-ink-900/10 px-3 py-2 text-xs text-ink-900/50 dark:border-white/15 dark:text-white/50">
              <Search size={14} />
              <span>Google</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-full rounded-full bg-ink-900/10 dark:bg-white/15" />
              <div className="h-2 w-4/5 rounded-full bg-ink-900/10 dark:bg-white/15" />
              <div className="h-2 w-2/3 rounded-full bg-brand-300 dark:bg-brand-500/40" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Show Up when People Search for What You Sell
          </h3>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <CheckItem title="SEO audit">
              Analyze your next steps and in which way it will have impact on
              the selling results.
            </CheckItem>
            <CheckItem title="On-page SEO">
              Optimize every word on your page for increasing the sales and
              reach the top of Google searching.
            </CheckItem>
            <CheckItem title="Targeted content">
              The targeting content helps you to push ahead less popular
              categories of goods.
            </CheckItem>
            <CheckItem title="Off-page SEO">
              This strategy helps you to increase the trust level to your
              online store.
            </CheckItem>
          </div>
        </div>
      </div>
    </section>
  )
}
