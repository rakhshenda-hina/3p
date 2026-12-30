import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { IconButton } from '../ui/Button'

export default function WishlistButton({ product, className = '' }) {
  const { has, toggle } = useWishlist()
  const saved = has(product.id)
  return (
    <IconButton label={`Save ${product.name} to wishlist`} aria-pressed={saved} onClick={() => toggle(product)} className={className}>
      <motion.span className="block" initial={false} animate={{ scale: saved ? [1, 1.45, 1] : 1 }} transition={{ duration: 0.4 }}>
        <Heart size={20} strokeWidth={1.5} className={saved ? 'fill-accent text-accent' : ''} />
      </motion.span>
    </IconButton>
  )
}
