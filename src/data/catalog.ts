const multifunction = 'Impresión, copia, escaneo y fax';
const copier = 'Impresión, copia y escaneo';

export const catalog = [
  {
    model: 'IM C300F', photo: 'IMC300F', ppm: 30, color: true, format: 'A4',
    functions: multifunction, capacity: 350,
    description: 'Equipo compacto y versátil para imprimir documentos profesionales a color.',
    ideal: 'Oficinas, estudios profesionales y comercios.',
  },
  {
    model: 'SP 5300DN', photo: 'SP5300DN', ppm: 50, color: false, format: 'A4',
    functions: 'Impresión', capacity: 600,
    description: 'Alto rendimiento y velocidad para entornos con una demanda intensiva de impresión.',
    ideal: 'Empresas, áreas de administración y logística.',
  },
  {
    model: 'SP 4520DN', photo: 'SP4520DN', ppm: 40, color: false, format: 'A4',
    functions: 'Impresión', capacity: 600,
    description: 'Impresión rápida y eficiente en un equipo de diseño compacto.',
    ideal: 'Oficinas, comercios y espacios reducidos.',
  },
  {
    model: 'MP 301SPF', photo: 'MP301SPF', ppm: 30, color: false, format: 'A4',
    functions: multifunction, capacity: 350,
    description: 'Reúne las funciones esenciales para la gestión diaria de documentos en un formato compacto.',
    ideal: 'Pequeñas oficinas, consultorios y estudios.',
  },
  {
    model: 'MP 402SPF', photo: 'MP402', ppm: 40, color: false, format: 'A4',
    functions: multifunction, capacity: 600,
    description: 'Permite imprimir y digitalizar documentos para compartirlos con tu equipo de trabajo.',
    ideal: 'Pymes, estudios contables y oficinas administrativas.',
  },
  {
    model: 'MP 501SPF', photo: 'MP501', ppm: 50, color: false, format: 'A4',
    functions: multifunction, capacity: 600,
    description: 'Velocidad y capacidad para gestionar grandes cantidades de documentos en el día a día.',
    ideal: 'Empresas, instituciones y áreas administrativas de alta demanda.',
  },
  {
    model: 'MP C2003', photo: 'MPC2003', ppm: 20, color: true, format: 'A3',
    functions: copier, capacity: 1200,
    description: 'Combina distintos formatos e impresión a color para documentos comerciales y materiales gráficos.',
    ideal: 'Librerías, centros de copiado, estudios de arquitectura y comercios.',
  },
  {
    model: 'MP 2555', photo: 'MP2555', ppm: 25, color: false, format: 'A3',
    functions: copier, capacity: 1200,
    description: 'Una solución de alta capacidad para organizaciones que trabajan con diferentes tamaños de papel.',
    ideal: 'Instituciones educativas, empresas y centros de copiado.',
  },
] as const;

export type Equipment = (typeof catalog)[number];
