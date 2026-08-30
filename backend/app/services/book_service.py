from app.db.db import db,s3
from datetime import date,datetime
import uuid
from uuid import UUID


async def add_book(name:str,author:str,year_released:str,average_rating:float,page_count:str,genre:str,description: str,file,session):
    book_id = str(uuid.uuid4())
    upload(file,book_id)
    photo=f'books/{book_id}/{file.filename}'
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
async def edit_book(name,author,year_released:str,page_count,description,genre:str,file,book_id:UUID,session):
    
      photo=None
      if file:
            upload(file,book_id)
            photo=f"books/{book_id}/{file.filename}"
      result = await session.run(
            
            """
            MATCH(b:Book{id:$book_id})
            SET b.name=$name,
                b.author=$author,
                b.year_released=$year_released,
                b.page_count=$page_count,
                b.genre=$genre,
                b.description=$description
            SET b.photo = CASE 
                  WHEN $photo IS NOT NULL THEN $photo 
                  ELSE b.photo 
            END
            RETURN b.name as name,b.author as author,b.year_released as year_released,b.page_count as page_count,b.genre as genre,b.id as id,b.description as description

            """,
            book_id=str(book_id),
            name=name,
            author=author,
            year_released=year_released,
            page_count=page_count,
            genre=genre,
            description=description,
            photo = photo
          
      )
      
      record = await result.single()
      return {
              "id":record['id'],
              "name":record["name"],
              "author":record['author'],
              "year_released":record['year_released'],
              "page_count":record["page_count"],
              "genre":record["genre"],
              "description":record['description']
          }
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
        photo=f"http://localhost:9000/fotografije/{record['photo']}"
        books.append({
            "id":record["id"],
            "name":record["name"],
            "author":record["author"],
            "average_rating":record["average_rating"],
            "page_count":record["page_count"],
            "photo":photo,
            "genre":record["genre"],
            "description":record["description"]
        })
    return books
async def get_books_by_author(author:str,session):
    result = await session.run(
        """
        MATCH(b:Book{author:$author})
          RETURN b.id as id, b.name as name,b.author as author,b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """,
        author=author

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
        RETURN b.id as id,b.name as name,b.author as author,b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """,
        lower_value=lower_value,
        higher_value=higher_value


    )
    
    books = []
    async for record in result:
        photo=f"http://localhost:9000/fotografije/{record['photo']}"
        books.append({
             
            "id":record["id"],
            "name":record["name"],
            "author":record["author"],
            "average_rating":record["average_rating"],
            "page_count":record["page_count"],
            "photo":photo,
            "genre":record["genre"],
            "description":record["description"]
        })
    return books

async def get_book_by_name_or_author(session,lower_value:float | None=0,higher_value:float | None=10,name: str|None = None,author:str | None = None,genre:str | None=None):
    name = name or ""
    author = author or ""
    genre = genre or ""
    lower_value = 0 if lower_value is None else lower_value
    higher_value = 10 if higher_value is None else higher_value
    result = await session.run(
        """
        MATCH (b:Book)
        WHERE ($name = "" OR toLower(b.name) CONTAINS toLower($name))
          AND ($author = "" OR toLower(b.author) CONTAINS toLower($author))
          AND  (b.average_rating >=$lower_value AND b.average_rating<=$higher_value)
          AND ($genre = "" OR toLower(b.genre) CONTAINS toLower($genre))
        RETURN b.id AS id,
               b.name AS name,
               b.author AS author,
               b.average_rating AS average_rating,
               b.page_count AS page_count,
               b.photo AS photo,
               b.genre AS genre,
               b.description AS description
        """,
        name=name,
        author=author,
        lower_value=lower_value,
        higher_value=higher_value,
        genre=genre
    
    )

    books = []
   
    async for record in result:
        photo=f"http://localhost:9000/fotografije/{record['photo']}"
        books.append({
            "id": record["id"],
            "name": record["name"],
            "author": record["author"],
            "average_rating": record["average_rating"],
            "page_count": record["page_count"],
            "photo":photo,
            "genre": record["genre"],
            "description": record["description"]
        })

    return books
async def get_all_genres(session):
    result = await session.run(
        """
        MATCH(b:Book)
        RETURN b.genre as genre,COUNT(*) as count
        """
    )
    list_genres=[]
    async for r in result:
        list_genres.append(
            {
                "genre":r['genre'],
                "count":r['count']
            }
        )
    return list_genres
async def get_book_by_id(bookId:UUID,session):
    result = await session.run(
        """
        MATCH(b:Book{id:$bookId})
        RETURN b.id as id,b.name as name,b.author as author,b.average_rating as average_rating,b.page_count as page_count,b.photo as photo,b.genre as genre,b.description as description
        """,
        bookId=str(bookId)

    )

    record=await result.single()
    
    photo=f"http://localhost:9000/fotografije/{record['photo']}"
    return {
        "id": record["id"],
        "name": record["name"],
        "author": record["author"],
        "average_rating": record["average_rating"],
        "page_count": record["page_count"],
        "photo": photo,
        "genre": record["genre"],
        "description": record["description"]
    }
async def popular_books(session):
        result=await session.run(
                """
                MATCH (u:User)-[r:CONNECTION{status:"reading"}]-(b:Book)
                RETURN  b.name as name,b.author as author,b.photo as photo,b.id as id, COUNT(r) as count
                ORDER BY count DESC
                LIMIT 3
                """
        )
        record=await result.data()
        top_list=[]
        for  r in record:
                top_list.append({
                        "id":r['id'],
                        "name":r['name'],
                        "author":r['author'],
                        "photo":r["photo"],
                        "count":r['count']
                })
        return top_list

async def books_with_best_rating(session):
    result = await session.run(
        """
            MATCH(b:Book)
            ORDER BY b.average_rating DESC
            LIMIT 3
            RETURN  b.name as name,b.author as author,b.photo as photo,b.id as id,b.average_rating as average_rating
        """
    )
    record=await result.data()
    top_list=[]
    for  r in record:
                top_list.append({
                        "id":r['id'],
                        "name":r['name'],
                        "author":r['author'],
                        "photo":r["photo"],
                        "average_rating":r["average_rating"]
                })
    return top_list
async def popular_authors(session):
    result=await session.run(
        """
        MATCH(u:User)-[r:CONNECTION{status:"reading"}]-(b:Book)
        RETURN
        b.author as author,
        COUNT(r) as count,
        COLLECT({
        id:b.id,
        name:b.name,
        photo:b.photo}) as books
        ORDER BY count DESC
        LIMIT 3
        """


    )
    record = await result.data()

    top_list=[]
    for r in record:
         top_list.append({
              "author":r["author"],
              "count":r["count"],
              
         })         

    return top_list

def upload(file,book_id):
    s3.upload_fileobj(file.file, "fotografije", f"books/{book_id}/{file.filename}")


async def get_count_of_books(session):
    result =await session.run(

          """
          MATCH (b:Book)
          RETURN count(distinct b.id) as number_of_books 
          """

    
    )
    record=await result.single()
    return record['number_of_books']

async def get_all_books_admin_page(session):
    result = await session.run(
        """
        MATCH (b:Book)

        OPTIONAL MATCH (u:User)-[r:CONNECTION {status:"reading"}]-(b)
        WITH b, COUNT(DISTINCT r) AS number_of_people_reading
        OPTIONAL MATCH (u2:User)-[rd:CONNECTION {status:"done"}]-(b)
        WITH b, number_of_people_reading, COUNT(DISTINCT rd) AS number_of_people_done_reading
        OPTIONAL MATCH (rw:Review)-[:REVIEW_TO_BOOK]-(b)
        WITH b, number_of_people_reading, number_of_people_done_reading, COUNT(DISTINCT rw) AS number_of_reviews
        RETURN b.id AS id,b.name AS name, b.author AS author, b.year_released AS year_released,b.average_rating AS average_rating,b.page_count AS page_count,b.photo AS photo,b.genre AS genre,b.description AS description,number_of_people_reading,number_of_people_done_reading,number_of_reviews
        """
    )
    books = []
    async for record in result:
        books.append({
            "id": record["id"],
            "name": record["name"],
            "author": record["author"],
            "average_rating": record["average_rating"],
            "page_count": record["page_count"],
            "genre": record["genre"],
            "description": record["description"],
            "number_of_people_reading": record["number_of_people_reading"],
            "number_of_people_done_reading": record["number_of_people_done_reading"],
            "number_of_reviews": record["number_of_reviews"],
            "year_released":record["year_released"]
        })

    return books
async def delete_book(bookId,session):
    result = await session.run(
        """
        MATCH(b:Book{id:$bookId})
        DETACH DELETE b    
        """,
        bookId=bookId
         
    )
async def get_all_books_admin_page_sorting(session,lower_value:float | None=0,higher_value:float | None=10,name: str|None = None,author:str | None = None,genre:str | None=None):
    name = name or ""
    author = author or ""
    genre = genre or ""
    lower_value = 0 if lower_value is None else lower_value
    higher_value = 10 if higher_value is None else higher_value
    result = await session.run(
        """
        MATCH (b:Book)

        OPTIONAL MATCH (u:User)-[r:CONNECTION {status:"reading"}]-(b)
        WITH b, COUNT(DISTINCT r) AS number_of_people_reading
        OPTIONAL MATCH (u2:User)-[rd:CONNECTION {status:"done"}]-(b)
        WITH b, number_of_people_reading, COUNT(DISTINCT rd) AS number_of_people_done_reading
        OPTIONAL MATCH (rw:Review)-[:REVIEW_TO_BOOK]-(b)
        WITH b, number_of_people_reading, number_of_people_done_reading, COUNT(DISTINCT rw) AS number_of_reviews
         WHERE ($name = "" OR toLower(b.name) CONTAINS toLower($name))
                  AND ($author = "" OR toLower(b.author) CONTAINS toLower($author))
                  AND  (b.average_rating >=$lower_value AND b.average_rating<=$higher_value)
                  AND ($genre = "" OR toLower(b.genre) CONTAINS toLower($genre))
        RETURN b.id AS id,b.name AS name, b.author AS author, b.year_released AS year_released,b.average_rating AS average_rating,b.page_count AS page_count,b.photo AS photo,b.genre AS genre,b.description AS description,number_of_people_reading,number_of_people_done_reading,number_of_reviews
        """,
                name=name,
                author=author,
                lower_value=lower_value,
                higher_value=higher_value,
                genre=genre
    )
    books = []
    async for record in result:
        books.append({
            "id": record["id"],
            "name": record["name"],
            "author": record["author"],
            "average_rating": record["average_rating"],
            "page_count": record["page_count"],
            "genre": record["genre"],
            "description": record["description"],
            "number_of_people_reading": record["number_of_people_reading"],
            "number_of_people_done_reading": record["number_of_people_done_reading"],
            "number_of_reviews": record["number_of_reviews"],
            "year_released":record["year_released"]
        })

    return books

async def get_book_id(book_id,session):
    result = await session.run(
            """
            MATCH(b:Book{id:$book_id})
            RETURN b.id as id,b.name as name,b.author as author,b.average_rating as average rating,b.page_count as page_count,b.genre as genre,b.photo as photo,b.description as description,b.year_released

            """,
            book_id=book_id


          
    )
    record=await result.single()

    return {
         "id":record['id'],
         "name":record['name'],
         "author":record['author'],
         "average_rating":record['average_rating'],
         "genre":record['genre'],
         "year_released":record['year_released'],
         "page_count":record['page_count'],
         "photo":record['photo']
    }