# Architecture

## System Overview

Medical Claim AI is a microservices-based system for AI-assisted insurance claim adjudication.

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Frontend   │────▶│   Backend    │────▶│  AI Service  │
│  (Next.js)   │◀────│  (Fastify)   │◀────│  (FastAPI)   │
└─────────────┘     └──────┬──────┘     └─────────────┘
                           │
                    ┌──────▼──────┐
                    │  PostgreSQL  │
                    └─────────────┘
```

## Data Flow

1. **Upload**: User uploads medical image, report, claim package, and timeline
2. **Ingest**: Backend stores file on disk, creates Case record in PostgreSQL
3. **AI Analysis**: Backend calls AI service for image and report analysis
4. **Reasoning**: Backend reasoning modules cross-reference AI output:
   - Report consistency checking
   - Image-report correlation
   - Timeline validation
   - Claim validation
5. **Risk Scoring**: Weighted composite score from all module signals
6. **Adjudication**: Recommendation generated (approve/deny/review)
7. **Dashboard**: Results displayed in 7-panel case review dashboard

## Reasoning Module Pipeline

```
AI Image Analysis ─────┐
                       ├──▶ imageReportCorrelator ──┐
AI Report Analysis ────┘                            │
        │                                           │
        ├──▶ reportConsistencyChecker ──────────────┤
        │                                           │
Timeline Input ──▶ timelineValidator ───────────────┤
                                                    │
Claim Package ──▶ claimValidator ───────────────────┤
                                                    │
                                              riskScorer
                                                    │
                                            ▼ adjudication
```

## Database Schema

- **Case**: Stores uploaded artifacts and metadata
- **AnalysisResult**: Stores full AI analysis output (JSON columns)

## Security Considerations

- Authentication: Not implemented (planned)
- File uploads: Size-limited, type-validated
- Error messages: Sanitized for 5xx responses
- CORS: Open in dev, lock down for production
