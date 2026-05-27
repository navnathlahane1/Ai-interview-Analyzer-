from typing import Dict, List


def generate_feedback(nlp_metrics: Dict, scores: Dict) -> str:
    suggestions: List[str] = []
    if nlp_metrics.get("filler_word_count", 0) > 2:
        suggestions.append("Reduce filler words like um, uh, and like to sound more confident.")
    if scores["technical_score"] < 60:
        suggestions.append("Include more domain keywords and concrete examples to increase technical accuracy.")
    if scores["communication_score"] < 70:
        suggestions.append("Structure your answers with STAR and focus on clear logical flow.")
    if scores["confidence_score"] < 65:
        suggestions.append("Practice speaking with deliberate pauses and project your voice clearly.")
    if not suggestions:
        suggestions.append("Excellent performance. Continue refining your storytelling and subject knowledge.")
    return (
        "Your interview analysis shows strengths in communication and a good foundation in technical knowledge. "
        + "Here are your personalized recommendations: "
        + " ".join(suggestions)
    )
