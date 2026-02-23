import os
from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from database.db import db
from blueprints.lawyer import lawyer_bp
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

db.init_app(app)
with app.app_context():
    db.create_all()

app.register_blueprint(lawyer_bp, url_prefix="/api/lawyer")

@app.route("/")
def home():
    return jsonify({"status": "GenAI Lawyer Backend Running"})

if __name__ == "__main__":
    app.run(debug=True)
