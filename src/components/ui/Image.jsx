import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { site } from '../../config/site'

/**
 * Lazy image with a loading tone and an error state. It fills its parent,
 * so the parent sets the size or aspect ratio and there is no layout shift.
 */
export default function Image({ src, srcSet, sizes, alt, eager = false, tag = false, className = '' }) {
  const [status, setStatus] = useState('loading')
  if (!src || status === 'error') {
    return (
      <span className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-card p-4 text-center text-sm text-muted">
        <ImageOff size={24} strokeWidth={1.25} aria-hidden="true" />
        Image not available
        <span className="sr-only">: {alt}</span>
      </span>
    )
  }
  return (
    <>
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        ref={(el) => el?.complete && el.naturalWidth && status === 'loading' && setStatus('ready')}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${status === 'ready' ? '' : 'opacity-0'} ${className}`}
      />
      {tag && <PlaceholderTag />}
    </>
  )
}

export function PlaceholderTag({ children = <>Stock photo</>, className = 'absolute top-3 left-3' }) {
  if (!site.showPlaceholderLabels) return null
  return <span className={`${className} pointer-events-none bg-paper/85 px-2 py-0.5 text-xs text-muted`}>{children}</span>
}
