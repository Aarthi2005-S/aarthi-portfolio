import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  number?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  fullHeight?: boolean;
}

export default function Section({
  id,
  number,
  label,
  title,
  subtitle,
  children,
  className = '',
  fullHeight = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative flex scroll-snap-start flex-col justify-center ${
        fullHeight ? 'min-h-screen' : ''
      } py-24 sm:py-28 ${className}`}
    >
      {/* Decorative oversized background number */}
      {number && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[-2%] top-[8%] select-none font-display text-[200px] font-bold leading-none text-flame-200/[0.04] sm:text-[260px] lg:text-[300px]"
        >
          {number}
        </span>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
        {(label || title) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-12"
          >
            {/* Section number + label bar */}
            {label && (
              <div className="mb-4 flex items-center gap-4">
                {number && (
                  <span className="font-mono text-sm font-medium text-flame-200">
                    {number}
                  </span>
                )}
                <span className="h-px w-12 bg-flame-200/40" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-flame-200">
                  {label}
                </span>
              </div>
            )}
            {title && (
              <h2 className="font-display text-4xl font-bold tracking-tight text-ink-700 sm:text-5xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
