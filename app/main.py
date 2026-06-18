from fastapi import FastAPI
from app.routers.user_router import router as user_router
from app.routers.book_router import router as book_router
from app.routers.post_router import router as post_router
from app.routers.comment_router import router as comment_router
import time
from fastapi import Request

app = FastAPI()

@app.get("/")
def proba():
    return {"message": "probaa"}



app.include_router(user_router)
app.include_router(book_router)
app.include_router(post_router)
app.include_router(comment_router)