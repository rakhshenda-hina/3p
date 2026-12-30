const required = (message) => (v) => (v.trim() ? '' : message)
const email = (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.')
const phone = (v) =>
  /^(?:\+92|0092|0)3\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a Pakistani mobile number, like 0300 1234567.'

export const rules = {
  email,
  newsletter: { email },
  contact: {
    name: required('Enter your name.'),
    email,
    message: (v) => (v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'),
  },
  checkout: {
    name: required('Enter the full name of the person receiving the order.'),
    phone,
    email,
    address: (v) => (v.trim().length >= 8 ? '' : 'Enter the house number, street and area.'),
    city: required('Enter your city.'),
    province: required('Choose a province or territory.'),
    postalCode: (v) => (!v.trim() || /^\d{5}$/.test(v.trim()) ? '' : 'A postal code has 5 digits. You can also leave it empty.'),
  },
}

/** Returns { field: message } with only the fields that have a problem. */
export function validate(values, schema) {
  return Object.fromEntries(
    Object.entries(schema)
      .map(([name, rule]) => [name, rule(values[name] ?? '')])
      .filter(([, message]) => message),
  )
}
