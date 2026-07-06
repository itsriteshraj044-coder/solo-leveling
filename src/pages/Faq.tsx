import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiPlus } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import faqs from '../data/faqs.json';
import type { Faq as FaqType } from '../types';

export default function Faq() {
  const list = faqs as FaqType[];
  const [open, setOpen] = useState<string | null>(list[0]?.id ?? null);

  return (
    <PageShell
      seo={{
        title: 'FAQ',
        path: '/faq',
        description: 'Frequently asked questions about Solo Leveling and this fan experience.',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: list.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      }}
    >
      <PageHeader index="?" kicker="Answers" title="Frequently Asked" description="Everything about the world of Solo Leveling and how this experience was built." />

      <div className="mx-auto max-w-3xl px-6 pb-32 lg:px-10">
        <div className="space-y-3">
          {list.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className="overflow-hidden rounded-2xl border border-white/8 bg-panel/30">
                <button
                  onClick={() => setOpen(isOpen ? null : f.id)}
                  data-cursor="hover"
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-grotesk text-lg text-frost">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 text-accent">
                    <HiPlus size={22} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-frost/60">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
