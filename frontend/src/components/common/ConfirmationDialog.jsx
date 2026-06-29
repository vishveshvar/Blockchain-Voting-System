import { AlertTriangle } from 'lucide-react'
import { Button } from './Button.jsx'
import { Modal } from './Modal.jsx'

export function ConfirmationDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Confirm' }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      }
    >
      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-danger dark:bg-red-950/40">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{message}</p>
      </div>
    </Modal>
  )
}
