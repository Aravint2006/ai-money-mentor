from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import health_score

app = FastAPI(title="AI Money Mentor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://*.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_score.router, prefix="/api")

@app.get("/")
def root():
    return {"status": "AI Money Mentor API running"}
