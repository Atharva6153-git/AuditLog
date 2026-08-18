# AI Agent with Audit Logs

An AI agent system that logs every decision it makes — what tool it used, what data it accessed, why it made that decision — for full traceability and debugging.

## Why this matters
Production AI systems need to be traceable. If you can't see what an agent did and why, you can't debug it, secure it, or trust it.

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose)
- AI: Ollama (llama3.1:8b) — runs 100% locally, zero API cost
- Frontend: Next.js, Tailwind CSS

## Features
- Agent processes user requests and logs: tool used, data accessed, decision, reasoning, output
- Full audit trail stored in MongoDB
- Dashboard to view all logs in real-time
- Error handling with failed-request logging

## Setup
1. Install Ollama, pull model: `ollama pull llama3.1:8b`
2. Backend: `npm install` → add `.env` with `MONGO_URI` → `npm run dev`
3. Frontend: `cd agent-dashboard` → `npm install` → `npm run dev`

## Known limitations
- Local model response time ~15-20s (vs Claude API ~2-3s)
- JSON parsing relies on regex extraction since local models less strict on format