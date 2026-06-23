from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
load_dotenv()

from fastapi import FastAPI
from app.routers.messages import router as message_router

app = FastAPI(
    title="Support Triage Dashboard"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(message_router)


@app.get("/")
def health():
    return {"status": "ok"}