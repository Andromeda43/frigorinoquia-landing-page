// /empresa.json - Datos de Frigorinoquia en JSON para integraciones, agentes
// y herramientas que consumen información estructurada.
import type { APIRoute } from 'astro';
import { business, beneficioServices, desposteServices, bovineCuts, traceabilityChain, SITE_URL } from '../data/business';
import { packagingTypes, clientDocuments, desposteFaq } from '../data/desposte';

export const prerender = true;

export const GET: APIRoute = () => {
  const data = {
    name: business.name,
    legalName: business.legalName,
    taxId: business.taxId,
    url: business.url,
    description: business.description,
    sanitaryAuthorization: {
      authority: 'INVIMA',
      code: business.invimaCode,
      scope: business.plantType,
      regulation: 'Decreto 1500 de 2007',
    },
    species: ['bovino', 'porcino'],
    contact: {
      phones: business.phones,
      whatsapp: `https://wa.me/${business.whatsapp}`,
      email: business.email,
    },
    address: business.address,
    openingHours: business.openingHours,
    services: {
      beneficio: beneficioServices,
      desposte: desposteServices,
    },
    packaging: packagingTypes,
    bovineCuts,
    traceability: traceabilityChain,
    dispatchDocuments: clientDocuments,
    faq: desposteFaq,
    pages: [`${SITE_URL}/`, `${SITE_URL}/desposte`],
    llms: `${SITE_URL}/llms.txt`,
  };

  return new Response(JSON.stringify(data, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
