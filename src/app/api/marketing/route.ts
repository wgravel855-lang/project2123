import { NextResponse } from "next/server";
import { generateMarketing } from "@/lib/marketing";

export async function POST(req: Request) {
  try {
    const { product } = await req.json();
    if (!product || typeof product !== "string" || !product.trim()) {
      return NextResponse.json({ error: "Enter a product to generate marketing for." }, { status: 400 });
    }
    const pack = generateMarketing(product);
    return NextResponse.json({ pack });
  } catch {
    return NextResponse.json({ error: "Couldn't generate marketing. Try again." }, { status: 500 });
  }
}
