from fastapi import FastAPI
from app.routers.user_router import router as user_router
from app.routers.book_router import router as book_router
from app.routers.post_router import router as post_router
from app.routers.comment_router import router as comment_router
from app.routers.report_router import router as report_router
import time
from fastapi import Request
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()

@app.get("/")
def proba():
    return {"message": "probaa"}



app.include_router(user_router)
app.include_router(book_router)
app.include_router(post_router)
app.include_router(comment_router)
app.include_router(report_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins="http://localhost:4200",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"], 
)
