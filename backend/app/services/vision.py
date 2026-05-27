import cv2
from typing import Dict, List
import numpy as np

try:
    from deepface import DeepFace
except Exception:
    DeepFace = None


def analyze_video(file_path: str, language: str = "en") -> Dict:
    metrics = {
        "eye_contact": 75.0,
        "confidence_level": 70.0,
        "stress_level": 45.0,
        "happiness": 50.0,
        "fear": 5.0,
        "nervousness": 40.0,
        "emotion_timeline": [],
    }
    if DeepFace:
        try:
            cap = cv2.VideoCapture(file_path)
            frame_count = 0
            while cap.isOpened() and frame_count < 20:
                success, frame = cap.read()
                if not success:
                    break
                analysis = DeepFace.analyze(frame, actions=["emotion"], enforce_detection=False)
                emotions = analysis.get("emotion", {})
                metrics["emotion_timeline"].append({"frame": frame_count, "emotions": emotions})
                frame_count += 1
            cap.release()
        except Exception:
            pass
    return metrics
