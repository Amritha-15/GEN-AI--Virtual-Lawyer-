from .ai_engine import analyze_with_gpt

def detect_risks(text):
    return analyze_with_gpt(text, 'risk_detection')