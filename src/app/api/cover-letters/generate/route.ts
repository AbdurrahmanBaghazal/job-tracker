import { NextResponse } from "next/server";
import { z } from "zod";
import { getOpenAIClient } from "@/lib/openai";

const schema = z.object({
  companyName: z.string().min(1).optional(),
  jobTitle: z.string().min(1).optional(),
  resumeText: z.string().min(20),
  jobDescription: z.string().min(20),
  tone: z.string().default("professional")
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Add resume text and job description to generate a useful letter." }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      coverLetter: demoCoverLetter(parsed.data.companyName, parsed.data.jobTitle, parsed.data.tone),
      message: "OPENAI_API_KEY is not configured, so a demo letter was returned."
    });
  }

  const openai = getOpenAIClient();
  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    instructions:
      "You write truthful, tailored cover letters. Do not invent experience. Use only the resume facts and user-provided job description. Keep the letter concise and specific.",
    input: [
      `Company: ${parsed.data.companyName ?? "Unknown"}`,
      `Job title: ${parsed.data.jobTitle ?? "Unknown"}`,
      `Tone: ${parsed.data.tone}`,
      `Resume text:\n${parsed.data.resumeText}`,
      `Job description:\n${parsed.data.jobDescription}`
    ].join("\n\n")
  });

  return NextResponse.json({
    coverLetter: response.output_text,
    model: response.model,
    responseId: response.id
  });
}

function demoCoverLetter(companyName = "your company", jobTitle = "this role", tone = "professional") {
  return `Dear Hiring Team,

I am excited to apply for ${jobTitle} at ${companyName}. My background aligns with the role through hands-on experience building user-focused web applications, organizing complex product data, and turning requirements into reliable interfaces.

What stands out to me about this opportunity is the chance to contribute practical engineering work in a ${tone} and impact-oriented environment. I would bring strong ownership, clear communication, and careful attention to product details.

Thank you for your time and consideration. I would welcome the chance to discuss how my experience can support your team.

Sincerely,
Your Name`;
}
