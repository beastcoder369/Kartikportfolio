# Portfolio AI Chat - Setup Guide

This project now features an AI-powered chat assistant that knows about Kartik's career and projects.

## Tech Stack
- **Frontend**: React (TSX) + Framer Motion + Lucide Icons + Tailwind CSS
- **Backend**: Python (FastAPI)
- **AI Model**: Google Gemini 2.0 Flash Lite (via OpenRouter)

## Prerequisites
1. Python 3.8+ installed.
2. Node.js installed.
3. An [OpenRouter](https://openrouter.ai/) API key.

## Installation & Setup

### 1. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Create a `.env` file from `.env.example` and add your OpenRouter API key:
   ```bash
   OPENROUTER_API_KEY=your_actual_key_here
   ```
4. Start the backend:
   ```bash
   python main.py
   ```
   The backend will run on `http://localhost:8000`.

### 2. Frontend Setup
1. From the root directory, install the new dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## How it works
The AI assistant uses a RAG-like approach (Retrieval-Augmented Generation) where the system prompt is injected with Kartik's resume data from `backend/main.py`. This ensures the AI provides accurate and context-aware responses strictly about Kartik's professional profile.
