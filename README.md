# GenAI-Powered Virtual Lawyer for Small Businesses and Individuals

A visual legal intelligence platform that analyzes contracts, detects risks, explains law simply, predicts disputes, handles emergencies, and stores history.

## Features
- **Contract Analysis**: Upload PDFs/DOCXs, extract text, identify clauses/risks, and get fairness scores.
- **Risk Detection & Simulation**: Predict disputes and suggest mitigations.
- **Emergency Notices**: Generate replies and next steps.
- **Legal Chat**: AI-powered Q&A.
- **History Storage**: Save/retrieve cases in SQLite.
- **Frontend Dashboard**: React-based UI with upload, heatmap, scores, and chat.

## Tech Stack
- **Backend**: Flask, OpenAI GPT-4o-mini, SQLAlchemy (SQLite), pdfplumber, python-docx.
- **Frontend**: React (Vite), Axios.
- **AI**: OpenAI API with custom prompts.
- **Database**: SQLite (swap to MongoDB in `database/db.py` if needed).

## Setup
1. **Clone/Extract**: Place files in `GenAI-Virtual-Lawyer/`.
2. **Backend**:
   - `cd backend`
   - `pip install -r requirements.txt`
   - Create `.env` with: `OPENAI_API_KEY=your_key_here`, `DATABASE_URL=sqlite:///legal_cases.db`, etc.
   - `python app.py` (runs on http://localhost:5000).
3. **Frontend**:
   - `cd frontend`
   - `npm install` (installs React, Axios, etc.)
   - `npm run dev` (runs on http://localhost:3000).
4. **Database**: Tables auto-create on first run.

## Usage
- **Upload & Analyze**: Use Dashboard to upload files and view analysis/risks.
- **Chat**: Ask legal questions in the chat component.
- **Emergency**: Paste notices and get replies.
- **History**: View saved cases in CaseView.
- **APIs**: Test with Postman (e.g., POST to `/api/lawyer/upload-and-analyze`).

## Deployment
- **Backend**: Deploy to Heroku/AWS with Gunicorn.
- **Frontend**: Build with `npm run build` and host on Netlify/Vercel.
- **Security**: Add JWT auth, HTTPS, and input sanitization. Never expose API keys.

## Disclaimer
This is AI-generated advice for educational purposes. Consult a real lawyer for legal matters.

## License
MIT - Hackathon Project.