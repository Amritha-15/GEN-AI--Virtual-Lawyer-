from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from services.pdf_parser import extract_pdf_text
from services.docx_parser import extract_docx_text
from services.ai_engine import analyze_with_gpt
from services.risk_engine import detect_risks
from services.simulation import simulate_disputes
from models.case import LegalCase
from database.db import db
import os

lawyer_bp = Blueprint('lawyer', __name__)

@lawyer_bp.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    user_id = request.form.get('user_id')

    if not user_id or file.filename == '':
        return jsonify({'error': 'Missing user_id or file'}), 400

    allowed_ext = current_app.config['ALLOWED_EXTENSIONS']

    ext = file.filename.rsplit('.', 1)[-1].lower()
    if ext not in allowed_ext:
        return jsonify({'error': f'Invalid file type: {ext}'}), 400

    filename = secure_filename(file.filename)
    upload_folder = current_app.config['UPLOAD_FOLDER']
    os.makedirs(upload_folder, exist_ok=True)
    file_path = os.path.join(upload_folder, filename)
    file.save(file_path)

    # Extract text
    if ext == 'pdf':
        text = extract_pdf_text(file_path)
    elif ext == 'docx':
        text = extract_docx_text(file_path)
    elif ext == 'txt':
        with open(file_path, "r", encoding="utf-8") as f:
            text = f.read()
    else:
        return jsonify({'error': 'Unsupported format'}), 400

    if not text.strip():
        return jsonify({'error': 'No text extracted'}), 400

    return jsonify({
        "message": "File uploaded",
        "file_path": file_path,
        "extracted_preview": text[:1000]
    }), 200

@lawyer_bp.route('/emergency-notice', methods=['POST'])
def emergency_notice():
    data = request.get_json()
    user_id = data.get('user_id')
    notice_text = data.get('notice_text')
    if not user_id or not notice_text:
        return jsonify({'error': 'Missing user_id or notice_text'}), 400
    
    reply = analyze_with_gpt(notice_text, 'notice_reply')
    # Save to history
    new_case = LegalCase(user_id=user_id, extracted_text=notice_text, analysis=str(reply))
    db.session.add(new_case)
    db.session.commit()
    
    return jsonify({'reply': reply}), 200

@lawyer_bp.route('/history/<user_id>', methods=['GET'])
def get_history(user_id):
    cases = LegalCase.query.filter_by(user_id=user_id).all()
    history = [{'id': c.id, 'document_path': c.document_path, 'analysis': c.analysis, 'risks': c.risks, 'simulation': c.simulation, 'created_at': c.created_at.isoformat()} for c in cases]
    return jsonify({'history': history}), 200

@lawyer_bp.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_id = data.get('user_id')
    message = data.get('message')
    if not user_id or not message:
        return jsonify({'error': 'Missing user_id or message'}), 400
    
    response = analyze_with_gpt(message, 'risk_detection')  # Simple chat as risk detection
    return jsonify({'response': response}), 200