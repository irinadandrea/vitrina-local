// Todo el contenido de la web de Vitrina Local vive acá.
// Para cambiar textos, precios o datos de contacto, editá solo este archivo.

export const brand = {
  name: "Vitrina Local",
  url: "https://agenciavitrinalocal.vercel.app",
  // WhatsApp de la agencia: código de país + 9 + área + número, sin espacios.
  // Mientras esté vacío, la web usa Instagram (mensaje directo) y email para el contacto.
  whatsapp: "",
  email: "irinaszareyk@gmail.com",
  instagram: "https://instagram.com/agenciavitrinalocal",
  instagramHandle: "@agenciavitrinalocal",
  instagramDM: "https://ig.me/m/agenciavitrinalocal",
  // WhatsApp de contacto que se muestra como opción extra (no reemplaza a Instagram como canal principal).
  whatsappContact: "5491122789089",
  whatsappContactLabel: "+54 9 11 2278-9089",
  linkedin: "https://www.linkedin.com/company/agenciavitrinalocal",
  demo: "/demo",
};

export const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#planes", label: "Planes" },
  { href: "#preguntas", label: "Preguntas" },
];

export const hero = {
  kicker: "Marketing digital para negocios locales",
  title: "Que te encuentren, te elijan y te escriban.",
  text: "Ayudamos a estéticas, peluquerías, restaurantes y comercios a conseguir más reseñas reales en Google, tener una web que vende y un asistente de IA que responde en WhatsApp las 24 horas.",
  cta: "Pedir diagnóstico gratis",
  secondary: "Ver planes",
  note: "Argentina y toda Latinoamérica · 100 % online",
};

export const problems = {
  title: "¿Te suena alguna de estas?",
  items: [
    "Tu ficha de Google tiene pocas reseñas o fotos viejas, y la competencia aparece primero.",
    "Te escriben por WhatsApp fuera de horario y, cuando respondes, el cliente ya reservó en otro lado.",
    "No tienes página web, o la que tienes no se ve bien en el celular.",
    "Invertiste en publicidad y no sabes si te trajo clientes.",
  ],
};

export type Service = { icon: "star" | "web" | "bot" | "ads"; title: string; text: string; points: string[]; demo?: string };

export const services: Service[] = [
  {
    icon: "star",
    title: "Reputación en Google",
    text: "Optimizamos tu Perfil de Empresa y armamos un sistema simple para que tus clientes reales te dejen reseñas.",
    points: ["Ficha completa: fotos, horarios, servicios", "QR y mensaje post-venta para pedir reseñas", "Respuesta profesional a cada reseña"],
  },
  {
    icon: "web",
    title: "Páginas web",
    text: "Una web rápida, clara y pensada para el celular, con botón directo a tu WhatsApp.",
    points: ["Diseño a medida de tu negocio", "Hosting y dominio gestionados", "Cambios chicos incluidos cada mes"],
  },
  {
    icon: "bot",
    title: "Asistente de IA en WhatsApp",
    text: "Responde precios, horarios y preguntas frecuentes al instante y agenda turnos, de día y de noche.",
    points: ["Entrenado con la info de tu negocio", "Toma turnos y deriva a una persona", "Funciona también en Instagram"],
    demo: "/demo",
  },
  {
    icon: "ads",
    title: "Publicidad en redes",
    text: "Campañas en Instagram y Facebook segmentadas por zona para que te escriban personas cerca de tu local.",
    points: ["Creación y optimización semanal", "La inversión va directo a tu cuenta", "Informe claro de resultados"],
  },
];

export const steps = {
  title: "Cómo trabajamos",
  items: [
    { title: "Diagnóstico gratis", text: "Revisamos tu ficha de Google, tus redes y tu WhatsApp, y te mostramos qué mejorar. Sin compromiso." },
    { title: "Implementación", text: "Configuramos todo en pocos días. Nunca te pedimos contraseñas: nos das acceso como socio y el control sigue siendo tuyo." },
    { title: "Informe mensual", text: "Cada mes ves en un solo lugar cuántas reseñas, visitas, mensajes y turnos sumaste." },
  ],
};

export type Plan = {
  name: string;
  for: string;
  features: string[];
  setup: { ars: number; usd: number };
  monthly: { ars: number; usd: number };
  extra?: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Presencia",
    for: "Para empezar a destacar en Google",
    features: ["Optimización del Perfil de Empresa", "QR y mensajes para pedir reseñas", "Respuesta a reseñas", "Informe mensual"],
    setup: { ars: 60000, usd: 49 },
    monthly: { ars: 80000, usd: 79 },
  },
  {
    name: "Web",
    for: "Tu vitrina abierta las 24 horas",
    features: ["Página web a medida", "Botón directo a WhatsApp", "Hosting y mantenimiento", "Cambios chicos cada mes"],
    setup: { ars: 300000, usd: 299 },
    monthly: { ars: 45000, usd: 29 },
  },
  {
    name: "Asistente IA",
    for: "Nunca más un mensaje sin responder",
    features: ["Asistente de IA en WhatsApp", "Precios, horarios y preguntas frecuentes", "Agenda de turnos", "Ajustes mensuales"],
    setup: { ars: 300000, usd: 249 },
    monthly: { ars: 90000, usd: 79 },
    extra: "+ costos de mensajes de Meta, al costo",
  },
  {
    name: "Publicidad",
    for: "Más consultas de clientes cerca tuyo",
    features: ["Campañas en Instagram y Facebook", "Segmentación por zona", "Optimización semanal", "Informe de resultados"],
    setup: { ars: 80000, usd: 69 },
    monthly: { ars: 150000, usd: 129 },
    extra: "+ inversión en anuncios, directo a tu cuenta",
  },
  {
    name: "Combo Total",
    for: "Todo lo anterior, trabajando junto",
    features: ["Reputación en Google", "Página web", "Asistente IA en WhatsApp", "Publicidad en redes", "Informe mensual unificado"],
    setup: { ars: 550000, usd: 449 },
    monthly: { ars: 280000, usd: 249 },
    extra: "+ costos de Meta e inversión en anuncios",
    featured: true,
  },
];

export const pricingNotes = {
  ars: "Precios en pesos argentinos. Se actualizan cada 3 meses.",
  usd: "Precios en dólares estadounidenses para clientes fuera de Argentina.",
  pilot: "Cupos limitados de clientes piloto con descuento especial. Escríbenos para consultar.",
};

export const faqs = [
  {
    q: "¿Ustedes venden reseñas?",
    a: "No. Las reseñas falsas o compradas van contra las reglas de Google y pueden hacer que suspendan tu ficha. Te ayudamos a conseguir más reseñas de clientes reales, con QR, mensajes post-venta y un buen seguimiento.",
  },
  {
    q: "¿Tengo que darles mis contraseñas?",
    a: "Nunca. Nos das acceso como socio desde Meta Business y como administrador en tu Perfil de Empresa de Google. Todo sigue a tu nombre y puedes quitarnos el acceso cuando quieras.",
  },
  {
    q: "¿Hay permanencia mínima?",
    a: "No hay contrato de permanencia. El abono es mensual y puedes darlo de baja avisando con 30 días de anticipación.",
  },
  {
    q: "¿Quién paga la publicidad?",
    a: "La inversión en anuncios se paga con tu tarjeta, directo en tu cuenta publicitaria. Nuestro abono es solo por la gestión. Así siempre sabes cuánto se invirtió.",
  },
  {
    q: "¿El asistente de IA reemplaza a mi equipo?",
    a: "No: responde lo repetitivo al instante (precios, horarios, turnos) y deriva a una persona las consultas que lo necesitan. Tu equipo gana tiempo y ningún cliente queda esperando.",
  },
  {
    q: "¿Trabajan fuera de Argentina?",
    a: "Sí. Trabajamos 100 % online con negocios de toda Latinoamérica y España, con precios en dólares.",
  },
];

export const contact = {
  title: "Pide tu diagnóstico gratis",
  text: "Cuéntanos de tu negocio y te respondemos con un análisis de tu ficha de Google y tus redes, sin compromiso.",
  fields: {
    name: "Tu nombre",
    business: "Nombre del negocio",
    city: "Ciudad",
    interest: "¿Qué te interesa?",
  },
  interests: ["Reseñas en Google", "Página web", "Asistente IA en WhatsApp", "Publicidad", "Combo Total", "No sé, quiero asesoramiento"],
  submit: "Enviar solicitud",
};
