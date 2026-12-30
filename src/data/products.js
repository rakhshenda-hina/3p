import { photo } from '../utils/images'

/**
 * MOCK PRODUCT DATA. Names, prices, fabrics, sizes and stock are samples written
 * to match the stock photos. The app never imports this file directly: it goes
 * through services/api.js, so a backend only has to return the same shape.
 *
 * To use your own photos, put them in public/images and list them by colour.
 * The first is the main image and the second appears on hover:
 *   images: { black: ['/images/kurta-front.jpg', '/images/kurta-back.jpg'] }
 */

export const colors = {
  black: { id: 'black', name: 'Black', hex: '#1c1b1b' },
  white: { id: 'white', name: 'White', hex: '#f4f2ec' },
  cream: { id: 'cream', name: 'Cream', hex: '#ece2c8' },
  camel: { id: 'camel', name: 'Camel', hex: '#b98d66' },
  khaki: { id: 'khaki', name: 'Khaki', hex: '#8f7a55' },
  brown: { id: 'brown', name: 'Brown', hex: '#4a2a22' },
  tan: { id: 'tan', name: 'Tan', hex: '#a45a22' },
  rust: { id: 'rust', name: 'Rust', hex: '#a3492a' },
  red: { id: 'red', name: 'Red', hex: '#c9301f' },
  pink: { id: 'pink', name: 'Pink', hex: '#dc9c93' },
  yellow: { id: 'yellow', name: 'Yellow', hex: '#e8b21c' },
  mint: { id: 'mint', name: 'Mint', hex: '#bcd6b8' },
  blue: { id: 'blue', name: 'Royal blue', hex: '#1c4a93' },
  navy: { id: 'navy', name: 'Navy', hex: '#26284e' },
  multi: { id: 'multi', name: 'Mixed colours', hex: 'conic-gradient(#c22f4f, #e8b21c, #2f9c86, #26284e, #c22f4f)' },
}

const MEN = ['S', 'M', 'L', 'XL', 'XXL']
const WOMEN = ['XS', 'S', 'M', 'L', 'XL']
const WAIST = ['30', '32', '34', '36', '38']
const KIDS = ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y']
const ONE = ['One size']

const WASH = 'Machine wash cold with similar colours. Dry in shade. Warm iron.'
const HAND = 'Hand wash cold, inside out. Iron on the reverse of any embroidery.'
const DRY = 'Dry clean only. Store on a wide hanger.'
const WIPE = 'Wipe with a soft dry cloth. Keep away from water and direct sun.'

/** One colour, shown in full and then closer. */
const one = (color, ...images) => ({ colors: [colors[color]], images: { [color]: images } })

export const products = [
  // ---------- Men ----------
  { id: 'men-1', slug: 'black-kurta-waistcoat', name: 'Kurta with Waistcoat', category: 'men', sizeGuide: 'men', price: 11950, sizes: MEN, soldOut: [], isNew: true, bestSeller: true, added: '2026-12-16',
    ...one('black', photo('blackKurta', { x: 0.6, y: 0.72, zoom: 1.5 }), photo('blackKurta', { x: 0.62, y: 0.63, zoom: 2.6 })),
    description: 'A plain black kurta under a waistcoat with a raised tonal pattern. The sleeves roll neatly to the elbow.', fabric: 'Cotton kurta, jacquard waistcoat', care: DRY },
  { id: 'men-2', slug: 'dotted-long-kurta', name: 'Dotted Long Kurta', category: 'men', sizeGuide: 'men', price: 7450, sizes: MEN, soldOut: ['XXL'], isNew: true, bestSeller: false, added: '2026-12-12',
    ...one('mint', photo('mintKurta', { y: 0.55 }), photo('mintKurta', { x: 0.57, y: 0.5, zoom: 2 })),
    description: 'A long, straight kurta in pale green with small white motifs worked all over. Band collar, open neck and side slits.', fabric: 'Light cotton', care: HAND },
  { id: 'men-3', slug: 'embroidered-shalwar-kameez', name: 'Embroidered Shalwar Kameez', category: 'men', sizeGuide: 'men', price: 8950, sizes: MEN, soldOut: [], isNew: false, bestSeller: true, added: '2026-10-20',
    ...one('blue', photo('blueShalwar'), photo('blueShalwar', { x: 0.5, y: 0.3, zoom: 2.2 })),
    description: 'A two-piece suit in one strong blue. The embroidery runs down from the collar in the same shade, so you notice it up close.', fabric: 'Blended cotton', care: HAND },
  { id: 'men-4', slug: 'white-band-collar-kurta', name: 'Band Collar Kurta', category: 'men', sizeGuide: 'men', price: 5490, sizes: MEN, soldOut: ['S'], isNew: false, bestSeller: false, added: '2026-08-14',
    ...one('white', photo('whiteKurta'), photo('whiteKurta', { x: 0.45, y: 0.68, zoom: 1.8 })),
    description: 'The plain white kurta, with a narrow band collar and nothing added. Wear it on Friday, at Eid, or on any warm day.', fabric: 'Cotton, midweight', care: WASH },
  { id: 'men-5', slug: 'long-camel-overcoat', name: 'Long Overcoat', category: 'men', sizeGuide: 'men', price: 24900, sizes: MEN, soldOut: [], isNew: true, bestSeller: true, added: '2026-12-04',
    ...one('camel', photo('camelCoatFront'), photo('camelCoat')),
    description: 'A knee-length coat with notched lapels and three dark buttons. The shoulders are soft enough to fit a roll-neck underneath.', fabric: 'Wool blend, heavyweight', care: DRY },
  { id: 'men-6', slug: 'tapered-chinos', name: 'Tapered Chinos', category: 'men', sizeGuide: 'trousers', price: 4990, sizes: WAIST, soldOut: ['38'], isNew: false, bestSeller: false, added: '2026-09-02',
    ...one('khaki', photo('chinos'), photo('chinos', { x: 0.53, y: 0.35, zoom: 1.9 })),
    description: 'Slim from the knee down and long enough to roll at the hem. They sit at the waist without a belt.', fabric: 'Cotton twill with a little stretch', care: WASH },

  // ---------- Women ----------
  { id: 'women-1', slug: 'floral-motif-kurta-set', name: 'Floral Motif Kurta Set', category: 'women', sizeGuide: 'women', price: 9450, sizes: WOMEN, soldOut: [], isNew: true, bestSeller: true, added: '2026-12-18',
    ...one('white', photo('floralKurta'), photo('floralKurta', { x: 0.52, y: 0.3, zoom: 2.2 })),
    description: 'A long white kurta scattered with pink flowers, with a green embroidered placket and lace at the hem. Matching trousers are included.', fabric: 'Printed cotton with lace trim', care: HAND },
  { id: 'women-2', slug: 'panelled-print-kurta-set', name: 'Panelled Print Kurta Set', category: 'women', sizeGuide: 'women', price: 8750, sizes: WOMEN, soldOut: ['XL'], isNew: true, bestSeller: false, added: '2026-12-11',
    ...one('pink', photo('pinkKurta'), photo('pinkKurta', { x: 0.46, y: 0.33, zoom: 2.1 })),
    description: 'Two pink prints in one A-line kurta: large flowers down the centre and small ones at the sides. The trousers match.', fabric: 'Block-printed cotton', care: HAND },
  { id: 'women-3', slug: 'tiered-embroidered-dress', name: 'Tiered Dress with Yoke', category: 'women', sizeGuide: 'women', price: 7950, sizes: WOMEN, soldOut: [], isNew: false, bestSeller: true, added: '2026-10-28',
    ...one('yellow', photo('yellowDress'), photo('yellowDress', { x: 0.55, y: 0.14, zoom: 2.2 })),
    description: 'Three gathered tiers fall from a densely embroidered yoke, tied at the neck with tassels. The sleeves open at the wrist.', fabric: 'Soft viscose', care: HAND },
  { id: 'women-4', slug: 'paisley-pleated-dress', name: 'Paisley Pleated Dress', category: 'women', sizeGuide: 'women', price: 7450, sizes: WOMEN, soldOut: ['XS'], isNew: false, bestSeller: false, added: '2026-09-18',
    ...one('navy', photo('paisleyDress'), photo('paisleyDress', { x: 0.53, y: 0.36, zoom: 2.1 })),
    description: 'A navy dress printed with paisley, buttoned to the waist and pleated below it. The bodice is framed in bands of coral.', fabric: 'Printed cotton blend', care: WASH },
  { id: 'women-5', slug: 'flared-cuff-tunic', name: 'Flared Cuff Tunic', category: 'women', sizeGuide: 'women', price: 5950, sizes: WOMEN, soldOut: [], isNew: false, bestSeller: false, added: '2026-08-26',
    ...one('red', photo('redTunic', { x: 0.55, y: 0.62, zoom: 1.2 }), photo('redTunic', { x: 0.62, y: 0.72, zoom: 2.3 })),
    description: 'A short red tunic with leaves and flowers embroidered around wide, open cuffs. The side slits make it easy to wear over trousers.', fabric: 'Cotton-linen', care: HAND },
  { id: 'women-6', slug: 'gathered-satin-dress', name: 'Gathered Satin Dress', category: 'women', sizeGuide: 'women', price: 12500, sizes: WOMEN, soldOut: ['XS'], isNew: true, bestSeller: true, added: '2026-12-08',
    ...one('brown', photo('brownDress'), photo('brownDress', { x: 0.55, y: 0.33, zoom: 2 })),
    description: 'Dark satin gathered along one line, from the neck to the hip. Long sleeves with buttoned cuffs, and an uneven hem.', fabric: 'Satin with a soft drape', care: DRY },
  { id: 'women-7', slug: 'satin-pocket-trousers', name: 'Cuffed Satin Trousers', category: 'women', sizeGuide: 'women', price: 5490, sizes: WOMEN, soldOut: [], isNew: false, bestSeller: false, added: '2026-07-30',
    ...one('pink', photo('pinkTrousers'), photo('pinkTrousers', { x: 0.5, y: 0.2, zoom: 1.9 })),
    description: 'Loose trousers with an elastic waist, two flap pockets and gathered cuffs. As easy as joggers, and dressier.', fabric: 'Satin-finish viscose', care: WASH },
  { id: 'women-8', slug: 'one-button-coat', name: 'One-Button Coat', category: 'women', sizeGuide: 'women', price: 22500, sizes: WOMEN, soldOut: ['S'], isNew: false, bestSeller: false, added: '2026-11-06',
    ...one('rust', photo('rustCoat', { x: 0.48, y: 0.75, zoom: 1.3 }), photo('rustCoat', { x: 0.55, y: 0.75, zoom: 2 })),
    description: 'A single-breasted coat in deep rust that closes with one dark button. Cut close at the waist.', fabric: 'Wool blend', care: DRY },

  // ---------- Kids ----------
  { id: 'kids-1', slug: 'ruffled-cape-frock', name: 'Ruffled Cape Frock', category: 'kids', sizeGuide: 'kids', price: 4950, sizes: KIDS, soldOut: [], isNew: true, bestSeller: true, added: '2026-12-15',
    ...one('multi', photo('capeFrocks', { y: 0.48, zoom: 1.1 }), photo('capeFrocks', { x: 0.28, y: 0.47, zoom: 2 })),
    description: 'A party frock with a ruffled cape on top and a sparkling net skirt below. Tell us your colour in the delivery notes.', fabric: 'Cotton jersey and soft net', care: HAND },
  { id: 'kids-2', slug: 'ruffle-top-bloomers', name: 'Ruffle Top and Bloomers', category: 'kids', sizeGuide: 'kids', price: 3490, sizes: KIDS.slice(0, 3), soldOut: [], isNew: true, bestSeller: false, added: '2026-12-05',
    ...one('cream', photo('ruffleSet'), photo('ruffleSet', { x: 0.3, y: 0.5, zoom: 1.8 })),
    description: 'A cream sleeveless top with a ruffle along the front, and striped bloomers with a soft elastic waist.', fabric: 'Light cotton', care: WASH },
  { id: 'kids-3', slug: 'animal-print-bodysuits', name: 'Animal Print Bodysuits', category: 'kids', sizeGuide: null, price: 2690, sizes: ['0-6M', '6-12M', '12-24M'], soldOut: [], isNew: false, bestSeller: false, added: '2026-09-10',
    ...one('white', photo('animalBodysuits', { y: 0.6 }), photo('animalBodysuits', { x: 0.4, y: 0.6, zoom: 2 })),
    description: 'Short-sleeved bodysuits printed with elephants, lions and giraffes. Sold as a pack of three.', fabric: 'Cotton jersey', care: WASH },
  { id: 'kids-4', slug: 'bright-striped-tee', name: 'Bright Striped Tee', category: 'kids', sizeGuide: 'kids', price: 1890, sizes: KIDS, soldOut: ['10-11Y'], isNew: false, bestSeller: true, added: '2026-10-08',
    ...one('multi', photo('brightTops'), photo('brightTops', { x: 0.55, y: 0.45, zoom: 1.8 })),
    description: 'A soft tee in pink, yellow and green stripes, made for playing in.', fabric: 'Cotton jersey', care: WASH },

  // ---------- Accessories ----------
  { id: 'acc-1', slug: 'stitched-leather-tote', name: 'Stitched Leather Tote', category: 'accessories', sizeGuide: null, price: 18900, sizes: ONE, soldOut: [], isNew: false, bestSeller: true, added: '2026-10-15',
    ...one('tan', photo('tote'), photo('tote', { x: 0.42, y: 0.42, zoom: 2.2 })),
    description: 'A simple open tote in tan leather with pale stitching. The colour is uneven by nature, and deepens with use.', fabric: 'Pull-up leather', care: WIPE },
  { id: 'acc-2', slug: 'buckled-leather-bag', name: 'Buckled Leather Bag', category: 'accessories', sizeGuide: null, price: 21500, sizes: ONE, soldOut: [], isNew: true, bestSeller: false, added: '2026-12-13',
    ...one('tan', photo('zipBag'), photo('zipBag', { x: 0.6, y: 0.75, zoom: 1.9 })),
    description: 'A structured bag in grained leather with a zipped top, side straps and gold-tone buckles.', fabric: 'Grained leather, cotton lining', care: WIPE },
  { id: 'acc-3', slug: 'woven-leather-belt', name: 'Woven Leather Belt', category: 'accessories', sizeGuide: null, price: 3950, sizes: ['S', 'M', 'L'], soldOut: [], isNew: false, bestSeller: false, added: '2026-08-08',
    ...one('brown', photo('wovenBelt'), photo('wovenBelt', { x: 0.42, y: 0.55, zoom: 2.2 })),
    description: 'Strips of brown leather, woven flat and finished with a brushed metal buckle. The weave lets you fasten it anywhere.', fabric: 'Leather, metal buckle', care: WIPE },
  { id: 'acc-4', slug: 'large-tartan-scarf', name: 'Large Tartan Scarf', category: 'accessories', sizeGuide: null, price: 4450, sizes: ONE, soldOut: [], isNew: true, bestSeller: false, added: '2026-12-09',
    ...one('red', photo('tartanScarf', { y: 0.6 }), photo('tartanScarf', { x: 0.45, y: 0.72, zoom: 1.9 })),
    description: 'A scarf wide enough to wear as a shawl, in red, navy and grey tartan with fringed ends.', fabric: 'Brushed wool blend', care: DRY },
  { id: 'acc-5', slug: 'mesh-back-cap', name: 'Mesh Back Cap', category: 'accessories', sizeGuide: null, price: 1690, sizes: ONE, soldOut: [], isNew: false, bestSeller: false, added: '2026-07-12',
    ...one('white', photo('whiteCap', { y: 0.55 }), photo('whiteCap', { x: 0.6, y: 0.5, zoom: 2 })),
    description: 'A plain white cap with a padded front, a mesh back and an adjustable strap.', fabric: 'Polyester mesh', care: 'Spot clean with a damp cloth.' },
]
