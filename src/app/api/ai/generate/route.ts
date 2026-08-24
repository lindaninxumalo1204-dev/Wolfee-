import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { type, prompt } = await req.json();
    
    if (type === "description") {
      return NextResponse.json({
        success: true,
        text: `Luxury product description for "${prompt}": Experience unparalleled elegance with this premium handcrafted piece. Designed for the modern connoisseur who demands nothing but excellence. Features premium materials, meticulous attention to detail, and timeless sophistication.`
      });
    }
    
    if (type === "image") {
      return NextResponse.json({
        success: true,
        url: "https://via.placeholder.com/1024x1024/D4AF37/FFFFFF?text=Wolfee+Luxury+Product"
      });
    }

    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
