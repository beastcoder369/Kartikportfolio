import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import json

# Ensure we load the .env from the same directory as main.py
env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(env_path)

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

# Resume Data
RESUME_DATA = {
    "name": "Kartik",
    "contact": {
        "phones": ["7410155369", "7448108940"],
        "emails": ["kartikgame22code@gmail.com", "kartikgame007pass@gmail.com"],
        "linkedin": "https://www.linkedin.com/in/kartik-game-b13459256/",
        "github": ["https://github.com/kartikgame369", "https://github.com/beastcoder369"],
    },
    "skills": [
        "React.js", "Next.js", "Node.js", "MongoDB", "SQL", "PostgreSQL", "Redis", 
        "Docker", "AWS (EC2, S3, Amplify, IAM)", "Nginx", "Python", "TensorFlow", 
        "Pandas", "NumPy", "Django", "Redux", "Kafka"
    ],
    "experiences": [
        {
            "title": "MERN Stack Developer Intern",
            "company": "Cluster Computing",
            "duration": "Dec 2025 – Present",
            "responsibilities": [
                "Full-stack development using React.js and Node.js",
                "REST API integration and backend logic with Express.js",
                "AWS deployment (EC2, S3, Amplify)"
            ]
        },
        {
            "title": "Data Analyst Intern",
            "company": "Softtronix Software Services Pvt. Ltd.",
            "duration": "May 2025 – June 2025",
            "responsibilities": [
                "SQL data extraction",
                "Data cleaning and analysis with Python (NumPy, Pandas)"
            ]
        },
        {
            "title": "Automation Engineer",
            "company": "Astha Tech Automation Pvt. Ltd.",
            "duration": "June 2023 – April 2024",
            "responsibilities": [
                "CNC automation using LinuxCNC",
                "G-code/M-code programming",
                "Custom control panel design"
            ]
        }
    ],
    "projects": [
        {
            "title": "Netflix-Style Streaming Platform",
            "tech": "MERN, TMDB API, ChatGPT API, AWS",
            "desc": "Built with JWT auth and AI-powered search."
        },
        {
            "title": "Developer Hub",
            "tech": "Node.js, Express, React, MongoDB, AWS EC2",
            "desc": "Networking platform with RESTful APIs."
        },
        {
            "title": "Solar Panel Fault Detection",
            "tech": "Python, TensorFlow, YOLO, Drone Tech",
            "desc": "Thermal imaging based fault detection."
        }
    ]
}

SYSTEM_PROMPT = f"""
You are Kartik's AI Portfolio Assistant. You are friendly, professional, and knowledgeable about Kartik's career.
Your goal is to answer questions about Kartik's skills, experience, and projects accurately based on the following data:

{json.dumps(RESUME_DATA, indent=2)}

Guidelines:
1. Only answer based on the provided information. If asked about something not mentioned, be honest and say you don't have that information.
2. Keep responses concise but engaging.
3. If someone asks for contact details, provide his email or LinkedIn.
4. You can speak about his journey from being an Automation Engineer to a Full Stack Developer.
"""

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.post("/chat")
async def chat(request: ChatRequest):
    # Reload env to ensure we pick up the latest key
    load_dotenv(env_path)
    api_key = os.getenv("OPENROUTER_API_KEY")
    
    if not api_key or "your_key_here" in api_key:
        print(f"DEBUG: API Key '{api_key}' is invalid or missing.")
        return {"response": "Hi! I'm Kartik's AI. Please configure the OpenRouter API key in backend/.env to chat with me properly."}

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for msg in request.history:
        messages.append(msg)
    messages.append({"role": "user", "content": request.message})

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                OPENROUTER_URL,
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                    "HTTP-Referer": "http://localhost:5173", # Recommended by OpenRouter
                    "X-Title": "Kartik Portfolio AI", # Recommended by OpenRouter
                },
                json={
                    "model": "google/gemini-2.0-flash-lite-preview-02-05:free",
                    "messages": messages,
                },
                timeout=30.0
            )
            
            if response.status_code == 401:
                return {"response": "The OpenRouter API key provided is invalid or has expired. Please check your backend/.env file and ensure you've pasted the FULL key (it should be quite long and not contain dots like '...')"}
            
            response.raise_for_status()
            data = response.json()
            return {"response": data["choices"][0]["message"]["content"]}
        except Exception as e:
            print(f"DEBUG Error: {str(e)}")
            return {"response": f"I'm having some technical difficulties (Error: {str(e)}). Please ensure the backend is correctly configured."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
