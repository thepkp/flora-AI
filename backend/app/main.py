from datetime import UTC, datetime

from fastapi import FastAPI


app = FastAPI(
    title="CoraAI API",
    description="Development API for the CoraAI digital public safety platform.",
    version="0.1.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
)


@app.get("/api/v1/health", tags=["system"])
def health() -> dict[str, object]:
    return {
        "status": "operational",
        "service": "CoraAI Intelligence API",
        "version": app.version,
        "timestamp": datetime.now(UTC).isoformat(),
        "capabilities": [
            "Communication analysis",
            "Counterfeit detection",
            "Fraud graph intelligence",
            "Geospatial intelligence",
            "Risk fusion",
        ],
    }


@app.get("/", include_in_schema=False)
def root() -> dict[str, str]:
    return {"message": "CoraAI API", "docs": "/api/docs"}
