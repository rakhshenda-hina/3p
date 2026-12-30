export const SORTS = [
  { id: 'newest', label: 'Newest first' },
  { id: 'best', label: 'Best sellers' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'name', label: 'Name, A to Z' },
]

const byNewest = (a, b) => b.added.localeCompare(a.added)
const compare = {
  newest: byNewest,
  best: (a, b) => Number(b.bestSeller) - Number(a.bestSeller) || byNewest(a, b),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

/** Every word typed must appear somewhere in the product's text. */
export function searchProducts(products, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return products
  return products.filter((p) => {
    const text = [p.name, p.category, p.fabric, p.description, ...p.colors.map((c) => c.name)].join(' ').toLowerCase()
    return words.every((w) => text.includes(w))
  })
}

export function filterProducts(products, { category, sizes, colors, maxPrice, query, sort }) {
  return searchProducts(products, query)
    .filter((p) => !category || p.category === category)
    .filter((p) => !sizes.length || sizes.some((s) => p.sizes.includes(s) && !p.soldOut.includes(s)))
    .filter((p) => !colors.length || p.colors.some((c) => colors.includes(c.id)))
    .filter((p) => !maxPrice || p.price <= maxPrice)
    .sort(compare[sort] ?? compare.newest)
}

const LETTERS = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
/** Letter sizes, then waist sizes, then months, ages and one size. */
const sizeRank = (size) => {
  const letter = LETTERS.indexOf(size)
  if (letter >= 0) return letter
  const n = parseInt(size, 10)
  if (Number.isNaN(n)) return 999
  const group = size.endsWith('Y') ? 200 : size.endsWith('M') ? 150 : 100 // ages, months, waists
  return group + n
}

/** The sizes and colours that exist within a list, without duplicates. */
export function getFacets(products) {
  return {
    sizes: [...new Set(products.flatMap((p) => p.sizes))].sort((a, b) => sizeRank(a) - sizeRank(b)),
    colors: [...new Map(products.flatMap((p) => p.colors).map((c) => [c.id, c])).values()],
  }
}
