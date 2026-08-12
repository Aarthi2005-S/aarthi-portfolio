import { motion } from 'framer-motion';
import Section from '@/components/Section';
import { achievements } from '@/lib/data';

export default function Achievements() {
  return (
    <Section
      id="achievements"
      number="05"
      label="Achievements"
      title="Achievements"
      subtitle="Recognition and milestones beyond the classroom."
    >
      <div className="mx-auto max-w-3xl space-y-px">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group flex items-start gap-6 border border-ink-200 bg-ink-100 p-6 transition-colors hover:border-flame-200/50"
          >
            <span className="font-mono text-2xl font-bold text-flame-200">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-flame-200/10 text-flame-200">
                  <a.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-ink-700">{a.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{a.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
