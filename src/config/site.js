/**
 * Everything about the business that is not a product lives here.
 * Values in [square brackets] are placeholders: replace them before launch.
 */
export const site = {
  name: '3P',
  domain: '3pfashion.com',

  // Shows "Stock photo" labels on images, and marks sample text.
  // Set to false once your own photos and copy are in.
  showPlaceholderLabels: true,

  // Tells visitors that forms and orders are not sent anywhere.
  // Set to false when src/services/api.js talks to a real backend.
  demoMode: true,

  contact: {
    email: '[your email address]',
    phone: '[your phone number]',
    whatsapp: '[your WhatsApp number]',
    address: '[your street address, city]',
    hours: '[your opening hours]',
  },

  // Replace '#' with your profile links. Remove any you do not use.
  socials: [
    { id: 'instagram', label: 'Instagram', href: '#' },
    { id: 'facebook', label: 'Facebook', href: '#' },
    { id: 'tiktok', label: 'TikTok', href: '#' },
    { id: 'whatsapp', label: 'WhatsApp', href: '#' },
  ],

  // Sample figures in rupees: set your own.
  delivery: { fee: 250, freeOver: 10000 },

  maxQuantity: 10,
}

export const mainNav = [
  { label: 'Men', to: '/shop?category=men' },
  { label: 'Women', to: '/shop?category=women' },
  { label: 'Kids', to: '/shop?category=kids' },
  { label: 'Accessories', to: '/shop?category=accessories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
