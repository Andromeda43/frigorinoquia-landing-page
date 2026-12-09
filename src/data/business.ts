// src/data/business.ts
// Fuente única de los datos de la empresa. La usan los metadatos SEO, los datos
// estructurados (schema.org), /llms.txt, /empresa.json y varios componentes.
// Si cambia un dato (teléfono, horario, código INVIMA), cámbialo SOLO aquí.

export const SITE_NAME = 'Frigorinoquia';
export const SITE_URL = 'https://frigorinoquia.com';

export const business = {
  name: SITE_NAME,
  legalName: 'Frigorinoquia ZOMAC S.A.S.',
  taxId: '901.776.038-3',
  url: `${SITE_URL}/`,
  invimaCode: '266BDM',
  plantType: 'Planta de beneficio bovino y sala de desposte mixto (bovino y porcino)',
  description:
    'Planta de beneficio bovino y sala de desposte mixto (bovinos y porcinos) en Tauramena, Casanare, autorizada por el INVIMA con el código 266BDM bajo el Decreto 1500 de 2007. Beneficio, desposte, empaque al vacío y termoencogido, cuartos fríos y despacho con trazabilidad completa del animal al corte.',
  email: 'informacion@frigorinoquia.com',
  whatsapp: '573107652282',
  phones: ['+57 310 765 2282', '+57 322 453 4652'],
  address: {
    street: 'Km 1.5 Vía Antigua a La Virgen, Vereda Aceite Alto',
    locality: 'Tauramena',
    region: 'Casanare',
    country: 'CO',
    countryName: 'Colombia',
  },
  // Sábado pendiente de confirmar: el Footer dice 7:00–12:00 y las preguntas
  // frecuentes dicen 7:00–13:00. Añadirlo aquí cuando se unifique.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '17:00',
    },
  ],
} as const;

/** Servicios de la planta (beneficio). */
export const beneficioServices = [
  {
    name: 'Recepción y codificación de ganado',
    description:
      'Ingreso del ganado con guía SINIGAN, registro del peso en pie y asignación de un código único por cliente y animal.',
  },
  {
    name: 'Servicio de corrales',
    description: 'Corrales de reposo y examen ante mortem bajo los principios de bienestar animal.',
  },
  {
    name: 'Beneficio bovino',
    description:
      'Sacrificio con inspección post mortem, registro del peso en caliente y del rendimiento en canal por animal.',
  },
  {
    name: 'Cuartos fríos',
    description: 'Refrigeración de canales y cortes entre 0 °C y 4 °C con control de temperatura.',
  },
  {
    name: 'Despacho de canales',
    description:
      'Despacho refrigerado con guía de transporte numerada, precinto, temperatura de despacho y guías SINIGAN de cada animal.',
  },
] as const;

/** Servicios de la sala de desposte mixto. */
export const desposteServices = [
  {
    name: 'Desposte bovino',
    description:
      'Despiece de canales bovinas en cortes de primera, de segunda, con hueso y subproductos según la ficha técnica de cada cliente.',
  },
  {
    name: 'Desposte porcino',
    description: 'Despiece de canales porcinas en la misma sala autorizada, con fichas técnicas por cliente.',
  },
  {
    name: 'Empaque al vacío',
    description:
      'Cortes individuales sellados al vacío que protegen el producto de la oxidación y prolongan su vida útil.',
  },
  {
    name: 'Empaque termoencogido',
    description:
      'Bolsa termoencogible que se ajusta al corte: presentación de exhibición, sin bolsas de aire y con mayor protección.',
  },
  {
    name: 'Producto a granel en canastillas',
    description: 'Cortes pesados y etiquetados por canastilla para clientes institucionales y de distribución.',
  },
  {
    name: 'Semielaborados',
    description: 'Productos listos para cocinar, como carne para goulash, porcionados y empacados.',
  },
  {
    name: 'Refrigeración y congelación',
    description: 'Conservación refrigerada entre 0 °C y 4 °C o congelada a −18 °C según el requerimiento del cliente.',
  },
  {
    name: 'Desposte por maquila',
    description:
      'El cliente trae sus canales y recibe sus cortes con certificado de rendimiento y liquidación por lote.',
  },
] as const;

/** Catálogo de cortes bovinos de referencia (ficha técnica de desposte). */
export const bovineCuts = [
  {
    category: 'Cortes de primera',
    cuts: ['Cadera', 'Bota', 'Bola de pierna', 'Descargue', 'Lomo', 'Centro'],
  },
  {
    category: 'Cortes de segunda',
    cuts: ['Murillo', 'Paletero', 'Brazo', 'Pecho', 'Sobrebarriga', 'Falda', 'Cogote', 'Tapa'],
  },
  {
    category: 'Cortes con hueso',
    cuts: ['Cola', 'Hueso rojo', 'Hueso de cogote', 'Costilla delantera', 'Costilla trasera'],
  },
  {
    category: 'Subproductos',
    cuts: ['Hueso blanco', 'Sebo', 'Mota'],
  },
] as const;

/** Qué registra la trazabilidad en cada unidad de producto. */
export const traceabilityChain = [
  { step: 'Animal', detail: 'Guía SINIGAN, predio de origen, peso en pie y examen ante mortem.' },
  { step: 'Canal', detail: 'Fecha de beneficio, peso en caliente, rendimiento e inspección post mortem.' },
  { step: 'Lote de desposte', detail: 'Código de lote (p. ej. D-26-0003), ficha técnica y fecha de desposte.' },
  { step: 'Corte', detail: 'Código del corte, peso en báscula electrónica, empaque y etiqueta impresa al instante.' },
  { step: 'Despacho', detail: 'Guía numerada, vehículo, conductor, precinto y temperatura de despacho.' },
  { step: 'Cliente', detail: 'Certificados de rendimiento y de calidad que acompañan cada despacho.' },
] as const;
