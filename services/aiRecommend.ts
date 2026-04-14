import Anthropic from "@anthropic-ai/sdk";
import { getRuleBasedRecommendation } from "./ruleEngine";

const client = new Anthropic(); // uses ANTHROPIC_API_KEY from env

export async function getRecommendation(mealName: string, category: string, recentMeals: string[]) {
  // Mock mode early return
  if (process.env.NEXT_PUBLIC_MOCK_MODE === "true") {
    return getRuleBasedRecommendation(mealName, category);
  }

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514", // using an approximation since actual model strings update frequently
      max_tokens: 300,
      messages: [{
        role: "user",
        content: `You are a friendly nutrition advisor. The user just logged: "${mealName}" (category: ${category}).
Their recent meals: ${recentMeals.slice(0, 5).join(", ")}.

Respond in JSON only:
{
  "suggestion": "one specific healthier alternative",
  "reasoning": "one sentence explaining why it's better",
  "healthier_swap": "exact food/drink name to swap in"
}`
      }]
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return getRuleBasedRecommendation(mealName, category);
  }
}
