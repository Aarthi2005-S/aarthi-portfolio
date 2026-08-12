import { motion } from 'framer-motion';
import Section from '@/components/Section';
import { internships } from '@/lib/data';

export default function Timeline() {
  return (
    <Section
      id="experience"
      number="03"
      label="Experience"
      title="Experience"
      subtitle="Hands-on industry experience across software, data, and web development."
    >
      <div className="relative mx-auto max-w-3xl">
        {/* Thin orange vertical line */}
        <div className="absolute left-5 top-2 h-full w-px bg-flame-200/30" />

        <div className="space-y-8">
          {internships.map((item, i) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative pl-14"
            >
              {/* Node on the timeline */}
              <div className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full border border-ink-200 bg-ink-100 text-flame-200">
                <item.icon className="h-4 w-4" />
              </div>

              <div>
                <span className="font-mono text-sm font-medium text-flame-200">{item.date}</span>
                <h3 className="mt-1 text-lg font-semibold text-ink-700">{item.role}</h3>
                <p className="text-sm text-ink-400">{item.company}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-500">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-flame-200" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
