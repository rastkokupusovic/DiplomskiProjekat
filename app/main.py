from fastapi import FastAPI
from app.routers.user_router import router as user_router
import time
from fastapi import Request

app = FastAPI()

@app.get("/")
def proba():
    return {"message": "probaa"}



app.include_router(user_router)