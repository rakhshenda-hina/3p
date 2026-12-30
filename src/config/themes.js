/** Themes in the colour menu. Each id must have a block in src/themes.css. */
export const themes = [
  { id: 'light', name: 'Light' },
  { id: 'dark', name: 'Dark' },
  { id: 'emerald', name: 'Emerald' },
  { id: 'maroon', name: 'Maroon' },
]

/** The theme a new visitor sees. If you change it, change data-theme in index.html too. */
export const defaultTheme = 'light'
