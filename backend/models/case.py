from database.db import db
from datetime import datetime

class LegalCase(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50), nullable=False)
    document_path = db.Column(db.String(200), nullable=True)
    extracted_text = db.Column(db.Text, nullable=True)
    analysis = db.Column(db.Text, nullable=True)
    risks = db.Column(db.Text, nullable=True)
    simulation = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)