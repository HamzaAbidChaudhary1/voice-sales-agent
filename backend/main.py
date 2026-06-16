from fastapi import FastAPI, Header, HTTPException, Depends, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .supabase_client import get_supabase_client
from .stt_handler import stt_handler
from .tts_handler import tts_handler
from .llm_handler import llm_handler
from pydantic import BaseModel
import base64
import json
import asyncio
import sys
import numpy as np

app = FastAPI(title="Voice Sales Agent Backend")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def log(msg):
    """Flush-safe logging for Windows terminal."""
    print(msg, flush=True)

@app.websocket("/api/test-voice")
async def test_voice_endpoint(websocket: WebSocket):
    """WebSocket for browser-based voice testing."""
    await websocket.accept()
    log("🎙️  Client connected to voice test")
    audio_queue = asyncio.Queue()
    
    async def worker():
        loop = asyncio.get_running_loop()
        buffer = b""
        silence_start = None
        is_speaking = False
        
        ENERGY_THRESHOLD = 500 
        SILENCE_DURATION = 0.6
        
        try:
            while True:
                try:
                    chunk = await asyncio.wait_for(audio_queue.get(), timeout=0.1)
                except asyncio.TimeoutError:
                    chunk = b""

                if chunk is None: break
                if chunk: buffer += chunk
                
                if chunk and len(chunk) > 0:
                    audio_array = np.frombuffer(chunk, dtype=np.int16)
                    energy = np.sqrt(np.mean(audio_array.astype(np.float32)**2)) if len(audio_array) > 0 else 0
                    
                    if energy > ENERGY_THRESHOLD:
                        is_speaking = True
                        silence_start = None
                    elif is_speaking:
                        if silence_start is None: silence_start = loop.time()
                
                now = loop.time()
                should_process = (is_speaking and silence_start and (now - silence_start) > SILENCE_DURATION) or \
                               (len(buffer) > 16000 * 2 * 10)

                if should_process and len(buffer) > 16000:
                    audio_data = buffer
                    buffer = b""
                    is_speaking = False
                    silence_start = None

                    # Run STT in thread pool so it doesn't block the event loop
                    text = await loop.run_in_executor(None, stt_handler.transcribe_chunk, audio_data)
                    
                    if not text or len(text) < 2:
                        continue
                    
                    await websocket.send_json({"event": "transcript", "text": text, "role": "user"})
                    log(f"User: {text}")
                    
                    # Run LLM streaming + TTS in a thread so it doesn't block audio capture
                    current_phrase = ""
                    full_ai_text = ""
                    
                    def stream_llm():
                        """Collect all tokens from the LLM (runs in thread)."""
                        tokens = []
                        for token in llm_handler.get_streaming_response("test-session", text):
                            tokens.append(token)
                        return tokens
                    
                    tokens = await loop.run_in_executor(None, stream_llm)
                    
                    for token in tokens:
                        current_phrase += token
                        full_ai_text += token
                        
                        if any(p in token for p in [".", ",", "!", "?", "\n"]):
                            phrase_to_speak = current_phrase
                            current_phrase = ""
                            audio_out = await loop.run_in_executor(None, tts_handler.synthesize, phrase_to_speak)
                            if audio_out:
                                encoded = base64.b64encode(audio_out).decode("utf-8")
                                await websocket.send_json({"event": "audio", "payload": encoded})
                    
                    # Send any remaining phrase
                    if current_phrase.strip():
                        audio_out = await loop.run_in_executor(None, tts_handler.synthesize, current_phrase)
                        if audio_out:
                            encoded = base64.b64encode(audio_out).decode("utf-8")
                            await websocket.send_json({"event": "audio", "payload": encoded})
                        full_ai_text += ""  # already accumulated
                    
                    await websocket.send_json({"event": "transcript", "text": full_ai_text, "role": "ai"})
                    log(f"AI: {full_ai_text}")
                            
        except Exception as e:
            log(f"Worker error: {e}")

    worker_task = asyncio.create_task(worker())
    
    try:
        while True:
            data = await websocket.receive_json()
            if data["event"] == "audio":
                payload = base64.b64decode(data["payload"])
                await audio_queue.put(payload)
    except Exception as e:
        log(f"Test socket closed: {e}")
    finally:
        await audio_queue.put(None)
        await worker_task

# API routes
class OutboundRequest(BaseModel):
    to: str

@app.post("/api/outbound")
async def trigger_outbound_call(data: OutboundRequest):
    return {"status": "success"}

@app.get("/api/calls")
async def get_calls():
    return []
