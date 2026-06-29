import { Accordion } from '../../components/common/Accordion.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { faqs } from '../../data/mockData.js'

export default function FAQPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader eyebrow="FAQ" title="Questions voters and administrators ask first" description="The most important operating assumptions are represented in the UI so backend, cryptography, and compliance teams can connect real systems later." />
      <Accordion items={faqs} />
    </main>
  )
}
