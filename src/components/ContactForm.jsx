import { useState } from 'react';
import { Send } from 'lucide-react';
import { sendMessage, validate } from '../lib/contact';

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const EMPTY = { name: '', email: '', message: '' };

const Field = ({ label, id, error, as: Input = 'input', ...props }) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <Input id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
    {error && <p id={`${id}-error`} className="field-error">{error}</p>}
  </div>
);

const ContactForm = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, sent, demo or failed

  const change = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    setStatus('idle');
    const [firstWrong] = Object.keys(found);
    if (firstWrong) {
      event.currentTarget.elements[firstWrong].focus();
      return;
    }
    if (!ENDPOINT) {
      setStatus('demo');
      return;
    }
    setStatus('sending');
    try {
      await sendMessage(ENDPOINT, form);
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const field = (name) => ({ id: name, value: form[name], error: errors[name], onChange: change });

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Full name" autoComplete="name" {...field('name')} />
      <Field label="Email address" type="email" autoComplete="email" {...field('email')} />
      <Field label="Message" as="textarea" rows="4" placeholder="How would you like to help?" {...field('message')} />
      <button type="submit" className="btn btn-primary btn-wide" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={18} aria-hidden="true" />
      </button>
      <p role="status" className={`form-status ${status}`}>
        {status === 'sent' && 'Thank you, your message was sent.'}
        {status === 'demo' && 'This is a demo site, so your message was checked but not sent.'}
        {status === 'failed' && 'Your message could not be sent. Your text is still here, so please try again.'}
      </p>
    </form>
  );
};

export default ContactForm;
