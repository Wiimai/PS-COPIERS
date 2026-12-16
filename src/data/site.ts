export const site = {
  name: 'PS Copiers',
  language: 'es-AR',
  description:
    'Soluciones de impresión para empresas. Alquiler y venta de equipos, servicio técnico e insumos con PS Copiers.',
  indexable: false, // Habilitar solo al publicar la web aprobada en su dominio real.
} as const;

export const navigation = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Equipos Ricoh', href: '/#equipos' },
  { label: 'Por qué alquilar', href: '/#alquiler' },
  { label: 'Cobertura', href: '/#cobertura' },
  { label: 'Sectores', href: '/#sectores' },
  { label: 'Contacto', href: '/#contacto' },
] as const;

interface Service {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const services = [
  {
    id: 'alquiler',
    title: 'Alquiler de equipos',
    summary: 'Una alternativa para equipar tu empresa sin comprar los equipos.',
    detail: 'Evaluamos tus necesidades de impresión y copiado para orientarte sobre una solución de alquiler adecuada. Las condiciones y el alcance del servicio se definen en la propuesta.',
  },
  {
    id: 'venta',
    title: 'Venta de equipos',
    summary: 'Asesoramiento para elegir un equipo acorde a tu forma de trabajar.',
    detail: 'El volumen de impresión, el tipo de documentos y la dinámica de tu empresa son el punto de partida para elegir. Consultá por los equipos disponibles y las alternativas para tu organización.',
  },
  {
    id: 'servicio-tecnico',
    title: 'Servicio técnico y mantenimiento',
    summary: 'Atención especializada para las necesidades de tus equipos.',
    detail: 'Te acompañamos en el mantenimiento y la resolución de problemas de impresión. Evaluamos el equipo y la necesidad para definir el trabajo correspondiente.',
  },
  {
    id: 'insumos',
    title: 'Insumos',
    summary: 'Provisión de insumos para acompañar la operación de tu empresa.',
    detail: 'Identificar el insumo adecuado para cada equipo es parte de una buena solución de impresión. Consultá compatibilidad y disponibilidad según el equipo que utilizás.',
  },
] as const satisfies readonly Service[];
