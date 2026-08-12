import { motion } from 'framer-motion';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Compass className="mx-auto h-16 w-16 text-flame-200" />
        <h1 className="mt-6 font-display text-7xl font-bold text-ink-700">404</h1>
        <p className="mt-3 text-lg text-ink-500">This page wandered off the grid.</p>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-flame-200 px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:bg-flame-100"
        >
          <Home className="h-4 w-4" /> Back Home
        </a>
      </motion.div>
    </div>
  );
}
