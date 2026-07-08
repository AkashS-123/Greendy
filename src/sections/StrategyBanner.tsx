export default function StrategyBanner() {
  return (
    <section className="bg-ink-900 dark:bg-black/40">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-0">
        <div className="overflow-hidden rounded-xl2 lg:rounded-none">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
            alt="Two people reviewing a signed strategy document"
            className="h-72 w-full object-cover sm:h-96 lg:h-[420px]"
          />
        </div>
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Our Proven Strategy for Growing Your Sales
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
            We are carrying your business based on the adapted business plan
            with the main market trends. Be always relevant and competitive.
          </p>
        </div>
      </div>
    </section>
  )
}
