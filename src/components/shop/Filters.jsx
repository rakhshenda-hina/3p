import { categories } from '../../data/categories'
import { formatPrice } from '../../utils/format'

const PRICES = [3000, 6000, 10000, 20000]

function Group({ title, children }) {
  return (
    <fieldset className="border-b border-line py-6 first:pt-0">
      <legend className="float-left mb-3 w-full font-serif text-2xl">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  )
}

function Radio({ name, checked, onChange, children }) {
  return (
    <label className="flex min-h-10 items-center gap-3 text-muted transition-colors hover:text-ink has-checked:text-ink">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="size-4 accent-gold" />
      {children}
    </label>
  )
}

/** Used in the desktop sidebar and the mobile drawer; `idPrefix` keeps their radio groups apart. */
export default function Filters({ filters, facets, update, toggle, idPrefix }) {
  const { category, sizes, colors, maxPrice } = filters
  return (
    <div>
      <Group title="Category">
        <Radio name={`${idPrefix}-category`} checked={!category} onChange={() => update({ category: '', size: '', color: '' })}>Everything</Radio>
        {categories.map((c) => (
          <Radio key={c.id} name={`${idPrefix}-category`} checked={category === c.id} onChange={() => update({ category: c.id, size: '', color: '' })}>{c.name}</Radio>
        ))}
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {facets.sizes.map((size) => (
            <button key={size} type="button" aria-pressed={sizes.includes(size)} onClick={() => toggle('size', size)}
              className="min-h-11 min-w-11 border border-line px-3 text-sm transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-gold aria-pressed:text-onyx">
              {size}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Colour">
        <div className="grid grid-cols-2 gap-x-2">
          {facets.colors.map((c) => (
            <button key={c.id} type="button" aria-pressed={colors.includes(c.id)} onClick={() => toggle('color', c.id)}
              className="group flex min-h-11 items-center gap-3 text-left text-sm text-muted transition-colors hover:text-ink aria-pressed:text-ink">
              <span className="size-5 shrink-0 rounded-full border border-muted/60 outline-offset-3 group-aria-pressed:outline group-aria-pressed:outline-accent" style={{ background: c.hex }} />
              {c.name}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Price">
        <Radio name={`${idPrefix}-price`} checked={!maxPrice} onChange={() => update({ max: '' })}>Any price</Radio>
        {PRICES.map((p) => (
          <Radio key={p} name={`${idPrefix}-price`} checked={maxPrice === p} onChange={() => update({ max: p })}>Up to {formatPrice(p)}</Radio>
        ))}
      </Group>
    </div>
  )
}
