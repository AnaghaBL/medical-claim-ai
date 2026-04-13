# Medical Claim AI

> AI-powered medical claim adjudication system for insurance professionals.

## Architecture

```
medical-claim-ai/
├── frontend/      → Next.js 14 + TailwindCSS + shadcn/ui
├── backend/       → Fastify + Prisma + TypeScript
├── ai-service/    → FastAPI + PyTorch + MONAI
├── shared/        → TypeScript shared types & constants
└── docker/        → Nginx + Docker Compose
```

## Quick Start

### Prerequisites

- Node.js ≥ 20
- Python ≥ 3.11
- PostgreSQL 16
- Docker & Docker Compose (optional)

### Development

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env

# 3. Set up database
cd backend && npx prisma db push && cd ..

# 4. Start all services
npm run dev
```

### Docker

```bash
docker-compose up --build
```

## Services

| Service     | Port | URL                          |
|-------------|------|------------------------------|
| Frontend    | 3000 | http://localhost:3000         |
| Backend     | 4000 | http://localhost:4000         |
| Backend Docs| 4000 | http://localhost:4000/docs    |
| AI Service  | 8000 | http://localhost:8000         |
| AI Docs     | 8000 | http://localhost:8000/docs    |
| Nginx       | 80   | http://localhost              |

## API Endpoints

### Backend

| Method | Endpoint             | Description                   |
|--------|----------------------|-------------------------------|
| POST   | `/analyze-case`      | Submit case for full analysis |
| POST   | `/validate-timeline` | Validate timeline metadata    |
| POST   | `/risk-score`        | Get risk score for a case     |
| GET    | `/cases`             | List all cases                |
| GET    | `/cases/:id`         | Get case by ID                |

### AI Service

| Method | Endpoint          | Description                  |
|--------|-------------------|------------------------------|
| POST   | `/analyze-image`  | Analyze medical image        |
| POST   | `/analyze-report` | Analyze radiology report     |

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS, shadcn/ui
- **Backend**: Fastify 5, Prisma, Zod, Pino
- **AI Service**: FastAPI, PyTorch, MONAI, Pydantic
- **Database**: PostgreSQL 16
- **DevOps**: Docker, Nginx, Turborepo
