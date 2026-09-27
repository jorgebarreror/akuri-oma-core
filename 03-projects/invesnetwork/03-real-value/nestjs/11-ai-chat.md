---
file: 11-ai-chat.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 11_AI_CHAT
summary: An **intelligent conversation interface** where users can ask questions about properties, listings, investments, and the platform in natural language. The AI
category: nestjs
scope: the nestjs specification
---

# AI Chat

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: An **intelligent conversation interface** where users can ask questions about properties, listings, investments, and the platform in natural language. The AI understands context, uses platform tools to fetch real data, and provides helpful responses — like having a knowledgeable assistant always available.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: ## What it is

An **intelligent conversation interface** where users can ask questions about properties, listings, investments, and the platform in natural language. The AI understands context, uses platform tools to fetch real data, and provides helpful responses — like having a knowledgeable assistant always available.

## What it does

- **Natural Language Chat**: Users type questions in plain English (or Spanish)
- **Context-Aware**: The AI knows what page you're on and can use that context
- **Tool-Augmented**: The AI can search properties, get listing details, and perform other operations to answer questions
- **Session Management**: Chat history is preserved across conversations
- **Multi-Agent**: Specialized AI agents for different domains (property evaluation, opportunity analysis, project tracking)
- **Streaming Responses**: AI responses stream in real-time via Server-Sent Events (SSE)

### Specialized AI agents

| Agent | Expertise |
|-------|-----------|
| General Advisor | General platform questions |
| Property Evaluator | Property analysis and valuation |
| Opportunity Analyzer | Investment opportunity assessment |
| Results Analyzer | Results and metrics interpretation |
| Project Tracker | Construction project management |

## How it's implemented

1. **ChatOperationController** handles the `/chat` endpoint
2. **ProviderRegistryAdapter** connects to AI providers (Gemini, Serrot, NVIDIA NIM models)
3. **ChatSessionRepository** persists conversation history to Firestore
4. **ToolCallRepository** logs which tools the AI used during each conversation
5. **PageContextService** injects the current page context into the AI's system prompt
6. **SSE (Server-Sent Events)** streams responses token-by-token to the frontend

### How a chat conversation works

1. User opens the AI chat panel and types: "What properties are available in Miami under $500K?"
2. System injects page context (user is on the marketplace page)
3. AI decides to use the `property-search` tool with filters: `{ location: "Miami", maxPrice: 500000 }`
4. Tool executes, returns matching properties
5. AI formulates a helpful response with the property data
6. Response streams to the frontend token-by-token
7. Conversation and tool calls are logged to Firestore

## Why it matters

- **User experience**: Natural language is easier than complex filter forms
- **Productivity**: Users get instant answers without navigating multiple pages
- **Engagement**: AI keeps users on the platform longer
- **Data access**: AI provides real-time data, not generic responses
- **Competitive advantage**: AI-powered assistance differentiates the platform

## Technical reasons

- SSE streaming provides responsive UX (users see text appearing, not waiting for full response)
- Firestore persistence enables conversation history across sessions
- Tool-augmented AI prevents hallucination — the AI fetches real data, not guesses
- Page context injection makes responses relevant to what the user is looking at
- Multi-agent architecture allows specialized expertise per domain

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
