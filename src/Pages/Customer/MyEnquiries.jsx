import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MailSearch } from 'lucide-react'
import EnquiryCard from '../../Components/Enquiry/EnquiryCard'
import EmptyState from '../../Components/UI/EmptyState'
import { LOADING_DELAY_MS, SkeletonRow } from '../../Components/UI/Skeleton'
import {
  ENQUIRY_STATUS,
  demoEnquiries,
} from '../../data/demoEnquiry'

const statusTabs = [
  { value: 'all', label: 'All' },
  { value: ENQUIRY_STATUS.PENDING, label: 'Pending' },
  { value: ENQUIRY_STATUS.ACCEPTED, label: 'Accepted' },
  { value: ENQUIRY_STATUS.ADVANCE_PAID, label: 'Advance paid' },
]

function MyEnquiries() {
  // TODO(team): Fetch the user's enquiries from JSON Server (/enquiries).
  const enquiries = demoEnquiries
  const [searchParams] = useSearchParams()

  // TODO(team): Replace this simulated delay with the JSON Server
  // fetch loading state (show SkeletonRows while fetching).
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      LOADING_DELAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [])
  const requestedStatus = searchParams.get('status') ?? 'all'
  const activeStatus = statusTabs.some((tab) => tab.value === requestedStatus)
    ? requestedStatus
    : 'all'

  const sortedEnquiries = [...enquiries].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  )
  const filteredEnquiries =
    activeStatus === 'all'
      ? sortedEnquiries
      : sortedEnquiries.filter((enquiry) => enquiry.status === activeStatus)

  const buildStatusUrl = (value) => {
    const params = new URLSearchParams(searchParams)
    if (value === 'all') {
      params.delete('status')
    } else {
      params.set('status', value)
    }
    const query = params.toString()
    return query ? `/my-enquiries?${query}` : '/my-enquiries'
  }

  const countForStatus = (value) =>
    value === 'all'
      ? sortedEnquiries.length
      : sortedEnquiries.filter((enquiry) => enquiry.status === value).length

  return (
    <main className='mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
      <h1 className='page-title'>My enquiries</h1>
      <p className='mt-2 text-primary/80'>
        {sortedEnquiries.length}{' '}
        {sortedEnquiries.length === 1 ? 'enquiry' : 'enquiries'} sent to
        owners in Kochi.
      </p>

      <div className='mt-6 flex flex-wrap gap-2' role='tablist' aria-label='Filter enquiries by status'>
        {statusTabs.map((tab) => {
          const isActive = activeStatus === tab.value
          return (
            <Link
              key={tab.value}
              role='tab'
              aria-selected={isActive}
              to={buildStatusUrl(tab.value)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                isActive
                  ? 'bg-primary text-white'
                  : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
              }`}
            >
              {tab.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  isActive ? 'bg-sage text-primary' : 'bg-sage/40 text-primary'
                }`}
              >
                {countForStatus(tab.value)}
              </span>
            </Link>
          )
        })}
      </div>

      <div className='mt-8 space-y-4'>
        {isLoading ? (
          <div aria-busy='true' aria-label='Loading enquiries' className='space-y-4'>
            {[1, 2, 3].map((index) => (
              <SkeletonRow key={index} />
            ))}
          </div>
        ) : filteredEnquiries.length > 0 ? (
          filteredEnquiries.map((enquiry) => (
            <EnquiryCard key={enquiry.id} enquiry={enquiry} />
          ))
        ) : sortedEnquiries.length === 0 ? (
          <EmptyState
            icon={MailSearch}
            title='No enquiries yet'
            text='When you find a home you like, send the owner an enquiry from the property page and track it here.'
            actionLabel='Browse homes'
            actionTo='/properties'
          />
        ) : (
          <EmptyState
            icon={MailSearch}
            title={`No ${statusTabs.find((tab) => tab.value === activeStatus)?.label.toLowerCase()} enquiries`}
            text='Try a different status tab, or browse more homes in Kochi to enquire on.'
            actionLabel='View all enquiries'
            actionTo='/my-enquiries'
          />
        )}
      </div>
    </main>
  )
}

export default MyEnquiries
