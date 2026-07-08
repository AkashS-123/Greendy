import type { ComponentType } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import PageHero from '@/components/PageHero'
import WhatWeDo from '@/sections/WhatWeDo'
import GoogleAds from '@/sections/GoogleAds'
import SeoSection from '@/sections/SeoSection'
import SocialMedia from '@/sections/SocialMedia'
import { services } from '@/lib/data'

const sectionBySlug: Record<string, ComponentType> = {
  'brand-design': WhatWeDo,
  'google-ads': GoogleAds,
  seo: SeoSection,
  'social-media': SocialMedia,
}

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return <Navigate to="/what-we-do" replace />
  }

  const DetailSection = sectionBySlug[service.slug]

  return (
    <>
      <PageHero eyebrow="What we do" title={service.title} description={service.description} />
      {DetailSection && <DetailSection />}
    </>
  )
}
