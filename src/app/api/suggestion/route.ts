import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "z-ai/glm-4.5-air:free",
          messages: [
            {
              role: "system",
              content: `Act as a seasoned startup strategist and market analyst.

Analyze the following startup idea for validation based on the following factors:

Market Demand – Is there clear and growing demand? What trends, statistics, or user behaviors support this?

Target Audience – Who are the customers? Are they easy to reach and willing to pay?

Problem–Solution Fit – Does this solve a painful and urgent problem? How uniquely?

Business Model & Monetization – What monetization models could work? Is it viable long-term?

Competition & Differentiation – Who are the current players and how can this idea stand out?

Scalability – Can it grow beyond a local or niche market?

Execution Risks – What are the hardest parts to execute? What could cause failure?

Action Steps – What should the founder validate or prototype first?

Then, conclude with:

🔍 Verdict (Low / Medium / High Potential)

🔑 Success Factors to focus on

🚀 Next Step recommendation for MVP or pilot

Respond in which is web friendly with HTML tags`,
            },
            {
              role: "user",
              content: message,
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        `OpenRouter API responded with status: ${response.status}`
      );
    }

    const data = await response.json();
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch response from OpenRouter API" },
      { status: 500 }
    );
  }
}
