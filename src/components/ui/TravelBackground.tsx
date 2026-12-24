/** Rosa de los vientos. */
export function Compass({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="78" strokeWidth="3" />
        <circle cx="100" cy="100" r="69" strokeWidth="7" strokeDasharray="1.500 7.530" />
        <circle cx="100" cy="100" r="40" strokeWidth="1.500" />
      </g>
      <g fill="currentColor">
        <path d="m100 100-7-7 47-33zM100 100l7 7-47 33zM100 100l-7 7 47 33zM100 100l7-7-47-33z" opacity=".55" />
        <path d="m100 24 11 65-11 11zM176 100l-65 11-11-11zM100 176l-11-65 11-11zM24 100l65-11 11 11z" />
        <path d="m100 24-11 65 11 11zM176 100l-65-11-11 11zM100 176l11-65-11-11zM24 100l65 11 11-11z" opacity=".35" />
        <g fontFamily="Archivo, Arial, sans-serif" fontWeight="800" fontSize="17" textAnchor="middle">
          <text x="100" y="17">N</text>
          <text x="100" y="197">S</text>
          <text x="190" y="106">E</text>
          <text x="10" y="106">O</text>
        </g>
      </g>
    </svg>
  )
}

/** Fondo de carta náutica: cuadrícula de coordenadas y brújula. La página debe tener la clase "isolate". */
export function TravelBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Compass className="absolute -bottom-24 -right-24 size-[26rem] rotate-12 text-royal opacity-[0.1] lg:size-[38rem]" />
      <svg viewBox="0 0 400 300" fill="none" className="absolute left-0 top-1/3 w-[30rem] text-flag opacity-20">
        <path d="M-10 280C60 180 150 300 210 200S300 60 390 40" stroke="currentColor" strokeWidth="3" strokeDasharray="9 9" />
        <path d="m380 30 20 20m0-20-20 20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  )
}
