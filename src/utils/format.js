const number = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 })

export const formatPrice = (amount) => `Rs. ${number.format(amount)}`

export const pluralize = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`
