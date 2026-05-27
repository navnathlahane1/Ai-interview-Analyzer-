from typing import Dict

WEIGHTS = {
    "communication_skills": 0.30,
    "technical_accuracy": 0.30,
    "confidence_level": 0.20,
    "facial_expressions": 0.10,
    "fluency": 0.10,
}


def build_scores(nlp_metrics: Dict, audio_metrics: Dict, vision_metrics: Dict) -> Dict:
    communication = nlp_metrics.get("communication_skills", 60.0)
    technical = min(100.0, len(nlp_metrics.get("technical_keywords", [])) * 10.0 + 40.0)
    confidence = audio_metrics.get("voice_confidence", 60.0)
    facial = vision_metrics.get("confidence_level", 50.0)
    fluency = nlp_metrics.get("fluency", 60.0)

    overall = (
        communication * WEIGHTS["communication_skills"]
        + technical * WEIGHTS["technical_accuracy"]
        + confidence * WEIGHTS["confidence_level"]
        + facial * WEIGHTS["facial_expressions"]
        + fluency * WEIGHTS["fluency"]
    )

    return {
        "overall_score": round(overall, 2),
        "communication_score": round(communication, 2),
        "technical_score": round(technical, 2),
        "confidence_score": round(confidence, 2),
        "expression_score": round(facial, 2),
        "fluency_score": round(fluency, 2),
    }
