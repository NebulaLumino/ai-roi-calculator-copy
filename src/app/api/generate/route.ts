import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { productType, primaryMetric, inputFields, industryBenchmarks } = await req.json();
    if (!productType || !primaryMetric) return NextResponse.json({ error: "Product type and primary metric are required." }, { status: 400 });

    const prompt = `You are a conversion copywriter specializing in B2B sales pages. Generate comprehensive ROI calculator copy for:

**Product/Service Type:** ${productType}
**Primary Metric Measured:** ${primaryMetric}
**Input Fields to Capture:** ${inputFields || "Time, cost, team size"}
**Industry Benchmarks:** ${industryBenchmarks || "Use general benchmarks if none provided"}

Generate ALL of the following:

### CALCULATOR INTRO COPY (2-3 short paragraphs)
Hook → explain what they'll calculate → CTA to start

### FIELD LABELS + HELPER TEXT
For each field: label, placeholder text, 1-sentence helper text explaining what to enter

### RESULT HEADLINE COPY
3 variants: conservative / bold / question-format

### RESULTS INTERPRETATION GUIDE
How to read the numbers. 4 tiers: "Just okay" / "Good" / "Great" / "Outstanding"

### FOLLOW-UP CTA COPY
3 variants: Schedule a Demo / Start Free Trial / Talk to Sales

### SUPPORTING MICRO-COPY
- Tooltip texts
- "Why we ask this" explanations
- Calculation methodology note`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7 });
    const result = completion.choices[0]?.message?.content || "Failed to generate copy.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
