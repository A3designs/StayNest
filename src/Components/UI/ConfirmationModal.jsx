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
      footer={
        <div className='grid grid-cols-2 gap-3'>
          <Button variant='outline' onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant='danger' onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <p className='text-sm leading-6 text-primary/70'>{message}</p>
    </Modal>
  )
}

export default ConfirmationModal
