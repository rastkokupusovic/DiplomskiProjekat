from app.db.db import db
from datetime import date,datetime
import uuid


async def add_book(name:str,author:str,year_released:str,average_rating:int,page_count:str,photo:str,genre:str,session):
    book_id = str(uuid.uuid4())
    result = await session.run(
        """
        CREATE(b:Book{id:$id,name:$name,author:$author,year_released:$year_released,average_rating:$average_rating,page_count:$page_count,photo:$photo,genre:$genre})
        RETURN b
        """,
        id=book_id,
        name=name,
        author=author,
        year_released=year_released,
        average_rating=average_rating,
        page_count=page_count,
        photo=photo,
        genre=genre
    )
    record=await result.single()
    book = record['b']
    return dict(book)

async def get_books_by_author(author:str,session):
    result = await session.run(
        """
        MATCH(b:Book{author:$author})
        RETURN b.name as name
        """,
        author=author

    )
    
    return [b['name'] async for b in result]

   