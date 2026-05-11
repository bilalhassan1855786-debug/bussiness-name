import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { niche, style, keywords } = await req.json();

  const prompt = `You are a creative business naming expert. Generate exactly 12 unique, memorable business names for the following:

Niche/Industry: ${niche}
Style Preference: ${style}
Keywords to consider: ${keywords || "none"}

Return ONLY a JSON array (no markdown, no explanation) with exactly 12 objects, each with:
- name: the business name (1-3 words, creative and memorable)
- tagline: a catchy 5-8 word tagline
- reason: why this name works (1 sentence)
- domain: suggested domain like "namehere.com"
- category: one of "creative", "professional", "playful", "premium", "tech"

Example format:
[{"name":"NovaMind","tagline":"Intelligence that moves at light speed","reason":"Combines futurism with intelligence for a tech feel","domain":"novamind.io","category":"tech"}]`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    const text = data.content[0].text;
    const clean = text.replace(/```json|```/g, "").trim();
    const names = JSON.parse(clean);

    return NextResponse.json({ names });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate names" }, { status: 500 });
  }
}