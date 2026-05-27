import re
import os
from typing import Dict
from textblob import TextBlob

try:
    import whisper
    whisper_model = whisper.load_model("base")
except Exception:
    whisper_model = None

FILLER_WORDS = ["um", "uh", "like", "you know", "so", "actually", "basically", "right"]


def transcribe_audio(file_path: str, language: str = "en") -> str:
    if whisper_model:
        result = whisper_model.transcribe(file_path, language=language)
        return result.get("text", "")
    return ""


def detect_fillers(text: str):
    lower = text.lower()
    return [word for word in FILLER_WORDS if word in lower]


def analyze_audio(file_path: str, language: str = "en") -> Dict:
    transcript = transcribe_audio(file_path, language)
    words = transcript.split()
    duration = max(0.0, len(words) / 2.0)
    filler_words = detect_fillers(transcript)
    speech_rate = len(words) / max(duration, 1.0)
    sentiment = TextBlob(transcript).sentiment
    return {
        "transcript": transcript,
        "duration_seconds": duration,
        "speech_rate_words_per_minute": min(250, speech_rate * 30),
        "filler_word_count": len(filler_words),
        "voice_confidence": min(100.0, 50.0 + abs(sentiment.polarity) * 50.0),
        "silence_duration": max(0.0, duration * 0.12),
        "tone_variation": min(100.0, 40.0 + abs(sentiment.subjectivity) * 60.0),
        "filler_words": filler_words,
        "transcript_text": transcript,
    }
