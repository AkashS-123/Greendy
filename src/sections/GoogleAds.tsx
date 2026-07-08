import CheckItem from '@/components/CheckItem'

export default function GoogleAds() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Get More Customers with Google Ads
          </h3>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <CheckItem title="Campaign development">
              Create your unique advertisement easily without extra time or
              money.
            </CheckItem>
            <CheckItem title="Campaign launch">
              Start your commerce with the social media announcement. Get
              more clients without much effort.
            </CheckItem>
            <CheckItem title="Optimization">
              Save your money with the simple upgrades and enjoy your profit
              instantly.
            </CheckItem>
            <CheckItem title="Measurement">
              Discover the website activity with the analytics tools simply
              and unmistakably.
            </CheckItem>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-xl2">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
              alt="Marketing team reviewing an ad campaign together"
              className="h-[380px] w-full object-cover sm:h-[440px]"
            />
          </div>
          <div className="card-surface absolute -bottom-8 -left-4 w-48 p-4 sm:-left-10">
            <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">
              Google Ads
            </p>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-full rounded-full bg-ink-900/10 dark:bg-white/15" />
              <div className="h-2 w-2/3 rounded-full bg-ink-900/10 dark:bg-white/15" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="h-10 rounded-lg bg-brand-100 dark:bg-brand-500/10" />
              <div className="h-10 rounded-lg bg-brand-100 dark:bg-brand-500/10" />
              <div className="h-10 rounded-lg bg-brand-100 dark:bg-brand-500/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
