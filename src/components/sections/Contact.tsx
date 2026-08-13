import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Phone, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Section from '@/components/Section';
import { profile } from '@/lib/data';
import { submitContactMessage } from '@/lib/supabase';

type Status = 'idle' | 'loading' | 'success' | 'error';

const contactItems = [
  {
    label: 'GitHub',
    value: 'View Profile',
    href: 'https://github.com/Aarthi2005-S',
    icon: Github,
    targetBlank: true,
    aria: 'GitHub (opens in new tab)',
  },
  {
    label: 'LinkedIn',
    value: 'View Profile',
    href: 'https://www.linkedin.com/in/aarthisivakumar',
    icon: Linkedin,
    targetBlank: true,
    aria: 'LinkedIn (opens in new tab)',
  },
  {
    label: 'Email',
    value: 'Send an email',
    href: 'mailto:ebima2112@gmail.com',
    icon: Mail,
    aria: 'Send email to ebima2112@gmail.com',
  },
  {
    label: 'Call Me',
    value: undefined,
    href: 'tel:+917305248936',
    icon: Phone,
    aria: 'Call +91 7305248936',
  },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    const res = await submitContactMessage(form);
    if (res.success) {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
      setErrorMsg(res.error ?? 'Something went wrong. Please try again.');
    }
  };

  const field =
    'w-full rounded-lg border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-600 placeholder-ink-400 transition-colors focus:border-flame-200 focus:outline-none';

  return (
    <Section
      id="contact"
      number="08"
      label="Let's Connect"
      title="Have a project in mind?"
      subtitle="Let's build something."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-3"
        >
          {contactItems.map((c) => {
            const Wrapper: any = c.href ? 'a' : 'div';
            const attrs: Record<string, any> = c.href ? { href: c.href } : {};
            if (c.targetBlank) Object.assign(attrs, { target: '_blank', rel: 'noreferrer' });
            attrs['aria-label'] = c.aria ?? c.label;

            return (
              <Wrapper
                key={c.label}
                {...attrs}
                className="flex items-center gap-4 rounded-lg border border-ink-200 bg-ink-100 p-5 transition transform hover:-translate-y-1 hover:shadow-sm hover:border-flame-200/50"
              >
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-flame-200/10 text-flame-200">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-400">{c.label}</p>
                  {c.value && <p className="font-medium text-ink-600">{c.value}</p>}
                </div>
              </Wrapper>
            );
          })}
        </motion.div>

        {/* Contact form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl border border-ink-200 bg-ink-100 p-6"
          noValidate
        >
          <div className="grid gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={field}
                aria-label="Your name"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={field}
                aria-label="Your email"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
            </div>
            <div>
              <input
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={field}
                aria-label="Subject"
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                aria-label="Your message"
              />
              {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-flame-200 px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:bg-flame-100 disabled:opacity-70"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Message
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400"
              >
                <CheckCircle2 className="h-4 w-4" /> Thank you! Your message has been sent.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-400"
              >
                <AlertCircle className="h-4 w-4" /> {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </Section>
  );
}
