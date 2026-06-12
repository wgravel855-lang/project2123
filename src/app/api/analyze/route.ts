import { NextResponse } from "next/server";
import { analyzeProduct } from "@/lib/analyze";

export async function POST(req: Request) {
  try {
    const { query } = await req.json();
    if (!query || typeof query !== "string" || !query.trim()) {
      return NextResponse.json({ error: "Enter a product name or URL to analyze." }, { status: 400 });
    }
    const result = analyzeProduct(query);
    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Something went wrong analyzing that. Try again." }, { status: 500 });
  }
}
