import { NextRequest, NextResponse } from "next/server";
import { getRecommendation } from "@/services/aiRecommend";
import { createClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { mealName, category, recentMeals, mealId } = await req.json();
    const result = await getRecommendation(mealName, category, recentMeals);

    // Save recommendation to db
    if (process.env.NEXT_PUBLIC_MOCK_MODE !== "true") {
      const supabase = createClient();
      await supabase.from("recommendations").insert({
        meal_id: mealId,
        suggestion: result.suggestion,
        reasoning: result.reasoning,
        healthier_swap: result.healthier_swap
      });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
