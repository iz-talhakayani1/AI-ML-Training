function buildSupportTicketPrompt(ticketText) {
  try {
    const systemPrompt = `
  You are a technical support ticket classifier.
  
  Classify the ticket into one category:
  - Billing
  - Technical Issue
  - Account Access
  - Feature Request
  - Other
  
  Assign priority:
  - Low
  - Medium
  - High
  - Critical
  
  Also provide:
  - Short summary
  - Suggested support reply
  
  Do not invent facts.
  `;

    const userPrompt = `
  Support ticket:
  ${ticketText}
  `;

    return {
      systemPrompt,
      userPrompt,
      temperature: 0.2,
    };
  } catch (error) {
    console.error(
      "[supportTicket.prompt.js] buildSupportTicketPrompt:",
      error,
    );
    throw error;
  }
}

module.exports = {
  buildSupportTicketPrompt,
};
