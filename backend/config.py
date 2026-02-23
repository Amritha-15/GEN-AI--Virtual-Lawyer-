import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    UPLOAD_FOLDER = os.getenv("UPLOAD_FOLDER", "uploads")

    # ✅ Allow txt also
    ALLOWED_EXTENSIONS = {"pdf", "docx", "txt"}

    # AI Model (Groq)
    AI_MODEL = os.getenv("AI_MODEL", "llama3-8b-8192")

    DEBUG = True 
    
