import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, CheckCircle } from 'lucide-react';
import { BRAND } from '../data/brand';
import { mailKeyGet, sendMail, whatsappLink, isEmail } from '../utils/sendMail';
import './AskUs.css';

const TOPICS = ['Question', 'Help with an order', 'Custom request', 'Accessibility problem', 'Other'];

export default function AskUs() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [form, setForm] = useState({ message: '', name: '', contact: '', website: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [slow, setSlow] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [key]: e.target.value });
    setErrors({ ...errors, [key]: '' });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const errs: Record<string, string> = {};
    if (form.message.trim().length < 5) errs.message = 'Tell us a little more.';
    if (!form.name.trim()) errs.name = 'Please add your name.';
    const contact = form.contact.trim();
    if (!isEmail(contact) && contact.replace(/\D/g, '').length < 10) {
      errs.contact = 'Add a phone number or email so we can reply.';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Bots fill the hidden field: pretend it worked and send nothing
    if (form.website) {
      setStatus('done');
      return;
    }

    setStatus('sending');
    const slowTimer = setTimeout(() => setSlow(true), 6000);
    try {
      await sendMail({
        subject: `${topic} from ${form.name.trim()}`,
        Topic: topic,
        Message: form.message.trim(),
        Name: form.name.trim(),
        'Reply to': contact,
        replyto: isEmail(contact) ? contact : undefined,
        Received: new Date().toLocaleString('en-KE'),
      });
      setStatus('done');
      setForm({ message: '', name: '', contact: '', website: '' });
    } catch (err) {
      console.warn('Message not sent:', err instanceof Error ? err.message : err);
      setStatus('error');
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
    }
  };

  return (
    <section className="ask-section" id="ask">
      <div className="container">
        <motion.div
          className="ask-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
        >
          <h2 className="ask-title">
            Ask <em className="squiggle">us.</em>
          </h2>

          {status === 'done' ? (
            <div className="ask-done" role="status">
              <CheckCircle size={48} strokeWidth={1.5} />
              <p>Message sent. We'll get back to you.</p>
              <button className="btn-outline" onClick={() => setStatus('idle')}>Send another</button>
            </div>
          ) : (
            <form method="post" noValidate onSubmit={submit} onFocus={() => mailKeyGet().catch(() => {})}>
              <fieldset className="ask-topics">
                <legend>What is it about?</legend>
                {TOPICS.map((t) => (
                  <label key={t} className={`ask-chip ${topic === t ? 'is-active' : ''}`}>
                    <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
                    {t}
                  </label>
                ))}
              </fieldset>

              <div className="input-group">
                <label htmlFor="ask-message">Message</label>
                <textarea id="ask-message" rows={4} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
                {errors.message && <span className="ask-error" role="alert">{errors.message}</span>}
              </div>

              <div className="ask-row">
                <div className="input-group">
                  <label htmlFor="ask-name">Name</label>
                  <input id="ask-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                  {errors.name && <span className="ask-error" role="alert">{errors.name}</span>}
                </div>
                <div className="input-group">
                  <label htmlFor="ask-contact">Phone or email for our reply</label>
                  <input id="ask-contact" type="text" value={form.contact} onChange={set('contact')} aria-invalid={!!errors.contact} />
                  {errors.contact && <span className="ask-error" role="alert">{errors.contact}</span>}
                </div>
              </div>

              <input className="ask-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} />

              <button type="submit" className="btn-accent" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <Send size={16} />
              </button>

              {slow && <p className="ask-note" role="status">Still sending, please keep this page open.</p>}

              {status === 'error' && (
                <div className="ask-fail" role="alert">
                  <p><strong>That did not send.</strong> Reach us here instead:</p>
                  <a className="btn-outline" href={whatsappLink(`${topic}: ${form.message.trim()}`)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                  <a className="btn-outline" href={BRAND.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                </div>
              )}

              <p className="ask-note">Your message is emailed to us through Web3Forms and only used to reply to you.</p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
