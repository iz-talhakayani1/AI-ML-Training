const Groq = require("groq-sdk");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function runAI({ systemPrompt, userPrompt, temperature = 0.3 }) {
  try {
    const response = await client.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      temperature,
    });

    return response.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq AI Error:", error);

    throw new Error(
      error?.message || "Failed to generate AI response from Groq",
    );
  }
}

module.exports = {
  runAI,
};
