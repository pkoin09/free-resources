import { useEffect } from 'react'
import PageLayout from '../components/PageLayout'
import { initializeJobsPage } from '../features/jobs/main'
import jobsHtml from '../features/jobs/content.html?raw'
import '../styles/pages/jobs.css'

const pageContent = jobsHtml.match(/<main id="top">([\s\S]*?)<\/main>/)?.[1] ?? ''

export default function JobsPage() {
  useEffect(() => initializeJobsPage(), [])

  return (
    <PageLayout
      page="jobs"
      skipLink={{ href: '#category-results', label: 'Skip to job sources' }}
      sectionLinks={[
        ['Find work', '#guide'],
        ['Browse sources', '#category-results'],
        ['Before you apply', '#about'],
      ]}
      footerDescription="Independent job-source research for the Bay Area corridor."
    >
      <main id="top" dangerouslySetInnerHTML={{ __html: pageContent }} />
    </PageLayout>
  )
}
