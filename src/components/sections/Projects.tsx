import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import Section from '@/components/Section';
import { projects } from '@/lib/data';

type ProjectImageProps = {
  src?: string;
  alt: string;
};

function ProjectImage({ src, alt }: ProjectImageProps) {
  const [available, setAvailable] = useState(Boolean(src));

  if (!src || !available) {
    return (
      <div className="flex h-full items-center justify-center bg-ink-50 px-6 text-center text-xs uppercase tracking-[0.16em] text-ink-400">
        Project screenshot
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setAvailable(false)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
    />
  );
}

export default function Projects() {
  const total = projects.length;
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(2);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updatePerView = () => {
      setPerView(window.innerWidth < 768 ? 1 : 2);
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  const maxIndex = Math.max(0, total - perView);

  const clampIndex = useCallback(
    (next: number) => setIndex(Math.min(Math.max(next, 0), maxIndex)),
    [maxIndex]
  );

  const goPrev = useCallback(() => clampIndex(index - 1), [index, clampIndex]);
  const goNext = useCallback(() => clampIndex(index + 1), [index, clampIndex]);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const cardWidth = 100 / perView;
  const translateX = -(index * cardWidth);

  const atStart = index === 0;
  const atEnd = index >= maxIndex;

  return (
    <Section
      id="projects"
      number="04"
      label="Selected Projects"
      title="Selected Projects"
      subtitle="A selection of work across full-stack engineering, AI, and DevOps."
    >
      {/* Carousel viewport */}
      <div className="relative overflow-hidden">
        <motion.div
          ref={trackRef}
          className="flex"
          animate={{ x: `${translateX}%` }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="shrink-0 px-3"
              style={{ width: `${cardWidth}%` }}
            >
              <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-ink-200 bg-ink-100 transition-colors duration-300 hover:border-flame-200/60">
                <div className="relative aspect-video overflow-hidden border-b border-ink-200 bg-ink-50">
                  <ProjectImage src={project.image} alt={`${project.title} screenshot`} />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-flame-200">
                        {String(project.id).padStart(2, '0')}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink-700 sm:text-xl">
                        {project.title}
                      </h3>
                    </div>
                    <span className="shrink-0 text-right text-xs leading-5 text-ink-400">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-ink-500">{project.description}</p>

                  {project.contribution && (
                    <p className="mt-4 border-l-2 border-flame-200 pl-3 text-sm font-medium leading-5 text-flame-200">
                      {project.contribution}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-ink-200 bg-ink-50 px-2.5 py-1 text-xs text-ink-500"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {(project.links?.liveDemo || project.links?.github || project.links?.viewProject) && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.links.liveDemo && (
                        <a
                          href={project.links.liveDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-flame-200 px-3.5 py-2 text-xs font-semibold text-ink-800 transition-colors hover:bg-flame-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-ink-200 bg-ink-50 px-3.5 py-2 text-xs font-semibold text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.links.viewProject && (
                        <a
                          href={project.links.viewProject}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-ink-200 bg-ink-50 px-3.5 py-2 text-xs font-semibold text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View Project
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigation controls */}
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={goPrev}
          disabled={atStart}
          aria-label="Previous project"
          className="inline-flex items-center gap-2 rounded-md border border-ink-200 bg-ink-100 px-4 py-2 text-sm font-medium text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200 disabled:cursor-not-allowed disabled:border-ink-200 disabled:text-ink-400/40 disabled:hover:border-ink-200 disabled:hover:text-ink-400/40"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </button>

        <span className="min-w-[3.5rem] text-center font-mono text-sm text-ink-400">
          {index + 1} / {total}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={atEnd}
          aria-label="Next project"
          className="inline-flex items-center gap-2 rounded-md border border-ink-200 bg-ink-100 px-4 py-2 text-sm font-medium text-ink-500 transition-colors hover:border-flame-200 hover:text-flame-200 disabled:cursor-not-allowed disabled:border-ink-200 disabled:text-ink-400/40 disabled:hover:border-ink-200 disabled:hover:text-ink-400/40"
        >
          Next
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </Section>
  );
}
