# AI API Gateway

A secure proxy to OpenAI's API with rate limiting, input validation, and a React-based documentation UI.

## Architecture

```
project_api/
├── backend/          Express + TypeScript API server
│   └── src/
│       ├── config/       Environment validation (Zod)
│       ├── middleware/   Rate limiter, request validation, error handler
│       ├── routes/       API route handlers
│       └── services/     OpenAI integration
├── frontend/         React + TypeScript documentation UI
│   └── src/
│       └── components/   Header, EndpointCard, Playground, CodeBlock
├── package.json      Root workspace scripts
└── pnpm-workspace.yaml
```

## Prerequisites

- Node.js >= 18
- pnpm >= 8
- OpenAI API key

## Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment
cp backend/.env.example backend/.env
# Edit backend/.env and add your OpenAI API key

# 3. Start both servers
pnpm dev
```

Backend runs on `http://localhost:3001`, frontend on `http://localhost:5173`.

## API Reference

### `POST /api/ai`

Send a prompt and receive an AI-generated response.

**Request:**

```json
{
  "prompt": "Explain what a REST API is in 2 sentences."
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "content": "A REST API is...",
    "model": "gpt-4o-mini",
    "usage": { "input_tokens": 14, "output_tokens": 58 }
  }
}
```

### `GET /api/health`

Returns server status.

## Constraints

| Parameter         | Value              |
|-------------------|--------------------|
| Max prompt length | 4,000 characters   |
| Max output tokens | 1,024              |
| Rate limit        | 20 requests/min/IP |
| Model             | gpt-4o-mini        |

## Security

- OpenAI API key is loaded from environment variables only
- Key is never exposed to the frontend
- Helmet sets security headers
- CORS restricts origins in production
- Request body limited to 16KB

## Scripts

| Command            | Description                     |
|--------------------|---------------------------------|
| `pnpm dev`         | Start backend + frontend        |
| `pnpm dev:backend` | Start backend only              |
| `pnpm dev:frontend`| Start frontend only             |
| `pnpm build`       | Build both for production       |
