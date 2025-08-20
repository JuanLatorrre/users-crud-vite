import { ReactNode } from 'react'
import Button from './Button'

type Props = {
  open: boolean
  title?: string
  children?: ReactNode
  onClose: () => void
  onConfirm?: () => void
  confirmText?: string
  cancelText?: string            // ⬅️ nuevo
  variant?: 'danger' | 'primary'
  confirmIcon?: ReactNode
}

export default function Modal({ open, title, children, onClose, onConfirm, confirmText = 'Aceptar', cancelText = 'Cancelar', variant = 'primary', confirmIcon }: Props) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="card max-w-md w-full">
        {title && <h3 className="text-lg font-medium mb-2">{title}</h3>}
        <div className="text-sm text-gray-700 mb-4">{children}</div>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>{cancelText}</Button>
          <Button variant={variant} onClick={onConfirm}>{confirmIcon} {confirmText}</Button>
        </div>
      </div>
    </div>
  )
}
