from fastapi import FastAPI
from app.routers.user_router import router as user_router
from app.routers.book_router import router as book_router
from app.routers.post_router import router as post_router
import time
from fastapi import Request

app = FastAPI()

@app.get("/")
def proba():
    return {"message": "probaa"}

@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.perf_counter()
    response = await call_next(request)
    process_time = time.perf_counter() - start_time
    response.headers["X-Process-Time"] = str(process_time)
    return response

app.include_router(user_router)
app.include_router(book_router)
app.include_router(post_router)