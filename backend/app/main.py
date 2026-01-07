from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from .db import database
from .models import models
from .api import auth, menu, offers
import os

# Create DB tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Restaurant Menu API")

# CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files for images
os.makedirs("static/images", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Routers
app.include_router(auth.router)
app.include_router(menu.router)
app.include_router(offers.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Restaurant Menu API!"}
