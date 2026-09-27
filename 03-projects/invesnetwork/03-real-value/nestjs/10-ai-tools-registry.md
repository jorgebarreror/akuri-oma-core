# AI Tools Registry

## What it is

A **registry of capabilities** that AI agents can use to interact with the platform. Think of it as a toolbox — the AI can pick up any tool to search properties, get listing details, or perform other operations, all while following the same security rules as human users.

## What it does

- **Tool Registration**: Define tools with names, descriptions, input/output schemas
- **Tool Execution**: Run tools with validated inputs and return standardized results
- **Mount Context**: Each tool call carries the user's identity, organization, and permissions
- **Schema Validation**: Tool inputs and outputs are validated using zod schemas
- **Provider Registry**: Support multiple AI providers (Gemini, Serrot, OpenAI-compatible)

### Currently registered tools

| Tool | What it does |
|------|-------------|
| `property-search` | Search properties with filters |
| `property-get` | Get a single property by ID |
| `listing-search` | Search listings with filters |
| `listing-get` | Get a single listing by ID |

## How it's implemented

1. **ToolRegistryService** stores tool definitions (name, schema, handler function)
2. Each tool implements a **Tool interface** with `execute(context, input)` method
3. **MountContext** carries `{ accountability, allowDeletes, schema, systemPrompt }` — the AI operates under the same rules as the human user
4. **ProviderRegistryAdapter** manages multiple AI provider connections
5. Tools are thin adapters over existing service use-cases — the AI doesn't get special access

### How a tool call works

1. AI decides to search properties → calls `property-search` tool with `{ location: "Miami", minPrice: 500000 }`
2. System validates the input against the tool's zod schema
3. System checks the user's permissions (can they search properties?)
4. Tool handler calls the existing `PropertySearchUseCase`
5. Result is returned to the AI in a standardized `{ ok: true, result: {...} }` format
6. AI uses the result to formulate its response

## Why it matters

- **Controlled AI access**: AI agents can't do anything humans can't do — same permissions apply
- **Extensibility**: New tools can be added without changing the AI provider
- **Validation**: Tool inputs are validated before execution, preventing bad data
- **Auditability**: Every tool call is logged with who called what and when
- **Multi-provider**: Same tools work with Gemini, Serrot, or any OpenAI-compatible provider

## Technical reasons

- Zod schemas serve double duty: validation at runtime + LLM tool definitions for AI providers
- Thin adapters over existing use-cases mean no duplicated business logic
- Mount context ensures AI operates under human-level security constraints
- The registry pattern makes adding new tools trivial (register + implement handler)
