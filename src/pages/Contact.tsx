import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import site from '../data/site.json';

type Status = 'idle' | 'sending' | 'sent';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Front-end only demo — swap for your API / form service.
    setTimeout(() => setStatus('sent'), 1100);
  };

  const field =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-frost placeholder:text-frost/30 outline-none transition focus:border-aura/60 focus:bg-white/10';

  return (
    <PageShell seo={{ title: 'Contact', path: '/contact', description: 'Get in touch about this Solo Leveling fan experience.' }}>
      <PageHeader index="✉" kicker="Reach Out" title="Contact the Guild" description="Questions, feedback or want to swap in your own licensed media? Send word — the shadows will carry your message." />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pb-32 lg:grid-cols-[1fr_1.2fr] lg:px-10">
        <div>
          <h2 className="font-display text-3xl uppercase text-frost">Guild Registry</h2>
          <p className="mt-4 text-frost/60">
            This is a non-commercial fan project. For asset licensing or the source, use the details below.
          </p>
          <dl className="mt-8 space-y-5">
            <div>
              <dt className="font-tech text-[10px] uppercase tracking-[0.3em] text-frost/40">Email</dt>
              <dd className="mt-1 text-lg text-accent">{site.email}</dd>
            </div>
            <div>
              <dt className="font-tech text-[10px] uppercase tracking-[0.3em] text-frost/40">Project</dt>
              <dd className="mt-1 text-frost/80">{site.title} — Fan Experience</dd>
            </div>
          </dl>
          <div className="mt-8 flex gap-3">
            {site.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="hover"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-frost/70 transition hover:border-aura/50 hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative rounded-3xl border border-white/8 bg-panel/30 p-8">
          {status === 'sent' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[360px] flex-col items-center justify-center text-center"
            >
              <HiCheckCircle size={56} className="text-accent" />
              <h3 className="mt-4 font-display text-3xl uppercase text-frost">Message Sent</h3>
              <p className="mt-2 max-w-sm text-frost/60">
                The shadows have received your message, {form.name || 'Hunter'}. (This is a front-end demo — connect a form service to deliver it for real.)
              </p>
              <Button variant="ghost" className="mt-6" onClick={() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }); }}>
                Send another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block font-tech text-[10px] uppercase tracking-[0.3em] text-frost/50">Name</label>
                <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Sung Jin-Woo" />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-tech text-[10px] uppercase tracking-[0.3em] text-frost/50">Email</label>
                <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="hunter@association.kr" />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block font-tech text-[10px] uppercase tracking-[0.3em] text-frost/50">Message</label>
                <textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-none`} placeholder="Arise…" />
              </div>
              <Button type="submit" disabled={status === 'sending'} className="w-full">
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  );
}
