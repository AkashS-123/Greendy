const logos = ['Bitbucket', 'Watch Co.', 'Facebook', 'Atlassian', 'Audi']

export default function LogoCloud() {
  return (
    <section className="border-y border-ink-900/5 bg-brand-50/60 py-10 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
        {logos.map((logo) => (
          <span
            key={logo}
            className="text-lg font-bold tracking-tight text-ink-900/30 dark:text-white/30"
          >
            {logo}
          </span>
        ))}
      </div>
    </section>
  )
}
