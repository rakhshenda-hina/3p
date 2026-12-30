/** Accessible radio group used for sizes and colours. */
export function SizePicker({ sizes, soldOut = [], value, onChange, name = 'size', error, action }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <legend className="float-left text-sm">Size{value && <span className="text-muted">: {value}</span>}</legend>
        {action}
      </div>
      <div className="clear-both flex flex-wrap gap-2">
        {sizes.map((size) => {
          const gone = soldOut.includes(size)
          return (
            <label
              key={size}
              className={`relative grid min-h-12 min-w-14 place-items-center border px-3 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent-hover ${
                gone ? 'cursor-not-allowed border-line text-muted line-through' : 'border-line hover:border-accent has-checked:border-accent has-checked:bg-gold has-checked:text-onyx'
              }`}
            >
              <input type="radio" name={name} value={size} disabled={gone} checked={value === size} onChange={() => onChange(size)} className="sr-only" />
              {size}
              {gone && <span className="sr-only"> (sold out)</span>}
            </label>
          )
        })}
      </div>
      {error && <p id={`${name}-error`} role="alert" className="mt-3 text-sm text-error">{error}</p>}
    </fieldset>
  )
}

export function ColorPicker({ colors, value, onChange, name = 'color' }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm">Colour<span className="text-muted">: {value.name}</span></legend>
      <div className="flex flex-wrap gap-1">
        {colors.map((color) => (
          <label key={color.id} title={color.name} className="grid size-11 place-items-center rounded-full border border-transparent has-checked:border-accent has-focus-visible:outline-2 has-focus-visible:outline-accent-hover">
            <input type="radio" name={name} checked={value.id === color.id} onChange={() => onChange(color)} className="sr-only" />
            <span className="sr-only">{color.name}</span>
            <span aria-hidden="true" className="size-8 rounded-full border border-muted/60" style={{ background: color.hex }} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
