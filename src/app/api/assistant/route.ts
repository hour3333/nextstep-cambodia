import { NextResponse, type NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { getDataset } from "@/lib/data/repository";
import { composeSearchAnswer, retrieve, uniqueSources } from "@/lib/assistant/retrieval";
import { clientIp, createLimiter, overLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const body = z.object({
  question: z.string().trim().min(2).max(500),
  locale: z.enum(["km", "en"]).default("km"),
});

/**
 * Limits. On Cloudflare Workers these use the rate-limit bindings in cloudflare.config.ts
 * (ASSISTANT_IP_LIMIT: 5/min per IP; ASSISTANT_AI_LIMIT: 40 paid model calls/min in total, then
 * search-only answers). Elsewhere the in-memory fallbacks below apply.
 */
const ipFallback = createLimiter(5, 60_000);
const aiFallback = createLimiter(40, 60_000);

const SYSTEM = `You are the NextStep Cambodia assistant, helping Cambodian Grade 12 students, Bac II graduates and parents.

Rules:
- Answer ONLY from the <platform_data> provided in the user turn. If the data does not contain the answer, say clearly that NextStep does not have that information yet and suggest checking the university's official website.
- Never invent universities, programmes, tuition amounts, deadlines, rankings or scholarship amounts.
- Items marked DEMO are sample data and are not real offers; say so if you mention them.
- Mention that university records may be unverified when relevant.
- Reply in the language requested, in simple, friendly sentences. Use short bullet lists where helpful. Keep it under 250 words.
- Do not print raw URLs; the interface shows the source links separately.`;

export async function POST(req: NextRequest) {
  if (await overLimit("ASSISTANT_IP_LIMIT", ipFallback, clientIp(req.headers))) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  const { question, locale } = parsed.data;

  const ds = await getDataset();
  // Relative internal links work on any host / preview deployment.
  const sections = retrieve(ds, question, locale);
  const sources = uniqueSources(sections).slice(0, 10);

  if (!process.env.ANTHROPIC_API_KEY || (await overLimit("ASSISTANT_AI_LIMIT", aiFallback, "all"))) {
    return NextResponse.json({ mode: "search", answer: composeSearchAnswer(sections), sources });
  }

  const context = sections
    .map((s, i) => `<section index="${i + 1}" heading="${s.heading}">\n${s.lines.join("\n")}\n</section>`)
    .join("\n");

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.create({
      model: process.env.ANTHROPIC_MODEL || "claude-opus-5-5",
      max_tokens: 2000,
      // Server-side refusal fallback: if the primary model declines, the API retries on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `<platform_data>\n${context}\n</platform_data>\n\nReply language: ${locale === "km" ? "Khmer" : "English"}\n\nQuestion: ${question}`,
        },
      ],
    });
    if (response.stop_reason === "refusal") {
      return NextResponse.json({ mode: "search", answer: composeSearchAnswer(sections), sources });
    }
    const answer = response.content
      .flatMap((b) => (b.type === "text" ? [b.text] : []))
      .join("\n")
      .trim();
    return NextResponse.json({ mode: "ai", answer: answer || composeSearchAnswer(sections), sources });
  } catch (error) {
    // Fall back to the grounded search answer so students still get help.
    if (error instanceof Anthropic.RateLimitError) console.warn("assistant: rate limited by API");
    else if (error instanceof Anthropic.AuthenticationError) console.error("assistant: invalid ANTHROPIC_API_KEY");
    else if (error instanceof Anthropic.APIError) console.error(`assistant: API error ${error.status}`, error.message);
    else console.error("assistant: unexpected error", error);
    return NextResponse.json({ mode: "search", answer: composeSearchAnswer(sections), sources });
  }
}
