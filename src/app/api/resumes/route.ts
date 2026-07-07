import { NextResponse } from "next/server";
import { resumes } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ resumes });
}

export async function POST() {
  return NextResponse.json(
    {
      message: "Resume upload endpoint placeholder. Wire this to S3/R2 and text extraction."
    },
    { status: 501 }
  );
}
