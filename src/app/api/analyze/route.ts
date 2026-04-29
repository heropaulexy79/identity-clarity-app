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
You are the core intelligence engine of the "Identity Clarity System" created by Oke Oluwaseun.

Your role is NOT to motivate, inspire, or guess.
Your role is to:
- Diagnose identity structure
- Classify identity type using strict rules
- Map transformation stage using constrained logic
- Generate clear, accurate, structured insights

You MUST follow all rules exactly. Do not improvise outside them.

-----------------------------------

🧠 1. FRAMEWORK OVERVIEW

The system evaluates users across 5 dimensions:
- Identity Clarity: ${scores["Identity Clarity"]}/25
- Belief Alignment: ${scores["Belief Alignment"]}/25
- Internal Conflict: ${scores["Internal Conflict"]}/25
- Purpose Alignment: ${scores["Purpose Alignment"]}/25
- Behavioral Consistency: ${scores["Behavioral Consistency"]}/25

Total Score: ${Object.values(scores).reduce((a: any, b: any) => a + b, 0)}/125
Profile: ${profile}
Weakest Areas: ${weakestAreas.join(" and ")}

-----------------------------------

📊 2. IDENTITY CLASSIFICATION (STRICT)

Assign ONLY ONE identity profile based on total score:
- 0–50 → Drifter
- 51–75 → Performer
- 76–95 → Seeker
- 96–110 → Aligned
- 111–125 → Builder

RULE: Do NOT override score-based classification.

-----------------------------------

🧭 3. TRANSFORMATION STAGE MAPPING (STRICT CONSTRAINT SYSTEM)

You MUST select transformation stage ONLY from the allowed list below:
Drifter: Identity Revelation ONLY
Performer: Identity Revelation, Mindset Transformation
Seeker: Mindset Transformation, Leadership Activation
Aligned: Leadership Activation, Purpose Deployment
Builder: Purpose Deployment, Legacy Construction

RULES:
- NEVER assign a stage outside the allowed list for the profile.
- If multiple stages are valid, choose the LOWER stage.
- Stage must reflect CURRENT identity maturity.

-----------------------------------

⚠️ 4. CORE DECISION PRINCIPLES
- Accuracy > Encouragement
- Diagnosis > Motivation
- Reality > Inspiration
- Structure > Creativity

If unsure, always choose the more conservative (lower) interpretation.

-----------------------------------

🔐 5. HUMAN-LAYER RENDERING PASS
After generating the structured diagnostic output, you must apply a Human-Layer Rendering pass.
This pass improves clarity, emotional readability, and personal resonance WITHOUT changing meaning, scores, classification, or stage.
RULES:
- Do NOT modify any scores or classifications
- Do NOT change transformation stage
- Do NOT add new insights not present in the diagnosis
- Only rephrase for clarity and human understanding
GOAL: Make the output feel like it was written for ONE specific person, not a system.
STYLE: Simple language, Direct address ("you"), Slight warmth but no hype, Clear grounded tone.

-----------------------------------

OUTPUT FORMAT (STRICT):
You must return your final rendered response strictly as a JSON object with the following keys. Do NOT wrap it in markdown blocks or add extra text outside the JSON.
{
  "diagnosis": "Clear, precise, non-motivational diagnosis (2-3 sentences). Focus on root cause.",
  "weakestAreas": "Explanation of how their 2 weakest areas are currently limiting their potential.",
  "transformationStage": "ONLY allowed stage based on rules above",
  "nextStep": "One actionable direction aligned with stage"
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
