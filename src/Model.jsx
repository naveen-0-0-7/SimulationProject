import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
export default function Model({ children }) {
  const elref = useRef(null)
  if (!elref.current) {
    elref.current = document.createElement('div')
  }

  useEffect(() => {
    const modelRoot = document.getElementById('model')
    modelRoot.appendChild(elref.current)

    return () => {
      modelRoot.removeChild(elref.current)
    }
  }, [])

  return createPortal(
    <div className="fixed rounded-8xl inset-0 z-9999">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* center only */}
      <div className="absolute inset-0 flex items-center-safe justify-center">
        {children}
      </div>
    </div>,
    elref.current
  )
}
