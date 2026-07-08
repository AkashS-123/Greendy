import PageHero from '@/components/PageHero'
import MultipleStrategies from '@/sections/MultipleStrategies'

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on growth, design and data"
        description="Short, practical write-ups from the strategists working on client accounts every day."
      />
      <MultipleStrategies />
    </>
  )
}
