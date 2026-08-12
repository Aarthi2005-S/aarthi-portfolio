import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/lib/data';

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-flame-200/30 py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        {/* Thin orange line above footer is the border-t above */}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink-700">
            {profile.name}
          </h3>
          <p className="mt-1 text-sm text-ink-400">Aspiring Software Engineer</p>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 bg-ink-100 text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 bg-ink-100 text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 bg-ink-100 text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
          </div>

          <p className="mt-10 text-xs text-ink-400">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
