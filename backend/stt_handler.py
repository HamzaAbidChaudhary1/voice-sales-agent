import io
import numpy as np
import speech_recognition as sr
import queue

class MockAlt:
    def __init__(self, t):
        self.transcript = t

class MockResult:
    def __init__(self, t):
        self.is_final = True
        self.alternatives = [MockAlt(t)]

class MockResponse:
    def __init__(self, t):
        self.results = [MockResult(t)]

class STTHandler:
    def __init__(self, model_size=None):
        self.recognizer = sr.Recognizer()
        print("Lite Hearing System (SpeechRecognition) Ready.")

    def transcribe_chunk(self, audio_data: bytes) -> str:
        """
        Transcribes a raw PCM audio chunk using Google's free speech API.
        """
        try:
            # Wrap bytes in an AudioData object (16kHz mono 16-bit PCM)
            audio = sr.AudioData(audio_data, 16000, 2)
            text = self.recognizer.recognize_google(audio)
            return text.strip()
        except sr.UnknownValueError:
            # Silence or unintelligible - ignore
            return ""
        except sr.RequestError as e:
            print(f"STT Network Error: {e}")
            return ""
        except Exception as e:
            print(f"STT Error: {type(e).__name__} - {e}")
            return ""

    def stream_transcribe(self, audio_queue: queue.Queue):
        """
        Processes audio buffers and yields transcriptions.
        """
        buffer = b""
        # 0.5 seconds of audio (16000 samples @ 2 bytes each / 2)
        chunk_threshold = 16000 

        while True:
            chunk = audio_queue.get()
            if chunk is None:
                break
            
            buffer += chunk
            # print(f"Buffered: {len(buffer)} bytes") # Debug log
            
            if len(buffer) >= chunk_threshold:
                print("Processing voice chunk...")
                text = self.transcribe_chunk(buffer)
                if text:
                    yield MockResponse(text)
                buffer = b""

stt_handler = STTHandler()
