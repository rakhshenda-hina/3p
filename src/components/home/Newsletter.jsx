import { useState } from 'react'
import { site } from '../../config/site'
import { useForm } from '../../hooks/useForm'
import { subscribeToNewsletter } from '../../services/api'
import { rules } from '../../utils/validation'
import Button from '../ui/Button'
import Field from '../ui/Field'
import Reveal from '../ui/Reveal'

export default function Newsletter() {
  const { values, field, submit, formRef } = useForm({ email: '' }, rules.newsletter)
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!submit()) return
    setStatus('sending')
    try {
      await subscribeToNewsletter(values.email.trim())
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section aria-labelledby="newsletter" className="wrap grid gap-8 pt-24 lg:grid-cols-2 lg:items-end lg:gap-16 lg:pt-36">
      <Reveal>
        <h2 id="newsletter" className="text-title">Hear about new pieces first</h2>
        <p className="mt-4 max-w-md text-muted">One email when a collection arrives. You can leave the list at any time.</p>
      </Reveal>
      {status === 'done' ? (
        <p role="status" className="border border-dashed border-accent p-6">
          {site.demoMode ? 'This is a demo, so your address was not saved. Connect a mailing list to make it real.' : `${values.email} is on the list.`}
        </p>
      ) : (
        <form ref={formRef} noValidate onSubmit={onSubmit}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <Field label="Email address" type="email" autoComplete="email" placeholder="name@example.com" className="flex-1" {...field('email')} />
            <Button type="submit" disabled={status === 'sending'} className="min-h-[3.125rem] sm:mt-[1.8rem]">{status === 'sending' ? 'Signing up' : 'Sign up'}</Button>
          </div>
          {status === 'error' && <p role="alert" className="mt-3 text-sm text-error">You weren’t signed up. Check your connection and try again.</p>}
        </form>
      )}
    </section>
  )
}
