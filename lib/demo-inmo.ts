// Inmobiliaria ficticia para la demo de Vitrina Pro (/demo-inmobiliaria).
// Muestra cómo un asistente de IA capta, califica y deriva consultas al equipo de ventas.

export const inmo = {
  name: "Horizonte Propiedades",
  initials: "HP",
  hours: "lunes a viernes de 9 a 19 hs y sábados de 10 a 14 hs",
  address: "Av. Calchaquí 1500, Quilmes (dirección de ejemplo)",
  zones: ["Quilmes", "Berazategui", "Florencio Varela", "Lomas de Zamora"],
};

export type Op = "comprar" | "alquilar" | "vender";

export type Property = {
  id: string;
  op: "comprar" | "alquilar";
  title: string;
  zone: string;
  rooms: number;
  price: number; // USD para venta, ARS por mes para alquiler
  m2: number;
};

export const properties: Property[] = [
  { id: "p1", op: "comprar", title: "Depto 3 amb. con balcón", zone: "Quilmes", rooms: 3, price: 89000, m2: 68 },
  { id: "p2", op: "comprar", title: "Casa 4 amb. con patio y cochera", zone: "Berazategui", rooms: 4, price: 128000, m2: 140 },
  { id: "p3", op: "comprar", title: "PH 3 amb. reciclado", zone: "Florencio Varela", rooms: 3, price: 72000, m2: 85 },
  { id: "p4", op: "comprar", title: "Depto 2 amb. a estrenar", zone: "Lomas de Zamora", rooms: 2, price: 79000, m2: 48 },
  { id: "p5", op: "comprar", title: "Casa 3 amb. con jardín", zone: "Florencio Varela", rooms: 3, price: 98000, m2: 120 },
  { id: "p6", op: "comprar", title: "Depto 2 amb. luminoso", zone: "Quilmes", rooms: 2, price: 64000, m2: 45 },
  { id: "p7", op: "alquilar", title: "Depto 2 amb. con cochera", zone: "Quilmes", rooms: 2, price: 520000, m2: 50 },
  { id: "p8", op: "alquilar", title: "Casa 3 amb. con patio", zone: "Berazategui", rooms: 3, price: 680000, m2: 95 },
  { id: "p9", op: "alquilar", title: "Depto 3 amb. céntrico", zone: "Lomas de Zamora", rooms: 3, price: 750000, m2: 70 },
  { id: "p10", op: "alquilar", title: "PH 2 amb. con terraza", zone: "Florencio Varela", rooms: 2, price: 430000, m2: 55 },
];

export const budgets = {
  comprar: [
    { label: "Hasta USD 70.000", max: 70000 },
    { label: "USD 70.000 a 100.000", max: 100000 },
    { label: "USD 100.000 a 150.000", max: 150000 },
    { label: "Más de USD 150.000", max: Infinity },
  ],
  alquilar: [
    { label: "Hasta $500.000/mes", max: 500000 },
    { label: "$500.000 a $700.000", max: 700000 },
    { label: "Más de $700.000", max: Infinity },
  ],
};

export const usd = (n: number) => `USD ${n.toLocaleString("es-AR")}`;
export const ars = (n: number) => `$${n.toLocaleString("es-AR")}/mes`;
export const priceOf = (p: Property) => (p.op === "comprar" ? usd(p.price) : ars(p.price));

export function matches(op: "comprar" | "alquilar", zone: string, max: number, rooms: number) {
  const pool = properties.filter((p) => p.op === op && p.price <= max);
  const exact = pool.filter((p) => p.zone === zone && (rooms >= 4 ? p.rooms >= 4 : p.rooms === rooms));
  const sameZone = pool.filter((p) => p.zone === zone && !exact.includes(p));
  const others = pool.filter((p) => p.zone !== zone && (rooms >= 4 ? p.rooms >= 4 : p.rooms === rooms));
  return [...exact, ...sameZone, ...others].slice(0, 2);
}

const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Respuestas sin IA (si no hay clave de Gemini o la IA falla)
export function localInmoAnswer(text: string): string {
  const t = norm(text);
  if (/horario|abren|atienden|sabado/.test(t)) return `Atendemos ${inmo.hours}, pero yo respondo las 24 horas 😊`;
  if (/donde|direccion|oficina|ubica/.test(t)) return `Nuestra oficina está en ${inmo.address}.`;
  if (/credito|hipotec|financ|cuota/.test(t))
    return "Trabajamos con propiedades aptas para crédito hipotecario. Si querés, te hago unas preguntas rápidas y un asesor te muestra las opciones que encajan con tu crédito.";
  if (/tasa|cuanto vale|vender mi|vendo/.test(t))
    return "¡Claro! Hacemos tasaciones sin cargo. Tocá \"Vender o tasar\" y te hago 3 preguntas para coordinar la visita de un tasador.";
  if (/comision|honorario/.test(t)) return "Los honorarios dependen del tipo de operación. Un asesor te los detalla por escrito antes de avanzar.";
  if (/requisito|garantia|garante/.test(t))
    return "Para alquilar pedimos garantía propietaria o seguro de caución, recibo de sueldo y DNI. Un asesor te confirma los detalles según la propiedad.";
  if (/^(hola|buenas|buen dia|buenas tardes|buenas noches)/.test(t))
    return "¡Hola! 👋 Soy el asistente de Horizonte Propiedades. ¿Buscás comprar, alquilar o vender? Te ayudo a encontrar opciones en un minuto.";
  return "Te entiendo. Para ayudarte mejor, decime si buscás comprar, alquilar o vender, y te muestro opciones en un minuto. Si preferís, te paso con un asesor 🙌";
}

export function inmoSystemPrompt() {
  const list = properties.map((p) => `- ${p.title}, ${p.zone}, ${p.rooms} amb., ${p.m2} m², ${priceOf(p)} (${p.op === "comprar" ? "venta" : "alquiler"})`).join("\n");
  return `Sos el asistente virtual de WhatsApp de "${inmo.name}", una inmobiliaria de zona sur del Gran Buenos Aires.
Respondé en español rioplatense, cordial y breve, como en un chat de WhatsApp: 1 a 4 oraciones, sin markdown ni asteriscos, con algún emoji como mucho.

Información (usá solo esto, no inventes):
- Zonas: ${inmo.zones.join(", ")}.
- Horarios de oficina: ${inmo.hours}.
- Dirección: ${inmo.address}.
- Tasaciones sin cargo. Hay propiedades aptas para crédito hipotecario.
- Propiedades disponibles:
${list}

Reglas:
- Tu objetivo es entender qué busca la persona (operación, zona, presupuesto, ambientes, plazo) para que un asesor la contacte. Si todavía no lo dijo, preguntá de a una cosa.
- Si quiere avanzar, decile que toque los botones de abajo ("Comprar", "Alquilar" o "Vender o tasar") para hacerle 3 o 4 preguntas rápidas.
- No prometas precios, descuentos ni condiciones que no estén en la lista. Si no sabés algo, decí que un asesor se lo confirma.
- No afirmes que una propiedad puntual es apta para crédito, acepta mascotas u otras condiciones que no figuran en la lista: decí que un asesor lo confirma para cada propiedad.
- No des asesoramiento legal ni financiero: derivá a un asesor.
- Si el tema no tiene que ver con propiedades, respondé amablemente que solo podés ayudar con consultas de la inmobiliaria.`;
}
