import { BELICE, GUATEMALA, HONDURAS, MEXICO, NICARAGUA, SALVADOR } from '../../data/mapa'
import { Compass } from './TravelBackground'
import { cn } from '../../lib/utils'

// Ruta (curva cuadrática) de Honduras a Belice, en coordenadas del mapa.
const A = [449, 435]
const C = [505, 235]
const B = [309, 144]
const ROUTE = `M${A}Q${C} ${B}`

function pointAt(t: number) {
  const f = (i: number) => (1 - t) ** 2 * A[i] + 2 * (1 - t) * t * C[i] + t ** 2 * B[i]
  const d = (i: number) => 2 * (1 - t) * (C[i] - A[i]) + 2 * t * (B[i] - C[i])
  return { x: f(0), y: f(1), angle: (Math.atan2(d(1), d(0)) * 180) / Math.PI + 90 }
}

/** Mapa ilustrado: el avión avanza por la ruta según `progress` (0 a 100). */
export function TravelMap({ progress, className }: { progress: number; className?: string }) {
  const p = pointAt(Math.min(100, Math.max(0, progress)) / 100)
  return (
    <div className={cn('relative overflow-hidden bg-[#bfe0f2]', className)}>
      <svg viewBox="0 18 800 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" role="img" aria-label="Mapa de la ruta de Honduras a Belice">
        <g stroke="#fff" strokeWidth="1.500" opacity=".7">
          {[80, 240, 400, 560, 720].map((x) => <path key={x} d={`M${x}-300v1100`} />)}
          {[-70, 90, 250, 410, 570].map((y) => <path key={y} d={`M-300 ${y}h1400`} />)}
        </g>
        {/* Olas */}
        <g fill="none" stroke="#3a72c0" strokeWidth="3" strokeLinecap="round" opacity=".45">
          {[[470, 95], [560, 210], [640, 60], [440, 190], [700, 270]].map(([x, y]) => <path key={x} d={`M${x} ${y}q7-8 14 0t14 0 14 0`} />)}
        </g>
        {/* Aguas someras y tierra */}
        <g stroke="#8fc6e6" strokeWidth="16" strokeLinejoin="round" fill="none">
          {[MEXICO, GUATEMALA, HONDURAS, NICARAGUA, SALVADOR, BELICE].map((d) => <path key={d.slice(0, 30)} d={d} />)}
        </g>
        <g fill="#fdf3dc" stroke="#d8bf8e" strokeWidth="2" strokeLinejoin="round">
          {[MEXICO, GUATEMALA, NICARAGUA, SALVADOR].map((d) => <path key={d.slice(0, 30)} d={d} />)}
          <path d={HONDURAS} fill="#d5e4fa" stroke="#3a72c0" />
        </g>
        <path d={BELICE} fill="#e8252a" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        <g fontFamily="Archivo, Arial, sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="2">
          <g fill="#7d683d" fontSize="17">
            <text x="195" y="300">GUATEMALA</text>
            <text x="190" y="60">MÉXICO</text>
          </g>
          <text x="372" y="372" fontSize="21" fill="#21358a">HONDURAS</text>
          <text x="585" y="150" fontSize="19" fill="#2b62a8" fontStyle="italic" fontWeight="500">Mar Caribe</text>
        </g>
        {/* Ruta */}
        <path d={ROUTE} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <path d={ROUTE} fill="none" stroke="#21358a" strokeWidth="4.500" strokeDasharray="11 9" />
        <circle cx={A[0]} cy={A[1]} r="9" fill="#fff" stroke="#21358a" strokeWidth="5" />
        {/* Destino */}
        <path d={`M${B}c-26-31-31-41-31-54a31 31 0 0 1 62 0c0 13-5 23-31 54z`} fill="#21358a" stroke="#fff" strokeWidth="4" />
        <circle cx={B[0]} cy={B[1] - 54} r="12" fill="#fff" />
        <g transform={`translate(${B[0] - 78} ${B[1] - 62})`}>
          <rect x="-66" y="-19" width="128" height="38" rx="9" fill="#e8252a" stroke="#fff" strokeWidth="3" />
          <text x="-2" y="8.500" fontFamily="Archivo, Arial, sans-serif" fontWeight="900" fontSize="24" fill="#fff" textAnchor="middle" letterSpacing="2">BELICE</text>
        </g>
        {/* Avión */}
        <g style={{ transform: `translate(${p.x}px, ${p.y}px) rotate(${p.angle}deg)`, transition: 'transform .7s cubic-bezier(.3,.7,.3,1)' }}>
          <path
            d="M0-36c5 0 7 7 7 13v12l33 20v8L7 9v16l10 8v6L0 34l-17 5v-6l10-8V9l-33 8V9L-7-11v-12c0-6 2-13 7-13z"
            fill="#fff"
            stroke="#21358a"
            strokeWidth="4.500"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <Compass className="absolute bottom-3 right-3 size-20 text-royal sm:size-24" />
    </div>
  )
}
