// /llms.txt - Resumen de Frigorinoquia en Markdown para modelos de lenguaje y
// agentes de IA (convención https://llmstxt.org). Se genera en el build a partir
// de src/data, así siempre coincide con lo que muestra la web.
import type { APIRoute } from 'astro';
import { business, beneficioServices, desposteServices, bovineCuts, traceabilityChain, SITE_URL } from '../data/business';
import { packagingTypes, desposteFaq, clientDocuments } from '../data/desposte';

export const prerender = true;

export const GET: APIRoute = () => {
  const a = business.address;
  const body = `# ${business.name}

> ${business.description}

${business.legalName} (NIT ${business.taxId}) opera en ${a.street}, ${a.locality}, ${a.region}, ${a.countryName}. Código INVIMA: ${business.invimaCode}, como ${business.plantType.charAt(0).toLowerCase() + business.plantType.slice(1)}. Opera bajo el Decreto 1500 de 2007 y comercializa a nivel nacional.

## Contacto

- WhatsApp y teléfono: ${business.phones.join(', ')}
- Correo: ${business.email}
- Horario: lunes a viernes, 7:00 a. m. a 5:00 p. m.
- Sitio web: ${SITE_URL}/

## Páginas

- [Inicio](${SITE_URL}/): planta de beneficio bovino, servicios, normatividad y contacto.
- [Sala de desposte](${SITE_URL}/desposte): desposte bovino y porcino, empaques, cortes, etiqueta y trazabilidad.
- [Datos estructurados en JSON](${SITE_URL}/empresa.json): información de la empresa en formato legible por máquinas.

## Servicios de beneficio bovino

${beneficioServices.map((s) => `- **${s.name}**: ${s.description}`).join('\n')}

## Servicios de la sala de desposte mixto

${desposteServices.map((s) => `- **${s.name}**: ${s.description}`).join('\n')}

## Tipos de empaque

${packagingTypes.map((p) => `- **${p.name}** (${p.summary.toLowerCase()}): ${p.detail} Ideal para: ${p.idealFor}`).join('\n')}

## Cortes de res (catálogo de referencia)

${bovineCuts.map((g) => `- ${g.category}: ${g.cuts.join(', ')}.`).join('\n')}

Los cortes de cerdo se definen según la ficha técnica de cada cliente.

## Trazabilidad

Cada producto se puede rastrear hasta el animal de origen:

${traceabilityChain.map((t, i) => `${i + 1}. **${t.step}**: ${t.detail}`).join('\n')}

## Documentos de cada despacho

${clientDocuments.map((d) => `- **${d.name}**: ${d.detail}`).join('\n')}

## Preguntas frecuentes

${desposteFaq.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
