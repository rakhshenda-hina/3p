import { useRef, useState } from 'react'
import { validate } from '../utils/validation'

/** Checks a field when it loses focus, and the whole form on submit. */
export function useForm(initial, schema) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  const check = (name, value) => {
    if (!schema[name]) return
    const message = schema[name](value)
    setErrors(({ [name]: _, ...rest }) => (message ? { ...rest, [name]: message } : rest))
  }

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      const { value } = e.target
      setValues((v) => ({ ...v, [name]: value }))
      if (errors[name]) check(name, value)
    },
    onBlur: (e) => e.target.value && check(name, e.target.value),
  })

  /** Returns true when valid; otherwise shows messages and focuses the first problem. */
  const submit = () => {
    const found = validate(values, schema)
    setErrors(found)
    const first = Object.keys(schema).find((name) => found[name])
    if (first) formRef.current?.elements[first]?.focus()
    return !first
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
  }

  return { values, errors, field, submit, reset, formRef }
}
