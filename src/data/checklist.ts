/**
 * LISTADO OFICIAL – "Cosas que debo llevar en MI MALETA"
 * Viaje Misionero Belice 2027 · Castillo del Rey Honduras
 *
 * Fuente: infografía oficial (public/infografia-mi-maleta.jpg) y calendario Parabólica Belice.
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
      { id: 'ropa-comoda', label: 'Ropa cómoda (para el día libre)' },
    ],
  },
  {
    id: 'parabolica',
    title: 'Camisas Parabólica',
    icon: 'calendar',
    tone: 'sky',
    subtitle: 'Marca cada camisa cuando la guardes. Abajo ves qué camisa se usa cada día.',
    items: [
      { id: 'par-codigo-mm', label: 'Camisa "Código MM"', note: 'Jueves 14 y sábado 23', image: 'camisas/codigo-mm.jpg' },
      { id: 'par-con-pasion', label: 'Camisa "Con Pasión"', note: 'Viernes 15 y miércoles 20', image: 'camisas/con-pasion.jpg' },
      { id: 'par-belice', label: 'Camisa Belice', note: 'Sábado 16 y jueves 21', image: 'camisas/belice.jpg' },
      { id: 'par-amarilla', label: 'Camisa con logo circular', note: 'Domingo 17', image: 'camisas/amarilla.jpg' },
      { id: 'par-go-morada', label: 'Camisa "Jesús les dijo GO"', note: 'Lunes 18 y viernes 22', image: 'camisas/jesus-go-morada.jpg' },
      { id: 'par-go-verde', label: 'Camisa "Jesús les dijo GO · S.O.S."', note: 'Martes 19', image: 'camisas/jesus-go-verde.jpg' },
    ],
    // Los días de la semana corresponden al calendario real de enero de 2027 (el 13 es miércoles).
    schedule: [
      { day: 'Miércoles', date: 13, text: 'Llegada a campa' },
      { day: 'Jueves', date: 14, itemId: 'par-codigo-mm' },
      { day: 'Viernes', date: 15, itemId: 'par-con-pasion' },
      { day: 'Sábado', date: 16, itemId: 'par-belice' },
      { day: 'Domingo', date: 17, itemId: 'par-amarilla' },
      { day: 'Lunes', date: 18, itemId: 'par-go-morada' },
      { day: 'Martes', date: 19, itemId: 'par-go-verde' },
      { day: 'Miércoles', date: 20, itemId: 'par-con-pasion' },
      { day: 'Jueves', date: 21, itemId: 'par-belice' },
      { day: 'Viernes', date: 22, itemId: 'par-go-morada' },
      { day: 'Sábado', date: 23, itemId: 'par-codigo-mm', text: 'Regreso a casa' },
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
      { id: 'hig-papel', label: 'Papel higiénico' },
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
   * 12:00 a. m. del 14 = medianoche del miércoles 13, amaneciendo jueves 14.
   */
  startsAt: '2027-01-14T00:00:00-06:00',
  startsLabel: 'Miércoles 13 de enero, a medianoche',
  startsHint: '12:00 a. m., amaneciendo jueves 14',
}
