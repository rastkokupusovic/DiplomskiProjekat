from fastapi import APIRouter,Depends,HTTPException
from uuid import UUID
from app.models.book import CreateBook,ReadBook
from app.models.book_status import BookStatus
from app.services.book_service import add_book,get_books_by_author
from app.db.db import db

router= APIRouter(prefix="/books",tags=["books"])


@router.post("/create_book")
async def create_book(book:CreateBook,session=Depends(db.get_session)):
    created=await add_book(book.name,book.author,book.year_released,book.average_rating,book.page_count,book.photo,book.genre,session)
    return {"created":created}
@router.get("/get_books_by_author")
async def get_books(author:str,session=Depends(db.get_session)):
    return {
        "books":await get_books_by_author(author,session)
    }