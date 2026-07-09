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
    return NextResponse.json(demoCoverLetter(parsed.data.companyName, parsed.data.jobTitle, parsed.data.tone));
  }

  const openai = getOpenAIClient();
  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    instructions:
      "You write truthful, tailored cover letters. Do not invent experience. Use only the resume facts and user-provided job description. Return clear sections for cover letter, email version, strengths, missing keywords, and suggested resume tweaks.",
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
    emailVersion: "Ask the model to return structured JSON after OPENAI_API_KEY is configured.",
    strengths: [],
    missingKeywords: [],
    suggestedResumeTweaks: [],
    model: response.model,
    responseId: response.id
  });
}

function demoCoverLetter(companyName = "your company", jobTitle = "this role", tone = "professional") {
  return {
    coverLetter: `Dear Hiring Team,

I am excited to apply for ${jobTitle} at ${companyName}. My background aligns with the role through hands-on experience building user-focused web applications, organizing complex product data, and turning requirements into reliable interfaces.

What stands out to me about this opportunity is the chance to contribute practical engineering work in a ${tone} and impact-oriented environment. I would bring strong ownership, clear communication, and careful attention to product details.

Thank you for your time and consideration. I would welcome the chance to discuss how my experience can support your team.

Sincerely,
Your Name`,
    emailVersion: `Hi Hiring Team,\n\nI am applying for ${jobTitle} at ${companyName}. My experience building practical web applications and translating requirements into polished user workflows seems well aligned with the role.\n\nBest,\nYour Name`,
    strengths: ["Product-focused engineering", "Dashboard and workflow UX", "React and full-stack implementation"],
    missingKeywords: ["Add real job-description keywords here after pasting the full role"],
    suggestedResumeTweaks: ["Mirror the role title in your summary if truthful", "Add a measurable result near your most relevant project"],
    message: "OPENAI_API_KEY is not configured, so a demo analysis was returned."
  };
}
