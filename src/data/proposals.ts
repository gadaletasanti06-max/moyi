export type ProposalCategory =
  | 'Reservas y Agenda'
  | 'Control de Inventario'
  | 'Registros y Seguimiento';

export type WindowTheme =
  | 'sky'
  | 'emerald'
  | 'indigo'
  | 'rose'
  | 'amber'
  | 'cyan'
  | 'teal'
  | 'wine';

export interface ProposalWindow {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: ProposalCategory;
  theme: WindowTheme;
}

export const THEME_STYLES: Record<
  WindowTheme,
  {
    topBar: string;
    iconBg: string;
    iconText: string;
    hoverBorder: string;
    pageHeaderBg: string;
    accentBtn: string;
    softTint: string;
  }
> = {
  sky: {
    topBar: 'bg-sky-500',
    iconBg: 'bg-sky-50',
    iconText: 'text-sky-600',
    hoverBorder: 'hover:border-sky-300',
    pageHeaderBg: 'bg-gradient-to-r from-sky-600 to-blue-700',
    accentBtn: 'bg-sky-600 hover:bg-sky-700 text-white',
    softTint: 'bg-sky-50/70 border-sky-200',
  },
  emerald: {
    topBar: 'bg-emerald-500',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-300',
    pageHeaderBg: 'bg-gradient-to-r from-emerald-600 to-teal-700',
    accentBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    softTint: 'bg-emerald-50/70 border-emerald-200',
  },
  indigo: {
    topBar: 'bg-indigo-500',
    iconBg: 'bg-indigo-50',
    iconText: 'text-indigo-600',
    hoverBorder: 'hover:border-indigo-300',
    pageHeaderBg: 'bg-gradient-to-r from-indigo-600 to-blue-700',
    accentBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    softTint: 'bg-indigo-50/70 border-indigo-200',
  },
  rose: {
    topBar: 'bg-rose-500',
    iconBg: 'bg-rose-50',
    iconText: 'text-rose-600',
    hoverBorder: 'hover:border-rose-300',
    pageHeaderBg: 'bg-gradient-to-r from-rose-500 to-pink-600',
    accentBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
    softTint: 'bg-rose-50/70 border-rose-200',
  },
  amber: {
    topBar: 'bg-amber-500',
    iconBg: 'bg-amber-50',
    iconText: 'text-amber-700',
    hoverBorder: 'hover:border-amber-300',
    pageHeaderBg: 'bg-gradient-to-r from-amber-600 to-orange-600',
    accentBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
    softTint: 'bg-amber-50/70 border-amber-200',
  },
  cyan: {
    topBar: 'bg-cyan-500',
    iconBg: 'bg-cyan-50',
    iconText: 'text-cyan-700',
    hoverBorder: 'hover:border-cyan-300',
    pageHeaderBg: 'bg-gradient-to-r from-cyan-600 to-sky-700',
    accentBtn: 'bg-cyan-600 hover:bg-cyan-700 text-white',
    softTint: 'bg-cyan-50/70 border-cyan-200',
  },
  teal: {
    topBar: 'bg-teal-500',
    iconBg: 'bg-teal-50',
    iconText: 'text-teal-700',
    hoverBorder: 'hover:border-teal-300',
    pageHeaderBg: 'bg-gradient-to-r from-teal-600 to-emerald-700',
    accentBtn: 'bg-teal-600 hover:bg-teal-700 text-white',
    softTint: 'bg-teal-50/70 border-teal-200',
  },
  wine: {
    topBar: 'bg-fuchsia-700',
    iconBg: 'bg-fuchsia-50',
    iconText: 'text-fuchsia-700',
    hoverBorder: 'hover:border-fuchsia-300',
    pageHeaderBg: 'bg-gradient-to-r from-fuchsia-700 to-rose-700',
    accentBtn: 'bg-fuchsia-700 hover:bg-fuchsia-800 text-white',
    softTint: 'bg-fuchsia-50/70 border-fuchsia-200',
  },
};

export const PROPOSALS: ProposalWindow[] = [
  {
    id: 1,
    slug: 'clinica-dental',
    title: 'Clínica Dental',
    subtitle: 'Agenda de turnos sin superposición',
    category: 'Reservas y Agenda',
    theme: 'sky',
  },
  {
    id: 2,
    slug: 'tienda-deportiva',
    title: 'Tienda Deportiva',
    subtitle: 'Stock de pelotas de fútbol',
    category: 'Control de Inventario',
    theme: 'emerald',
  },
  {
    id: 3,
    slug: 'clases-de-piano',
    title: 'Estudio de Piano',
    subtitle: 'Progreso y repertorio por alumno',
    category: 'Registros y Seguimiento',
    theme: 'indigo',
  },
  {
    id: 4,
    slug: 'salon-de-fiestas',
    title: 'Salón de Fiestas',
    subtitle: 'Calendario de fines de semana',
    category: 'Reservas y Agenda',
    theme: 'rose',
  },
  {
    id: 5,
    slug: 'cafeteria-especialidad',
    title: 'Cafetería de Especialidad',
    subtitle: 'Pedidos y reposición de granos',
    category: 'Control de Inventario',
    theme: 'amber',
  },
  {
    id: 6,
    slug: 'club-natacion',
    title: 'Entrenamiento Natación',
    subtitle: 'Tiempos y marcas personales',
    category: 'Registros y Seguimiento',
    theme: 'cyan',
  },
  {
    id: 7,
    slug: 'centro-estetica',
    title: 'Centro de Estética',
    subtitle: 'Turnos de manicuría y masajes',
    category: 'Reservas y Agenda',
    theme: 'rose',
  },
  {
    id: 8,
    slug: 'vivero-botanico',
    title: 'Vivero Botánico',
    subtitle: 'Control de plantas y alertas',
    category: 'Control de Inventario',
    theme: 'emerald',
  },
  {
    id: 9,
    slug: 'biblioteca-comunitaria',
    title: 'Biblioteca Comunitaria',
    subtitle: 'Préstamos y devoluciones',
    category: 'Registros y Seguimiento',
    theme: 'amber',
  },
  {
    id: 10,
    slug: 'canchas-padel',
    title: 'Complejo de Pádel',
    subtitle: 'Grilla de canchas y horarios',
    category: 'Reservas y Agenda',
    theme: 'teal',
  },
  {
    id: 11,
    slug: 'taller-mecanico',
    title: 'Taller Mecánico',
    subtitle: 'Filtros y litros de aceite',
    category: 'Control de Inventario',
    theme: 'sky',
  },
  {
    id: 12,
    slug: 'consultorio-nutricion',
    title: 'Nutricionista',
    subtitle: 'Agenda semanal por bloques',
    category: 'Reservas y Agenda',
    theme: 'teal',
  },
  {
    id: 13,
    slug: 'escuela-idiomas',
    title: 'Escuela de Idiomas',
    subtitle: 'Mesas de examen y aulas',
    category: 'Reservas y Agenda',
    theme: 'indigo',
  },
  {
    id: 14,
    slug: 'tienda-de-ropa',
    title: 'Tienda de Ropa',
    subtitle: 'Stock por prenda, talle y color',
    category: 'Control de Inventario',
    theme: 'wine',
  },
  {
    id: 15,
    slug: 'paseador-perros',
    title: 'Paseador de Perros',
    subtitle: 'Hoja de ruta y recogidas',
    category: 'Registros y Seguimiento',
    theme: 'amber',
  },
  {
    id: 16,
    slug: 'estudio-fotografia',
    title: 'Estudio Fotográfico',
    subtitle: 'Sesiones de recién nacidos',
    category: 'Reservas y Agenda',
    theme: 'rose',
  },
  {
    id: 17,
    slug: 'ferreteria-central',
    title: 'Ferretería',
    subtitle: 'Inventario de tornillos',
    category: 'Control de Inventario',
    theme: 'cyan',
  },
  {
    id: 18,
    slug: 'club-ajedrez',
    title: 'Club de Ajedrez',
    subtitle: 'Padrón ELO y cuotas',
    category: 'Registros y Seguimiento',
    theme: 'indigo',
  },
  {
    id: 19,
    slug: 'restaurante-viernes',
    title: 'Restaurante',
    subtitle: 'Reservas cena del viernes',
    category: 'Reservas y Agenda',
    theme: 'wine',
  },
  {
    id: 20,
    slug: 'bodega-vinos',
    title: 'Bodega de Vinos',
    subtitle: 'Control de barricas llenas',
    category: 'Control de Inventario',
    theme: 'wine',
  },
];
