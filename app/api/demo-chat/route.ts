import { NextResponse } from "next/server";
import { demoSystemPrompt, localDemoAnswer } from "@/lib/demo";
import { inmoSystemPrompt, localInmoAnswer } from "@/lib/demo-inmo";

type Msg = { role: "user" | "assistant"; text: string };

const MAX_MESSAGES = 12;
const MAX_CHARS = 400;

// Límite simple en memoria: 12 mensajes por minuto por IP
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 12;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ reply: "Recibí muchos mensajes seguidos 😅 Esperá un minuto y seguimos.", source: "local" });
  }

  let body: { messages?: Msg[]; business?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.text === "string" && m.text.trim())
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, text: m.text.slice(0, MAX_CHARS) }));

  // Gemini exige que la conversación empiece con un mensaje del usuario
  while (messages.length && messages[0].role !== "user") messages.shift();

  const last = messages.at(-1);
  if (!last || last.role !== "user") {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const isInmo = body.business === "inmobiliaria";
  const localAnswer = isInmo ? localInmoAnswer : localDemoAnswer;
  const systemPrompt = isInmo ? inmoSystemPrompt() : demoSystemPrompt();

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: localAnswer(last.text), source: "local" });
  }

  const model = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.text }] })),
        generationConfig: { maxOutputTokens: 1024, temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);

    const data = await res.json();
    const reply: string | undefined = data?.candidates?.[0]?.content?.parts
      ?.filter((p: { text?: string; thought?: boolean }) => !p.thought)
      .map((p: { text?: string }) => p.text ?? "")
      .join("")
      .replace(/\*\*/g, "")
      .trim();
    if (!reply) throw new Error("Respuesta vacía de Gemini");
    return NextResponse.json({ reply, source: "ai" });
  } catch (err) {
    console.error("[demo-chat]", err);
    return NextResponse.json({ reply: localAnswer(last.text), source: "local" });
  }
}
