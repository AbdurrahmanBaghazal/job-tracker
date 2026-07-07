import { NextResponse } from "next/server";
import { calculateAnalytics } from "@/lib/analytics";
import { applications } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(calculateAnalytics(applications));
}
