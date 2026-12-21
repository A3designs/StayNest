import { ENQUIRY_STATUS } from '../../utils/helpers'

const STATUS_META = {
  [ENQUIRY_STATUS.PENDING]: {
    label: 'Pending',
    className: 'bg-amber-100 text-amber-800',
  },
  [ENQUIRY_STATUS.ACCEPTED]: {
    label: 'Accepted',
    className: 'bg-sage text-primary',
  },
  [ENQUIRY_STATUS.ADVANCE_PAID]: {
    label: 'Advance paid',
    className: 'bg-secondary text-white',
  },
  [ENQUIRY_STATUS.WITHDRAWN]: {
    label: 'Withdrawn',
    className: 'bg-slate-100 text-slate-600',
  },
}

function StatusBadge({ status }) {
  const statusMeta =
    STATUS_META[status] ?? STATUS_META[ENQUIRY_STATUS.PENDING]

  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-md px-2.5 py-1 text-xs font-semibold ${statusMeta.className}`}
    >
      {statusMeta.label}
    </span>
  )
}

export default StatusBadge
