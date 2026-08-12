import { motion } from 'framer-motion';
import Section from '@/components/Section';
import { skillCategories } from '@/lib/data';

export default function Skills() {
  return (
    <Section
      id="skills"
      number="02"
      label="Skills"
      title="Skills"
      subtitle="Technologies and concepts I work with across the stack."
    >
      <div className="grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="bg-ink-100 p-6"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-flame-200/10 text-flame-200">
                <cat.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-flame-200">
                {cat.title}
              </h3>
            </div>
            <ul className="mt-5 space-y-2">
              {cat.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-sm text-ink-500">
                  <span className="h-1 w-1 rounded-full bg-flame-200" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
