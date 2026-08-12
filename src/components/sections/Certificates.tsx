import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import Section from '@/components/Section';
import { certificates } from '@/lib/data';

export default function Certificates() {
  return (
    <Section
      id="certificates"
      number="06"
      label="Certificates"
      title="Certificates"
      subtitle="Professional certifications from internships and training programs."
    >
      <div className="space-y-px">
        {certificates.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative flex items-center gap-6 border-l-2 border-ink-200 bg-ink-100 px-6 py-5 transition-colors hover:border-flame-200"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-flame-200/10 text-flame-200">
              <Award className="h-5 w-5" />
            </div>
            <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-base font-medium text-ink-700">{c.title}</h3>
              <div className="flex items-center gap-3 text-sm text-ink-400">
                <span>{c.issuer}</span>
                <span className="h-3 w-px bg-ink-300" />
                <span className="font-mono text-flame-200">{c.year}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
