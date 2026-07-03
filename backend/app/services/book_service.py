from app.db.db import db
from datetime import date,datetime
import uuid
from uuid import UUID


async def add_book(name:str,author:str,year_released:str,average_rating:float,page_count:str,photo:str,genre:str,description: str,session):
    book_id = str(uuid.uuid4())
    result = await session.run(
        """
        CREATE(b:Book{id:$id,name:$name,author:$author,year_released:$year_released,average_rating:$average_rating,page_count:$page_count,photo:$photo,genre:$genre,description:$description})
        RETURN b
        """,
        id=book_id,
        name=name,
        author=author,
        year_released=year_released,
        average_rating=average_rating,
        page_count=page_count,
        photo=photo,
        genre=genre,
        description=description
    )
    record=await result.single()
    book = record['b']
    return dict(book)

async def get_all_books(session):
    result = await session.run(
        """
        MATCH(b:Book)
        RETURN b.id as id,b.name as name,b.author as author,b.year_released as year_released,
        b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """
    )
    books = []
    async for record in result:
        books.append({
            "id":record["id"],
            "name":record["name"],
            "author":record["author"],
            "average_rating":record["average_rating"],
            "page_count":record["page_count"],
            "photo":record["photo"],
            "genre":record["genre"],
            "description":record["description"]
        })
    return books
async def get_books_by_author(author:str,session):
    result = await session.run(
        """
        MATCH(b:Book{author:$author})
        RETURN b.name as name
        """,
        author=author

    )
    
    return [b['name'] async for b in result]

async def get_books_by_genre(genre:str,session):
    result = await session.run(
        """
        MATCH(b:Book{genre:$genre})
        RETURN b.name as name
        """,
        genre=genre

    )
    
    return [b['name'] async for b in result]

async def count_of_reviews(book_id,session):
    book_id=str(book_id)
    result = await session.run(

        """
        MATCH(r:Review)-[:REVIEW_TO_BOOK]->(b:Book{id:$book_id})
        RETURN COUNT(r) as count
        """,
        book_id=book_id
    )
    record = await result.single()
    return record["count"]
async def sum_of_reviews(book_id,session):
    book_id=str(book_id)
    result = await session.run(

        """
        MATCH(r:Review)-[:REVIEW_TO_BOOK]->(b:Book{id:$book_id})
        RETURN SUM(r.rate) as sum
        """,
        book_id=book_id
    )
    record = await result.single()
    return record["sum"]

async def get_book_by_rating(lower_value:float,higher_value:float,session):
    result = await session.run(
        """
        MATCH(b:Book)
        WHERE b.average_rating >= $lower_value AND b.average_rating<=$higher_value
        RETURN b.name as name,b.author as author,b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """,
        lower_value=lower_value,
        higher_value=higher_value


    )
    
    books = []
    async for record in result:
        books.append({
            "name":record["name"],
            "author":record["author"],
            "average_rating":record["average_rating"],
            "page_count":record["page_count"],
            "photo":record["photo"],
            "genre":record["genre"],
            "description":record["description"]
        })
    return books

async def get_book_by_name(name:str,session):
    result = await session.run(
        """
        MATCH(b:Book{name:$name})
        RETURN b.name as name,b.author as author,b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """,
        name=name

    )

    books = []
    async for record in result:
        books.append({
            "name":record["name"],
            "author":record["author"],
            "average_rating":record["average_rating"],
            "page_count":record["page_count"],
            "photo":record["photo"],
            "genre":record["genre"],
            "description":record["description"]
        })
    return books

async def get_book_by_id(bookId:UUID,session):
    result = await session.run(
        """
        MATCH(b:Book{id:$bookId})
        RETURN b.id as id,b.name as name,b.author as author,b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """,
        bookId=str(bookId)

    )

    record=await result.single()


    return {
        "id": record["id"],
        "name": record["name"],
        "author": record["author"],
        "average_rating": record["average_rating"],
        "page_count": record["page_count"],
        "photo": record["photo"],
        "genre": record["genre"],
        "description": record["description"]
    }