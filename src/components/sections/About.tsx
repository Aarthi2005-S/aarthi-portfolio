import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import Section from '@/components/Section';
import { profile } from '@/lib/data';

const stats = [
  { label: 'CGPA', value: profile.about.cgpa },
  { label: 'Graduation', value: profile.about.graduation },
];

const tags = ['Full Stack Development', 'Artificial Intelligence', 'DevOps', 'Software Engineering'];

export default function About() {
  return (
    <Section
      id="about"
      number="01"
      label="About"
      title="About Me"
      subtitle="A quick introduction to who I am and what I do."
    >
      <div className="grid items-start gap-12 lg:grid-cols-5">
        {/* Left — education card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="rounded-xl border border-ink-200 bg-ink-100 p-8">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-flame-200/10 text-flame-200">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-ink-700">{profile.about.degree}</h3>
            <p className="mt-1 text-sm text-ink-400">{profile.about.college}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-lg border border-ink-200 bg-ink-50 p-4 text-center">
                  <p className="text-2xl font-bold text-flame-200">{s.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-ink-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right — editorial text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <p className="text-lg leading-relaxed text-ink-500">
            I am passionate about{' '}
            <span className="font-medium text-flame-200">Full Stack Development</span>,{' '}
            <span className="font-medium text-flame-200">Artificial Intelligence</span>,{' '}
            <span className="font-medium text-flame-200">DevOps</span>, and{' '}
            <span className="font-medium text-flame-200">Software Engineering</span>. I enjoy building
            real-world applications that solve practical problems. I continuously learn modern
            technologies and love transforming ideas into impactful digital products.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-ink-400">
            <MapPin className="h-4 w-4 text-flame-200" />
            {profile.location}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-ink-200 bg-ink-50 px-4 py-2 text-xs font-medium text-ink-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
