import { ShieldCheck } from 'lucide-react'
import { escrowNote } from '@/lib/site'

export function EscrowNote() {
  return (
    <p className="escrow-note">
      <ShieldCheck size={13} strokeWidth={1.6} aria-hidden="true" />
      <span>{escrowNote}</span>
    </p>
  )
}
