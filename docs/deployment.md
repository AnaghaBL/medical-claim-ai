# Deployment Guide

## Local Development

### Prerequisites

- Node.js 20+
- Python 3.11+
- PostgreSQL 16 (or use Docker)
- npm 10+

### Steps

```bash
# Clone and install
git clone <repo-url>
cd medical-claim-ai
npm install

# Set up environment
cp .env.example .env
# Edit .env with your DATABASE_URL

# Set up database
cd backend
npx prisma db push
cd ..

# Set up AI service
cd ai-service
python -m venv .venv
source .venv/bin/activate   # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
cd ..

# Start services (in separate terminals)
npm run dev                                  # Frontend + Backend
cd ai-service && uvicorn src.main:app --port 8000  # AI Service
```

## Docker Deployment

```bash
# Build and start all services
docker-compose up --build

# Services available at:
# Frontend: http://localhost:3000
# Backend:  http://localhost:4000
# AI:       http://localhost:8000
# Nginx:    http://localhost:80

# Tear down
docker-compose down
docker-compose down -v  # Also remove volumes
```

## Production Considerations

- [ ] Enable HTTPS via nginx or cloud load balancer
- [ ] Add authentication (NextAuth.js / Auth0)
- [ ] Migrate file storage to S3
- [ ] Add Redis for caching
- [ ] Set up CI/CD pipeline
- [ ] Add monitoring (Prometheus + Grafana)
- [ ] Lock down CORS origins
