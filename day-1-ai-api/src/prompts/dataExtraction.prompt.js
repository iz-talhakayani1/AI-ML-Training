function buildDataExtractionPrompt(text) {
  try {
    const systemPrompt = `
  You are a data extraction assistant.
  
  Extract useful business information from the text.
  
  Return:
  - Person name
  - Company name
  - Email
  - Phone
  - Requirement
  - Budget if mentioned
  - Timeline if mentioned
  
  If a value is missing, write "Not provided".
  Do not guess.
  `;

    const userPrompt = `
  Text:
  ${text}
  `;

    return {
      systemPrompt,
      userPrompt,
      temperature: 0,
    };
  } catch (error) {
    console.error(
      "[dataExtraction.prompt.js] buildDataExtractionPrompt:",
      error,
    );
    throw error;
  }
}

module.exports = {
  buildDataExtractionPrompt,
};
