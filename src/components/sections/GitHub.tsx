import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import Section from '@/components/Section';
import { profile } from '@/lib/data';

export default function GitHub() {
  return (
    <Section
      id="github"
      number="07"
      label="GitHub"
      title="GitHub"
      subtitle="Explore my open-source work and side projects."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center rounded-xl border border-ink-200 bg-ink-100 px-8 py-16 text-center"
      >
        <div className="grid h-16 w-16 place-items-center rounded-xl bg-flame-200/10 text-flame-200">
          <Github className="h-8 w-8" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold text-ink-700">
          @{profile.githubUser}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">
          Check out my repositories for projects in AI, full-stack development, automation, and more.
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-flame-200 px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:bg-flame-100"
        >
          Visit GitHub Profile
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
    </Section>
  );
}
