import { NextResponse } from "next/server";
import { generateCompetitorReport } from "@/lib/demo-data";

export async function POST(req: Request) {
  try {
    const { url } = await req.json();
    if (!url || typeof url !== "string" || !url.trim()) {
      return NextResponse.json({ error: "Enter a store URL to scan." }, { status: 400 });
    }
    const report = generateCompetitorReport(url);
    return NextResponse.json({ report });
  } catch {
    return NextResponse.json({ error: "Couldn't scan that store. Try again." }, { status: 500 });
  }
}
