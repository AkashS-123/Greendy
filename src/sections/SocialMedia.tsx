import CheckItem from '@/components/CheckItem'

export default function SocialMedia() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Grow Your Business with Social Media
          </h3>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <CheckItem title="Authentic storytelling">
              Tell your clients what were your first steps and failures in
              this business.
            </CheckItem>
            <CheckItem title="Optimized ads">
              Optimize every word on your page for increasing the sales and
              reach the top of Google searching.
            </CheckItem>
            <CheckItem title="Community Engagement">
              Develop business with similar companies or partners.
            </CheckItem>
            <CheckItem title="Fostering Growth">
              The accent on social media activities increases the number of
              your clients.
            </CheckItem>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-xl2">
            <img
              src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=900&q=80"
              alt="Hands typing on a laptop with a social feed open"
              className="h-[380px] w-full object-cover sm:h-[440px]"
            />
          </div>
          <div className="card-surface absolute -top-6 right-2 w-40 p-4 sm:right-6">
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg bg-brand-100 dark:bg-brand-500/10" />
              <div className="h-10 rounded-lg bg-brand-100 dark:bg-brand-500/10" />
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-ink-900/10 dark:bg-white/15" />
          </div>
        </div>
      </div>
    </section>
  )
}
