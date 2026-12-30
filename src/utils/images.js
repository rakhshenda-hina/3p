import { photos } from '../data/photos'

/**
 * Builds a responsive image from a stock photo: { src, srcSet, alt }.
 * x and y (0 to 1) choose the point to keep in frame, zoom enlarges it,
 * and ratio is height divided by width.
 */
export function photo(name, { x = 0.5, y = 0.5, zoom = 1, ratio = 1.25, widths = [360, 640, 1200], alt } = {}) {
  const { id, alt: text } = photos[name]
  const url = (w) => {
    const query = new URLSearchParams({ auto: 'format', q: 75, w, h: Math.round(w * ratio), fit: 'crop', crop: 'focalpoint', 'fp-x': x, 'fp-y': y, 'fp-z': zoom })
    return `https://images.unsplash.com/${id}?${query}`
  }
  return { src: url(widths.at(-1)), srcSet: widths.map((w) => `${url(w)} ${w}w`).join(', '), alt: alt ?? text }
}

/**
 * Images for one product in one colour: [{ src, srcSet?, alt }].
 * product.images[colorId] may hold plain addresses ('/images/kurta.jpg' or a
 * full URL from a backend) or objects made by photo().
 */
export function getProductImages(product, colorId) {
  return (product.images?.[colorId] ?? []).map((image, i) =>
    typeof image === 'string' ? { src: image, alt: `${product.name} in ${colorId}, image ${i + 1}` } : image,
  )
}
