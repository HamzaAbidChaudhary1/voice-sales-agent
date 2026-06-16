import json
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from .llm_handler import LLMHandler

# ---------------------------------------------------------------------------
# FastAPI app – this is the entry point for the ngrok tunnel.
# ---------------------------------------------------------------------------
app = FastAPI(title="Voice Sales Agent API")

# Allow the Netlify front‑end (any origin) to call the API directly.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production tighten this to your Netlify domain.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Re‑use a single LLMHandler instance (keeps chat histories per call_id).
llm_handler = LLMHandler()

@app.post("/api/chat")
async def chat_endpoint(request: Request):
    """Accept JSON payload:
        {
            "call_id": "some‑unique‑id",
            "user_text": "what the user said"
        }
        Returns a streaming response of the assistant's text.
    """
    try:
        payload = await request.json()
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Invalid JSON payload") from exc

    call_id = payload.get("call_id")
    user_text = payload.get("user_text")
    if not call_id or not user_text:
        raise HTTPException(status_code=422, detail="'call_id' and 'user_text' required")

    # FastAPI StreamingResponse expects an iterator/generator of bytes.
    def generator():
        for token in llm_handler.get_streaming_response(call_id, user_text):
            # Each token is a string; we encode it as UTF‑8 and yield.
            yield token.encode("utf-8")

    return StreamingResponse(generator(), media_type="text/plain")