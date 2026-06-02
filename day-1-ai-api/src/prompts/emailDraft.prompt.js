function buildEmailDraftPrompt({ recipient, purpose, context, tone }) {
  try {
    const systemPrompt = `
  You are a professional business email writer.
  
  Write clear, polite, and client-friendly emails.
  Avoid overpromising.
  Avoid blaming anyone.
  Keep the email concise.
  `;

    const userPrompt = `
  Recipient:
  ${recipient}
  
  Purpose:
  ${purpose}
  
  Context:
  ${context}
  
  Tone:
  ${tone || "professional and friendly"}
  
  Write the email body only.
  `;

    return {
      systemPrompt,
      userPrompt,
      temperature: 0.6,
    };
  } catch (error) {
    console.error("[emailDraft.prompt.js] buildEmailDraftPrompt:", error);
    throw error;
  }
}

module.exports = {
  buildEmailDraftPrompt,
};
