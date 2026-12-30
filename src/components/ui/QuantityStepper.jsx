import { Minus, Plus } from 'lucide-react'
import { site } from '../../config/site'
import { IconButton } from './Button'

export default function QuantityStepper({ value, onChange, label = 'Quantity' }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-line">
      <IconButton label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)} className="disabled:text-muted/50">
        <Minus size={16} strokeWidth={1.5} />
      </IconButton>
      <span aria-live="polite" className="w-8 text-center tabular-nums">{value}</span>
      <IconButton label="Increase quantity" disabled={value >= site.maxQuantity} onClick={() => onChange(value + 1)} className="disabled:text-muted/50">
        <Plus size={16} strokeWidth={1.5} />
      </IconButton>
    </div>
  )
}
