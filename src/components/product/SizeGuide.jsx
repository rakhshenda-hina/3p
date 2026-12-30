import { sizeGuides } from '../../data/sizeGuides'
import Dialog from '../ui/Dialog'
import { PlaceholderTag } from '../ui/Image'

export default function SizeGuide({ id, open, onClose }) {
  const guide = sizeGuides[id]
  if (!guide) return null
  return (
    <Dialog open={open} onClose={onClose} title={guide.title} placement="center">
      <div className="px-6 pb-7">
        <p className="text-muted">
          Body measurements in centimetres. Between two sizes, take the larger one for a looser fit.
        </p>
        <PlaceholderTag className="mt-3 inline-block -ml-2">Sample measurements</PlaceholderTag>
        <table className="mt-4 w-full text-left tabular-nums">
          <thead>
            <tr>{guide.columns.map((c) => <th key={c} scope="col" className="border-b border-accent/60 py-3 pr-2 font-medium text-accent">{c}</th>)}</tr>
          </thead>
          <tbody>
            {guide.rows.map(([size, ...cells]) => (
              <tr key={size} className="border-b border-line">
                <th scope="row" className="py-3 pr-2 font-medium">{size}</th>
                {cells.map((cell, i) => <td key={i} className="py-3 pr-2">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Dialog>
  )
}
