const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "your_api_key_here",
});

async function main() {
  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: "Test message" }],
      model: "llama-3.1-8b-instant", 
    });
    console.log("Success:", completion.choices[0]?.message?.content);
  } catch (err) {
    console.error("Error:", err);
  }
}

main();
