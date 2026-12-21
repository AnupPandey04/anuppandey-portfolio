import { useEffect, useRef } from 'react'
import { FiX } from 'react-icons/fi'

export default function DetailDialog({ title, onDismiss, children }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function dismiss() {
    dialog.current.close()
    onDismiss()
  }

  return (
    <dialog ref={dialog} aria-labelledby="detail-title" onCancel={dismiss}
      onClick={event => {
        if (event.target === event.currentTarget) dismiss()
      }}>
      <div className="dialog-inner">
        <div className="dialog-head">
          <h2 id="detail-title">{title}</h2>
          <button type="button" onClick={dismiss} aria-label="Close details"><FiX /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
