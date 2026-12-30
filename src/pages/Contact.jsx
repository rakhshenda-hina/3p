import { useState } from 'react'
import SocialLinks from '../components/layout/SocialLinks'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import { PlaceholderTag } from '../components/ui/Image'
import { site } from '../config/site'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { sendContactMessage } from '../services/api'
import { rules } from '../utils/validation'

const isPlaceholder = (value) => value.startsWith('[')

export default function Contact() {
  usePageTitle('Contact')
  const { email, phone, whatsapp, address, hours } = site.contact
  const details = [
    ['Email', email, `mailto:${email}`],
    ['Phone', phone, `tel:${phone.replace(/\s/g, '')}`],
    ['WhatsApp', whatsapp, `https://wa.me/${whatsapp.replace(/\D/g, '')}`],
    ['Address', address],
    ['Hours', hours],
  ]
  return (
    <div className="wrap pt-10 lg:pt-16">
      <h1 className="text-display">Contact</h1>
      <div className="mt-10 grid gap-x-20 gap-y-14 lg:mt-14 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm />
        <section aria-label="Contact details">
          <PlaceholderTag className="-ml-2 mb-3 inline-block">Placeholder details</PlaceholderTag>
          <dl>
            {details.map(([label, value, href]) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] border-b border-line py-4">
                <dt className="text-muted">{label}</dt>
                <dd>{href && !isPlaceholder(value) ? <a href={href} className="stitch-link text-accent">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
          <SocialLinks className="mt-6 -ml-2.5" />
        </section>
      </div>
    </div>
  )
}

function ContactForm() {
  const { values, field, submit, reset, formRef } = useForm({ name: '', email: '', message: '' }, rules.contact)
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!submit()) return
    setStatus('sending')
    try {
      await sendContactMessage(values)
      reset()
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="grid justify-items-start gap-5 self-start border border-dashed border-accent p-6 lg:p-10">
        <h2 className="text-heading">{site.demoMode ? 'Demo message complete' : 'Message sent'}</h2>
        <p className="text-muted">{site.demoMode ? 'Nothing was sent. Connect a backend to receive messages.' : 'We will reply to the email address you gave.'}</p>
        <Button variant="outline" onClick={() => setStatus('idle')}>Write another</Button>
      </div>
    )
  }
  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" autoComplete="name" {...field('name')} />
        <Field label="Email" type="email" autoComplete="email" {...field('email')} />
      </div>
      <Field as="textarea" rows={7} label="Message" placeholder="A question about sizing, an order or a piece" {...field('message')} />
      {status === 'error' && <p role="alert" className="text-sm text-error">Your message wasn’t sent. Check your connection and try again.</p>}
      <Button type="submit" disabled={status === 'sending'} className="justify-self-start">{status === 'sending' ? 'Sending' : 'Send message'}</Button>
    </form>
  )
}
