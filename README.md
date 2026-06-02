# 5-Day Practical AI Training Roadmap

# Day 1 — AI Fundamentals + LLM APIs + Prompt Engineering

## Focus

Understand GenAI practically and learn how to communicate with LLMs effectively.

## Topics

* AI vs ML vs GenAI vs LLMs
* How LLMs work in software systems
* OpenAI, Claude, Gemini, and open-source models
* Prompt engineering fundamentals
* System prompt vs user prompt
* Role-based prompting
* Instruction-based prompting
* Few-shot prompting
* Prompt templates
* Tokens, temperature, context window
* LLM API integration basics
* Backend-based AI service layer
* Experiment to break the system in different ways, hallucinations, edge cases, etc).

Record how and where the system breaks and research on what strategies can be used to mitigate these. Discuss in EOD sync-up.

## Hands-On

* Build a simple LLM API/script
* Create prompts for:

  * Lead qualification
  * Support ticket classification
  * Email/proposal drafting
  * Data extraction

## Deliverable

* Basic AI API with prompt templates

# Day 2 — Advanced Prompting + Structured Outputs + AI Feature Design

## Focus

Make AI responses reliable, structured, validated, and production-ready.

## Topics

* Advanced prompt engineering patterns
* Chain-of-thought style reasoning control
* JSON-based outputs
* Schema-based response validation
* Prompt versioning
* Prompt testing
* Guardrails and fallback responses
* Hallucination control basics
* AI feature UX patterns
* Streaming responses
* Confidence score and human review flag
* Cost and token optimization

## Hands-On

* Build a structured AI feature
* Return validated JSON output
* Add retry handling for invalid output
* Add confidence score and review flag

## Deliverable

* Production-style AI feature with structured output and validation

# Day 3 — Embeddings + Vector Databases + RAG

## Focus

Build AI systems that answer from company documents, websites, PDFs, or internal knowledge bases.

## Topics

* What embeddings are
* Semantic search
* Cosine similarity
* Vector databases
* ChromaDB, Pinecone, Qdrant, pgvector overview
* Document extraction
* Chunking strategies
* Metadata filtering
* RAG architecture
* Retrieval quality
* Source-based answers
* Reducing hallucinations with context
* Compare embeddings models on how well they rank documents

## Hands-On

* Process documents
* Generate embeddings
* Store/search vectors
* Retrieve relevant context
* Generate answer using retrieved data

## Deliverable

* Mini RAG-based document Q&A system

# Day 4 — AI Agents + Tool Calling + Workflow Automation

## Focus

Understand how AI systems take actions using tools, APIs, and workflows.

## Topics

* Chatbot vs AI agent
* Tool calling/function calling
* Agent workflows
* ReAct and planner-executor concepts
* API integration with AI
* CRM, calendar, Gmail, Slack, WhatsApp use cases
* Human-in-the-loop approval
* Agent memory basics
* State management
* Error handling
* Safe action execution
* MCP overview

## Hands-On

* Build a simple tool-calling AI agent
* Connect mock tools/APIs
* Add approval before sensitive actions
* Log agent actions

## Deliverable

* Tool-calling AI agent prototype

# Day 5 — AI Architecture + Client Call Preparation + Capstone

## Focus

Prepare resources to discuss, design, estimate, and present AI solutions confidently in client calls.

## Topics

* AI chatbot architecture
* RAG chatbot architecture
* AI voice agent architecture
* AI automation workflow architecture
* AI SaaS feature architecture
* LLM service layer design
* Security and privacy basics
* Cost, latency, and scalability basics
* AI project estimation basics
* Client discovery questions
* Handling objections in AI calls
* Explaining AI to non-technical clients

## Hands-On / Capstone

Teams build and present one AI solution:

* AI lead qualification agent
* RAG knowledge base chatbot
* AI support ticket router
* AI appointment booking assistant
* AI proposal/email drafting assistant
* CRM/email automation assistant

## Deliverable

* Final demo
* Architecture explanation
* Client-facing presentation
* AI client call simulation
