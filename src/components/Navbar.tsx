import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ChevronDown, Menu, X, Leaf } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { services } from '@/lib/data'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors ${
    isActive
      ? 'text-brand-600 dark:text-brand-400'
      : 'text-ink-900/70 hover:text-ink-900 dark:text-white/70 dark:hover:text-white'
  }`

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  // Close the mobile menu whenever the viewport grows back to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/5 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-ink-900/80">
      <div className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
            <Leaf size={18} />
          </span>
          <span className="text-lg font-bold tracking-tight">Greendy</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <NavLink to="/who-we-are" className={navLinkClass}>
            Who we are
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-ink-900/70 transition-colors hover:text-ink-900 dark:text-white/70 dark:hover:text-white"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
            >
              What we do
              <ChevronDown
                size={15}
                className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3">
                <div className="card-surface grid gap-1 p-3">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/what-we-do/${service.slug}`}
                      className="rounded-lg p-3 transition-colors hover:bg-brand-50 dark:hover:bg-white/5"
                      onClick={() => setServicesOpen(false)}
                    >
                      <p className="text-sm font-semibold">{service.title}</p>
                      <p className="mt-0.5 text-xs text-ink-900/60 dark:text-white/60">
                        {service.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/reviews" className={navLinkClass}>
            Reviews
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link to="/contact" className="btn-primary">
            Get you free website review
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 dark:border-white/15"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink-900/5 bg-white px-5 pb-6 pt-2 dark:border-white/10 dark:bg-ink-900 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              to="/who-we-are"
              className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-brand-50 dark:hover:bg-white/5"
              onClick={() => setMobileOpen(false)}
            >
              Who we are
            </Link>

            <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wide text-ink-900/40 dark:text-white/40">
              What we do
            </p>
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/what-we-do/${service.slug}`}
                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-brand-50 dark:hover:bg-white/5"
                onClick={() => setMobileOpen(false)}
              >
                {service.title}
              </Link>
            ))}

            <Link
              to="/reviews"
              className="mt-2 rounded-lg px-3 py-3 text-sm font-medium hover:bg-brand-50 dark:hover:bg-white/5"
              onClick={() => setMobileOpen(false)}
            >
              Reviews
            </Link>
            <Link
              to="/blog"
              className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-brand-50 dark:hover:bg-white/5"
              onClick={() => setMobileOpen(false)}
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className="btn-primary mt-4 w-full"
              onClick={() => setMobileOpen(false)}
            >
              Get you free website review
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
