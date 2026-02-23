import random

def simulate_disputes(text):
    # Simple simulation: Predict based on keywords
    risks = ['breach', 'dispute', 'penalty']
    found = [r for r in risks if r in text.lower()]
    probability = min(len(found) * 0.2, 1.0)
    return {'predicted_disputes': found, 'risk_probability': probability}