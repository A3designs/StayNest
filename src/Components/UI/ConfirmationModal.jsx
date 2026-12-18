import { AlertCircle } from 'lucide-react'
import Modal from './Modal'
import Button from './Button'

function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size='sm'
      footer={
        <div className='flex gap-3'>
          <Button variant='outline' className='flex-1' onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button className='flex-1' onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className='flex items-start gap-3'>
        <span className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage/40 text-primary'>
          <AlertCircle size={19} />
        </span>
        <p className='text-sm leading-relaxed text-primary/80'>{message}</p>
      </div>
    </Modal>
  )
}

export default ConfirmationModal
