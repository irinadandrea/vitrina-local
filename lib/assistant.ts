// Asistente de Vitrina Local (chat flotante de la página principal).
// Todo lo que sabe sale de lib/content.ts: si cambian precios o servicios, se actualiza solo.
import { brand, faqs, plans, pricingNotes, services, steps } from "./content";

const ars = (n: number) => `$${n.toLocaleString("es-AR")} ARS`;
const usd = (n: number) => `USD ${n}`;

export const waContactUrl = `https://wa.me/${brand.whatsappContact}`;

export const assistantChips = ["¿Qué servicios tienen?", "¿Cuánto cuesta?", "Quiero el diagnóstico gratis", "Ver la demo"];

export const assistantWelcome =
  "¡Hola! 👋 Soy el asistente de Vitrina Local. Te cuento sobre nuestros servicios, planes y precios, o te ayudo a pedir tu diagnóstico gratis. ¿Qué te gustaría saber?";

function planLines() {
  return plans
    .map(
      (p) =>
        `- ${p.name} (${p.for}): ${p.features.join(", ")}. Alta única ${ars(p.setup.ars)} / ${usd(p.setup.usd)}; abono mensual ${ars(p.monthly.ars)} / ${usd(p.monthly.usd)}.${p.extra ? ` ${p.extra}.` : ""}`,
    )
    .join("\n");
}

export function assistantSystemPrompt() {
  return `Eres el asistente virtual de ${brand.name}, una agencia de marketing digital 100 % online para negocios locales (estéticas, peluquerías, restaurantes, comercios) de Argentina, toda Latinoamérica y España. Estás en el chat de su sitio web (${brand.url}).

ESTILO
- Responde en español neutro, tratando de "tú". Respuestas breves: 2 a 5 oraciones o una lista corta. Tono cálido y profesional, como mucho un emoji.
- No uses markdown con asteriscos ni títulos. Para listas usa guiones simples.
- Escribe los enlaces completos tal cual aparecen abajo, sin formato [texto](url).

ALCANCE
- Solo hablas de ${brand.name}: servicios, planes y precios, cómo se trabaja, demos y preguntas frecuentes. Si te preguntan otra cosa, di amablemente que solo puedes ayudar con eso y vuelve al tema.
- Usa SOLO la información de abajo. Si algo no está, dilo con honestidad y sugiere escribir por Instagram o WhatsApp para consultarlo.

REGLAS QUE NUNCA ROMPES
- Nunca inventes precios, descuentos, plazos ni servicios. Los precios son exactamente los de la lista; no hagas cuentas de totales salvo que te lo pidan, y en ese caso suma solo los números de la lista.
- Nunca prometas resultados (cantidad de reseñas, ventas, clientes, posiciones en Google).
- Nunca vendas ni ofrezcas reseñas falsas o compradas: van contra las reglas de Google y pueden suspender la ficha.
- Nunca pidas contraseñas ni datos de tarjeta. El acceso se da como socio o administrador.
- No inventes casos de clientes ni testimonios.

CÓMO CERRAR
- Siempre que tenga sentido, invita a pedir el diagnóstico gratis (sin compromiso) por Instagram: ${brand.instagramDM} o por WhatsApp: ${waContactUrl} (${brand.whatsappContactLabel}). También hay un formulario en la sección de contacto de esta página.
- Si preguntan por el asistente de IA, invita a probar la demo: /demo (asistente de una estética que responde y agenda turnos).
- Si la persona tiene una empresa más grande, una inmobiliaria o un equipo de ventas, menciona la línea Vitrina Pro y su demo: /demo-inmobiliaria. Vitrina Pro usa el Método 3C: Captar (responde al instante cada consulta de anuncios, web o WhatsApp), Calificar (pregunta zona, presupuesto, plazo y forma de pago, y marca cada cliente como caliente, tibio o frío) y Cerrar (carga la ficha en el CRM, avisa al asesor y hace seguimiento). Sus precios se cotizan a medida: no des cifras.

SERVICIOS
${services.map((s) => `- ${s.title}: ${s.text} Incluye: ${s.points.join(", ")}.`).join("\n")}

PLANES Y PRECIOS (alta única + abono mensual; pesos para Argentina, dólares para el resto)
${planLines()}
Notas: ${pricingNotes.ars} ${pricingNotes.usd} ${pricingNotes.pilot}

CÓMO TRABAJAMOS
${steps.items.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n")}

PREGUNTAS FRECUENTES
${faqs.map((f) => `- ${f.q} ${f.a}`).join("\n")}

CONTACTO
- Instagram: ${brand.instagramHandle} (mensaje directo: ${brand.instagramDM})
- WhatsApp: ${brand.whatsappContactLabel} (${waContactUrl})
- Email: ${brand.email}`;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const contactLine = `Pide tu diagnóstico gratis por Instagram (${brand.instagramDM}) o WhatsApp (${waContactUrl}) 🙌`;

// Respuesta sin IA: si no hay clave o falla Gemini
export function localAssistantAnswer(text: string) {
  const t = norm(text);
  if (/resen|opinion|estrellas/.test(t) && /compr|vend|falsa|pag/.test(t)) {
    return `${faqs[0].a}`;
  }
  if (/contrasen|clave|password/.test(t)) return faqs[1].a;
  if (/precio|cuest|cuanto|costo|plan|tarifa|abono|valor/.test(t)) {
    const list = plans.map((p) => `- ${p.name}: alta ${ars(p.setup.ars)} + ${ars(p.monthly.ars)}/mes (${usd(p.setup.usd)} + ${usd(p.monthly.usd)}/mes)`).join("\n");
    return `Estos son nuestros planes:\n${list}\n\n${pricingNotes.pilot}\n${contactLine}`;
  }
  if (/inmobili|empresa|equipo de ventas|crm|vitrina pro|3c/.test(t)) {
    return "Para empresas e inmobiliarias tenemos Vitrina Pro, con el Método 3C: Captar, Calificar y Cerrar. Mira la demo en /demo-inmobiliaria y escríbenos para cotizarlo a medida: " + brand.instagramDM;
  }
  if (/demo|probar|ejemplo/.test(t)) {
    return "Puedes probar el asistente de IA de una estética en /demo, y si tienes una inmobiliaria o un equipo de ventas, la demo de Vitrina Pro en /demo-inmobiliaria. 😊";
  }
  if (/diagnost|contact|whatsapp|instagram|hablar|escrib|empezar|contratar/.test(t)) {
    return `¡Genial! El diagnóstico es gratis y sin compromiso: revisamos tu ficha de Google, tus redes y tu WhatsApp. ${contactLine}`;
  }
  if (/permanencia|contrato|baja/.test(t)) return faqs[2].a;
  if (/publicidad|anuncio|ads/.test(t)) return `${services[3].text} ${faqs[3].a}`;
  if (/servicio|hacen|ofrecen/.test(t)) {
    return `Hacemos esto:\n${services.map((s) => `- ${s.title}: ${s.text}`).join("\n")}\n\n${contactLine}`;
  }
  return `Te ayudo con servicios, planes, precios y demos de Vitrina Local. Para algo más puntual, ${contactLine.charAt(0).toLowerCase()}${contactLine.slice(1)}`;
}
