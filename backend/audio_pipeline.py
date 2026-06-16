import audioop
import numpy as np

def ulaw_to_linear(ulaw_data: bytes) -> bytes:
    """Converts 8kHz 8-bit u-law to 8kHz 16-bit Linear PCM."""
    return audioop.ulaw2lin(ulaw_data, 2)

def linear_to_ulaw(lin_data: bytes) -> bytes:
    """Converts 8kHz 16-bit Linear PCM to 8kHz 8-bit u-law."""
    return audioop.lin2ulaw(lin_data, 2)

def resample(audio_data: bytes, original_rate: int, target_rate: int) -> bytes:
    """Resamples 16-bit Linear PCM audio."""
    if original_rate == target_rate:
        return audio_data
    
    # Use audioop for simple resampling ratio
    state = None
    resampled_data, _ = audioop.ratecv(
        audio_data, 2, 1, original_rate, target_rate, state
    )
    return resampled_data

def pcm_tts_to_8k_ulaw(audio_tts: bytes, tts_rate: int = 22050) -> bytes:
    """
    Converts Linear PCM (Piper TTS) 
    to 8kHz u-law (Twilio).
    """
    # tts_rate -> 8k
    resampled = resample(audio_tts, tts_rate, 8000)
    # Linear -> u-law
    return linear_to_ulaw(resampled)

def ulaw_8k_to_pcm_16k(ulaw_8k: bytes) -> bytes:
    """
    Converts 8kHz u-law (Twilio)
    to 16kHz Linear PCM (Google STT).
    """
    # u-law -> Linear 8k
    lin_8k = ulaw_to_linear(ulaw_8k)
    # 8k -> 16k
    return resample(lin_8k, 8000, 16000)
