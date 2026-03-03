from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.cv.routes import router as cv_router

# Initialize FastAPI app
app = FastAPI()

# Configure CORS middleware to allow requests from the frontend
origins = [
  "http://localhost:5173"
]

app.add_middleware(
  CORSMiddleware,
  allow_origins=origins,
  allow_methods=["*"],
  allow_headers=["*"],
)

# Routes
app.include_router(cv_router, prefix="/api/v1")