import { NextRequest, NextResponse } from "next/server";
import { calculateScore } from "@/lib/scoring";
import { createClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { userId, meals } = await req.json();
    const { score, nudges } = calculateScore(meals);

    // Persist to DB if not in mock mode
    if (process.env.NEXT_PUBLIC_MOCK_MODE !== "true") {
      const supabase = createClient();
      await supabase.from("health_scores").insert({ user_id: userId, score });
    }

    return NextResponse.json({ score, nudges });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
