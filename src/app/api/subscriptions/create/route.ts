import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { plan, email } = await req.json();
    
    // Mock Stripe checkout — replace with real Stripe integration
    return NextResponse.json({
      url: `${process.env.NEXT_PUBLIC_URL}/dashboard?plan=${plan}&email=${encodeURIComponent(email)}&success=true`
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
