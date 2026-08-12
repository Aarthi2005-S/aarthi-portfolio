/**
 * Sophisticated editorial background graphics.
 * Thin geometric lines, subtle grid, large abstract arcs — all in #FAB162 at low opacity.
 * No particles, no neon, no glow — just a technical blueprint feel.
 */

export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle grid — 80px, 6% opacity */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(250, 177, 98, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(250, 177, 98, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Large abstract arc — top right, partially offscreen */}
      <svg
        className="absolute -right-[20%] -top-[15%] h-[70vh] w-[70vh]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <path
          d="M 580 20 A 560 560 0 0 0 20 580"
          stroke="rgba(250, 177, 98, 0.08)"
          strokeWidth="1.5"
        />
        <path
          d="M 580 60 A 520 520 0 0 0 60 580"
          stroke="rgba(250, 177, 98, 0.05)"
          strokeWidth="1"
        />
        <path
          d="M 580 100 A 480 480 0 0 0 100 580"
          stroke="rgba(250, 177, 98, 0.03)"
          strokeWidth="1"
        />
      </svg>

      {/* Large circle outline — bottom left, partially offscreen */}
      <svg
        className="absolute -bottom-[25%] -left-[15%] h-[60vh] w-[60vh]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle
          cx="300"
          cy="300"
          r="280"
          stroke="rgba(250, 177, 98, 0.07)"
          strokeWidth="1.5"
        />
        <circle
          cx="300"
          cy="300"
          r="220"
          stroke="rgba(250, 177, 98, 0.04)"
          strokeWidth="1"
        />
      </svg>

      {/* Diagonal geometric lines — right side */}
      <svg
        className="absolute right-0 top-1/3 h-[50vh] w-[40vw]"
        viewBox="0 0 800 600"
        fill="none"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0" x2="800" y2="600" stroke="rgba(250, 177, 98, 0.06)" strokeWidth="1" />
        <line x1="0" y1="120" x2="800" y2="600" stroke="rgba(250, 177, 98, 0.04)" strokeWidth="1" />
        <line x1="0" y1="240" x2="800" y2="600" stroke="rgba(250, 177, 98, 0.03)" strokeWidth="1" />
      </svg>

      {/* Thin horizontal accent lines */}
      <div className="absolute left-0 top-[30%] h-px w-full bg-flame-200/10" />
      <div className="absolute left-0 top-[70%] h-px w-full bg-flame-200/8" />

      {/* Vertical accent line — left edge */}
      <div className="absolute left-[8%] top-0 h-full w-px bg-flame-200/8" />
    </div>
  );
}
