import os
import subprocess
import io
from .config import settings

class TTSHandler:
    def __init__(self, model_name="en_US-amy-medium"):
        self.backend_dir = os.path.dirname(os.path.abspath(__file__))
        self.piper_exe = os.path.join(self.backend_dir, "bin/piper/piper.exe")
        self.model_path = os.path.join(self.backend_dir, f"models/{model_name}.onnx")
        
        if not os.path.exists(self.model_path):
            print(f"⚠️ Piper model not found at {self.model_path}")
            print("Please download a model from: https://github.com/rhasspy/piper/releases/tag/v0.0.2")
            print("Download both .onnx and .onnx.json and place them in the 'models' folder.")

    def synthesize(self, text: str) -> bytes:
        """
        Synthesizes text using Piper TTS (via subprocess).
        """
        if not os.path.exists(self.model_path):
            print(f"Error: Model file missing at {self.model_path}")
            return b""

        try:
            # We use '--output_raw' to get raw PCM bytes
            # We use pipe for stdin to feed the text
            # Use the local binary we downloaded
            bin_path = os.path.join(os.path.dirname(__file__), "bin", "piper", "piper.exe")
            if not os.path.exists(bin_path):
                # Try sibling folder in case of simple extraction
                bin_path = os.path.join(os.path.dirname(__file__), "bin", "piper.exe")

            process = subprocess.Popen(
                [bin_path, "-m", self.model_path, "--output_raw"],
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=False
            )
            
            # Text must be encoded to bytes for stdin when text=False
            stdout, stderr = process.communicate(input=text.encode('utf-8'))
            
            if process.returncode != 0:
                print(f"Piper Error: {stderr.decode('utf-8', errors='ignore')}")
                return b""
                
            return stdout # This should be raw PCM bytes
            
        except FileNotFoundError:
            print("❌ 'piper' executable not found in PATH. Please install piper-tts.")
            return b""
        except Exception as e:
            print(f"Unexpected TTS error: {e}")
            return b""

tts_handler = TTSHandler()
