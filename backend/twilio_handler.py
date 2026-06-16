import json
import base64
import asyncio
from fastapi import WebSocket, APIRouter, Request
from twilio.twiml.voice_response import VoiceResponse, Connect
from twilio.rest import Client as TwilioClient
from .config import settings
from .audio_pipeline import ulaw_8k_to_pcm_16k, pcm_tts_to_8k_ulaw
from .stt_handler import stt_handler
from .tts_handler import tts_handler
from .llm_handler import llm_handler
import queue

router = APIRouter()
twilio_client = TwilioClient(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)

@router.post("/twilio/inbound")
async def handle_inbound_call(request: Request):
    """Twilio Webhook: provides TwiML to start a Media Stream."""
    response = VoiceResponse()
    # Identification Greeting
    response.say("Hi, I'm Sarah from NestedFusion AI. This call may be recorded.")
    
    connect = Connect()
    # The URL where Twilio will connect the WebSocket
    host = request.headers.get("host")
    protocol = "wss" if "localhost" not in host else "ws"
    connect.stream(url=f"{protocol}://{host}/twilio/stream")
    response.append(connect)
    
    return response.to_xml(), 200, {'Content-Type': 'application/xml'}

@router.websocket("/twilio/stream")
async def handle_media_stream(websocket: WebSocket):
    """WebSocket handler for bidirectional audio with Twilio."""
    await websocket.accept()
    
    call_id = None
    stream_sid = None
    audio_queue = queue.Queue()
    
    async def process_stt():
        """Process STT results and trigger LLM/TTS."""
        responses = stt_handler.stream_transcribe(audio_queue)
        for response in responses:
            if not response.results:
                continue
            
            result = response.results[0]
            if not result.is_final:
                # Interruption logic could go here
                continue
                
            transcript = result.alternatives[0].transcript
            print(f"User: {transcript}")
            
            # 1. Get LLM Response
            ai_text = llm_handler.get_response(call_id, transcript)
            print(f"AI: {ai_text}")
            
            # 2. Synthesize TTS
            audio_payload = tts_handler.synthesize(ai_text)
            
            # 3. Send back to Twilio
            ulaw_audio = pcm_tts_to_8k_ulaw(audio_payload)
            encoded_audio = base64.b64encode(ulaw_audio).decode("utf-8")
            
            await websocket.send_json({
                "event": "media",
                "streamSid": stream_sid,
                "media": {"payload": encoded_audio}
            })

    # Start STT processing in background
    stt_task = asyncio.create_task(process_stt())

    try:
        while True:
            data = await websocket.receive_text()
            msg = json.loads(data)
            
            if msg["event"] == "start":
                call_id = msg["start"]["callSid"]
                stream_sid = msg["start"]["streamSid"]
                print(f"Stream started for call: {call_id}")
            
            elif msg["event"] == "media":
                # Decode and put in queue for STT
                payload = base64.b64decode(msg["media"]["payload"])
                pcm_audio = ulaw_8k_to_pcm_16k(payload)
                audio_queue.put(pcm_audio)
                
            elif msg["event"] == "stop":
                print("Stream stopped")
                break
                
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        audio_queue.put(None) # Signal STT to stop
        await stt_task
        await websocket.close()
