# Day 1 — AI Fundamentals, LLM APIs, and Prompt Engineering

## Overview

Day 1 focuses on understanding the practical foundations of Generative AI and how Large Language Models are used inside real software systems.

The goal is not only to understand AI concepts theoretically, but also to build a basic backend AI service that can communicate with an LLM API and use reusable prompt templates for different business use cases.

By the end of Day 1, we should have a basic AI API that can handle multiple AI-powered tasks such as lead qualification, support ticket classification, email drafting, and data extraction.

---

## Day 1 Learning Objectives

The main objectives of Day 1 are:

- Understand the difference between AI, ML, Generative AI, and LLMs
- Understand how LLMs work inside backend applications
- Learn the basics of prompt engineering
- Understand the difference between system prompts and user prompts
- Learn role-based prompting and instruction-based prompting
- Understand few-shot prompting and prompt templates
- Learn basic concepts such as tokens, temperature, and context window
- Integrate an LLM API into a backend service
- Build a basic AI service layer
- Create reusable prompt templates for common business use cases

---

## Concept Explanation

### AI

Artificial Intelligence is a broad field where software systems are designed to perform tasks that usually require human intelligence.

Examples include:

- Understanding language
- Classifying information
- Making predictions
- Answering questions
- Automating decisions

In software products, AI can be used to improve business workflows, automate repetitive tasks, and assist users with intelligent suggestions.

---

### Machine Learning

Machine Learning is a subset of AI where systems learn patterns from data.

Instead of manually writing every rule, we provide data, and the model learns from that data.

For example, in a fleet management system, machine learning can be used to identify risky driver behavior, predict vehicle maintenance needs, or detect abnormal fuel usage.

---

### Generative AI

Generative AI is a type of AI that can create new content.

It can generate:

- Text
- Emails
- Reports
- Summaries
- Proposals
- Code
- Images
- Structured responses

Generative AI is useful when we want the system to produce human-like content or transform raw input into useful business output.

---

### Large Language Models

Large Language Models are AI models trained to understand and generate language.

They are commonly used for:

- Chatbots
- Summarization
- Classification
- Data extraction
- Email drafting
- Proposal writing
- Document question answering
- AI assistants

In a backend system, an LLM is usually used through an API. The backend sends instructions and user input to the model, and the model returns a response.

---

## How LLMs Fit into Software Systems

An LLM should be treated as a service inside the application, not as the entire application.

A typical flow looks like this:

```txt
Frontend
  ↓
Backend API
  ↓
AI Service Layer
  ↓
LLM API
  ↓
Backend Validation / Formatting
  ↓
Final Response to User
```

The backend is responsible for controlling the flow, validating inputs, handling errors, storing data, and deciding whether the AI response should be used directly or reviewed by a human.

The AI model should generate suggestions, classifications, summaries, or drafts, but sensitive actions should still be controlled by the backend.

---

## Prompt Engineering

Prompt engineering means writing clear instructions for the AI model so it can produce useful and reliable responses.

A good prompt usually includes:

- Role
- Task
- Context
- Rules
- Output expectation

Example:

```txt
You are a support ticket classifier.

Classify the given support ticket into a category and priority.

Do not invent missing information.
If the ticket is unclear, mention that human review may be required.
```

Prompt engineering is important because vague instructions often produce vague or unreliable results.

---

## System Prompt and User Prompt

### System Prompt

The system prompt defines the behavior, role, and rules for the AI model.

It tells the model how it should act.

Example:

```txt
You are a professional business email writer.
Write clear, polite, and client-friendly emails.
Avoid overpromising.
```

### User Prompt

The user prompt contains the actual request or input.

Example:

```txt
Write an email to a client explaining that the delivery is delayed by 3 days.
```

The system prompt controls behavior, while the user prompt provides the specific task.

---

## Role-Based Prompting

Role-based prompting means assigning a role to the AI model.

Examples:

- You are a senior sales assistant
- You are a technical support classifier
- You are a professional email writer
- You are a data extraction assistant

This helps the model respond from the correct perspective.

---

## Instruction-Based Prompting

Instruction-based prompting means giving clear and direct instructions.

Example:

```txt
Classify this ticket into one of the following categories:
Billing, Technical Issue, Account Access, Feature Request, Other.
```

This is useful when we want more controlled and task-specific responses.

---

## Few-Shot Prompting

Few-shot prompting means giving examples to the model before asking it to perform a task.

This helps the model understand the expected pattern.

Example:

```txt
Input: I cannot log in to my account.
Output: Category: Account Access

Input: My payment was deducted but subscription is inactive.
Output: Category: Billing
```

Few-shot prompting is useful when the model needs to follow a specific format or decision pattern.

---

## Prompt Templates

A prompt template is a reusable prompt with dynamic values.

Instead of writing a new prompt every time, we define a fixed structure and insert user data into it.

Example:

```txt
You are a support ticket classifier.

Ticket:
{{ticketText}}

Classify this ticket and suggest a response.
```

Prompt templates make the AI system easier to maintain, reuse, and improve.

---

## Tokens, Temperature, and Context Window

### Tokens

Tokens are small pieces of text processed by the model.

Both input and output use tokens.

More tokens usually mean more cost and slower response time.

---

### Temperature

Temperature controls how creative or predictable the model should be.

Lower temperature gives more consistent results.

Higher temperature gives more creative results.

Recommended usage:

- Classification: low temperature
- Data extraction: very low temperature
- Email drafting: medium temperature
- Brainstorming: higher temperature

---

### Context Window

The context window is the amount of text the model can consider at one time.

It includes:

- System prompt
- User prompt
- Chat history
- Provided documents
- Output response

If the input is too large, the system needs better strategies like summarization, chunking, or retrieval-based approaches.

---

# Day 1 Practical Task

## Task Goal

The goal of the Day 1 practical task is to build a basic backend AI API using the Groq API.

This API should use reusable prompt templates and provide multiple AI-powered features.

---

## Required Features

The API should include four basic AI features.

---

## 1. Lead Qualification

### Purpose

This feature analyzes a lead message and helps the sales team understand whether the lead is useful or not.

### Input

A lead message from a potential customer.

### AI Should Identify

- Business need
- Company size if mentioned
- Urgency
- Budget signal if mentioned
- Product fit
- Suggested next step

### Example Use Case

A customer sends a message saying they need GPS tracking for 40 delivery vehicles.

The AI should analyze the message and help the sales team decide whether this is a strong lead.

---

## 2. Support Ticket Classification

### Purpose

This feature analyzes a support ticket and classifies it into a category and priority.

### Input

A support ticket message from a user.

### AI Should Identify

- Ticket category
- Ticket priority
- Short summary
- Suggested support reply

### Possible Categories

- Billing
- Technical Issue
- Account Access
- Feature Request
- Other

### Possible Priorities

- Low
- Medium
- High
- Critical

### Example Use Case

A user says their payment was deducted but their subscription is still inactive.

The AI should classify this as a billing-related issue and assign an appropriate priority.

---

## 3. Email or Proposal Drafting

### Purpose

This feature helps generate professional business communication.

### Input

Details about the recipient, purpose, context, and tone.

### AI Should Generate

- A clear email body
- Professional wording
- Friendly and confident tone
- No unnecessary overpromising
- No blameful language

### Example Use Case

A project manager needs to inform a client about a small delay in delivery.

The AI should generate a professional and polite email.

---

## 4. Data Extraction

### Purpose

This feature extracts useful business information from raw text.

### Input

Unstructured text such as a message, email, or inquiry.

### AI Should Extract

- Person name
- Company name
- Email
- Phone
- Requirement
- Budget if mentioned
- Timeline if mentioned

### Example Use Case

A customer message contains their name, company, contact email, and requirement.

The AI should extract this information into a clear structure.

---

# Suggested Project Structure

```txt
day-1-ai-api/
  src/
    index.js
    ai.service.js
    prompts/
      leadQualification.prompt.js
      supportTicket.prompt.js
      emailDraft.prompt.js
      dataExtraction.prompt.js
  .env
  package.json
  README.md
```

---

## AI Service Layer

The AI service layer is responsible for communicating with the Groq API.

It should receive:

- System prompt
- User prompt
- Temperature
- Model name

It should return the AI-generated response to the API route.

This keeps AI logic separate from route logic.

---

## Prompt Template Files

Each feature should have its own prompt template file.

Recommended prompt files:

```txt
leadQualification.prompt.js
supportTicket.prompt.js
emailDraft.prompt.js
dataExtraction.prompt.js
```

Each prompt file should build and return:

- System prompt
- User prompt
- Temperature

This makes the prompts reusable and easier to improve later.

---

## API Routes

The backend should expose one API route for each AI feature.

Recommended routes:

```txt
POST /ai/lead-qualification
POST /ai/support-ticket
POST /ai/email-draft
POST /ai/data-extraction
```

Each route should:

- Receive input from the request body
- Validate required fields
- Build the correct prompt
- Send the prompt to the AI service
- Return the AI response

---

# Day 1 Final Deliverable

At the end of Day 1, the final deliverable should be:

- A working backend AI API
- Groq API integration
- Separate AI service layer
- Reusable prompt templates
- Four AI-powered endpoints
- Basic input validation
- Clear project structure
- README explaining Day 1 concepts and tasks

---

# Learning Outcome

After completing Day 1, the trainee should understand:

- What AI, ML, GenAI, and LLMs are
- How LLMs are used in backend systems
- How prompts control AI behavior
- Why system prompts and user prompts are separated
- How reusable prompt templates are created
- How to call an LLM API from a backend service
- How to design simple AI-powered features for real business use cases

---

# Next Day Preview

Day 2 will improve this basic API by making AI responses more reliable and production-ready.

The next step will include:

- Structured JSON output
- Schema validation
- Retry handling
- Guardrails
- Confidence score
- Human review flag
- Fallback responses
