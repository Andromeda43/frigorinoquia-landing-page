// src/data/desposte.ts
// Contenido de la página /desposte. También alimenta los datos estructurados
// (FAQPage) y /llms.txt, así que lo que se publica aquí es lo que leen Google
// y los agentes de IA.

export const desposteProcess = [
  {
    title: 'Recepción de la canal',
    detail:
      'Las canales bovinas y porcinas llegan a la sala desde nuestro beneficio o desde el cliente, con su registro de origen y peso pre-desposte.',
  },
  {
    title: 'Apertura del lote',
    detail:
      'Se abre un lote de desposte con código único (por ejemplo, D-26-0003), se asocian las canales y se asigna la ficha técnica de cortes del cliente.',
  },
  {
    title: 'Despiece',
    detail:
      'Personal capacitado realiza el despiece en sala refrigerada, separando cortes de primera, de segunda, con hueso y subproductos.',
  },
  {
    title: 'Pesaje en báscula electrónica',
    detail:
      'Cada corte o canastilla se pesa en báscula conectada al sistema: el peso se registra automáticamente, sin digitarlo.',
  },
  {
    title: 'Empaque',
    detail: 'Al vacío, termoencogido o a granel en canastillas, según el producto y el canal de venta del cliente.',
  },
  {
    title: 'Etiquetado',
    detail:
      'La etiqueta se imprime al momento del pesaje con el corte, lote, fechas de beneficio, desposte y vencimiento, cliente y condición de conservación.',
  },
  {
    title: 'Cadena de frío',
    detail: 'El producto pasa a cuarto frío refrigerado (0 °C a 4 °C) o a congelación (−18 °C).',
  },
  {
    title: 'Despacho y certificados',
    detail:
      'Se despacha con guía numerada y se entregan el certificado de rendimiento del lote y el certificado de calidad.',
  },
] as const;

export const packagingTypes = [
  {
    name: 'Empaque al vacío',
    summary: 'Máxima protección y vida útil',
    detail:
      'Se extrae el aire de la bolsa antes de sellarla. El corte queda protegido de la oxidación y la contaminación, conserva su color y jugosidad y dura más en refrigeración.',
    idealFor: 'Supermercados, carnicerías y venta por unidades.',
  },
  {
    name: 'Termoencogido',
    summary: 'Presentación de exhibición',
    detail:
      'La bolsa se contrae con calor y se ajusta a la forma del corte, sin arrugas ni bolsas de aire. Mejora la presentación en góndola y la resistencia del empaque.',
    idealFor: 'Cortes de primera y productos para vitrina.',
  },
  {
    name: 'A granel en canastillas',
    summary: 'Volumen para distribución',
    detail:
      'Los cortes se pesan y etiquetan por canastilla (por ejemplo, canastilla 3 de 6), con el total de kilos por corte y por lote.',
    idealFor: 'Distribuidores, restaurantes e instituciones.',
  },
  {
    name: 'Semielaborados',
    summary: 'Listos para cocinar',
    detail:
      'Productos porcionados como carne para goulash, empacados y etiquetados con su peso exacto y código de barras.',
    idealFor: 'Comercio minorista y servicio de alimentos.',
  },
] as const;

export const labelFields = [
  { field: 'Corte y código', example: 'Carne Goulash de Res · Semielaborados' },
  { field: 'Lote de desposte', example: 'D-26-0003' },
  { field: 'Fecha de beneficio', example: '13/03/26' },
  { field: 'Fecha de desposte', example: '16/03/26' },
  { field: 'Fecha de vencimiento', example: '06/04/26' },
  { field: 'Peso neto', example: '1,000 kg' },
  { field: 'Canastilla', example: '3 / 6 (en producto a granel)' },
  { field: 'Cliente', example: 'Código y nombre del cliente' },
  { field: 'Conservación', example: 'Refrigerado entre 0 °C y 4 °C' },
  { field: 'Planta', example: 'Frigorinoquia ZOMAC S.A.S. · NIT · Código INVIMA' },
] as const;

export const clientDocuments = [
  {
    name: 'Guía de transporte de carne',
    detail:
      'Numerada, con vehículo, conductor, número de precinto, temperatura de despacho y guías SINIGAN de los animales.',
  },
  {
    name: 'Certificado de rendimiento',
    detail: 'Kilos obtenidos por corte y rendimiento del lote frente al peso de las canales.',
  },
  {
    name: 'Certificado de calidad',
    detail: 'Condiciones de proceso, conservación y fechas del producto despachado.',
  },
  {
    name: 'Detalle por bolsa o canastilla',
    detail: 'Listado de cada unidad con su peso, lote y corte, o el consolidado por corte.',
  },
] as const;

export const desposteAudience = [
  'Carnicerías y famas',
  'Supermercados y autoservicios',
  'Distribuidores y comercializadores de carne',
  'Restaurantes, hoteles y casinos',
  'Ganaderos y productores que quieren vender cortes',
  'Instituciones y programas de alimentación',
] as const;

export const desposteFaq = [
  {
    question: '¿Qué significa que la sala de desposte sea mixta?',
    answer:
      'Que está autorizada por el INVIMA para despostar canales de dos especies: bovinos y porcinos. Frigorinoquia opera con el código 266BDM como planta de beneficio bovino y sala de desposte mixto.',
  },
  {
    question: '¿Puedo llevar mis propias canales para despostar (maquila)?',
    answer:
      'Sí. Prestamos el servicio de desposte por maquila: el cliente entrega sus canales, definimos con él la ficha técnica de cortes y le entregamos el producto empacado y etiquetado con certificado de rendimiento del lote.',
  },
  {
    question: '¿Qué tipos de empaque ofrecen?',
    answer:
      'Empaque al vacío, empaque termoencogido y producto a granel en canastillas. También elaboramos semielaborados como carne para goulash.',
  },
  {
    question: '¿Cómo garantizan la trazabilidad de cada corte?',
    answer:
      'Cada corte pertenece a un lote de desposte con código único, vinculado a las canales y animales de origen (con su guía SINIGAN, fecha de beneficio y pesos). El peso se toma de una báscula conectada al sistema y la etiqueta se imprime en el mismo momento, así que cualquier producto se puede rastrear hasta su origen.',
  },
  {
    question: '¿Qué información lleva la etiqueta del producto?',
    answer:
      'Nombre y código del corte, lote de desposte, fechas de beneficio, desposte y vencimiento, peso, cliente, condición de conservación y los datos de la planta con su código INVIMA. En producto a granel incluye además el número de canastilla.',
  },
  {
    question: '¿Puedo definir los cortes que necesito?',
    answer:
      'Sí. Trabajamos con fichas técnicas por cliente: usted elige qué cortes quiere, cuántas unidades por animal y el tipo de empaque de cada uno.',
  },
  {
    question: '¿El producto se entrega refrigerado o congelado?',
    answer:
      'Ambas opciones: refrigerado entre 0 °C y 4 °C o congelado a −18 °C. La condición de conservación queda impresa en la etiqueta y la temperatura de despacho en la guía de transporte.',
  },
  {
    question: '¿Qué documentos recibo con el despacho?',
    answer:
      'Guía de transporte numerada, certificado de rendimiento del lote y certificado de calidad, además del detalle por bolsa o canastilla.',
  },
] as const;
