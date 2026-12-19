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
          <Button variant='danger' className='flex-1' onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className='flex items-start gap-3'>
        <AlertCircle size={22} className='mt-0.5 shrink-0 text-secondary' />
        <p className='text-sm leading-relaxed text-primary/80'>{message}</p>
      </div>
    </Modal>
  )
}

export default ConfirmationModal
