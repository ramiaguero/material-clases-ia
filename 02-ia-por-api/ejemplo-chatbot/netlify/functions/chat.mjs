import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // lee ANTHROPIC_API_KEY del entorno

export default async (req) => {
  const { mensaje } = await req.json();

  const r = await client.messages.create({
    model: "claude-haiku-5-5",
    max_tokens: 600,               // tope de respuesta = tope de gasto
    output_config: { effort: "low" },
    system: "Sos el asistente de mi curso. Respondé solo sobre el curso, en voseo y breve.",
    messages: [{ role: "user", content: mensaje }],
  });

  const texto = r.content.find((b) => b.type === "text")?.text ?? "";
  return Response.json({ texto });
};
