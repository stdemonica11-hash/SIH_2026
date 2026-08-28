from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# =========================================================
# IP-SAKTI SAHAYAK
# BACKEND API
# =========================================================


app = FastAPI(
    title="IP-SAKTI Sahayak API",
    description="AI-powered Intellectual Property Assistance API",
    version="1.0.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# REQUEST MODEL
# =========================================================

class ChatRequest(BaseModel):
    message: str
    language: str = "en"


# =========================================================
# RESPONSE MODEL
# =========================================================

class ChatResponse(BaseModel):
    answer: str
    source: str | None = None


# =========================================================
# ROOT ENDPOINT
# =========================================================

@app.get("/")
def root():
    return {
        "message": "IP-SAKTI Sahayak API is running",
        "status": "success"
    }


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


# =========================================================
# CHAT ENDPOINT
# =========================================================

@app.post("/api/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    message = request.message.lower()

    # Patent
    if "patent" in message:
        answer = (
            "A patent is an intellectual property right "
            "granted for an invention. It generally provides "
            "the owner with exclusive rights for a limited period."
        )

        return ChatResponse(
            answer=answer,
            source="IP Knowledge Base"
        )

    # Copyright
    if "copyright" in message:
        answer = (
            "Copyright protects original creative works such "
            "as books, music, software, films and artistic works."
        )

        return ChatResponse(
            answer=answer,
            source="IP Knowledge Base"
        )

    # Trademark
    if "trademark" in message or "trade mark" in message:
        answer = (
            "A trademark is a name, logo, symbol, word or sign "
            "used to distinguish the goods or services of one "
            "business from another."
        )

        return ChatResponse(
            answer=answer,
            source="IP Knowledge Base"
        )

    # Intellectual Property
    if (
        "intellectual property" in message
        or message.strip() == "ip"
    ):
        answer = (
            "Intellectual Property refers to creations of the "
            "human mind that can receive legal protection. "
            "Examples include patents, trademarks, copyrights "
            "and industrial designs."
        )

        return ChatResponse(
            answer=answer,
            source="IP Knowledge Base"
        )

    # Default response
    return ChatResponse(
        answer=(
            "I received your question. The complete AI/RAG "
            "knowledge system will provide a detailed answer "
            "after the knowledge base and language model are connected."
        ),
        source="IP-SAKTI Sahayak"
    )


# =========================================================
# RUN
# =========================================================

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )