import re
from typing import List, Dict
from textblob import TextBlob
from transformers import pipeline

try:
    import spacy
    nlp_pipe = spacy.load("en_core_web_sm")
except Exception:
    nlp_pipe = None

sentiment_analyzer = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")

FILLER_WORDS = ["um", "uh", "like", "you know", "so", "actually", "basically", "right"]
TECHNICAL_KEYWORDS = ["architecture", "performance", "algorithm", "database", "cloud", "API", "machine learning", "security", "scalability", "testing"]


def extract_keywords(text: str) -> List[str]:
    found = [word for word in TECHNICAL_KEYWORDS if word.lower() in text.lower()]
    return found


def detect_fillers(text: str) -> List[str]:
    lower = text.lower()
    return [word for word in FILLER_WORDS if word in lower]


def analyze_transcript(transcript: str, language: str = "en") -> Dict:
    transcript = transcript or ""
    blob = TextBlob(transcript)
    sentiment = sentiment_analyzer(transcript[:512])[0] if transcript else {"label": "NEUTRAL", "score": 0.0}
    grammar_score = max(0.0, 100.0 - len(detect_fillers(transcript)) * 5 - transcript.count("...") * 2)
    confidence = sentiment["score"] if isinstance(sentiment, dict) else 0.0
    keywords = extract_keywords(transcript)
    fillers = detect_fillers(transcript)
    fluency = max(0.0, 100.0 - len(fillers) * 7)
    brevity = len(transcript.split())
    answers = [
        {
            "question": "Auto-scored interview answer",
            "transcript": transcript,
            "language": language,
            "confidence_score": confidence,
            "sentiment": sentiment["label"],
            "keywords": keywords,
            "filler_words": fillers,
            "recommendations": "Use clear, structured answers and reduce filler words." if fillers else "Great fluency detected.",
        }
    ]
    return {
        "transcript": transcript,
        "grammar_quality": grammar_score,
        "communication_skills": min(100.0, 60.0 + confidence * 40.0),
        "answer_relevance": min(100.0, 70.0 + len(keywords) * 3.0),
        "sentiment": sentiment["label"],
        "confidence": confidence * 100.0,
        "technical_keywords": keywords,
        "fluency": fluency,
        "filler_word_count": len(fillers),
        "duration_seconds": max(0.0, brevity / 2.0),
        "answers": answers,
    }
