// src/data/business.ts
// Datos de la empresa usados en los metadatos SEO y en los datos estructurados
// (schema.org). Deben coincidir con lo que se muestra en Contacto y en el Footer.

export const SITE_NAME = 'Frigorinoquia';

export const business = {
  legalName: 'Frigorinoquia S.A.S.',
  url: 'https://frigorinoquia.com/',
  description:
    'Planta de beneficio animal en Tauramena, Casanare, con autorización sanitaria del INVIMA (código 266B) y cumplimiento del Decreto 1500 de 2007.',
  email: 'informacion@frigorinoquia.com',
  phones: ['+57 310 765 2282', '+57 322 453 4652'],
  address: {
    street: 'Km 1.5 Vía Antigua a La Virgen',
    locality: 'Tauramena',
    region: 'Casanare',
    country: 'CO',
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
  services: [
    'Recepción y codificación de ganado',
    'Servicio de corrales',
    'Sacrificio y beneficio animal',
    'Cuartos fríos',
    'Despacho de carne en canal',
  ],
} as const;
