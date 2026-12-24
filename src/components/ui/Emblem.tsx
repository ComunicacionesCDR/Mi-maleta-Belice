import { cn } from '../../lib/utils'
import { EVENT } from '../../data/checklist'

/** Emblema del viaje: una maleta con los colores de la bandera de Belice. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn('drop-shadow-[0_6px_10px_rgba(23,36,51,0.25)]', className)} role="img" aria-label={EVENT.name}>
      <path d="M44 30V17a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v13" fill="none" stroke="#2f455c" strokeWidth="7" />
      <rect x="22" y="104" width="14" height="10" rx="4" fill="#2f455c" />
      <rect x="84" y="104" width="14" height="10" rx="4" fill="#2f455c" />
      <rect x="8" y="27" width="104" height="81" rx="13" fill="#fff" />
      <clipPath id="maleta"><rect x="12" y="31" width="96" height="73" rx="10" /></clipPath>
      <g clipPath="url(#maleta)">
        <path fill="#21358a" d="M12 31h96v73H12z" />
        <path fill="#e8252a" d="M12 31h96v10H12zM12 94h96v10H12z" />
      </g>
      <circle cx="60" cy="67.500" r="22" fill="#fff" />
      <circle cx="60" cy="67.500" r="18.500" fill="none" stroke="#2e8b45" strokeWidth="3.500" strokeDasharray="5.500 2.250" />
      <path d="m51 68 6.500 6.500L70 61.500" fill="none" stroke="#e8252a" strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
