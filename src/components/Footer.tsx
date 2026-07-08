import { Link } from 'react-router-dom'
import { Facebook, Instagram, Leaf, Linkedin, Twitter } from 'lucide-react'
import { services } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
                <Leaf size={18} />
              </span>
              <span className="text-lg font-bold tracking-tight">Greendy</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Accumsan
              cursus and our clients see the difference.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-brand-400 hover:text-brand-400"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white/90">Menu</p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>
                <Link to="/who-we-are" className="hover:text-brand-400">
                  Who we are
                </Link>
              </li>
              <li>
                <Link to="/what-we-do" className="hover:text-brand-400">
                  What we do
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-brand-400">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-brand-400">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white/90">Services</p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/what-we-do/${service.slug}`} className="hover:text-brand-400">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white/90">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>+1 (675) 40 1027</li>
              <li>support@company.com</li>
              <li>Remote-first, worldwide</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>Copyright 2026 Greendy. All Rights Reserved</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-400">
              Terms of use
            </a>
            <a href="#" className="hover:text-brand-400">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
