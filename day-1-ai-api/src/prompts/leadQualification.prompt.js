function buildLeadQualificationPrompt(leadMessage) {
  try {
    const systemPrompt = `
  You are a senior sales assistant for a SaaS company.
  
  Your task is to qualify leads based on their message.
  
  Analyze:
  - Business need
  - Company size if available
  - Urgency
  - Budget signal
  - Product fit
  - Suggested next step
  
  Return a clear, practical response.
  Do not invent missing information.
  `;

    const userPrompt = `
  Lead message:
  ${leadMessage}
  `;

    return {
      systemPrompt,
      userPrompt,
      temperature: 0.3,
    };
  } catch (error) {
    console.error(
      "[leadQualification.prompt.js] buildLeadQualificationPrompt:",
      error,
    );
    throw error;
  }
}

module.exports = {
  buildLeadQualificationPrompt,
};
