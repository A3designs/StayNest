import { Check } from 'lucide-react'
import { ENQUIRY_STATUS } from '../../data/demoEnquiry'

const STATUS_META = {
  [ENQUIRY_STATUS.PENDING]: {
    label: 'Pending',
    className: 'bg-sage/40 text-primary',
  },
  [ENQUIRY_STATUS.ACCEPTED]: {
    label: 'Accepted',
    className: 'bg-secondary text-white',
  },
  [ENQUIRY_STATUS.ADVANCE_PAID]: {
    label: 'Advance paid',
    className: 'bg-primary text-white',
  },
  [ENQUIRY_STATUS.WITHDRAWN]: {
    label: 'Withdrawn',
    className: 'bg-primary/10 text-primary/80',
  },
}

function StatusBadge({ status }) {
  const statusMeta =
    STATUS_META[status] ?? STATUS_META[ENQUIRY_STATUS.PENDING]
  const isPaid = status === ENQUIRY_STATUS.ADVANCE_PAID

  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${statusMeta.className}`}
    >
      {isPaid && <Check size={13} />}
      {statusMeta.label}
    </span>
  )
}

export default StatusBadge
