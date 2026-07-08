export interface ServiceItem {
  slug: string
  title: string
  description: string
}

export const services: ServiceItem[] = [
  {
    slug: 'brand-design',
    title: 'Brand & design',
    description: 'Strategy, research and visual design that make your brand memorable.',
  },
  {
    slug: 'google-ads',
    title: 'Google Ads',
    description: 'Campaigns built and optimized to bring in customers, not just clicks.',
  },
  {
    slug: 'seo',
    title: 'SEO',
    description: 'Show up when people search for exactly what you sell.',
  },
  {
    slug: 'social-media',
    title: 'Social media',
    description: 'Grow an audience with storytelling and community-first content.',
  },
]

export interface StatItem {
  value: string
  label: string
}

export const stats: StatItem[] = [
  { value: '+534%', label: 'People Reached' },
  { value: '+215%', label: 'Client Boost' },
  { value: '+801%', label: 'Company Expansion' },
  { value: '+379', label: 'Website Launch' },
]

export interface TestimonialItem {
  quote: string
  name: string
  role: string
}

export const testimonials: TestimonialItem[] = [
  {
    quote:
      'Working with this team changed how we think about growth. Our online orders nearly doubled within two quarters, and every recommendation was backed by real data.',
    name: 'Client name',
    role: 'Founder, Retail brand',
  },
  {
    quote:
      'They took the time to understand our business before touching a single campaign. That groundwork is exactly why the results have stuck around.',
    name: 'Client name',
    role: 'Marketing lead, SaaS startup',
  },
  {
    quote:
      'Clear reporting, fast iteration, and a team that treats our budget like their own. That is a rare combination in this industry.',
    name: 'Client name',
    role: 'Operations, Ecommerce store',
  },
]

export interface StrategyCard {
  category: string
  title: string
  image: string
}

export const strategyCards: StrategyCard[] = [
  {
    category: 'Marketing',
    title: 'Online marketing step by step',
    image:
      'https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Marketing',
    title: 'Online marketing step by step',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Marketing',
    title: 'Online marketing step by step',
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80',
  },
]
