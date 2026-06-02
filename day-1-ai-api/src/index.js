require("dotenv").config();

const express = require("express");
const { runAI } = require("./ai.service");

const {
  buildLeadQualificationPrompt,
} = require("./prompts/leadQualification.prompt");

const { buildSupportTicketPrompt } = require("./prompts/supportTicket.prompt");

const { buildEmailDraftPrompt } = require("./prompts/emailDraft.prompt");

const {
  buildDataExtractionPrompt,
} = require("./prompts/dataExtraction.prompt");

const app = express();

app.use(express.json());

app.post("/ai/lead-qualification", async (req, res) => {
  try {
    const { leadMessage } = req.body;

    if (!leadMessage) {
      return res.status(400).json({
        message: "leadMessage is required",
      });
    }

    const prompt = buildLeadQualificationPrompt(leadMessage);
    const result = await runAI(prompt);

    return res.json({
      feature: "lead_qualification",
      result,
    });
  } catch (error) {
    console.error("[index.js] POST /ai/lead-qualification:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/ai/support-ticket", async (req, res) => {
  try {
    const { ticketText } = req.body;

    if (!ticketText) {
      return res.status(400).json({
        message: "ticketText is required",
      });
    }

    const prompt = buildSupportTicketPrompt(ticketText);
    const result = await runAI(prompt);

    return res.json({
      feature: "support_ticket_classification",
      result,
    });
  } catch (error) {
    console.error("[index.js] POST /ai/support-ticket:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/ai/email-draft", async (req, res) => {
  try {
    const { recipient, purpose, context, tone } = req.body;

    if (!recipient || !purpose || !context) {
      return res.status(400).json({
        message: "recipient, purpose, and context are required",
      });
    }

    const prompt = buildEmailDraftPrompt({
      recipient,
      purpose,
      context,
      tone,
    });

    const result = await runAI(prompt);

    return res.json({
      feature: "email_drafting",
      result,
    });
  } catch (error) {
    console.error("[index.js] POST /ai/email-draft:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/ai/data-extraction", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        message: "text is required",
      });
    }

    const prompt = buildDataExtractionPrompt(text);
    const result = await runAI(prompt);

    return res.json({
      feature: "data_extraction",
      result,
    });
  } catch (error) {
    console.error("[index.js] POST /ai/data-extraction:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Day 1 AI API running on port ${port}`);
}).on("error", (error) => {
  console.error("[index.js] Server failed to start:", error);
});
