import { photo } from '../utils/images'

const wide = { ratio: 1.2, widths: [500, 900, 1400] }
const narrow = { ratio: 1.6, widths: [360, 640, 1000] }

// `second` is the photo that appears as the visitor scrolls past.
export const categories = [
  { id: 'men', name: 'Men', image: photo('camelCoatFront', { ...wide, y: 0.45 }), second: photo('blueShalwar', { ...wide, y: 0.35, zoom: 1.4 }), line: 'Kurtas, shalwar kameez, coats and trousers.' },
  { id: 'women', name: 'Women', image: photo('pinkKurta', { ...narrow, x: 0.45 }), second: photo('brownDress', { ...narrow, x: 0.5 }), line: 'Kurtas, dresses, trousers and coats.' },
  { id: 'kids', name: 'Kids', image: photo('kidsRail', { ...narrow, y: 0.7 }), second: photo('ruffleSet', { ...narrow, x: 0.3 }), line: 'Frocks, sets and soft basics.' },
  { id: 'accessories', name: 'Accessories', image: photo('bags', { ...narrow, x: 0.4 }), second: photo('tartanScarf', { ...narrow, x: 0.5 }), line: 'Bags, belts, scarves and caps.' },
]
