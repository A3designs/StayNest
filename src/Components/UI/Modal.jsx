import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const modalWidthClasses = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}

function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  variant = 'center',
  size = 'md',
}) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const titleId = useId()
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!isOpen) return undefined

    // Remember the opener so focus can return to it when the dialog closes.
    const previouslyFocusedElement = document.activeElement

    // Steps: Escape closes; Tab cycles focus inside the panel only.
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return

      const focusableElements = [...panel.querySelectorAll(FOCUSABLE_SELECTOR)]
      if (focusableElements.length === 0) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Move keyboard focus into the dialog as soon as it opens.
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocusedElement instanceof HTMLElement) {
        previouslyFocusedElement.focus()
      }
    }
  }, [isOpen])

  if (!isOpen) return null

  const isDrawer = variant === 'right'

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby={titleId}
      className={`fixed inset-0 z-70 flex ${
        isDrawer ? 'justify-end' : 'items-center justify-center p-4'
      }`}
    >
      <button
        type='button'
        aria-label='Close dialog'
        onClick={() => onCloseRef.current()}
        className='absolute inset-0 cursor-default bg-primary/60'
      />
      <div
        ref={panelRef}
        className={`relative flex max-h-[92vh] flex-col overflow-hidden bg-background shadow-xl ${
          isDrawer
            ? 'h-dvh w-[88%] max-w-sm rounded-none'
            : `w-full ${modalWidthClasses[size] ?? modalWidthClasses.md} rounded-2xl`
        } ${isDrawer ? 'drawer-in' : 'modal-in'}`}
      >
        <div className='flex items-center justify-between border-b border-primary/10 px-5 py-4'>
          <h2 id={titleId} className='text-base font-bold text-primary'>
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            type='button'
            aria-label='Close dialog'
            onClick={() => onCloseRef.current()}
            className='inline-flex size-11 shrink-0 items-center justify-center rounded-full text-primary transition hover:bg-sage/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
          >
            <X size={20} />
          </button>
        </div>
        <div className='flex-1 overflow-y-auto overscroll-contain p-5'>{children}</div>
        {footer && (
          <div className='border-t border-primary/10 px-5 py-4'>{footer}</div>
        )}
      </div>
    </div>
  )
}

export default Modal
