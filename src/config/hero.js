/**
 * THE TOP OF THE HOME PAGE: headlines, text and scrolling photos.
 * Headlines take turns. Each one is three short lines, so the page never jumps. Photos change as the visitor scrolls.
 * `photo` is a name from src/data/photos.js, or use `src` for your own file:
 *   { label: 'Men', to: '/shop?category=men', src: '/images/men.jpg', alt: 'Man in a black kurta' }
 */
export const hero = {
  headlines: [
    ['Styles for', 'Every One', 'of You.'],
    ['Good Cloth,', 'Cut to', 'Last.'],
    ['From Eid', 'to Every', 'Day.'],
    ['Made for', 'the Whole', 'Family.'],
    ['Dressed', 'for Every', 'Occasion.'],
    ['Find the', 'Look That', 'Is You.'],
  ],
  secondsPerHeadline: 3,
  text: 'Kurtas, dresses, coats and leather for men, women and children.',
  button: 'Shop Now',

  // How far the visitor scrolls for each photo, in % of the screen height.
  scrollPerPhoto: 55,

  slides: [
    { label: 'Women', to: '/shop?category=women', photo: 'floralKurta', x: 0.5, y: 0.4 },
    { label: 'Men', to: '/shop?category=men', photo: 'blackKurta', x: 0.6, y: 0.7, zoom: 1.35 },
    { label: 'Kids', to: '/shop?category=kids', photo: 'capeFrocks', x: 0.5, y: 0.48, zoom: 1.15 },
    { label: 'Accessories', to: '/shop?category=accessories', photo: 'tote', x: 0.5, y: 0.5 },
    { label: 'Coats', to: '/shop?q=coat', photo: 'camelCoatFront', x: 0.5, y: 0.42 },
  ],
}
