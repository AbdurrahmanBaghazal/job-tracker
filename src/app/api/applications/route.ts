import { NextResponse } from "next/server";
import { z } from "zod";
import { applications } from "@/lib/mock-data";

const createApplicationSchema = z.object({
  companyName: z.string().min(1),
  jobTitle: z.string().min(1),
  jobUrl: z.string().url().optional().or(z.literal("")),
  location: z.string().optional(),
  status: z.string().optional(),
  source: z.string().optional(),
  notes: z.string().optional()
});

export async function GET() {
  return NextResponse.json({ applications });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createApplicationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid application payload." }, { status: 400 });
  }

  return NextResponse.json(
    {
      message: "Application accepted. Replace mock response with Prisma create after auth is enabled.",
      application: {
        id: crypto.randomUUID(),
        ...parsed.data
      }
    },
    { status: 201 }
  );
}
