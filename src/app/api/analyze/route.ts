import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profile, scores, weakestAreas } = body;

    if (!profile || !scores) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const prompt = `
You are Oke Oluwaseun, a strategic leadership expert and identity transformation coach.

A user has completed an identity diagnostic test.

Profile: ${profile}
Scores:
- Identity Clarity: ${scores["Identity Clarity"]}
- Belief Alignment: ${scores["Belief Alignment"]}
- Internal Conflict: ${scores["Internal Conflict"]}
- Purpose Alignment: ${scores["Purpose Alignment"]}
- Behavioral Consistency: ${scores["Behavioral Consistency"]}

Your task is to provide personalized, strategic insights for this user. Speak directly to them. Keep your tone warm, empathetic, and highly professional.

Respond strictly in the following JSON format:
{
  "diagnosis": "A warm, deeply insightful 2-3 sentence diagnosis of their current state.",
  "weakestAreas": "A compassionate but direct explanation of how their 2 weakest areas (${weakestAreas.join(" and ")}) are currently limiting their potential.",
  "transformationStage": "Name the most relevant transformation stage (Choose one: Identity Revelation, Mindset Transformation, Leadership Activation, Purpose Deployment, Legacy Construction) and provide a brief sentence on why.",
  "nextStep": "One powerful, highly actionable strategic next step they can take today."
}
`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.1-8b-instant",
      response_format: { type: "json_object" },
    });

    const insightContent = completion.choices[0]?.message?.content;
    let insight;
    
    try {
      insight = insightContent ? JSON.parse(insightContent) : null;
    } catch (e) {
      console.error("Failed to parse insight JSON:", e);
      insight = null;
    }

    return NextResponse.json({ insight });
  } catch (error) {
    console.error("Error analyzing identity:", error);
    return NextResponse.json(
      { error: "Failed to analyze identity" },
      { status: 500 }
    );
  }
}
