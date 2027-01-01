import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  variant = 'center',
}) {
  const dialogRef = useRef(null)
  const titleId = useId()
  const isDrawer = variant === 'right'

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
      className={`fixed m-0 overflow-hidden border-0 bg-white p-0 text-primary shadow-panel backdrop:bg-primary/50 ${
        isDrawer
          ? 'inset-y-0 right-0 left-auto h-dvh max-h-none w-[88%] max-w-sm'
          : 'inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm rounded-2xl'
      }`}
    >
      <div
        className={`flex min-h-0 flex-col ${
          isDrawer ? 'h-full' : 'max-h-[90dvh]'
        }`}
      >
        <div className='flex items-start justify-between gap-4 px-6 pb-1 pt-5'>
          <h2
            id={titleId}
            className='text-lg font-bold leading-7 tracking-tight text-primary'
          >
            {title}
          </h2>
          <button
            type='button'
            aria-label='Close dialog'
            onClick={onClose}
            className='inline-flex size-10 shrink-0 items-center justify-center rounded-full text-primary/60 transition hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
          >
            <X size={18} />
          </button>
        </div>

        <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-4 pt-2'>
          {children}
        </div>

        {footer && <div className='px-6 pb-6 pt-2'>{footer}</div>}
      </div>
    </dialog>
  )
}

export default Modal
