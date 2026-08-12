import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FolderGit2, Github, Linkedin, ArrowDown } from 'lucide-react';
import { profile } from '@/lib/data';

function useTypewriter(words: string[], speed = 90, pause = 1600) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: number;

    if (!deleting && text === current) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = window.setTimeout(
        () => {
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

const codeLines = [
  { text: 'const developer = {', indent: 0 },
  { text: 'name: "Aarthi S",', indent: 1, highlight: true },
  { text: 'role: "Software Engineer",', indent: 1, highlight: true },
  { text: 'skills: [', indent: 1 },
  { text: '"Java", "Python", "React",', indent: 2 },
  { text: '"Node.js", "AI"', indent: 2 },
  { text: '],', indent: 1 },
  { text: 'passion: "Building things that matter"', indent: 1, highlight: true },
  { text: '};', indent: 0 },
];

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-snap-start items-center px-5 py-24"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* LEFT — editorial intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-flame-200">
            Hello, I&apos;m
          </p>

          <h1 className="mt-4 font-display text-6xl font-bold tracking-tight text-ink-700 sm:text-7xl lg:text-8xl">
            Aarthi{' '}
            <span className="text-flame-200">S</span>
          </h1>

          <div className="mt-5 flex h-8 items-center font-mono text-base text-flame-200 sm:text-lg">
            <span>{typed}</span>
            <span className="ml-1 inline-block h-5 w-0.5 animate-blink bg-flame-200" />
          </div>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-500 sm:text-lg">
            I build scalable web applications, AI-powered solutions, and modern digital experiences.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeUrl}
              download="Aarthi_S_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-flame-200 px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:bg-flame-100"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-ink-300 px-6 py-3 text-sm font-semibold text-ink-600 transition-colors hover:border-flame-200 hover:text-flame-200"
            >
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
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
          </div>
        </motion.div>

        {/* RIGHT — code editor panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="relative"
        >
          <div className="overflow-hidden rounded-xl border border-ink-200 bg-ink-900/80 shadow-2xl">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-ink-200 bg-ink-50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-ink-400" />
              <span className="h-3 w-3 rounded-full bg-ink-400" />
              <span className="h-3 w-3 rounded-full bg-flame-200" />
              <span className="ml-3 font-mono text-xs text-ink-400">developer.js</span>
            </div>

            {/* Code body */}
            <div className="overflow-x-auto p-5">
              <pre className="font-mono text-sm leading-relaxed">
                {codeLines.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="mr-4 w-6 shrink-0 select-none text-right text-ink-400/60">
                      {i + 1}
                    </span>
                    <span
                      className={line.highlight ? 'text-flame-200' : 'text-ink-500'}
                      style={{ paddingLeft: `${line.indent * 1.5}rem` }}
                    >
                      {line.text}
                    </span>
                  </div>
                ))}
              </pre>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 bg-ink-100 text-flame-200 transition-colors hover:border-flame-200"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
