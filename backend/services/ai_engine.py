import os
from groq import Groq
from flask import current_app

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROMPT_DIR = os.path.join(BASE_DIR, "prompts")

def analyze_with_gpt(text, prompt_type):
    try:
        api_key = current_app.config["GROQ_API_KEY"]
        model = current_app.config["AI_MODEL"]

        client = Groq(api_key=api_key)

        prompt_file = os.path.join(PROMPT_DIR, f"{prompt_type}.txt")
        if not os.path.exists(prompt_file):
            return {"error": f"Prompt missing: {prompt_type}.txt"}

        with open(prompt_file, "r", encoding="utf-8") as f:
            template = f.read()

        prompt = template.replace("{text}", text)

        response = client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": "You are a professional legal AI assistant."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            max_tokens=1000
        )

        return {
            "result": response.choices[0].message.content
        }

    except Exception as e:
        print("GROQ ERROR:", e)
        return {"error": str(e)}
