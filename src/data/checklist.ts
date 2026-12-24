/**
 * LISTADO OFICIAL – "Cosas que debo llevar en MI MALETA"
 * Viaje Misionero Belice 2027 · Castillo del Rey Honduras
 *
 * Fuente: infografía oficial (public/infografia-mi-maleta.jpg).
 * Los IDs son permanentes: si cambias un texto, NO cambies su id,
 * así no se pierde el progreso guardado de los participantes.
 */
import type { Category } from '../types'

export const CATEGORIES: Category[] = [
  {
    id: 'ropa',
    title: 'Ropa',
    icon: 'shirt',
    tone: 'crimson',
    items: [
      { id: 'ropa-tenis', label: 'Tenis (2 pares mínimo)' },
      { id: 'ropa-camisas-cdr', label: 'Camisas de CDR (parabólica)' },
      { id: 'ropa-gorra', label: 'Gorra' },
      { id: 'ropa-bano', label: 'Traje de baño (short y camisa)' },
      { id: 'ropa-sueter', label: 'Suéter - gorro para frío' },
      { id: 'ropa-faldas', label: 'Mujeres deben llevar faldas' },
      { id: 'ropa-pantalones', label: 'Pantalones (no pegados)' },
      { id: 'ropa-bellas-artes', label: 'Vestimenta para Bellas Artes' },
    ],
  },
  {
    id: 'higiene',
    title: 'Higiene personal',
    icon: 'shower',
    tone: 'royal',
    items: [
      { id: 'hig-jabon', label: 'Jabón de baño - shampoo' },
      { id: 'hig-pasta', label: 'Pasta dental' },
      { id: 'hig-cepillo', label: 'Cepillo de dientes' },
      { id: 'hig-desodorante', label: 'Desodorante' },
      { id: 'hig-bloqueador', label: 'Bloqueador' },
      { id: 'hig-repelente', label: 'Repelente para mosquitos' },
      { id: 'hig-toalla', label: 'Toalla' },
      { id: 'hig-sandalias', label: 'Sandalias de baño' },
    ],
  },
  {
    id: 'papeles',
    title: 'Papeles',
    icon: 'papers',
    tone: 'crimson',
    items: [
      { id: 'pap-aut-padres', label: 'Autorización de padre o madre' },
      { id: 'pap-aut-pastoral', label: 'Autorización pastoral' },
      { id: 'pap-identidad', label: 'Identidad o partida de nacimiento' },
      { id: 'pap-deposito', label: 'Depósito de pre-inscripción o inscripción' },
      { id: 'pap-pasaporte', label: 'Pasaporte' },
    ],
  },
  {
    id: 'no-olvidar',
    title: 'Esto no se te puede olvidar',
    icon: 'alert',
    tone: 'sky',
    highlight: true,
    items: [
      { id: 'no-bote-agua', label: 'Bote para agua' },
      { id: 'no-sleeping', label: 'Sleeping bag / bolsa de dormir', tag: 'OBLIGATORIO' },
      { id: 'no-ropa-cama', label: 'Ropa de cama', tag: 'OBLIGATORIO' },
      { id: 'no-mochila', label: 'Mochila (para cosas personales)' },
      { id: 'no-medicamento', label: 'Si usa algún medicamento prescrito, llevarlo' },
    ],
  },
  {
    id: 'logistica',
    title: 'Logística',
    icon: 'drama',
    tone: 'crimson',
    optional: true,
    subtitle: 'Es opcional · Si tienes logística llévala porque te servirá en misiones',
    items: [
      { id: 'log-pintura', label: 'Pintura de payaso' },
      { id: 'log-titeres', label: 'Títeres' },
      { id: 'log-tunica', label: 'Túnica de Jesús' },
      { id: 'log-sermon', label: 'Sermón ilustrado' },
      { id: 'log-traje', label: 'Traje de payaso' },
    ],
  },
]

export const ALL_ITEMS = CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, categoryId: c.id, categoryTitle: c.title, optional: !!c.optional })),
)

/** Artículos que cuentan para el 100 % (Logística es opcional). */
export const REQUIRED_ITEMS = ALL_ITEMS.filter((i) => !i.optional)
export const REQUIRED_IDS = new Set(REQUIRED_ITEMS.map((i) => i.id))
export const VALID_IDS = new Set(ALL_ITEMS.map((i) => i.id))
export const TOTAL_REQUIRED = REQUIRED_ITEMS.length

export const EVENT = {
  name: 'Viaje Misionero Belice 2027',
  short: 'Belice 2027',
  org: 'Castillo del Rey Honduras',
  /** Frase o versículo del pie de página. Vacío = no se muestra. */
  verse: '',
  /**
   * Salida (hora de Honduras, UTC-06:00), en formato 24 h.
   * 12:00 a. m. del 13 = medianoche entre el martes 12 y el miércoles 13.
   */
  startsAt: '2027-01-13T00:00:00-06:00',
  startsLabel: 'Miércoles 13 de enero, 12:00 a. m.',
  startsHint: 'Es la medianoche del martes 12',
}
