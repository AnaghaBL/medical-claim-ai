# API Reference

## Backend API (Port 4000)

### POST /analyze-case

Submit a complete medical case for AI-powered analysis.

**Content-Type**: `multipart/form-data`

| Field            | Type   | Description                        |
|------------------|--------|------------------------------------|
| file             | File   | Medical image (PNG/JPEG/DICOM)     |
| radiologyReport  | string | Radiology report text              |
| claimPackage     | JSON   | Claim details (see schema below)   |
| timeline         | JSON   | Timeline metadata (see schema)     |

**Response** (200):
```json
{
  "success": true,
  "data": {
    "caseId": "clxyz123",
    "result": {
      "imageFindings": { ... },
      "reportFindings": { ... },
      "correlation": { ... },
      "timelineValidation": { ... },
      "riskAssessment": { ... },
      "adjudication": { ... }
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### POST /validate-timeline

Validate timeline chronology without full analysis.

**Body**:
```json
{
  "timeline": {
    "admissionDate": "2024-01-10",
    "procedureDate": "2024-01-11",
    "scanDate": "2024-01-11",
    "dischargeDate": "2024-01-13",
    "claimSubmissionDate": "2024-01-20"
  },
  "claimPackage": { ... }
}
```

---

### POST /risk-score

Retrieve risk assessment for an analyzed case.

**Body**:
```json
{
  "caseId": "clxyz123"
}
```

---

## AI Service API (Port 8000)

### POST /analyze-image

**Body**:
```json
{
  "image": "<base64-encoded-image>"
}
```

**Response**:
```json
{
  "imageFindings": ["opacity", "consolidation"],
  "confidence": 0.84,
  "heatmap": "<base64-encoded-png>"
}
```

### POST /analyze-report

**Body**:
```json
{
  "report": "FINDINGS: The lungs show bilateral opacities..."
}
```

**Response**:
```json
{
  "diagnoses": ["pneumonia", "opacity"],
  "procedures": ["chest radiograph"],
  "keyPhrases": ["bilateral opacities"],
  "sentiment": "abnormal",
  "summary": "Report indicates pneumonia, opacity. 1 key findings identified."
}
```
