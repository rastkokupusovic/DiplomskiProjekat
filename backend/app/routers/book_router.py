from fastapi import APIRouter,Depends,HTTPException,Form,UploadFile,File
from uuid import UUID
from app.models.book import CreateBook,ReadBook
from app.models.book_status import BookStatus
from app.services.book_service import add_book,get_books_by_author,count_of_reviews,sum_of_reviews,get_books_by_genre,get_book_by_rating,get_book_by_name_or_author,get_all_books,get_book_by_id,get_all_genres,popular_books,books_with_best_rating,popular_authors,get_count_of_books,get_all_books_admin_page,delete_book,get_all_books_admin_page_sorting,edit_book,get_book_id
from app.services.review_service import get_reviews_by_book,getReviewByRate,getCountOfReviews,get_reviews_by_id,deleteReviewByAdmin,getCountOfDeletedReviews
from app.db.db import db,s3
from app.auth.auth import get_current_user,get_admin
router= APIRouter(prefix="/books",tags=["books"])


@router.post("/create_book")
async def create_book(name:str =Form(...),author:str =Form(...),year_released:str =Form(...),average_rating:float =Form(...),page_count:str =Form(...),genre:str =Form(...),description:str =Form(...),file:UploadFile=File(...),session=Depends(db.get_session)):
    created=await add_book(name,author,year_released,average_rating,page_count,genre,description,file,session)
    return {"created":created}
@router.get("/get_books_by_author")
async def get_books(author:str,session=Depends(db.get_session)):
    return  await get_books_by_author(author,session)

@router.get("/get_books_by_genre")
async def get_books_genre(author:str,session=Depends(db.get_session)):
    return await get_books_by_genre(author,session)
    
@router.get("/get_count_of_reviews")
async def get_count(book_id:UUID,session=Depends(db.get_session)):
    return await count_of_reviews(book_id,session)
@router.get("/get_sum_of_reviews")
async def get_sum(book_id:UUID,session=Depends(db.get_session)):
    return await sum_of_reviews(book_id,session)
@router.get("/get_reviews_by_book")
async def get_reviews_byBook(book_id:UUID,session=Depends(db.get_session)):
    return await get_reviews_by_book(book_id,session)
@router.get("/get_book_by_rating")
async def get_books_by_rating(lower_value:float,higher_value:float,session=Depends(db.get_session)):
        return await get_book_by_rating(lower_value,higher_value,session)
@router.get("/get_book_by_name_and_author")
async def get_books_by_name(lower_value:float | None=0,higher_value:float | None=10,name:str | None = None,author:str | None =None,genre:str | None=None ,session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return await get_book_by_name_or_author(session,lower_value,higher_value,name,author,genre)
@router.get("/get_all_books")
async def get_all_book(session=Depends(db.get_session),current_user=Depends(get_current_user)):
        return await get_all_books(session)
@router.get("/get_book_by_id")
async def get_books_by_id(book_id:UUID,session=Depends(db.get_session)):
        return await get_book_by_id(book_id,session)
@router.get("/all_genres")
async def get_all_genre(session=Depends(db.get_session)):
      return await get_all_genres(session)
@router.get("/popular_books")
async def get_popular_books(session=Depends(db.get_session),current_user=Depends(get_current_user)):
      return await popular_books(session)
@router.get("/highest_rating")
async def books_with_best_rating1(session=Depends(db.get_session),current_user=Depends(get_current_user)):
      return await books_with_best_rating(session)
@router.get("/popular_authors")
async def get_popular_authors(session=Depends(db.get_session),current_user=Depends(get_current_user)):
      return await popular_authors(session)
@router.get("/get_reviews_by_rating")
async def get_review_by_rating(rate:int | None,bookId:UUID,session=Depends(db.session),current_user=Depends(get_current_user)):
      return await getReviewByRate(rate,bookId,session)

@router.get("/get_number_of_reviews")
async def get_number_of_reviews(session=Depends(db.get_session),current_user=Depends(get_admin)):
      return {"number_of_reviews":await getCountOfReviews(session)}

@router.get("/get_number_of_books")
async def get_number_of_books(session=Depends(db.get_session),current_user=(Depends(get_admin))):
      return {"number_of_books":await get_count_of_books(session)}
@router.get("/allBooksForAdmin")
async def get_all_books_by_admin(session=Depends(db.get_session),current_user=Depends(get_admin)):
      return await get_all_books_admin_page(session)
@router.delete("/deleteBook")
async def deleteBookAdmin(bookId,session=Depends(db.get_session),current_user=Depends(get_admin)):
      return await delete_book(bookId,session)
@router.get("/getReviewById")
async def getReview(review_id,session=Depends(db.get_session),current_user=Depends(get_admin)):
      return await get_reviews_by_id(review_id,session)
@router.get("/searchBooksAdmin")
async def searcBooksAdmin(lower_value:float | None=0,higher_value:float | None=10,name:str | None = None,author:str | None =None,genre:str | None=None ,session=Depends(db.get_session),current_user=Depends(get_admin)):
       return await get_all_books_admin_page_sorting(session,lower_value,higher_value,name,author,genre)

@router.patch("/edit_book")
async def book_edit(name:str=Form(...),author:str=Form(...),year_released:str=Form(...),page_count:str=Form(...),description:str=Form(...),genre:str=Form(...),book_id:UUID=Form(...),file: UploadFile | None = File(None),current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await edit_book(name,author,year_released,page_count,description,genre,file,book_id,session) 

@router.get("/getBookByIdForEdit")
async def getBookId(bookId,session=Depends(db.get_session)):
      return await get_book_by_id(bookId,session)
@router.post("/deleteReviewByAdmin")
async def deleteReviewAdmin(reviewId,reason,adminId=Depends(get_current_user),session=Depends(db.get_session)):
      return await deleteReviewByAdmin(adminId,reviewId,reason,session)

@router.get("/get_number_of_deleted_reviews")
async def get_number_of_deleted_reviews(session=Depends(db.get_session),current_user=Depends(get_admin)):
      return {"number_of_deleted_reviews":await getCountOfDeletedReviews(session)}