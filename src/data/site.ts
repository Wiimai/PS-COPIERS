const phone = '+54 9 11 5021 7536';
const digits = phone.replace(/\D/g, '');
export const site = {
  email: 'pablosanchezcopiadoras@gmail.com',
  phone,
  tel: 'tel:+' + digits,
  whatsapp: 'https://wa.me/' + digits,
  name: 'PS Copiers',
  language: 'es-AR',
  description:
    'Soluciones de impresión para empresas. Alquiler de impresoras con servicio técnico incluido y atención para equipos propios.',
  indexable: false, // Habilitar solo al publicar la web aprobada en su dominio real.
} as const;

export const navigation = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Nuestros Equipos', href: '/equipos/' },
  { label: 'Por qué alquilar', href: '/#alquiler' },
  { label: 'Cobertura', href: '/#cobertura' },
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
    summary: 'Alquiler de impresoras con servicio técnico incluido.',
    detail: 'Evaluamos tus necesidades de impresión y copiado para orientarte sobre una solución de alquiler adecuada. El alquiler incluye servicio técnico. Detallamos el alcance y las condiciones en tu propuesta.',
  },
  {
    id: 'servicio-tecnico',
    title: 'Servicio técnico y mantenimiento',
    summary: 'Atención especializada para las necesidades de tus equipos.',
    detail: '¿Ya tenés una impresora propia? También ofrecemos mantenimiento y reparación para equipos de tu empresa. Evaluamos el equipo y la necesidad para definir el trabajo correspondiente.',
  },
  {
    id: 'insumos',
    title: 'Insumos',
    summary: 'Provisión de insumos para acompañar la operación de tu empresa.',
    detail: 'Identificar el insumo adecuado para cada equipo es parte de una buena solución de impresión. Consultá compatibilidad y disponibilidad según el equipo que utilizás.',
  },
  {
    id: 'costo-por-impresion',
    title: 'Costo por impresión',
    summary: 'Controlá tus gastos por copia.',
    detail: 'Contanos cuántas páginas imprimís al mes y cuántas son a color. Con esos datos te ayudamos a estimar el costo por copia y a comparar opciones de alquiler.',
  },
  {
    id: 'venta',
    title: 'Venta de equipos',
    summary: 'Consultas puntuales sobre compra de equipos.',
    detail: 'Si ya trabajás con PS Copiers y necesitás comprar un equipo, consultanos por disponibilidad.',
  },
] as const satisfies readonly Service[];
