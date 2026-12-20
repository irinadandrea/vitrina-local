// Datos del negocio ficticio que usa la demo del asistente (/demo).
// Todo es de ejemplo: sirve para mostrarle a un cliente cómo funcionaría en su negocio.

export const demoBusiness = {
  name: "Estética Luna",
  initials: "EL",
  hours: "lunes a sábado de 9 a 20 hs (domingos cerrado)",
  address: "Av. San Martín 1234, Florencio Varela (dirección de ejemplo)",
  payment: "efectivo, transferencia o Mercado Pago. Para reservar se pide una seña del 20% por transferencia",
  cancel: "Si no podés venir, avisanos con 24 hs de anticipación y reprogramamos sin cargo",
};

export type Service = { id: string; name: string; price: number; minutes: number; info: string; keywords: RegExp };

export const services: Service[] = [
  { id: "facial", name: "Limpieza facial profunda", price: 25000, minutes: 60, info: "Incluye extracción, exfoliación, máscara y masaje facial. Recomendada una vez al mes.", keywords: /facial|limpieza|cutis|piel|granit|punto/ },
  { id: "laser", name: "Depilación láser (zona chica)", price: 18000, minutes: 30, info: "Axilas, bozo o cavado simple. Se recomiendan entre 6 y 8 sesiones. Zonas grandes desde $32.000.", keywords: /depil|l[aá]ser|axila|cavado|bozo|pierna/ },
  { id: "manos", name: "Manicura semipermanente", price: 15000, minutes: 60, info: "Esmaltado semipermanente con preparación de cutículas. Dura entre 2 y 3 semanas.", keywords: /u[ñn]a|manicur|semi|esmalt|kapping/ },
  { id: "pestanas", name: "Lifting de pestañas", price: 22000, minutes: 60, info: "Curvado y tinte de pestañas. Dura entre 6 y 8 semanas.", keywords: /pesta[ñn]|lifting|ceja/ },
  { id: "masaje", name: "Masaje descontracturante", price: 28000, minutes: 50, info: "Espalda, cuello y hombros, con aceites esenciales.", keywords: /masaj|contractur|espalda|relaj/ },
  { id: "derma", name: "Dermaplaning", price: 30000, minutes: 45, info: "Exfoliación con bisturí que deja la piel lisa y luminosa.", keywords: /dermaplan|bisturi|bisturí|vello facial/ },
];

export const peso = (n: number) => `$${n.toLocaleString("es-AR")}`;

export const priceList = () =>
  services.map((s) => `• ${s.name}: ${peso(s.price)}`).join("\n");

export const SLOTS = ["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"];

export const BOOKING_INTENT = /turno|reserv|agend|sacar hora|cita|disponib/i;
export const HUMAN_INTENT = /persona|humano|due[ñn]a|encargad|asesor|hablar con/i;

const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Respuestas sin IA (se usan si no hay clave de Gemini o si la IA falla).
export function localDemoAnswer(text: string): string {
  const t = norm(text);
  const service = services.find((s) => s.keywords.test(t));

  if (service && /precio|cuanto|cuesta|sale|valor|\$/.test(t)) {
    return `${service.name} cuesta ${peso(service.price)} y dura unos ${service.minutes} minutos. ${service.info}\n\n¿Querés que te reserve un turno? 😊`;
  }
  if (service) {
    return `${service.info}\n\nCuesta ${peso(service.price)} (unos ${service.minutes} min). ¿Te reservo un turno?`;
  }
  if (/precio|cuanto|cuesta|sale|valor|lista/.test(t)) {
    return `¡Claro! Estos son nuestros precios:\n\n${priceList()}\n\n¿Te interesa alguno? Te puedo reservar un turno ahora mismo.`;
  }
  if (/horario|abren|cierran|abierto|atienden|domingo|sabado|feriado/.test(t)) {
    return `Atendemos de ${demoBusiness.hours}. ¿Querés que te busque un turno?`;
  }
  if (/donde|direccion|ubica|queda|llego|como voy/.test(t)) {
    return `Estamos en ${demoBusiness.address}. ¡Te esperamos! 📍`;
  }
  if (/pago|pagar|tarjeta|transfer|mercado|efectivo|sena|cuota/.test(t)) {
    return `Podés pagar con ${demoBusiness.payment}.`;
  }
  if (/cancel|reprogram|no puedo ir|cambiar el turno/.test(t)) {
    return `${demoBusiness.cancel}. Si querés, decime para qué día te lo paso.`;
  }
  if (/gracias|genial|perfecto|buenisimo/.test(t)) {
    return "¡Gracias a vos! Cualquier cosa, escribime cuando quieras 💕";
  }
  if (/^(hola|buenas|buen dia|buenas tardes|buenas noches)/.test(t)) {
    return "¡Hola! 😊 Soy el asistente de Estética Luna. Te puedo pasar precios, horarios o reservarte un turno. ¿En qué te ayudo?";
  }
  return "Te entiendo. Puedo ayudarte con precios, horarios, la dirección o reservarte un turno. Si preferís, también te paso con una persona del equipo 🙌";
}

export function demoSystemPrompt() {
  const list = services.map((s) => `- ${s.name}: ${peso(s.price)}, ${s.minutes} min. ${s.info}`).join("\n");
  return `Sos el asistente virtual de WhatsApp de "${demoBusiness.name}", un centro de estética.
Respondé en español rioplatense, cálido y breve, como en un chat de WhatsApp: 1 a 4 oraciones, sin markdown ni asteriscos, con algún emoji como mucho.

Información del negocio (usá solo esto, no inventes nada):
- Horarios: ${demoBusiness.hours}.
- Dirección: ${demoBusiness.address}.
- Formas de pago: ${demoBusiness.payment}.
- Cancelaciones: ${demoBusiness.cancel}.
- Servicios y precios:
${list}

Reglas:
- Si la persona quiere un turno, decile que toque el botón "Reservar turno" o que te escriba "quiero un turno".
- Si pregunta algo que no está en esta información, decí que lo consultás con el equipo y que le responden a la brevedad.
- Si pregunta algo médico (embarazo, medicación, alergias, problemas de piel), no des consejos: sugerí una consulta con la profesional.
- Si el tema no tiene nada que ver con la estética, respondé amablemente que solo podés ayudar con consultas del negocio.`;
}
