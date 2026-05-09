from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import math

app = FastAPI(title="AI Engineering Platform API", version="1.0.0")

class EmbeddingRequest(BaseModel):
    text: str
    model: str = "text-embedding-3-small"

class EmbeddingResponse(BaseModel):
    vector: List[float]
    dimensions: int

class RAGQueryRequest(BaseModel):
    query: str
    top_k: int = 3

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "fastapi-ai-core"}

@app.post("/api/ai/embeddings", response_model=EmbeddingResponse)
def generate_embedding(req: EmbeddingRequest):
    """
    Mocks the generation of an embedding vector for educational purposes.
    In production, this routes to OpenAI or a local HuggingFace model.
    """
    if not req.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    # Mocking a pseudo-random deterministic 1536-dimensional vector based on string length and chars
    seed_val = sum(ord(c) for c in req.text)
    mock_vector = [math.sin(seed_val * i) * 0.1 for i in range(1536)]

    return EmbeddingResponse(
        vector=mock_vector,
        dimensions=1536
    )

@app.post("/api/ai/rag/query")
def mock_rag_pipeline(req: RAGQueryRequest):
    """
    Simulates a full Retrieval-Augmented Generation pipeline.
    """
    return {
        "query": req.query,
        "retrieved_context": [
            "Arrays are contiguous blocks of memory.",
            "Embeddings represent semantic meaning in high-dimensional space.",
            "PostgreSQL is a relational database."
        ],
        "generated_answer": "Based on the context, arrays use contiguous memory while embeddings handle semantic representations.",
        "latency_ms": 142
    }
