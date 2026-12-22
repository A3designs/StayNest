import { Link, useSearchParams } from 'react-router-dom'
import EnquiryCard from '../../Components/Customer/EnquiryCard'
import EmptyState from '../../Components/Common/EmptyState'
import { ENQUIRY_STATUS } from '../../utils/helpers'

import { pageContainerClass } from '../../Components/Common/uiClasses'
import { useAppSelector } from '../../store/store.js'
import { selectAllEnquiries } from '../../store/enquiries.js'
import { selectCurrentUser } from '../../store/user.js'

const statusTabs = [
  { value: 'all', label: 'All' },
  { value: ENQUIRY_STATUS.PENDING, label: 'Pending' },
  { value: ENQUIRY_STATUS.ACCEPTED, label: 'Accepted' },
  { value: ENQUIRY_STATUS.ADVANCE_PAID, label: 'Advance paid' },
]

function MyEnquiries() {
  const currentUser = useAppSelector(selectCurrentUser)
  const allEnquiries = useAppSelector(selectAllEnquiries)
  const [searchParams] = useSearchParams()

  const enquiries = allEnquiries.filter(
    (enquiry) => enquiry.userId === currentUser?.id,
  )

  const requestedStatus = searchParams.get('status') ?? 'all'
  const activeStatus = statusTabs.some((tab) => tab.value === requestedStatus)
    ? requestedStatus
    : 'all'

  const sortedEnquiries = [...enquiries].sort(
    (firstEnquiry, secondEnquiry) =>
      new Date(secondEnquiry.createdAt) - new Date(firstEnquiry.createdAt),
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
    <main className={`${pageContainerClass} py-8 sm:py-10`}>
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
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition ${
 isActive
 ? 'bg-primary text-white'
 : 'border border-primary/15 bg-white text-primary hover:bg-sage'
 }`}
            >
              {tab.label}
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-bold ${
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
        {filteredEnquiries.length > 0 ? (
          filteredEnquiries.map((enquiry) => (
            <EnquiryCard key={enquiry.id} enquiry={enquiry} />
          ))
        ) : sortedEnquiries.length === 0 ? (
          <EmptyState
            title='No enquiries yet'
            text='When you find a home you like, send the owner an enquiry from the property page and track it here.'
            actionLabel='Browse homes'
            actionTo='/properties'
          />
        ) : (
          <EmptyState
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
